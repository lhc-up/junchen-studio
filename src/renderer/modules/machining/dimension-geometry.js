// 模块：dimension-geometry
// 职责：尺寸标注端点投影与局部坐标几何
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  O as geometryCore_O,
  P as geometryCore_P,
  u as geometryCore_u,
} from "../geometry/geometry-core.js";
import { formatMillimeterValue as numberValidation_formatMillimeterValue } from "../core/number-validation.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "../geometry/model-transforms.js";
import * as THREE from "three";
import * as THREE_2 from "three";
var value1 = 0.01,
  fn1 = (arg1, arg2) => arg1.clone().sub(arg2.start).dot(arg2.axis),
  fn2 = (arg3, arg4) => arg3.definitions[arg4.componentId],
  fn3 = (arg5, arg6) =>
    arg6 &&
    !arg6.hidden &&
    fn2(arg5, arg6)?.kind === "profile" &&
    Number.isFinite(arg6.length),
  fn4 = (arg7, arg8, arg9) => {
    let local1 = arg8.bounds || arg8.meshData.bounds;
    return arg9.start
      .clone()
      .add(
        new THREE_2.Vector3(
          (local1.min[0] + local1.max[0]) / 2,
          (local1.min[1] + local1.max[1]) / 2,
          0,
        ).applyQuaternion(arg9.q),
      );
  },
  fn5 = (arg10, arg11, arg12) => {
    let local2 = geometryCore_O(arg10, arg11),
      local3 = fn4(arg10, arg11, local2);
    return Math.max(
      ...geometryCore_P(arg10, arg11, 0).map((arg13) =>
        Math.abs(arg13.sub(local3).dot(arg12)),
      ),
    );
  };
function fn6(arg14, arg15, arg16, arg17, arg18) {
  let local4 = geometryCore_u(arg14, arg15, arg17, arg18, arg16, 5);
  if (local4?.state !== "valid") return null;
  let local5 = geometryCore_O(arg14, arg15),
    local6 = geometryCore_O(arg17, arg18);
  if (Math.abs(local5.axis.dot(local6.axis)) > 0.1) return null;
  let local7 = geometryCore_P(arg14, arg15, arg16).map((arg19) =>
      fn1(arg19, local6),
    ),
    local8 = Math.max(0, Math.min(...local7)),
    local9 = Math.min(arg17.length, Math.max(...local7));
  return local9 - local8 < value1
    ? null
    : {
        min: local8,
        max: local9,
        contact: local4,
      };
}
function fn7(arg20, arg21, arg22, arg23) {
  return [0, 1]
    .map((arg24) => fn6(arg20, arg21, arg24, arg22, arg23))
    .filter(Boolean);
}
function fn8(arg25, arg26, arg27, arg28, arg29 = null) {
  let local10 = arg27
    .flatMap((arg30) =>
      arg30.id === arg25.id
        ? []
        : fn7(arg30, fn2(arg28, arg30), arg25, arg26).map((arg31) => ({
            ...arg31,
            sourceId: arg30.id,
          })),
    )
    .sort((arg32, arg33) => arg32.min - arg33.min);
  if (!local10.length) return [];
  let local11 = [];
  for (let local16 of local10) {
    let local17 = local11.at(-1);
    local17 && local16.min <= local17.max + value1
      ? ((local17.max = Math.max(local17.max, local16.max)),
        local17.sourceIds.add(local16.sourceId))
      : local11.push({
          min: local16.min,
          max: local16.max,
          sourceIds: new Set([local16.sourceId]),
        });
  }
  let local12 = geometryCore_O(arg25, arg26),
    local13 = fn4(arg25, arg26, local12),
    local14 = [],
    local15 = 0;
  for (let [local18, local19] of [
    ...local11,
    {
      min: arg25.length,
      max: arg25.length,
      sourceIds: new Set(),
    },
  ].entries()) {
    let local20 = local19.min;
    if (local20 - local15 > value1) {
      let local21 =
        arg29 &&
        (local19.sourceIds.has(arg29) ||
          local11[local18 - 1]?.sourceIds.has(arg29));
      local14.push({
        kind: "net-segment",
        value: local20 - local15,
        a: local13.clone().addScaledVector(local12.axis, local15),
        b: local13.clone().addScaledVector(local12.axis, local20),
        hostId: arg25.id,
        active: !!local21,
      });
    }
    local15 = Math.max(local15, local19.max);
  }
  return local14;
}
function fn9(arg34, arg35, arg36, arg37, arg38) {
  let local22 = geometryCore_O(arg34, arg35),
    local23 = fn4(arg34, arg35, local22),
    local24 = [],
    local25 = new THREE_2.Vector3(1, 0, 0).applyQuaternion(local22.q),
    local26 = new THREE_2.Vector3(0, 1, 0).applyQuaternion(local22.q);
  for (let local28 of arg36) {
    if (local28.id === arg34.id || !fn3(arg37, local28)) continue;
    let local29 = fn2(arg37, local28),
      local30 = geometryCore_O(local28, local29);
    if (Math.abs(local22.axis.dot(local30.axis)) < 0.9999) continue;
    let local31 = fn4(local28, local29, local30),
      local32 = fn1(local31, local22),
      local33 = fn1(
        local31.clone().addScaledVector(local30.axis, local28.length),
        local22,
      ),
      local34 = Math.max(0, Math.min(local32, local33)),
      local35 = Math.min(arg34.length, Math.max(local32, local33));
    if (local35 - local34 < value1) continue;
    let local36 = local31.sub(local23);
    local36.addScaledVector(local22.axis, -local36.dot(local22.axis));
    let local37 = local36.length();
    if (local37 < value1) continue;
    let local38 = local36.multiplyScalar(1 / local37);
    if (arg38 && Math.abs(local38.dot(arg38)) < 0.9999) continue;
    let local39 = new THREE_2.Vector3(1, 0, 0).applyQuaternion(local30.q),
      local40 = new THREE_2.Vector3(0, 1, 0).applyQuaternion(local30.q);
    if (
      Math.max(Math.abs(local38.dot(local25)), Math.abs(local38.dot(local26))) <
        0.9999 ||
      Math.max(Math.abs(local38.dot(local39)), Math.abs(local38.dot(local40))) <
        0.9999
    )
      continue;
    let local41 = fn5(arg34, arg35, local38),
      local42 = fn5(local28, local29, local38),
      local43 = local37 - local41 - local42;
    if (local43 <= value1) continue;
    let local44 = (local34 + local35) / 2,
      local45 = local23
        .clone()
        .addScaledVector(local22.axis, local44)
        .addScaledVector(local38, local41),
      local46 = local45.clone().addScaledVector(local38, local43),
      local47 = local38.dot(local25),
      local48 = local38.dot(local26),
      local49 =
        Math.abs(local47) > Math.abs(local48)
          ? local47 > 0
            ? "+X"
            : "-X"
          : local48 > 0
            ? "+Y"
            : "-Y";
    local24.push({
      kind: "net-clearance",
      value: local43,
      a: local45,
      b: local46,
      hostId: arg34.id,
      otherId: local28.id,
      directionKey: local49,
    });
  }
  let local27 = new Map();
  for (let local50 of local24.sort((arg39, arg40) => arg39.value - arg40.value))
    local27.has(local50.directionKey) ||
      local27.set(local50.directionKey, local50);
  return [...local27.values()];
}
function fn10(arg41, arg42, arg43, arg44) {
  let local51 = arg42?.shaftGuardSpec;
  if (!local51 || !["shf", "sk"].includes(local51.kind)) return null;
  let local52 = new THREE_2.Vector3(...arg41.position),
    local53 = null;
  for (let local54 of arg43) {
    let local55 = fn2(arg44, local54),
      local56 = geometryCore_O(local54, local55),
      local57 = fn4(local54, local55, local56),
      local58 = local52.clone().sub(local57).dot(local56.axis);
    if (local58 < -value1 || local58 > local54.length + value1) continue;
    let local59 = local57.clone().addScaledVector(local56.axis, local58),
      local60 = local52.distanceTo(local59),
      local61 = local55.bounds || local55.meshData.bounds,
      local62 =
        Math.max(
          Math.abs(local61.max[0] - local61.min[0]),
          Math.abs(local61.max[1] - local61.min[1]),
        ) /
          2 +
        (local51.kind === "sk" ? local51.centerHeight || 35 : 5) +
        8;
    local60 <= local62 &&
      (!local53 || local60 < local53.perpDist) &&
      (local53 = {
        host: local54,
        hostDef: local55,
        frame: local56,
        center: local57,
        station: local58,
        perpDist: local60,
      });
  }
  return local53;
}
function fn11(arg45, arg46, arg47, arg48) {
  let local63 = fn10(arg45, arg46, arg47, arg48);
  if (!local63) return [];
  let { host: local64, frame: local65, center: local66 } = local63,
    local67 = [Math.max(0, Math.min(local64.length, local63.station))];
  for (let local71 of arg48.entities) {
    if (local71.hidden || local71.id === arg45.id) continue;
    let local72 = fn2(arg48, local71),
      local73 = local72?.shaftGuardSpec?.kind;
    if (local73 !== "shf" && local73 !== "sk") continue;
    let local74 = fn10(local71, local72, arg47, arg48);
    local74?.host.id === local64.id &&
      local67.push(Math.max(0, Math.min(local64.length, local74.station)));
  }
  let local68 = [0, ...local67, local64.length].sort(
      (arg49, arg50) => arg49 - arg50,
    ),
    local69 = [];
  for (let local75 of local68)
    (!local69.length || local75 - local69[local69.length - 1] > 0.5) &&
      local69.push(local75);
  let local70 = [];
  for (let local76 = 0; local76 < local69.length - 1; local76++) {
    let local77 = local69[local76],
      local78 = local69[local76 + 1];
    local78 - local77 > value1 &&
      local70.push({
        kind: "net-segment",
        value: local78 - local77,
        a: local66.clone().addScaledVector(local65.axis, local77),
        b: local66.clone().addScaledVector(local65.axis, local78),
        hostId: local64.id,
        active: true,
      });
  }
  return local70;
}
function export_a(
  arg51,
  {
    selectedIds: arg52 = [],
    preview: arg53 = null,
    liveEntities: arg54 = [],
    limit: arg55 = 7,
  } = {},
) {
  let local79 = new Map(arg54.map((arg56) => [arg56.id, arg56])),
    local80 = arg51.entities
      .filter((arg57) => fn3(arg51, arg57))
      .map((arg58) => local79.get(arg58.id) || arg58);
  if (!arg53 && arg52.length >= 1) {
    let local88 = arg52
      .map((arg59) => {
        let local89 = arg51.entities.find((arg60) => arg60.id === arg59);
        return local89 ? local79.get(local89.id) || local89 : null;
      })
      .filter((arg61) => arg61 && !arg61.hidden);
    if (local88.length === 1) {
      let local90 = local88[0],
        local91 = fn2(arg51, local90);
      if (local91?.shaftGuardSpec?.kind === "shaft") {
        let local92 = new THREE_2.Quaternion(...local90.quaternion).normalize(),
          local93 = new THREE_2.Vector3(...local90.position),
          local94 = new THREE_2.Vector3(0, 0, 1).applyQuaternion(local92),
          local95 = local91.shaftGuardSpec.lengthMm;
        return [
          {
            kind: "full-length",
            value: local95,
            a: local93,
            b: local93.clone().addScaledVector(local94, local95),
            hostId: local90.id,
          },
        ];
      }
      if (
        local91?.shaftGuardSpec?.kind === "shf" ||
        local91?.shaftGuardSpec?.kind === "sk"
      )
        return fn11(local90, local91, local80, arg51);
    } else {
      if (
        local88.length > 1 &&
        local88.every((arg62) => fn2(arg51, arg62)?.shaftGuardSpec)
      ) {
        let local96 = local88.filter((arg63) => {
          let local97 = fn2(arg51, arg63)?.shaftGuardSpec?.kind;
          return local97 === "shf" || local97 === "sk";
        });
        if (local96.length) {
          let local98 = [],
            local99 = new Set();
          for (let local100 of local96) {
            let local101 = fn11(local100, fn2(arg51, local100), local80, arg51);
            local101.length &&
              !local99.has(local101[0].hostId) &&
              (local99.add(local101[0].hostId), local98.push(...local101));
          }
          if (local98.length) return local98.slice(0, arg55);
        }
      }
    }
  }
  let local81 =
    arg53 && fn3(arg51, arg53)
      ? arg53
      : arg52.length === 1
        ? local80.find((arg64) => arg64.id === arg52[0])
        : null;
  if (!local81) return [];
  let local82 = fn2(arg51, local81),
    local83 = geometryCore_O(local81, local82),
    local84 = fn4(local81, local82, local83),
    local85 = [];
  local81.id !== "preview-hover" &&
    local85.push({
      kind: "full-length",
      value: local81.length,
      a: local84,
      b: local84.clone().addScaledVector(local83.axis, local81.length),
      hostId: local81.id,
    });
  let local86 = [];
  if (arg53)
    for (let local102 of local80) {
      if (local102.id === local81.id) continue;
      let local103 = fn2(arg51, local102);
      fn7(local81, local82, local102, local103).length &&
        local86.push(local102);
    }
  else local86.push(local81);
  for (let local104 of local86) {
    let local105 = fn2(arg51, local104);
    (local85.push(
      ...fn8(
        local104,
        local105,
        arg53 ? [...local80, local81] : local80,
        arg51,
        arg53 ? local81.id : null,
      ),
    ),
      local85.push(
        ...fn9(local104, local105, local80, arg51, arg53 ? local83.axis : null),
      ));
  }
  let fn22 = (arg65) =>
      arg65.kind === "full-length"
        ? 0
        : arg65.kind === "net-clearance"
          ? 1
          : arg65.active
            ? 2
            : 3,
    local87 = new Set();
  return local85
    .filter((arg66) => {
      let local106 = [arg66.a, arg66.b]
          .map((arg67) =>
            arg67
              .toArray()
              .map((arg68) => Math.round(arg68 * 100) / 100)
              .join(","),
          )
          .sort(),
        local107 = arg66.kind + ":" + local106.join("|");
      return local87.has(local107) ? false : (local87.add(local107), true);
    })
    .sort((arg69, arg70) => fn22(arg69) - fn22(arg70))
    .slice(0, arg55);
}
function fn12(arg71, arg72) {
  let local108 = Number.isFinite(arg71.deltaY)
      ? arg71.deltaY
      : Number.isFinite(arg71.wheelDelta)
        ? -arg71.wheelDelta
        : 0,
    local109 = arg71.deltaMode === 1 ? 32 : arg71.deltaMode === 2 ? arg72 : 1;
  return local108 * local109;
}
var export_b = class {
    constructor(arg73, arg74, arg75) {
      ((this.input = arg73),
        (this.el = arg74),
        (this.navigation = arg75),
        (this.active = null),
        (this.pointer = {
          x: 0,
          y: 0,
        }),
        this.bind());
    }
    ["coords"](arg76) {
      let local110 = this.el.getBoundingClientRect();
      return {
        x: arg76.clientX - local110.left,
        y: arg76.clientY - local110.top,
      };
    }
    ["bind"]() {
      (this.el.addEventListener("pointerdown", (arg77) =>
        this.pointerDown(arg77),
      ),
        this.el.addEventListener("pointermove", (arg78) =>
          this.pointerMove(arg78),
        ),
        this.el.addEventListener("pointerup", (arg79) => this.pointerUp(arg79)),
        this.el.addEventListener("pointercancel", (arg80) =>
          this.abort(arg80, "pointercancel"),
        ),
        this.el.addEventListener("lostpointercapture", (arg81) =>
          this.lost(arg81),
        ),
        this.el.addEventListener(
          "wheel",
          (arg82) => {
            (arg82.preventDefault(), arg82.stopPropagation());
            let local111 = this.coords(arg82),
              local112 = fn12(arg82, this.el.clientHeight);
            local112 && this.navigation.zoom(local111.x, local111.y, local112);
          },
          {
            passive: false,
          },
        ));
    }
    ["navigationMode"](arg83) {
      return arg83.button === 1
        ? arg83.shiftKey
          ? "pan"
          : "orbit"
        : arg83.button === 0 && this.input.navigationMode
          ? this.input.navigationMode
          : null;
    }
    ["pointerDown"](arg84) {
      let local113 = this.coords(arg84);
      ((this.pointer = local113), (this.input.pointer = local113));
      let local114 = this.navigationMode(arg84);
      if (local114) {
        (arg84.preventDefault(),
          (this.active = {
            kind: "navigation",
            pointerId: arg84.pointerId,
            button: arg84.button,
            mode: local114,
          }),
          this.el.setPointerCapture?.(arg84.pointerId),
          this.input.navigationStart(local114, local113, arg84),
          this.navigation.begin(local114, local113.x, local113.y));
        return;
      }
      arg84.button === 0 &&
        ((this.active = {
          kind: "tool",
          pointerId: arg84.pointerId,
          button: 0,
        }),
        this.el.setPointerCapture?.(arg84.pointerId),
        this.input.toolDown(local113, arg84));
    }
    ["pointerMove"](arg85) {
      let local115 = this.coords(arg85);
      if (
        ((this.pointer = local115),
        (this.input.pointer = local115),
        this.active?.pointerId === arg85.pointerId)
      ) {
        if (this.active.kind === "navigation") {
          let local116 =
            this.active.button === 1
              ? arg85.shiftKey
                ? "pan"
                : "orbit"
              : this.active.mode;
          local116 !== this.active.mode
            ? ((this.active.mode = local116),
              this.navigation.rebase(local116, local115.x, local115.y),
              this.input.navigationChanged(local116))
            : this.navigation.move(local115.x, local115.y);
          return;
        }
        this.input.toolMove(local115, arg85);
        return;
      }
      this.input.hoverMove(local115, arg85);
    }
    ["pointerUp"](arg86) {
      if (this.active?.pointerId !== arg86.pointerId) return;
      let local117 = this.coords(arg86);
      ((this.pointer = local117), (this.input.pointer = local117));
      let local118 = this.active;
      ((this.active = null),
        local118.kind === "navigation"
          ? (this.navigation.end(), this.input.navigationEnd(local117, arg86))
          : this.input.toolUp(local117, arg86),
        this.release(arg86.pointerId));
    }
    ["modifierChanged"](arg87) {
      if (this.active?.kind !== "navigation" || this.active.button !== 1)
        return;
      let local119 = this.pointer,
        local120 = arg87.shiftKey ? "pan" : "orbit";
      local120 !== this.active.mode &&
        ((this.active.mode = local120),
        this.navigation.rebase(local120, local119.x, local119.y),
        this.input.navigationChanged(local120));
    }
    ["abort"](arg88, arg89 = "cancel") {
      if (
        !this.active ||
        (arg88.pointerId !== void 0 &&
          this.active.pointerId !== arg88.pointerId)
      )
        return;
      let local121 = this.active;
      ((this.active = null),
        this.navigation.end(),
        this.input.gestureAborted(local121.kind, arg89),
        this.release(local121.pointerId));
    }
    ["lost"](arg90) {
      this.active?.pointerId === arg90.pointerId &&
        (this.active.captureLost = true);
    }
    ["release"](arg91) {
      this.el.hasPointerCapture?.(arg91) &&
        this.el.releasePointerCapture(arg91);
    }
  },
  value2 = "http://www.w3.org/2000/svg",
  fn13 = (arg92) =>
    Array.isArray(arg92) && arg92.length === 3 && arg92.every(Number.isFinite),
  value3 = 3,
  value4 = 4,
  value5 = 4,
  value6 = 10,
  value7 = 5,
  value8 = 40;
function fn14(arg93, arg94) {
  return modelTransforms_buildEntityTransformMatrix(arg93, arg94);
}
function export_c(arg95, arg96, arg97) {
  return arg97.clone().applyMatrix4(fn14(arg95, arg96).invert());
}
function fn15(arg98, arg99, arg100) {
  return arg100.clone().applyMatrix4(fn14(arg98, arg99));
}
function export_d(arg101, arg102) {
  let local122 = arg102?.point?.clone();
  if (!local122 || ![local122.x, local122.y, local122.z].every(Number.isFinite))
    throw Error("尺寸端点无效");
  let local123 =
      arg102.id &&
      arg101.app.doc.state.entities.find((arg103) => arg103.id === arg102.id),
    local124 = {
      point: local122.toArray(),
      label: String(arg102.label || "点"),
      kind: String(arg102.kind || "point"),
    };
  return (
    local123 &&
      (local124.ref = {
        entityId: local123.id,
        end: Number.isInteger(arg102.end) ? arg102.end : void 0,
        corner: Number.isInteger(arg102.corner) ? arg102.corner : void 0,
        local: export_c(local123, arg101.app.doc.state, local122).toArray(),
      }),
    local124
  );
}
function export_e(arg104, arg105) {
  if (!arg104 || !fn13(arg104.point))
    return {
      point: new THREE.Vector3(),
      broken: true,
      reason: "端点数据无效",
    };
  let local125 = new THREE.Vector3(...arg104.point),
    local126 = arg104.ref?.entityId;
  if (!local126)
    return {
      point: local125,
      broken: false,
      fallback: true,
    };
  let local127 = arg105.entities.find((arg106) => arg106.id === local126);
  return local127
    ? local127.hidden
      ? {
          point: local125,
          broken: true,
          hidden: true,
          reason: "引用对象已隐藏",
        }
      : fn13(arg104.ref.local)
        ? {
            point: fn15(
              local127,
              arg105,
              new THREE.Vector3(...arg104.ref.local),
            ),
            broken: false,
          }
        : {
            point: local125,
            broken: true,
            reason: "引用端点无效",
          }
    : {
        point: local125,
        broken: true,
        reason: "引用对象已删除",
      };
}
function export_f(arg107, arg108) {
  let [local128, local129] = (arg107.endpoints || []).map((arg109) =>
    export_e(arg109, arg108),
  );
  return {
    a: local128,
    b: local129,
    distance: local128.point.distanceTo(local129.point),
    broken: local128.broken || local129.broken,
    hidden: !!(local128.hidden || local129.hidden),
  };
}
function export_g(arg110, arg111) {
  return !arg111 || arg111.size === 0
    ? arg110
    : arg110.filter(
        (arg112) =>
          !(
            arg112.type === "dimension" &&
            (arg112.endpoints || []).some(
              (arg113) => arg113.ref && arg111.has(arg113.ref.entityId),
            )
          ),
      );
}
var value9 = [
  new THREE.Vector3(1, 0, 0),
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(0, 0, 1),
];
function fn16(arg114, arg115, arg116) {
  let local130 = arg115.clone().sub(arg114).normalize(),
    local131 = value9
      .map((arg117, arg118) => ({
        index: arg118,
        value: Math.abs(arg116.getComponent(arg118)),
        parallel: Math.abs(local130.dot(arg117)),
      }))
      .filter((arg119) => arg119.parallel < 0.999)
      .sort(
        (arg120, arg121) =>
          arg121.value - arg120.value || arg120.parallel - arg121.parallel,
      )[0];
  return !local131 || local131.value < 1e-9
    ? value9[local131?.index ?? 2].clone().multiplyScalar(arg116.length())
    : value9[local131.index]
        .clone()
        .multiplyScalar(arg116.getComponent(local131.index));
}
function fn17(arg122, arg123, arg124, arg125) {
  arg124.updateMatrixWorld();
  let local132 = arg122.clone().lerp(arg123, 0.5),
    local133 = local132.clone().project(arg124),
    local134 = arg123.clone().project(arg124),
    fn23 = (arg126) =>
      new THREE.Vector2(arg126.x * (arg124.aspect || 1), arg126.y),
    local135 = fn23(local134).sub(fn23(local133)),
    local136 = arg125
      ? new THREE.Vector2(arg125.x, arg125.y).sub(fn23(local133))
      : null;
  return value9
    .map((arg127, arg128) => {
      let local137 = fn23(local132.clone().add(arg127).project(arg124)).sub(
          fn23(local133),
        ),
        local138 =
          local137.lengthSq() > 1e-12 &&
          Math.abs(arg127.dot(arg123.clone().sub(arg122).normalize())) < 0.999
            ? Math.abs(
                local136
                  ? local137.clone().normalize().dot(local136)
                  : local137.clone().normalize().cross(local135),
              )
            : -1;
      return {
        index: arg128,
        projection: local137,
        score: local138,
      };
    })
    .sort((arg129, arg130) => arg130.score - arg129.score)[0];
}
function export_h(arg131, arg132, arg133, arg134 = value8) {
  if (!arg133?.isCamera || arg132.distanceToSquared(arg131) < 1e-9)
    return (
      value9
        .find(
          (arg135) =>
            Math.abs(arg135.dot(arg132.clone().sub(arg131).normalize())) <
            0.999,
        )
        ?.clone()
        .multiplyScalar(arg134) || new THREE.Vector3(0, 0, arg134)
    );
  let local139 = fn17(arg131, arg132, arg133),
    local140 = value9[local139.index].clone(),
    local141 = local140.dot(arg133.position.clone().sub(arg131));
  return (
    (local141 < 0 ||
      (Math.abs(local141) < 1e-9 && local139.projection.y < 0)) &&
      local140.negate(),
    local140.multiplyScalar(arg134)
  );
}
function export_i(arg136, arg137, arg138, arg139, arg140, arg141) {
  if (!arg138?.isCamera || !arg140 || !arg141)
    return export_h(arg136, arg137, arg138);
  let local142 = new THREE.Vector2(
    (arg139.x / arg140) * 2 - 1,
    1 - (arg139.y / arg141) * 2,
  );
  local142.x *= arg138.aspect || 1;
  let local143 = fn17(arg136, arg137, arg138, local142);
  if (local143.score < 0) return export_h(arg136, arg137, arg138);
  let local144 = new THREE.Raycaster();
  local144.setFromCamera(
    new THREE.Vector2((arg139.x / arg140) * 2 - 1, 1 - (arg139.y / arg141) * 2),
    arg138,
  );
  let local145 = value9[local143.index],
    local146 = arg136.clone().lerp(arg137, 0.5),
    local147 = local146.sub(local144.ray.origin),
    local148 = local145.dot(local144.ray.direction),
    local149 = 1 - local148 * local148;
  if (local149 < 0.000001) return export_h(arg136, arg137, arg138);
  let local150 =
    (local148 * local144.ray.direction.dot(local147) - local145.dot(local147)) /
    local149;
  return local145.clone().multiplyScalar(local150);
}
function fn18(arg142, arg143, arg144, arg145, arg146, arg147, arg148, arg149) {
  let local151 = fn16(arg142, arg143, arg144),
    local152 =
      value9.find((arg150) => Math.abs(local151.dot(arg150)) > 1e-9) ||
      value9.find(
        (arg151) =>
          Math.abs(arg151.dot(arg143.clone().sub(arg142).normalize())) < 0.999,
      );
  if (!local152 || !arg148 || !arg149) return local151;
  let local153 = arg142.clone().lerp(arg143, 0.5),
    fn24 = (arg152) => {
      let local156 = new THREE.Raycaster();
      local156.setFromCamera(
        new THREE.Vector2(
          (arg152.x / arg148) * 2 - 1,
          1 - (arg152.y / arg149) * 2,
        ),
        arg145,
      );
      let local157 = local153.clone().sub(local156.ray.origin),
        local158 = local152.dot(local156.ray.direction),
        local159 = 1 - local158 * local158;
      return local159 < 0.000001
        ? null
        : (local158 * local156.ray.direction.dot(local157) -
            local152.dot(local157)) /
            local159;
    },
    local154 = fn24(arg146),
    local155 = fn24(arg147);
  return local154 === null || local155 === null
    ? local151
    : local151.addScaledVector(local152, local155 - local154);
}
function fn19(arg153, arg154 = {}) {
  let local160 = document.createElementNS(value2, arg153);
  for (let [local161, local162] of Object.entries(arg154))
    local160.setAttribute(local161, String(local162));
  return local160;
}
function fn20(arg155, arg156, arg157) {
  (arg155.setAttribute("x1", arg156.x),
    arg155.setAttribute("y1", arg156.y),
    arg155.setAttribute("x2", arg157.x),
    arg155.setAttribute("y2", arg157.y));
}
function fn21(arg158, arg159, arg160) {
  let local163 = arg159.x - arg158.x,
    local164 = arg159.y - arg158.y,
    local165 = Math.hypot(local163, local164);
  return local165 < 0.000001
    ? arg160
    : {
        x: local163 / local165,
        y: local164 / local165,
      };
}
var export_j = class {
  constructor(arg161) {
    ((this.view = arg161),
      (this.nodes = new Map()),
      (this.preview = null),
      (this.pastePreview = []),
      (this.batchPreview = []),
      (this.svg = fn19("svg", {
        id: "dimension-overlay",
        "aria-hidden": "true",
      })),
      arg161.el.append(this.svg),
      (this.drag = null),
      this.bindEditing(),
      (this.autoNodes = []),
      (this.autoSpecs = []),
      (this.snapFeedback = null),
      (this.snapNodes = []),
      (this.tapePreview = null),
      (this.tapeNode = fn19("g", {
        class: "tape-measure",
        "data-tape-measure": "",
      })),
      (this.tapeLine = fn19("line")),
      (this.tapeBackground = fn19("rect", {
        rx: 5,
      })),
      (this.tapeText = fn19("text", {
        "text-anchor": "middle",
        "dominant-baseline": "central",
      })),
      (this.tapeEnds = [
        fn19("circle", {
          r: 5,
        }),
        fn19("circle", {
          r: 5,
        }),
      ]),
      this.tapeNode.append(
        this.tapeLine,
        this.tapeBackground,
        this.tapeText,
        ...this.tapeEnds,
      ),
      this.svg.append(this.tapeNode));
  }
  ["bindEditing"]() {
    (this.svg.addEventListener(
      "wheel",
      (arg162) => {
        (arg162.preventDefault(), arg162.stopPropagation());
        let local166 = this.svg.getBoundingClientRect(),
          local167 = fn12(arg162, local166.height);
        local167 &&
          this.view.navigation.zoom(
            arg162.clientX - local166.left,
            arg162.clientY - local166.top,
            local167,
          );
      },
      {
        passive: false,
      },
    ),
      this.svg.addEventListener("pointerdown", (arg163) => {
        arg163.button === 1 &&
          (arg163.preventDefault(),
          arg163.stopPropagation(),
          this.view.app.input.router.pointerDown(arg163));
      }),
      this.svg.addEventListener("pointerdown", (arg164) => {
        if (
          arg164.button !== 0 ||
          this.view.app.input?.toolId !== "select" ||
          this.view.app.boardMode?.active ||
          this.view.app.editingBoardId
        )
          return;
        let local168 = arg164.target.closest("[data-dimension-id]")?.dataset
            .dimensionId,
          local169 = this.view.app.doc.state.entities.find(
            (arg165) =>
              arg165.id === local168 &&
              arg165.type === "dimension" &&
              !arg165.hidden,
          );
        if (
          !local169 ||
          (this.view.app.editingGroup &&
            local169.groupId !== this.view.app.editingGroup) ||
          (arg164.preventDefault(),
          arg164.stopPropagation(),
          this.view.app.doc.select([local168]),
          !arg164.target.classList.contains("dimension-text") ||
            local169.locked)
        )
          return;
        let local170 = this.svg.getBoundingClientRect();
        ((this.drag = {
          id: local168,
          pointerId: arg164.pointerId,
          start: {
            x: arg164.clientX - local170.left,
            y: arg164.clientY - local170.top,
          },
          current: null,
          offset: null,
          state: this.view.app.doc.state,
        }),
          this.svg.setPointerCapture(arg164.pointerId));
      }),
      this.svg.addEventListener("pointermove", (arg166) => {
        if (!this.drag || arg166.pointerId !== this.drag.pointerId) return;
        let local171 = this.svg.getBoundingClientRect(),
          local172 = {
            x: arg166.clientX - local171.left,
            y: arg166.clientY - local171.top,
          };
        if (
          Math.hypot(
            local172.x - this.drag.start.x,
            local172.y - this.drag.start.y,
          ) < 3 &&
          !this.drag.current
        )
          return;
        let local173 = this.drag.state.entities.find(
          (arg167) => arg167.id === this.drag.id,
        );
        if (!local173) {
          this.cancelDrag();
          return;
        }
        let { a: local174, b: local175 } = export_f(local173, this.drag.state);
        ((this.drag.current = local172),
          (this.drag.offset = fn18(
            local174.point,
            local175.point,
            new THREE.Vector3(
              ...(local173.offset ||
                export_h(local174.point, local175.point, null).toArray()),
            ),
            this.view.camera,
            this.drag.start,
            local172,
            local171.width,
            local171.height,
          )));
      }),
      this.svg.addEventListener("pointerup", (arg168) => {
        if (!this.drag || arg168.pointerId !== this.drag.pointerId) return;
        let { id: local176, offset: local177, state: local178 } = this.drag;
        if ((this.cancelDrag(), !!local177)) {
          if (this.view.app.doc.state !== local178) {
            this.view.app.ui.message("工程已变化，请重新拖动标注", true);
            return;
          }
          try {
            this.view.app.doc.transactEntities("移动尺寸标注", (arg169) => {
              let local179 = arg169.entities.find(
                (arg170) => arg170.id === local176,
              );
              if (!local179 || local179.locked) throw Error("尺寸标注不可编辑");
              local179.offset = local177.toArray();
            });
          } catch (local180) {
            this.view.app.ui.message(local180.message, true);
          }
        }
      }),
      this.svg.addEventListener("pointercancel", () => this.cancelDrag()),
      window.addEventListener(
        "keydown",
        (arg171) => {
          arg171.key === "Escape" &&
            this.drag &&
            (arg171.preventDefault(),
            arg171.stopImmediatePropagation(),
            this.cancelDrag());
        },
        true,
      ),
      window.addEventListener("blur", () => this.cancelDrag()));
  }
  ["updateHitTesting"]() {
    let local181 = this.view.app.input,
      local182 =
        local181?.toolId === "select" &&
        !local181.navigationMode &&
        !local181.runtime.suspended &&
        !this.view.app.boardMode?.active &&
        !this.view.app.editingBoardId;
    (this.svg.classList.toggle("dimension-editable", local182),
      local182 || this.cancelDrag());
  }
  ["cancelDrag"]() {
    (this.drag &&
      this.svg.hasPointerCapture(this.drag.pointerId) &&
      this.svg.releasePointerCapture(this.drag.pointerId),
      (this.drag = null));
  }
  ["create"](arg172) {
    let local183 = new THREE.Group();
    return (
      (local183.userData.entityId = arg172.id),
      (local183.userData.dimension = true),
      (local183.raycast = () => {}),
      this.ensureNode(arg172.id),
      local183
    );
  }
  ["ensureNode"](arg173) {
    if (this.nodes.has(arg173)) return this.nodes.get(arg173);
    let local184 = fn19("g", {
        "data-dimension-id": arg173,
      }),
      local185 = fn19("line", {
        class: "dimension-extension",
      }),
      local186 = fn19("line", {
        class: "dimension-extension",
      }),
      local187 = fn19("line", {
        class: "dimension-hit-line",
      }),
      local188 = fn19("line", {
        class: "dimension-line",
      }),
      local189 = fn19("path", {
        class: "dimension-tick",
      }),
      local190 = fn19("path", {
        class: "dimension-tick",
      }),
      local191 = fn19("text", {
        class: "dimension-text",
        "text-anchor": "middle",
      });
    (local184.append(
      local185,
      local186,
      local187,
      local188,
      local189,
      local190,
      local191,
    ),
      this.svg.append(local184));
    let local192 = {
      group: local184,
      extensionA: local185,
      extensionB: local186,
      hitLine: local187,
      main: local188,
      tickA: local189,
      tickB: local190,
      text: local191,
    };
    return (this.nodes.set(arg173, local192), local192);
  }
  ["sync"](arg174) {
    let local193 = new Set(
      arg174.entities
        .filter((arg175) => arg175.type === "dimension")
        .map((arg176) => arg176.id),
    );
    for (let local194 = 0; local194 < this.pastePreview.length; local194++)
      local193.add("__paste__" + local194);
    for (let local195 = 0; local195 < this.batchPreview.length; local195++)
      local193.add("__batch__" + local195);
    local193.add("__preview__");
    for (let local196 of this.nodes.keys())
      local193.has(local196) ||
        (this.nodes.get(local196).group.remove(), this.nodes.delete(local196));
    for (let local197 of arg174.entities)
      local197.type === "dimension" && this.ensureNode(local197.id);
    ((this.syncedState = arg174),
      (this.syncedPasteCount = this.pastePreview.length),
      (this.syncedBatchCount = this.batchPreview.length));
  }
  ["setPreview"](arg177, arg178, arg179 = null) {
    this.preview =
      arg177 && arg178
        ? {
            first: arg177,
            second: arg178,
            offset: arg179,
          }
        : null;
  }
  ["setPastePreview"](arg180) {
    this.pastePreview = arg180;
  }
  ["setBatchPreview"](arg181) {
    this.batchPreview = arg181;
  }
  ["setSnapFeedback"](arg182) {
    this.snapFeedback = arg182;
  }
  ["setTapePreview"](arg183) {
    ((this.tapePreview = arg183), this.updateTapePreview());
  }
  ["updateTapePreview"]() {
    let local198 = this.tapePreview,
      local199 = local198 && this.view.project(local198.a),
      local200 = local198 && this.view.project(local198.b);
    if (
      !local199 ||
      !local200 ||
      ![local199, local200].every(
        (arg184) =>
          Number.isFinite(arg184.x) &&
          Number.isFinite(arg184.y) &&
          arg184.z > -1 &&
          arg184.z < 1,
      )
    ) {
      this.tapeNode.setAttribute("display", "none");
      return;
    }
    (this.tapeNode.removeAttribute("display"),
      (this.tapeNode.dataset.live = String(!!local198.live)));
    let local201 = "#" + local198.color.toString(16).padStart(6, "0"),
      local202 = (local199.x + local200.x) / 2,
      local203 = (local199.y + local200.y) / 2,
      local204 = local198.a.distanceTo(local198.b).toFixed(3) + " mm",
      local205 = local204.length * 9 + 22,
      local206 =
        Math.hypot(local200.x - local199.x, local200.y - local199.y) >= 1;
    for (let local207 of [this.tapeLine, this.tapeBackground, this.tapeText])
      local207.setAttribute("display", local206 ? "" : "none");
    for (let [local208, local209] of [local199, local200].entries()) {
      let local210 = this.tapeEnds[local208];
      (local210.setAttribute("display", local208 && !local206 ? "none" : ""),
        local210.setAttribute("cx", local209.x),
        local210.setAttribute("cy", local209.y),
        local210.setAttribute("fill", local201));
    }
    (this.tapeLine.setAttribute("x1", local199.x),
      this.tapeLine.setAttribute("y1", local199.y),
      this.tapeLine.setAttribute("x2", local200.x),
      this.tapeLine.setAttribute("y2", local200.y),
      this.tapeLine.setAttribute("stroke", local201),
      this.tapeBackground.setAttribute("x", local202 - local205 / 2),
      this.tapeBackground.setAttribute("y", local203 - 16),
      this.tapeBackground.setAttribute("width", local205),
      this.tapeBackground.setAttribute("height", 32),
      this.tapeText.setAttribute("x", local202),
      this.tapeText.setAttribute("y", local203),
      this.tapeText.setAttribute("fill", local201),
      (this.tapeText.textContent = local204));
  }
  ["update"](arg185, { moving: arg186 = false } = {}) {
    (this.updateHitTesting(),
      this.drag && this.drag.state !== arg185 && this.cancelDrag());
    let local211 =
      this.syncedState !== arg185 ||
      this.syncedPasteCount !== this.pastePreview.length ||
      this.syncedBatchCount !== this.batchPreview.length;
    local211 && this.sync(arg185);
    let local212 = this.view.camera,
      local213 = [
        local212.position.x.toFixed(2),
        local212.position.y.toFixed(2),
        local212.position.z.toFixed(2),
        local212.quaternion.x.toFixed(4),
        local212.quaternion.y.toFixed(4),
        local212.quaternion.z.toFixed(4),
        local212.quaternion.w.toFixed(4),
        local212.zoom.toFixed(4),
        this.view.el.clientWidth,
        this.view.el.clientHeight,
        this.view.app.doc.selection.size,
        [...this.view.app.doc.selection].join(","),
        this.drag
          ? this.drag.id + ":" + this.drag.offset?.toArray().join(",")
          : "",
        this.preview
          ? (this.preview.first?.point || this.preview.first) +
            ":" +
            (this.preview.second?.point || this.preview.second)
          : "",
        this.snapFeedback
          ? this.snapFeedback.kind + ":" + this.snapFeedback.point?.join?.(",")
          : "",
        this.tapePreview
          ? this.tapePreview.a?.toArray?.().join(",") +
            ":" +
            this.tapePreview.b?.toArray?.().join(",")
          : "",
        this.boardPreview ? this.boardPreview.id : "",
        this.view.movePreview
          ? this.view.movePreview.delta?.toArray().join(",")
          : "",
        this.pastePreview.length,
        this.batchPreview.length,
      ].join("|");
    if (
      !local211 &&
      local213 === this._lastRenderKey &&
      this._lastStateRef === arg185
    )
      return;
    let local214 = performance.now();
    if (
      arg186 &&
      this.nodes.size > 16 &&
      !this.drag &&
      !this.preview &&
      !this.tapePreview &&
      local214 - (this._lastMovingUpdate || 0) < 34
    )
      return;
    ((this._lastMovingUpdate = local214),
      (this._lastRenderKey = local213),
      (this._lastStateRef = arg185));
    for (let local216 of arg185.entities)
      local216.type === "dimension" &&
        this.renderEntity(
          this.drag?.id === local216.id && this.drag.offset
            ? {
                ...local216,
                offset: this.drag.offset.toArray(),
              }
            : local216,
          export_f(local216, arg185),
          this.ensureNode(local216.id),
        );
    for (let [local217, local218] of this.pastePreview.entries()) {
      let local219 = {
        ...local218,
        endpoints: local218.endpoints.map((arg187) => ({
          point: arg187.point,
        })),
      };
      this.renderEntity(
        local219,
        export_f(local219, arg185),
        this.ensureNode("__paste__" + local217),
        true,
      );
    }
    for (let [local220, local221] of this.batchPreview.entries())
      this.renderEntity(
        local221,
        export_f(local221, arg185),
        this.ensureNode("__batch__" + local220),
        true,
      );
    let local215 = this.ensureNode("__preview__");
    if (this.preview) {
      let local222 = this.preview.first?.point || this.preview.first,
        local223 = this.preview.second?.point || this.preview.second,
        local224 =
          local222 instanceof THREE.Vector3
            ? local222
            : new THREE.Vector3(...local222),
        local225 =
          local223 instanceof THREE.Vector3
            ? local223
            : new THREE.Vector3(...local223),
        local226 =
          this.preview.offset ||
          export_h(local224, local225, this.view.camera, value8);
      this.renderEntity(
        {
          id: "__preview__",
          endpoints: [
            {
              point: local224.toArray?.() || local224,
            },
            {
              point: local225.toArray?.() || local225,
            },
          ],
          offset: local226.toArray(),
          precision: 1,
        },
        {
          a: {
            point: local224,
            broken: false,
          },
          b: {
            point: local225,
            broken: false,
          },
          distance: local224.distanceTo(local225),
          broken: false,
        },
        local215,
        true,
      );
    } else local215.group.setAttribute("display", "none");
    (this.updateAutomatic(arg185),
      this.updateSnapFeedback(),
      this.updateTapePreview());
  }
  ["ensureAutoNode"](arg188) {
    if (this.autoNodes[arg188]) return this.autoNodes[arg188];
    let local227 = fn19("g", {
        class: "auto-dimension",
        "data-auto-dimension": arg188,
      }),
      local228 = fn19("line", {
        class: "auto-dimension-line",
      }),
      local229 = [fn19("path"), fn19("path")],
      local230 = fn19("rect", {
        class: "auto-dimension-label-bg",
        rx: 2,
      }),
      local231 = fn19("text", {
        class: "auto-dimension-label",
        "text-anchor": "middle",
        "dominant-baseline": "central",
      }),
      local232 = {
        group: local227,
        line: local228,
        arrows: local229,
        background: local230,
        label: local231,
        spec: null,
        screenPos: null,
      },
      fn25 = (arg189) => {
        !local232.spec ||
          local232.spec.kind !== "net-clearance" ||
          (arg189.stopPropagation(),
          arg189.preventDefault(),
          this.openClearanceEditor(local232.spec, local232.screenPos));
      };
    return (
      local230.addEventListener("pointerdown", fn25),
      local231.addEventListener("pointerdown", fn25),
      local227.append(local228, ...local229, local230, local231),
      this.svg.append(local227),
      (this.autoNodes[arg188] = local232)
    );
  }
  ["openClearanceEditor"](arg190, arg191) {
    if (!arg190 || arg190.kind !== "net-clearance" || !arg191) return;
    let local233 = this.view.app,
      local234 = local233.doc.state.entities.find(
        (arg192) => arg192.id === arg190.hostId,
      );
    if (
      !local234 ||
      local234.locked ||
      local234.hidden ||
      !local233.doc.selection.has(local234.id)
    )
      return;
    this.closeClearanceEditor?.();
    let local235 = document.createElement("input");
    ((local235.type = "text"),
      (local235.inputMode = "decimal"),
      (local235.value = String(Number(arg190.value.toFixed(1)))),
      (local235.title = "输入目标内径净距 (mm)，回车确认，Esc 取消"),
      (local235.style.cssText =
        "position:absolute;left:" +
        Math.round(arg191.x - 42) +
        "px;top:" +
        Math.round(arg191.y - 13) +
        "px;width:84px;height:26px;padding:0 6px;border:2px solid #2563eb;border-radius:5px;background:#ffffff;color:#0f172a;font:600 12px/22px system-ui,-apple-system,sans-serif;text-align:center;box-shadow:0 4px 12px rgba(15,23,42,.22);z-index:40;outline:none;"));
    let local236 = false,
      fn26 = () => {
        local236 ||
          ((local236 = true),
          local235.parentNode && local235.parentNode.removeChild(local235),
          this.closeClearanceEditor === fn26 &&
            (this.closeClearanceEditor = null));
      };
    this.closeClearanceEditor = fn26;
    let fn27 = () => {
      let local237 = local235.value.trim(),
        local238 = Number(local237);
      if (
        (fn26(),
        !local237 ||
          !Number.isFinite(local238) ||
          local238 < 0 ||
          local238 > 100000)
      ) {
        local233.ui.message("请输入有效的内径尺寸（0 — 100000 mm）", true);
        return;
      }
      let local239 = arg190.value - local238;
      if (Math.abs(local239) < 0.000001) return;
      let local240 = arg190.b.clone().sub(arg190.a);
      if (local240.lengthSq() < 1e-10) return;
      local240.normalize();
      let local241 = local240.multiplyScalar(local239),
        local242 = [...local233.doc.selection].filter((arg193) => {
          let local243 = local233.doc.state.entities.find(
            (arg194) => arg194.id === arg193,
          );
          return local243 && !local243.locked && !local243.hidden;
        });
      local242.length &&
        (local233.doc.transactEntities("调整内径净距", (arg195) => {
          for (let local244 of local242) {
            let local245 = arg195.entities.find(
              (arg196) => arg196.id === local244,
            );
            local245 &&
              ((local245.position = new THREE.Vector3(...local245.position)
                .add(local241)
                .toArray()),
              local245.endpoints &&
                local245.endpoints.forEach(
                  (arg197) =>
                    (arg197.point = new THREE.Vector3(...arg197.point)
                      .add(local241)
                      .toArray()),
                ));
          }
        }),
        local233.ui.message(
          "已将内径净距调整为 " + Number(local238.toFixed(1)) + " mm",
        ));
    };
    (local235.addEventListener("keydown", (arg198) => {
      (arg198.stopPropagation(),
        arg198.key === "Enter"
          ? (arg198.preventDefault(), fn27())
          : arg198.key === "Escape" && (arg198.preventDefault(), fn26()));
    }),
      local235.addEventListener("pointerdown", (arg199) =>
        arg199.stopPropagation(),
      ),
      local235.addEventListener("blur", () => fn26()),
      this.view.el.append(local235),
      local235.focus(),
      local235.select());
  }
  ["updateAutomatic"](arg200) {
    let local246 = this.view.previewProfileDefinition
      ? {
          ...arg200,
          definitions: {
            ...arg200.definitions,
            [this.view.previewProfileDefinition.id]:
              this.view.previewProfileDefinition,
          },
        }
      : arg200;
    this.entityLookupState !== arg200 &&
      ((this.entityLookup = new Map(
        arg200.entities.map((arg201) => [arg201.id, arg201]),
      )),
      (this.entityLookupState = arg200));
    let local247 = [...this.view.app.doc.selection],
      local248 = local247
        .map((arg202) => {
          let local250 = this.entityLookup.get(arg202),
            local251 = this.view.objects.get(arg202);
          return local250 && local251
            ? {
                ...local250,
                position: local251.position.toArray(),
                quaternion: local251.quaternion.toArray(),
                length: local251.scale.z,
              }
            : null;
        })
        .filter(Boolean),
      local249 = JSON.stringify([
        local247,
        local248.map((arg203) => [
          arg203.id,
          arg203.position,
          arg203.quaternion,
          arg203.length,
        ]),
        this.view.previewProfileEntity,
        this.view.previewProfileDefinition?.meshHash,
      ]);
    ((this.automaticState !== arg200 || this.automaticKey !== local249) &&
      ((this.cachedAutomaticSpecs =
        local247.length || this.view.previewProfileEntity
          ? export_a(local246, {
              selectedIds: local247,
              preview: this.view.previewProfileEntity,
              liveEntities: local248,
            })
          : []),
      (this.automaticState = arg200),
      (this.automaticKey = local249)),
      (this.autoSpecs = [...this.cachedAutomaticSpecs]));
    {
      let local252 =
          local247.length === 1 ? this.entityLookup.get(local247[0]) : null,
        local253 =
          this.boardPreview ||
          (local252?.boardSurface
            ? local252
            : local252?.boardSegment
              ? this.entityLookup.get(local252.boardSegment.designId)
              : null);
      if (local253?.boardSurface) {
        let local254 = local253.boardSurface,
          local255 = local254.sourceDesign || local253,
          local256 = new THREE.Quaternion(...local255.quaternion),
          local257 = new THREE.Vector3(...local255.position),
          fn28 = (arg204, arg205, arg206) =>
            new THREE.Vector3(arg204, arg205, arg206)
              .applyQuaternion(local256)
              .add(local257);
        this.autoSpecs.push(
          {
            kind: "board-width",
            a: fn28(0, 0, local254.thickness),
            b: fn28(local254.width, 0, local254.thickness),
            value: local254.width,
          },
          {
            kind: "board-height",
            a: fn28(0, 0, local254.thickness),
            b: fn28(0, local254.height, local254.thickness),
            value: local254.height,
          },
          {
            kind: "board-thickness",
            a: fn28(local254.width, local254.height, 0),
            b: fn28(local254.width, local254.height, local254.thickness),
            value: local254.thickness,
          },
        );
      }
    }
    this.snapFeedback &&
      (this.autoSpecs = this.autoSpecs.filter(
        (arg207) => arg207.hostId !== this.snapFeedback.targetId,
      ));
    for (let [local258, local259] of this.autoSpecs.entries()) {
      let local260 = this.ensureAutoNode(local258),
        local261 = this.view.project(local259.a),
        local262 = this.view.project(local259.b);
      if (
        ![local261, local262].every(
          (arg208) =>
            Number.isFinite(arg208.x) &&
            Number.isFinite(arg208.y) &&
            arg208.z > -1 &&
            arg208.z < 1,
        )
      ) {
        local260.group.setAttribute("display", "none");
        continue;
      }
      let local263 = local262.x - local261.x,
        local264 = local262.y - local261.y,
        local265 = Math.hypot(local263, local264);
      if (local265 < 34 && local259.kind !== "board-thickness") {
        local260.group.setAttribute("display", "none");
        continue;
      }
      local265 < 34 &&
        ((local262.x = local261.x + 42),
        (local262.y = local261.y - 18),
        (local263 = local262.x - local261.x),
        (local264 = local262.y - local261.y),
        (local265 = Math.hypot(local263, local264)));
      let local266 = {
          x: local263 / local265,
          y: local264 / local265,
        },
        local267 = {
          x: -local266.y,
          y: local266.x,
        },
        local268 = local261,
        local269 = local262;
      (local260.group.removeAttribute("display"),
        local260.group.setAttribute("data-kind", local259.kind),
        local260.group.setAttribute(
          "data-value-mm",
          Number(local259.value.toFixed(3)),
        ),
        fn20(local260.line, local268, local269));
      for (let [local275, local276, local277] of [
        [local268, 1, local260.arrows[0]],
        [local269, -1, local260.arrows[1]],
      ]) {
        let local278 = {
            x: local275.x + local266.x * local276 * 9,
            y: local275.y + local266.y * local276 * 9,
          },
          local279 = 3;
        local277.setAttribute(
          "d",
          "M " +
            local275.x.toFixed(1) +
            " " +
            local275.y.toFixed(1) +
            " L " +
            (local278.x + local267.x * local279).toFixed(1) +
            " " +
            (local278.y + local267.y * local279).toFixed(1) +
            " L " +
            (local278.x - local267.x * local279).toFixed(1) +
            " " +
            (local278.y - local267.y * local279).toFixed(1) +
            " Z",
        );
      }
      let local270 = Number(local259.value.toFixed(1)) + " mm",
        local271 = local270.length * 7.2 + 12,
        local272 = (local268.x + local269.x) / 2,
        local273 = (local268.y + local269.y) / 2,
        local274 =
          local259.kind === "net-clearance" &&
          this.view.app.doc.selection.has(local259.hostId) &&
          !this.entityLookup?.get(local259.hostId)?.locked;
      ((local260.spec = local274 ? local259 : null),
        (local260.screenPos = local274
          ? {
              x: local272,
              y: local273,
            }
          : null),
        (local260.background.style.pointerEvents = local274 ? "auto" : "none"),
        (local260.background.style.cursor = local274 ? "pointer" : "default"),
        (local260.background.style.stroke = local274 ? "#2563eb" : ""),
        (local260.background.style.strokeWidth = local274 ? "1" : ""),
        (local260.label.style.pointerEvents = local274 ? "auto" : "none"),
        (local260.label.style.cursor = local274 ? "pointer" : "default"),
        local260.background.setAttribute(
          "x",
          (local272 - local271 / 2).toFixed(1),
        ),
        local260.background.setAttribute("y", (local273 - 9).toFixed(1)),
        local260.background.setAttribute("width", local271.toFixed(1)),
        local260.background.setAttribute("height", "18"),
        local260.label.setAttribute("x", local272.toFixed(1)),
        local260.label.setAttribute("y", local273.toFixed(1)),
        (local260.label.textContent = local270));
    }
    for (
      let local280 = this.autoSpecs.length;
      local280 < this.autoNodes.length;
      local280++
    )
      this.autoNodes[local280].group.setAttribute("display", "none");
  }
  ["ensureSnapNode"](arg209) {
    if (this.snapNodes[arg209]) return this.snapNodes[arg209];
    let local281 = fn19("g", {
        class: "snap-dimension",
        "data-snap-segment": arg209,
      }),
      local282 = fn19("line"),
      local283 = [fn19("path"), fn19("path")],
      local284 = fn19("rect", {
        rx: 2,
      }),
      local285 = fn19("text", {
        "text-anchor": "middle",
        "dominant-baseline": "central",
      });
    return (
      local281.append(local282, ...local283, local284, local285),
      this.svg.append(local281),
      (this.snapNodes[arg209] = {
        group: local281,
        line: local282,
        arrows: local283,
        background: local284,
        label: local285,
      })
    );
  }
  ["updateSnapFeedback"]() {
    let local286 = this.snapFeedback;
    for (let local289 = 0; local289 < 2; local289++) {
      let local290 = this.ensureSnapNode(local289),
        local291 = local286?.distances?.[local289],
        local292 = local291 && this.view.project(local291.a),
        local293 = local291 && this.view.project(local291.b);
      if (
        !local292 ||
        !local293 ||
        ![local292, local293].every(
          (arg210) =>
            Number.isFinite(arg210.x) &&
            Number.isFinite(arg210.y) &&
            arg210.z > -1 &&
            arg210.z < 1,
        )
      ) {
        local290.group.setAttribute("display", "none");
        continue;
      }
      let local294 = local293.x - local292.x,
        local295 = local293.y - local292.y,
        local296 = Math.hypot(local294, local295);
      if (local296 < 15) {
        local290.group.setAttribute("display", "none");
        continue;
      }
      (local290.group.removeAttribute("display"),
        local290.group.setAttribute(
          "data-value-mm",
          Number(local291.value.toFixed(3)),
        ),
        fn20(local290.line, local292, local293));
      let local297 = {
          x: local294 / local296,
          y: local295 / local296,
        },
        local298 = {
          x: -local297.y,
          y: local297.x,
        };
      for (let [local303, local304, local305] of [
        [local292, 1, local290.arrows[0]],
        [local293, -1, local290.arrows[1]],
      ]) {
        let local306 = {
          x: local303.x + local297.x * local304 * 11,
          y: local303.y + local297.y * local304 * 11,
        };
        local305.setAttribute(
          "d",
          "M " +
            local303.x.toFixed(1) +
            " " +
            local303.y.toFixed(1) +
            " L " +
            (local306.x + local298.x * 3.5).toFixed(1) +
            " " +
            (local306.y + local298.y * 3.5).toFixed(1) +
            " L " +
            (local306.x - local298.x * 3.5).toFixed(1) +
            " " +
            (local306.y - local298.y * 3.5).toFixed(1) +
            " Z",
        );
      }
      let local299 = Number(local291.value.toFixed(1)) + " mm",
        local300 = local299.length * 7.5 + 12,
        local301 = (local292.x + local293.x) / 2,
        local302 = (local292.y + local293.y) / 2;
      (local290.background.setAttribute(
        "x",
        (local301 - local300 / 2).toFixed(1),
      ),
        local290.background.setAttribute("y", (local302 - 10).toFixed(1)),
        local290.background.setAttribute("width", local300.toFixed(1)),
        local290.background.setAttribute("height", "20"),
        local290.label.setAttribute("x", local301.toFixed(1)),
        local290.label.setAttribute("y", local302.toFixed(1)),
        (local290.label.textContent = local299));
    }
    let local287 = this.ensureSnapNode(2);
    if (local286?.kind === "coplanar") {
      let local307 = this.view.project(local286.activePoint);
      if (
        !Number.isFinite(local307.x) ||
        !Number.isFinite(local307.y) ||
        local307.z < -1 ||
        local307.z > 1
      ) {
        local287.group.setAttribute("display", "none");
        return;
      }
      (local287.group.removeAttribute("display"),
        local287.group.setAttribute("data-kind", "coplanar"),
        local287.line.setAttribute("x1", local307.x - 9),
        local287.line.setAttribute("y1", local307.y),
        local287.line.setAttribute("x2", local307.x + 9),
        local287.line.setAttribute("y2", local307.y),
        local287.arrows[0].setAttribute(
          "d",
          "M " +
            (local307.x - 7) +
            " " +
            (local307.y - 7) +
            " L " +
            (local307.x + 7) +
            " " +
            (local307.y - 7) +
            " L " +
            (local307.x + 7) +
            " " +
            (local307.y + 7) +
            " L " +
            (local307.x - 7) +
            " " +
            (local307.y + 7) +
            " Z",
        ),
        local287.arrows[1].setAttribute("d", ""),
        local287.background.setAttribute("x", local307.x + 12),
        local287.background.setAttribute("y", local307.y - 12),
        local287.background.setAttribute("width", "72"),
        local287.background.setAttribute("height", "22"),
        local287.label.setAttribute("x", local307.x + 48),
        local287.label.setAttribute("y", local307.y - 1),
        (local287.label.textContent = "端面齐平"));
      return;
    }
    if (!local286?.midpoint) {
      local287.group.setAttribute("display", "none");
      return;
    }
    let local288 = this.view.project(
      local286.distances[0].b.clone().lerp(local286.distances[1].a, 0.5),
    );
    if (
      !Number.isFinite(local288.x) ||
      !Number.isFinite(local288.y) ||
      local288.z < -1 ||
      local288.z > 1
    ) {
      local287.group.setAttribute("display", "none");
      return;
    }
    (local287.group.removeAttribute("display"),
      local287.group.setAttribute("data-kind", "midpoint"),
      local287.line.setAttribute("x1", local288.x - 10),
      local287.line.setAttribute("y1", local288.y),
      local287.line.setAttribute("x2", local288.x + 10),
      local287.line.setAttribute("y2", local288.y),
      local287.arrows[0].setAttribute(
        "d",
        "M " +
          (local288.x - 6) +
          " " +
          (local288.y - 6) +
          " L " +
          (local288.x + 6) +
          " " +
          (local288.y - 6) +
          " L " +
          (local288.x + 6) +
          " " +
          (local288.y + 6) +
          " L " +
          (local288.x - 6) +
          " " +
          (local288.y + 6) +
          " Z",
      ),
      local287.arrows[0].setAttribute(
        "style",
        "fill:rgba(254,243,199,0.45);stroke:#f59e0b;stroke-width:2;",
      ),
      local287.arrows[1].setAttribute("d", ""),
      local287.background.setAttribute("width", "0"),
      (local287.label.textContent = ""));
  }
  ["renderEndpoint"](arg211, arg212, arg213, arg214, arg215) {
    if (arg213 === "none") {
      arg212.setAttribute("d", "");
      return;
    }
    if (arg213 === "dot") {
      arg212.setAttribute(
        "d",
        "M " +
          (arg214.x - 2) +
          " " +
          arg214.y +
          " A 2 2 0 1 0 " +
          (arg214.x + 2) +
          " " +
          arg214.y +
          " A 2 2 0 1 0 " +
          (arg214.x - 2) +
          " " +
          arg214.y +
          " Z",
      );
      return;
    }
    if (arg213 === "closed") {
      let local309 = arg214.x - Math.cos(arg215) * value6,
        local310 = arg214.y - Math.sin(arg215) * value6,
        local311 = Math.sin(arg215) * value6 * 0.22,
        local312 = -Math.cos(arg215) * value6 * 0.22;
      arg212.setAttribute(
        "d",
        "M " +
          arg214.x +
          " " +
          arg214.y +
          " L " +
          (local309 + local311) +
          " " +
          (local310 + local312) +
          " L " +
          (local309 - local311) +
          " " +
          (local310 - local312) +
          " Z",
      );
      return;
    }
    let local308 = arg215 + Math.PI / 4;
    arg212.setAttribute(
      "d",
      "M " +
        (arg214.x - Math.cos(local308) * value5).toFixed(2) +
        " " +
        (arg214.y - Math.sin(local308) * value5).toFixed(2) +
        " L " +
        (arg214.x + Math.cos(local308) * value5).toFixed(2) +
        " " +
        (arg214.y + Math.sin(local308) * value5).toFixed(2),
    );
  }
  ["renderEntity"](arg216, arg217, arg218, arg219 = false) {
    let {
      a: local313,
      b: local314,
      distance: local315,
      broken: local316,
      hidden: local317,
    } = arg217;
    if (local317 && !arg219) {
      arg218.group.setAttribute("display", "none");
      return;
    }
    let local318 = new THREE.Vector3(
        ...(arg216.offset ||
          export_h(local313.point, local314.point, null).toArray()),
      ),
      local319 = fn16(local313.point, local314.point, local318),
      local320 = this.view.project(local313.point),
      local321 = this.view.project(local314.point),
      local322 = this.view.project(local313.point.clone().add(local319)),
      local323 = this.view.project(local314.point.clone().add(local319));
    if (!(
      [local320, local321, local322, local323].every(
        (arg220) =>
          Number.isFinite(arg220.x) &&
          Number.isFinite(arg220.y) &&
          arg220.z > -1.2 &&
          arg220.z < 1.2,
      ) &&
      (Math.abs(local320.x - local321.x) > 0.01 ||
        Math.abs(local320.y - local321.y) > 0.01)
    )) {
      arg218.group.setAttribute("display", "none");
      return;
    }
    arg218.group.removeAttribute("display");
    let local324 = fn21(local322, local323, {
        x: 1,
        y: 0,
      }),
      local325 = {
        x: -local324.y,
        y: local324.x,
      },
      local326 = fn21(local320, local322, local325),
      local327 = fn21(local321, local323, local325);
    (fn20(
      arg218.extensionA,
      {
        x: local320.x + local326.x * value3,
        y: local320.y + local326.y * value3,
      },
      {
        x: local322.x + local326.x * value4,
        y: local322.y + local326.y * value4,
      },
    ),
      fn20(
        arg218.extensionB,
        {
          x: local321.x + local327.x * value3,
          y: local321.y + local327.y * value3,
        },
        {
          x: local323.x + local327.x * value4,
          y: local323.y + local327.y * value4,
        },
      ),
      fn20(arg218.hitLine, local322, local323),
      fn20(arg218.main, local322, local323));
    let local328 = Math.atan2(local323.y - local322.y, local323.x - local322.x),
      local329 = (local328 * 180) / Math.PI;
    (local329 > 90 || local329 < -90) && (local329 += 180);
    let local330 = (local329 * Math.PI) / 180,
      local331 = arg216.style?.arrowType || "slash",
      local332 = arg216.style?.lineStyle === "dashed";
    (this.renderEndpoint(
      arg218,
      arg218.tickA,
      local331,
      local322,
      local332 && local331 === "closed" ? local328 + Math.PI : local330,
    ),
      this.renderEndpoint(
        arg218,
        arg218.tickB,
        local331,
        local323,
        local332 && local331 === "closed" ? local328 : local330,
      ));
    let local333 = Math.sin(local330),
      local334 = -Math.cos(local330),
      local335 = (local322.x + local323.x) / 2 + local333 * value7,
      local336 = (local322.y + local323.y) / 2 + local334 * value7;
    (arg218.text.setAttribute("x", local335.toFixed(1)),
      arg218.text.setAttribute("y", local336.toFixed(1)),
      arg218.text.setAttribute(
        "transform",
        "rotate(" +
          local329.toFixed(2) +
          " " +
          local335.toFixed(1) +
          " " +
          local336.toFixed(1) +
          ")",
      ),
      (arg218.text.textContent = local316
        ? "引用失效"
        : numberValidation_formatMillimeterValue(
            arg216.displayValueMm ?? local315,
            arg216.precision ?? 1,
          ) + " mm"),
      arg218.group.classList.toggle("broken", local316),
      arg218.group.classList.toggle("frame-net", local332),
      arg218.group.classList.toggle("preview", arg219),
      arg218.group.classList.toggle(
        "selected",
        !arg219 && this.view.app.doc.selection.has(arg216.id),
      ));
  }
  ["clear"]() {
    (this.cancelDrag(), (this.preview = null), (this.batchPreview = []));
    for (let local337 of this.nodes.values()) local337.group.remove();
    (this.nodes.clear(),
      (this.autoNodes = []),
      (this.autoSpecs = []),
      this.svg.remove());
  }
};
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
  export_f as f,
  export_g as g,
  export_h as h,
  export_i as i,
  export_j as j,
};
