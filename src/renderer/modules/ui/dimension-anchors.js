// 模块：dimension-anchors
// 职责：尺寸标注基准点与实体边界锚点计算
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { c as dimensionGeometry_c } from "../machining/dimension-geometry.js";
import {
  Eb as geometryCore_Eb,
  O as geometryCore_O,
  P as geometryCore_P,
} from "../geometry/geometry-core.js";
import { b as materialCatalog_b } from "../materials/material-catalog.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "../geometry/model-transforms.js";
import * as THREE from "three";
var POINT_EPSILON = 0.01,
  fn1 = (arg1, arg2, arg3) => arg1.clone().addScaledVector(arg2, arg3),
  fn2 = (arg4, arg5 = null, arg6 = null) => {
    let local1 = {
      point: arg4.toArray(),
      label: arg5 ? "实体边界" : "基线端点",
    };
    return (
      arg5 &&
        (local1.ref = {
          entityId: arg5.id,
          local: dimensionGeometry_c(arg5, arg6, arg4).toArray(),
        }),
      local1
    );
  };
function fn3(arg7, arg8, arg9, arg10, arg11) {
  let local2 = modelTransforms_buildEntityTransformMatrix(arg7, arg8).invert(),
    local3 = arg9.clone().applyMatrix4(local2),
    local4 = arg10.clone().applyMatrix4(local2),
    local5 = local4.sub(local3),
    local6 = 0,
    local7 = 1;
  for (let local8 = 0; local8 < 3; local8++) {
    let local9 = local3.getComponent(local8),
      local10 = local5.getComponent(local8),
      local11 = arg11.min[local8],
      local12 = arg11.max[local8];
    if (Math.abs(local10) < 1e-12) {
      if (local9 < local11 - POINT_EPSILON || local9 > local12 + POINT_EPSILON)
        return null;
      continue;
    }
    let local13 = (local11 - local9) / local10,
      local14 = (local12 - local9) / local10;
    if (
      (local13 > local14 && ([local13, local14] = [local14, local13]),
      (local6 = Math.max(local6, local13)),
      (local7 = Math.min(local7, local14)),
      local7 - local6 < POINT_EPSILON / Math.max(arg9.distanceTo(arg10), 1))
    )
      return null;
  }
  return {
    lo: local6,
    hi: local7,
    entity: arg7,
  };
}
function fn4(arg12, arg13) {
  let local15 = modelTransforms_buildEntityTransformMatrix(arg12, arg13),
    fn16 = (arg14) => new THREE.Vector3(...arg14).applyMatrix4(local15);
  if (arg12.type === "line") return [[fn16([0, 0, 0]), fn16(arg12.end)]];
  if (arg12.type === "curve")
    return arg12.points
      .slice(1)
      .map((arg15, arg16) => [fn16(arg12.points[arg16]), fn16(arg15)])
      .concat(
        arg12.closed
          ? [[fn16(arg12.points.at(-1)), fn16(arg12.points[0])]]
          : [],
      );
  if (arg12.type !== "face") return [];
  let local16 = [arg12.polygon, ...(arg12.holes || [])],
    local17 = Math.abs(arg12.depth) > POINT_EPSILON ? [0, arg12.depth] : [0],
    local18 = [];
  for (let local19 of local16) {
    for (let local20 of local17)
      for (let local21 = 0; local21 < local19.length; local21++)
        local18.push([
          fn16([...local19[local21], local20]),
          fn16([...local19[(local21 + 1) % local19.length], local20]),
        ]);
    if (local17.length === 2) {
      for (let local22 of local19)
        local18.push([fn16([...local22, 0]), fn16([...local22, arg12.depth])]);
    }
  }
  return local18;
}
function fn5(arg17, arg18, arg19, arg20) {
  let local23 = modelTransforms_buildEntityTransformMatrix(
      arg17,
      arg18,
    ).invert(),
    local24 = arg19.clone().applyMatrix4(local23),
    local25 = arg20.clone().applyMatrix4(local23),
    local26 = arg17.depth || 0,
    local27 = Math.min(0, local26),
    local28 = Math.max(0, local26);
  if (
    Math.abs(local24.z - local25.z) > POINT_EPSILON ||
    local24.z < local27 - POINT_EPSILON ||
    local24.z > local28 + POINT_EPSILON
  )
    return null;
  let local29 = [arg17.polygon, ...(arg17.holes || [])],
    local30 = local25.x - local24.x,
    local31 = local25.y - local24.y,
    local32 = [0, 1],
    fn17 = (arg21, arg22) => {
      let local35 = false;
      for (
        let local36 = 0, local37 = arg22.length - 1;
        local36 < arg22.length;
        local37 = local36++
      ) {
        let local38 = arg22[local36],
          local39 = arg22[local37];
        local38[1] > arg21.y != local39[1] > arg21.y &&
          arg21.x <
            ((local39[0] - local38[0]) * (arg21.y - local38[1])) /
              (local39[1] - local38[1]) +
              local38[0] &&
          (local35 = !local35);
      }
      return local35;
    };
  for (let local40 of local29)
    for (let local41 = 0; local41 < local40.length; local41++) {
      let local42 = local40[local41],
        local43 = local40[(local41 + 1) % local40.length],
        local44 = local43[0] - local42[0],
        local45 = local43[1] - local42[1],
        local46 = local30 * local45 - local31 * local44;
      if (Math.abs(local46) < 1e-12) continue;
      let local47 = local42[0] - local24.x,
        local48 = local42[1] - local24.y,
        local49 = (local47 * local45 - local48 * local44) / local46,
        local50 = (local47 * local31 - local48 * local30) / local46;
      local49 >= -1e-8 &&
        local49 <= 1 + 1e-8 &&
        local50 >= -1e-8 &&
        local50 <= 1 + 1e-8 &&
        local32.push(Math.max(0, Math.min(1, local49)));
    }
  let local33 = [
      ...new Set(
        local32.map((arg23) => Math.round(arg23 * 100000000) / 100000000),
      ),
    ].sort((arg24, arg25) => arg24 - arg25),
    local34 = [];
  for (let local51 = 0; local51 < local33.length - 1; local51++) {
    let local52 = local33[local51],
      local53 = local33[local51 + 1],
      local54 = {
        x: local24.x + (local30 * (local52 + local53)) / 2,
        y: local24.y + (local31 * (local52 + local53)) / 2,
      };
    local53 - local52 > 1e-8 &&
      fn17(local54, local29[0]) &&
      !local29.slice(1).some((arg26) => fn17(local54, arg26)) &&
      local34.push({
        lo: local52,
        hi: local53,
        entity: arg17,
      });
  }
  return local34;
}
function fn6(arg27, arg28, arg29, arg30) {
  let local55 = arg28.clone().sub(arg27),
    local56 = arg30.clone().sub(arg29),
    local57 = arg27.clone().sub(arg29),
    local58 = local55.lengthSq(),
    local59 = local55.dot(local56),
    local60 = local56.lengthSq(),
    local61 = local55.dot(local57),
    local62 = local56.dot(local57),
    local63 = local58 * local60 - local59 * local59;
  if (
    local58 < POINT_EPSILON * POINT_EPSILON ||
    local60 < POINT_EPSILON * POINT_EPSILON ||
    Math.abs(local63) < 1e-12
  )
    return null;
  let local64 = (local59 * local62 - local60 * local61) / local63,
    local65 = (local58 * local62 - local59 * local61) / local63;
  return local64 < -0.000001 ||
    local64 > 1 + 0.000001 ||
    local65 < -0.000001 ||
    local65 > 1 + 0.000001
    ? null
    : fn1(arg27, local55, local64).distanceTo(fn1(arg29, local56, local65)) <
        POINT_EPSILON
      ? Math.max(0, Math.min(1, local64))
      : null;
}
var almostEqual = (arg31, arg32) => Math.abs(arg31 - arg32) < 0.00001,
  fn8 = (arg33) =>
    arg33
      .sort(
        (arg34, arg35) =>
          arg34.t - arg35.t ||
          +!!arg35.entity - +!!arg34.entity ||
          String(arg34.entity?.id || "").localeCompare(
            String(arg35.entity?.id || ""),
          ),
      )
      .filter(
        (arg36, arg37, arg38) =>
          !arg37 || !almostEqual(arg36.t, arg38[arg37 - 1].t),
      );
function createBatchDimensionsAlongBaseline(
  doc,
  startPoint,
  endPoint,
  {
    selectedIds: selectedIds_2 = [],
    editingGroup: editingGroup_2 = null,
    mode: mode_2 = "net",
  } = {},
) {
  if (!["net", "continuous"].includes(mode_2)) throw Error("未知批量尺寸模式");
  let local66 =
      startPoint instanceof THREE.Vector3
        ? startPoint.clone()
        : new THREE.Vector3(...startPoint),
    local67 =
      endPoint instanceof THREE.Vector3
        ? endPoint.clone()
        : new THREE.Vector3(...endPoint),
    local68 = local67.clone().sub(local66),
    local69 = local68.length();
  if (local69 < POINT_EPSILON) throw Error("批量尺寸基线两端不能重合");
  let local70 = new Set(selectedIds_2),
    local71 = doc.entities.filter(
      (arg45) =>
        !arg45.hidden &&
        (!editingGroup_2 || arg45.groupId === editingGroup_2) &&
        (!local70.size || local70.has(arg45.id)),
    ),
    local72 = [],
    local73 = [];
  for (let local77 of local71) {
    let local78 = null,
      local79 = false;
    if (
      local77.type === "component" &&
      doc.definitions[local77.componentId]?.kind === "profile"
    ) {
      let local80 = new THREE.Vector3(0, 0, 1)
        .applyQuaternion(new THREE.Quaternion(...local77.quaternion))
        .normalize();
      local79 = Math.abs(local80.dot(local68.clone().normalize())) > 0.9999;
      let local81 = doc.definitions[local77.componentId],
        local82 = local81.bounds || local81.meshData?.bounds;
      local82 &&
        (local78 = {
          min: [local82.min[0], local82.min[1], 0],
          max: [local82.max[0], local82.max[1], 1],
        });
    } else
      local77.type === "panel" &&
        (local78 = {
          min: [0, 0, 0],
          max: local77.size,
        });
    if (local78) {
      let local83 = fn3(local77, doc, local66, local67, local78);
      if (local83) {
        if (local79) {
          let local84 = geometryCore_O(
            local77,
            doc.definitions[local77.componentId],
          );
          for (let local85 of [local84.start, local84.end]) {
            let local86 =
              local85.clone().sub(local66).dot(local68) / local68.lengthSq();
            local86 >= -1e-8 &&
              local86 <= 1 + 1e-8 &&
              (almostEqual(local86, local83.lo) ||
                almostEqual(local86, local83.hi)) &&
              local73.push({
                t: Math.max(0, Math.min(1, local86)),
                entity: local77,
              });
          }
        } else local72.push(local83);
      }
      continue;
    }
    if (local77.type === "face") {
      let local87 = fn5(local77, doc, local66, local67);
      if (local87) {
        local72.push(...local87);
        continue;
      }
    }
    for (let [local88, local89] of fn4(local77, doc)) {
      let local90 = fn6(local66, local67, local88, local89);
      local90 !== null &&
        local73.push({
          t: local90,
          entity: local77,
        });
    }
  }
  local72.sort((arg46, arg47) => arg46.lo - arg47.lo || arg46.hi - arg47.hi);
  let local74 = [];
  for (let local91 of local72) {
    let local92 = local74.at(-1);
    local92 && local91.lo <= local92.hi + POINT_EPSILON / local69
      ? local91.hi > local92.hi &&
        ((local92.hi = local91.hi), (local92.endOwner = local91.entity))
      : local74.push({
          lo: local91.lo,
          hi: local91.hi,
          startOwner: local91.entity,
          endOwner: local91.entity,
        });
  }
  let local75 = fn8([
      {
        t: 0,
        entity: null,
      },
      {
        t: 1,
        entity: null,
      },
      ...local74.flatMap((arg48) => [
        {
          t: arg48.lo,
          entity: arg48.startOwner,
        },
        {
          t: arg48.hi,
          entity: arg48.endOwner,
        },
      ]),
      ...local73,
    ]),
    local76 = [];
  for (let local93 = 0; local93 < local75.length - 1; local93++) {
    let local94 = local75[local93],
      local95 = local75[local93 + 1],
      local96 = (local94.t + local95.t) / 2,
      local97 = local74.some(
        (arg49) =>
          local96 > arg49.lo - POINT_EPSILON / local69 &&
          local96 < arg49.hi + POINT_EPSILON / local69,
      );
    (local95.t - local94.t) * local69 < POINT_EPSILON ||
      (mode_2 === "net" && local97) ||
      local76.push({
        kind: mode_2 === "net" ? "net" : "continuous",
        value: (local95.t - local94.t) * local69,
        a: fn1(local66, local68, local94.t),
        b: fn1(local66, local68, local95.t),
        first: fn2(fn1(local66, local68, local94.t), local94.entity, doc),
        second: fn2(fn1(local66, local68, local95.t), local95.entity, doc),
      });
  }
  return {
    mode: mode_2,
    spans: local76,
    total: {
      kind: "total",
      value: local69,
      a: local66,
      b: local67,
      first: fn2(local66, local75[0]?.entity, doc),
      second: fn2(local67, local75.at(-1)?.entity, doc),
    },
    occupied: local74,
    unsupported: local71
      .filter(
        (arg50) =>
          arg50.type === "component" &&
          doc.definitions[arg50.componentId]?.kind !== "profile",
      )
      .map((arg51) => arg51.id),
  };
}
var fn9 = (arg52, arg53, arg54, arg55) =>
    new THREE.Vector3(...arg52.axes.u)
      .multiplyScalar(arg53)
      .addScaledVector(new THREE.Vector3(...arg52.axes.v), arg54)
      .addScaledVector(new THREE.Vector3(...arg52.axes.n), arg55),
  fn10 = (arg56, arg57) => [
    Math.min(...arg56.map((arg58) => arg58.dot(arg57))),
    Math.max(...arg56.map((arg59) => arg59.dot(arg57))),
  ],
  fn11 = (arg60, arg61) =>
    Math.min(arg60[1], arg61[1]) - Math.max(arg60[0], arg61[0]),
  fn12 = (arg62, arg63) => [
    ...geometryCore_P(arg62, arg63.definitions[arg62.componentId], 0),
    ...geometryCore_P(arg62, arg63.definitions[arg62.componentId], 1),
  ],
  fn13 = (arg64, arg65, arg66 = 0.15) => Math.abs(arg64 - arg65) <= arg66;
function fn14(
  arg67,
  {
    selectedIds: arg68 = [],
    visibleIds: arg69 = null,
    editingGroup: arg70 = null,
    cameraPosition: arg71 = null,
  } = {},
) {
  let local98 = arg67.entities.filter(
    (arg72) =>
      arg72.type === "component" &&
      !arg72.hidden &&
      (!arg70 || arg72.groupId === arg70) &&
      arg67.definitions[arg72.componentId]?.kind === "profile" &&
      Number.isFinite(arg72.length),
  );
  if (!local98.length) return null;
  let local99 = new Map(local98.map((arg73) => [arg73.id, arg73])),
    local100 = new Map(
      local98.map((arg74) => [
        arg74.id,
        new THREE.Box3().setFromPoints(fn12(arg74, arg67)),
      ]),
    ),
    local101 = arg68.filter((arg75) => local99.has(arg75)),
    local102 = arg69
      ? arg69.filter((arg76) => local99.has(arg76))
      : local98.map((arg77) => arg77.id),
    local103 = local101.length ? local101 : local102.slice(0, 1);
  if (!local103.length) return null;
  let local104 = new Set(local103),
    local105 = [...local103];
  for (let local125 = 0; local125 < local105.length; local125++)
    for (let local126 of local98) {
      if (local104.has(local126.id)) continue;
      local100
        .get(local105[local125])
        .clone()
        .expandByScalar(0.2)
        .intersectsBox(local100.get(local126.id)) &&
        (local104.add(local126.id), local105.push(local126.id));
    }
  let local106 = local98.filter((arg78) => local104.has(arg78.id)),
    local107 = local106.map((arg79) => arg79.id),
    local108 = geometryCore_Eb(arg67, {
      profileIds: local107,
      cameraPosition: arg71,
    });
  if (!local108.length) return null;
  let local109 = arg71 && new THREE.Vector3(...arg71),
    local110 = new THREE.Box3()
      .setFromPoints(local106.flatMap((arg80) => fn12(arg80, arg67)))
      .getCenter(new THREE.Vector3()),
    local111 = local109?.clone().sub(local110).normalize(),
    fn18 = (arg81) =>
      local111 ? local111.dot(new THREE.Vector3(...arg81.axes.n)) : 0,
    local112 = [...local108].sort(
      (arg82, arg83) =>
        fn18(arg83) - fn18(arg82) ||
        Math.abs(
          (local109?.dot(new THREE.Vector3(...arg82.axes.n)) ?? 0) -
            arg82.plane,
        ) -
          Math.abs(
            (local109?.dot(new THREE.Vector3(...arg83.axes.n)) ?? 0) -
              arg83.plane,
          ),
    )[0],
    local113 = new THREE.Vector3(...local112.axes.n),
    local114 = local108.filter(
      (arg84) =>
        new THREE.Vector3(...arg84.axes.n).dot(local113) > 0.999 &&
        fn13(arg84.plane, local112.plane),
    ),
    local115 = new THREE.Vector3(...local112.axes.u),
    local116 = new THREE.Vector3(...local112.axes.v),
    local117 = local106.flatMap((arg85) => fn12(arg85, arg67)),
    local118 = fn10(local117, local115),
    local119 = fn10(local117, local116),
    local120 = fn10(local117, local113),
    fn19 = (arg86, arg87) =>
      local106.find((arg88) =>
        fn12(arg88, arg67).some((arg89) => fn13(arg89.dot(arg86), arg87, 0.01)),
      ) || local106[0],
    local121 = [],
    fn20 = (arg90, arg91, arg92, arg93, arg94, arg95, arg96 = "") => {
      arg91.distanceTo(arg92) < POINT_EPSILON ||
        local121.push({
          kind: arg90,
          cellKey: arg96,
          endpoints: [fn2(arg91, arg93, arg67), fn2(arg92, arg94, arg67)],
          offset: arg95.toArray(),
        });
    };
  (fn20(
    "outer-u",
    fn9(local112, local118[0], local119[0], local120[1]),
    fn9(local112, local118[1], local119[0], local120[1]),
    fn19(local115, local118[0]),
    fn19(local115, local118[1]),
    local116.clone().multiplyScalar(-55),
  ),
    fn20(
      "outer-v",
      fn9(local112, local118[0], local119[0], local120[1]),
      fn9(local112, local118[0], local119[1], local120[1]),
      fn19(local116, local119[0]),
      fn19(local116, local119[1]),
      local115.clone().multiplyScalar(-55),
    ),
    fn20(
      "outer-n",
      fn9(local112, local118[0], local119[0], local120[0]),
      fn9(local112, local118[0], local119[0], local120[1]),
      fn19(local113, local120[0]),
      fn19(local113, local120[1]),
      local115.clone().multiplyScalar(-85),
    ));
  let local122 = {
      ...arg67,
      entities: local106,
    },
    local123 = new Set();
  for (let local127 of local114) {
    let local128 = new THREE.Vector3(...local127.axes.u),
      local129 = new THREE.Vector3(...local127.axes.v),
      local130 = new THREE.Vector3(...local127.axes.n),
      local131 = [
        local127.inner[0],
        local127.inner[2],
        local127.inner[1] - local127.inner[0],
        local127.inner[3] - local127.inner[2],
      ];
    if (
      local106.some(
        (arg97) =>
          !local127.profileIds.includes(arg97.id) &&
          (() => {
            let local140 = fn12(arg97, arg67),
              local141 = fn10(local140, local128),
              local142 = fn10(local140, local129),
              local143 = fn10(local140, local130);
            return (
              fn11(local141, [local127.inner[0], local127.inner[1]]) > 0.2 &&
              fn11(local142, [local127.inner[2], local127.inner[3]]) > 0.2 &&
              fn11(local143, [
                local127.normalCenter - 1,
                local127.normalCenter + 1,
              ]) > 0.1
            );
          })(),
      ) ||
      fn15(arg67, local127, local131) > 0.01
    )
      continue;
    let local132 = [...local127.inner, local127.plane]
      .map((arg98) => Math.round(arg98 * 100) / 100)
      .join("|");
    if (local123.has(local132)) continue;
    local123.add(local132);
    let local133 = (local127.inner[0] + local127.inner[1]) / 2,
      local134 = (local127.inner[2] + local127.inner[3]) / 2,
      local135 = local127.normalCenter,
      local136 = createBatchDimensionsAlongBaseline(
        local122,
        fn9(local127, local127.outer[0], local134, local135),
        fn9(local127, local127.outer[1], local134, local135),
      ),
      local137 = createBatchDimensionsAlongBaseline(
        local122,
        fn9(local127, local133, local127.outer[2], local135),
        fn9(local127, local133, local127.outer[3], local135),
      ),
      fn21 = (arg99, arg100, arg101, arg102) =>
        arg99.spans.find(
          (arg103) =>
            fn13(arg103.a.dot(arg100), arg101) &&
            fn13(arg103.b.dot(arg100), arg102),
        ),
      local138 = fn21(local136, local128, local127.inner[0], local127.inner[1]),
      local139 = fn21(local137, local129, local127.inner[2], local127.inner[3]);
    (local138 &&
      fn20(
        "net-u",
        local138.a,
        local138.b,
        local99.get(local138.first.ref?.entityId),
        local99.get(local138.second.ref?.entityId),
        local129
          .clone()
          .multiplyScalar(-local131[3] / 4)
          .addScaledVector(local130, 20),
        local132,
      ),
      local139 &&
        fn20(
          "net-v",
          local139.a,
          local139.b,
          local99.get(local139.first.ref?.entityId),
          local99.get(local139.second.ref?.entityId),
          local128
            .clone()
            .multiplyScalar(-local131[2] / 4)
            .addScaledVector(local130, 20),
          local132,
        ));
  }
  let local124 = local113
    .toArray()
    .map((arg104) => Math.round(Math.abs(arg104) * 1000))
    .join(",");
  return {
    scopeKey: local107.slice().sort().join("|") + "|" + local124,
    profileIds: local107,
    dimensions: local121,
  };
}
function collectAutoDimensionGroups(doc_2, options = {}) {
  let local144 = options.selectedIds?.length
      ? options.selectedIds
      : options.visibleIds || doc_2.entities.map((arg107) => arg107.id),
    local145 = new Set(
      local144.filter((arg108) => {
        let local147 = doc_2.entities.find((arg109) => arg109.id === arg108);
        return (
          local147?.type === "component" &&
          !local147.hidden &&
          doc_2.definitions[local147.componentId]?.kind === "profile"
        );
      }),
    ),
    local146 = [];
  for (; local145.size;) {
    let local148 = local145.values().next().value,
      local149 = fn14(doc_2, {
        ...options,
        selectedIds: [local148],
      });
    if ((local145.delete(local148), !!local149)) {
      for (let local150 of local149.profileIds) local145.delete(local150);
      local149.dimensions.length && local146.push(local149);
    }
  }
  return local146;
}
function fn15(arg110, arg111, arg112) {
  let local151 = new THREE.Vector3(...arg111.axes.u),
    local152 = new THREE.Vector3(...arg111.axes.v),
    local153 = new THREE.Vector3(...arg111.axes.n),
    fn22 = (arg113) => [arg113.dot(local151), arg113.dot(local152)],
    fn23 = (arg114) => arg114.dot(local153),
    [local154, local155, local156, local157] = arg112,
    local158 = arg111.profileIds
      .map((arg115) => arg110.entities.find((arg116) => arg116.id === arg115))
      .filter(Boolean),
    local159 = local158.flatMap((arg117) => fn12(arg117, arg110)),
    local160 = fn10(local159, local153),
    fn24 = (arg118) =>
      fn11(arg118, [local160[0] - 10, local160[1] + 10]) > -0.01;
  for (let local161 of arg110.entities) {
    if (local161.hidden) continue;
    if (local161.type === "face" || local161.type === "panel") {
      let local164 = modelTransforms_buildEntityTransformMatrix(
          local161,
          arg110,
        ),
        local165 = new THREE.Vector3(0, 0, 1).transformDirection(local164);
      if (Math.abs(local165.dot(local153)) < 0.999) continue;
      let local166 =
          local161.type === "panel"
            ? [
                [0, 0],
                [local161.size[0], 0],
                [local161.size[0], local161.size[1]],
                [0, local161.size[1]],
              ]
            : local161.polygon,
        local167 = local161.type === "face" ? local161.holes || [] : [],
        local168 =
          local161.type === "panel" ? local161.size[2] : local161.depth;
      if (!local166?.length || !Number.isFinite(local168)) continue;
      let fn25 = (arg119, arg120 = 0) =>
          new THREE.Vector3(arg119[0], arg119[1], arg120).applyMatrix4(
            local164,
          ),
        local169 = local166.map((arg121) => fn25(arg121)),
        local170 = fn10(
          [...local169, ...local166.map((arg122) => fn25(arg122, local168))],
          local153,
        );
      if (
        fn24(local170) &&
        materialCatalog_b(
          {
            polygon: local169.map(fn22),
            holes: local167.map((arg123) =>
              arg123.map((arg124) => fn22(fn25(arg124))),
            ),
          },
          [local154, local155, local156, local157],
        ) > 0.01
      )
        return true;
      continue;
    }
    let local162 = arg110.definitions[local161.componentId];
    if (local161.type !== "component" || !local162?.meshData?.parts?.length)
      continue;
    let local163 = modelTransforms_buildEntityTransformMatrix(local161, arg110);
    for (let local171 of local162.meshData.parts) {
      if (
        !["acrylic", "marine-plywood"].includes(local171.material) &&
        !local171.productionBoard
      )
        continue;
      let local172 = local171.positions,
        local173 = local171.indices;
      if (!(!local172?.length || !local173?.length))
        for (let local174 = 0; local174 < local173.length; local174 += 3) {
          let local175 = local173
              .slice(local174, local174 + 3)
              .map((arg125) =>
                new THREE.Vector3(
                  ...local172.slice(arg125 * 3, arg125 * 3 + 3),
                ).applyMatrix4(local163),
              ),
            local176 = local175[1]
              .clone()
              .sub(local175[0])
              .cross(local175[2].clone().sub(local175[0]))
              .normalize();
          if (
            !(
              Math.abs(local176.dot(local153)) < 0.999 ||
              !fn24(fn10(local175, local153))
            ) &&
            materialCatalog_b(
              {
                polygon: local175.map(fn22),
                holes: [],
              },
              [local154, local155, local156, local157],
            ) > 0.01
          )
            return true;
        }
    }
  }
  return false;
}
export { createBatchDimensionsAlongBaseline, collectAutoDimensionGroups };
