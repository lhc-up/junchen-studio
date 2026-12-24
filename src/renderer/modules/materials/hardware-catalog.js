// 模块：hardware-catalog
// 职责：五金与拉手目录数据
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import { Wb as geometryCore_Wb } from "../geometry/geometry-core.js";
import { buildEntityTransformMatrix as modelTransforms_buildEntityTransformMatrix } from "../geometry/model-transforms.js";
import * as THREE from "three";
var export_a = Object.freeze({
    t_bar_001: Object.freeze({
      id: "t_bar_001",
      sku: "HANDLE-001",
      name: "001 T型圆管拉手",
      fullName: "304不锈钢 T型圆管拉手（001系列）",
      photo: "/assets/hardware-originals/handle-001-reference.jpg",
      diameterMm: 12,
      heightMm: 35,
      defaultPitchMm: 224,
      pitches: [96, 128, 160, 224],
      overhangMm: 38,
      holeCount: 2,
      defaultHoleDiameterMm: 5,
    }),
    knob_101: Object.freeze({
      id: "knob_101",
      sku: "HANDLE-101",
      name: "101 单孔锥形拉手",
      fullName: "拉丝不锈钢单孔锥形圆纽拉手（101大号）",
      photo: "/assets/hardware-originals/handle-101-reference.jpg",
      topDiameterMm: 25,
      bottomDiameterMm: 17,
      heightMm: 25,
      defaultPitchMm: 0,
      pitches: [0],
      holeCount: 1,
      defaultHoleDiameterMm: 5,
    }),
    plate_u_224: Object.freeze({
      id: "plate_u_224",
      sku: "HANDLE-224",
      name: "224 底板U型拉手",
      fullName: "不锈钢底板U型拉手（总长224 / 孔距195）",
      photo: "/assets/hardware-originals/handle-224-reference.jpg",
      plateLengthMm: 224,
      plateWidthMm: 19,
      plateThicknessMm: 3,
      tubeDiameterMm: 10,
      heightMm: 38,
      defaultPitchMm: 195,
      pitches: [195],
      holeCount: 2,
      defaultHoleDiameterMm: 5,
    }),
    arch_6834: Object.freeze({
      id: "arch_6834",
      sku: "HANDLE-6834",
      name: "6834 弯管拉手",
      fullName: "锌合金 6834 弯管拉手（孔距192 / 长202）",
      photo: "/assets/hardware-originals/handle-6834-reference.jpg",
      tubeDiameterMm: 10,
      heightMm: 33,
      defaultPitchMm: 192,
      pitches: [96, 128, 160, 192, 224],
      holeCount: 2,
      defaultHoleDiameterMm: 5,
    }),
  }),
  export_b = Object.freeze({
    silver: Object.freeze({
      id: "silver",
      label: "银色",
      materialId: "aluminum-natural",
      swatch: "#d4d8de",
    }),
    black: Object.freeze({
      id: "black",
      label: "黑色",
      materialId: "aluminum-black",
      swatch: "#262a30",
    }),
  });
function fn1(arg1, arg2, arg3 = "steel") {
  let local1 = Array.from(arg1.getAttribute("position").array),
    local2 = arg1.index
      ? Array.from(arg1.index.array)
      : Array.from(
          {
            length: local1.length / 3,
          },
          (arg4, arg5) => arg5,
        );
  return (
    arg1.dispose(),
    {
      positions: local1,
      indices: local2,
      role: arg2,
      material: arg3,
    }
  );
}
function fn2(arg6) {
  let local3 = [1 / 0, 1 / 0, 1 / 0],
    local4 = [-1 / 0, -1 / 0, -1 / 0];
  for (let local5 of arg6) {
    let local6 = local5.positions;
    for (let local7 = 0; local7 < local6.length; local7 += 3)
      for (let local8 = 0; local8 < 3; local8++)
        (local6[local7 + local8] < local3[local8] &&
          (local3[local8] = local6[local7 + local8]),
          local6[local7 + local8] > local4[local8] &&
            (local4[local8] = local6[local7 + local8]));
  }
  return {
    min: local3,
    max: local4,
    size: [local4[0] - local3[0], local4[1] - local3[1], local4[2] - local3[2]],
  };
}
function fn3(arg7, arg8, arg9 = {}) {
  if (arg7 === "t_bar_001") {
    let local9 = export_a.t_bar_001,
      local10 = local9.diameterMm / 2,
      local11 = local9.heightMm,
      local12 = arg8 || local9.defaultPitchMm,
      local13 = local12 + local9.overhangMm * 2,
      local14 = -(local11 - local10),
      local15 = local11 - local10,
      local16 = [],
      local17 = new THREE.CylinderGeometry(local10, local10, local13, 28)
        .rotateZ(Math.PI / 2)
        .translate(0, local14, 0);
    local16.push(fn1(local17, "handle-bar", "steel"));
    for (let local18 of [-1, 1]) {
      let local19 = new THREE.CylinderGeometry(
        local10 * 0.92,
        local10 * 0.92,
        local15,
        24,
      ).translate((local18 * local12) / 2, -local15 / 2, 0);
      local16.push(fn1(local19, "handle-leg", "steel"));
    }
    return {
      parts: local16,
      totalLen: local13,
      pitch: local12,
      heightMm: local11,
    };
  }
  if (arg7 === "knob_101") {
    let local20 = export_a.knob_101,
      local21 = local20.topDiameterMm / 2,
      local22 = local20.bottomDiameterMm / 2,
      local23 = local20.heightMm,
      local24 = 1.5,
      local25 = local23 - local24,
      local26 = new THREE.CylinderGeometry(
        local22,
        local21,
        local25,
        32,
      ).translate(0, -local25 / 2, 0),
      local27 = new THREE.CylinderGeometry(
        local21,
        local21 - local24,
        local24,
        32,
      ).translate(0, -(local25 + local24 / 2), 0);
    return {
      parts: [
        fn1(local26, "handle-knob-body", "steel"),
        fn1(local27, "handle-knob-chamfer", "steel"),
      ],
      totalLen: local20.topDiameterMm,
      pitch: 0,
      heightMm: local23,
    };
  }
  if (arg7 === "plate_u_224") {
    let local28 = export_a.plate_u_224,
      local29 = local28.plateLengthMm,
      local30 = local28.plateWidthMm,
      local31 = local28.plateThicknessMm,
      local32 = local30 / 2,
      local33 = local28.defaultPitchMm,
      local34 = local28.tubeDiameterMm / 2,
      local35 = local28.heightMm,
      local36 = new THREE.Shape(),
      local37 = local29 / 2 - local32;
    (local36.absarc(local37, 0, local32, -Math.PI / 2, Math.PI / 2, false),
      local36.absarc(-local37, 0, local32, Math.PI / 2, Math.PI * 1.5, false),
      local36.closePath());
    for (let local45 of [-1, 1]) {
      let local46 = new THREE.Path();
      (local46.absarc((local45 * local33) / 2, 0, 2.5, 0, Math.PI * 2, true),
        local36.holes.push(local46));
    }
    let local38 = new THREE.ExtrudeGeometry(local36, {
        depth: local31,
        bevelEnabled: false,
        curveSegments: 20,
        steps: 1,
      })
        .rotateX(Math.PI / 2)
        .translate(0, 0, 0),
      local39 = [fn1(local38, "handle-plate", "steel")],
      local40 = local33 / 2 - 18,
      local41 = 11,
      local42 = -(local35 - local34),
      local43 = new THREE.CurvePath();
    (local43.add(
      new THREE.LineCurve3(
        new THREE.Vector3(-local40, -local31, 0),
        new THREE.Vector3(-local40, local42 + local41, 0),
      ),
    ),
      local43.add(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(-local40, local42 + local41, 0),
          new THREE.Vector3(-local40, local42, 0),
          new THREE.Vector3(-local40 + local41, local42, 0),
        ),
      ),
      local43.add(
        new THREE.LineCurve3(
          new THREE.Vector3(-local40 + local41, local42, 0),
          new THREE.Vector3(local40 - local41, local42, 0),
        ),
      ),
      local43.add(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(local40 - local41, local42, 0),
          new THREE.Vector3(local40, local42, 0),
          new THREE.Vector3(local40, local42 + local41, 0),
        ),
      ),
      local43.add(
        new THREE.LineCurve3(
          new THREE.Vector3(local40, local42 + local41, 0),
          new THREE.Vector3(local40, -local31, 0),
        ),
      ));
    let local44 = new THREE.TubeGeometry(local43, 40, local34, 20, false);
    if (
      (local39.push(fn1(local44, "handle-u-tube", "steel")),
      arg9?.withAluRailFasteners)
    )
      for (let local47 of [-1, 1]) {
        let local48 = (local47 * local33) / 2,
          local49 = new THREE.CylinderGeometry(3.8, 2, 2.2, 18).translate(
            local48,
            -local31 + 1.1,
            0,
          ),
          local50 = new THREE.CylinderGeometry(2, 2, 8.5, 14).translate(
            local48,
            -local31 + 5.5,
            0,
          ),
          local51 = new THREE.BoxGeometry(10, 1.8, 5.8).translate(
            local48,
            0.9,
            0,
          ),
          local52 = new THREE.BoxGeometry(10, 3.2, 10).translate(
            local48,
            3.4,
            0,
          );
        local39.push(
          fn1(local49, "handle-rail-screw", "steel"),
          fn1(local50, "handle-rail-screw", "steel"),
          fn1(local51, "handle-rail-t-nut", "steel"),
          fn1(local52, "handle-rail-t-nut", "steel"),
        );
      }
    return {
      parts: local39,
      totalLen: local29,
      pitch: local33,
      heightMm: local35,
    };
  }
  if (arg7 === "arch_6834") {
    let local53 = export_a.arch_6834,
      local54 = arg8 || local53.defaultPitchMm,
      local55 = local53.tubeDiameterMm / 2,
      local56 = local53.heightMm,
      local57 = local54 / 2,
      local58 = -(local56 - local55),
      local59 = Math.min(12, local57 * 0.45, Math.abs(local58) * 0.55),
      local60 = new THREE.CurvePath();
    (local60.add(
      new THREE.LineCurve3(
        new THREE.Vector3(-local57, 0, 0),
        new THREE.Vector3(-local57, local58 + local59, 0),
      ),
    ),
      local60.add(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(-local57, local58 + local59, 0),
          new THREE.Vector3(-local57, local58, 0),
          new THREE.Vector3(-local57 + local59, local58, 0),
        ),
      ),
      local60.add(
        new THREE.LineCurve3(
          new THREE.Vector3(-local57 + local59, local58, 0),
          new THREE.Vector3(local57 - local59, local58, 0),
        ),
      ),
      local60.add(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(local57 - local59, local58, 0),
          new THREE.Vector3(local57, local58, 0),
          new THREE.Vector3(local57, local58 + local59, 0),
        ),
      ),
      local60.add(
        new THREE.LineCurve3(
          new THREE.Vector3(local57, local58 + local59, 0),
          new THREE.Vector3(local57, 0, 0),
        ),
      ));
    let local61 = new THREE.TubeGeometry(local60, 48, local55, 24, false),
      local62 = [fn1(local61, "handle-arch-tube", "steel")];
    for (let local63 of [-1, 1]) {
      let local64 = new THREE.CylinderGeometry(
        local55,
        local55,
        0.6,
        20,
      ).translate(local63 * local57, -0.3, 0);
      local62.push(fn1(local64, "handle-arch-foot", "steel"));
    }
    return {
      parts: local62,
      totalLen: local54 + local53.tubeDiameterMm,
      pitch: local54,
      heightMm: local56,
    };
  }
  throw Error("未知的拉手款式：" + arg7);
}
function fn4(
  arg10,
  arg11,
  arg12 = "silver",
  { withAluRailFasteners: arg13 = false } = {},
) {
  let local65 = export_a[arg10];
  if (!local65) throw Error("未知的拉手款式：" + arg10);
  let local66 = export_b[arg12] || export_b.silver,
    local67 =
      local65.holeCount === 1 ? 0 : Number(arg11) || local65.defaultPitchMm,
    local68 = arg13 && arg10 === "plate_u_224",
    {
      parts: local69,
      totalLen: local70,
      heightMm: local71,
    } = fn3(arg10, local67, {
      withAluRailFasteners: local68,
    }),
    local72 = fn2(local69),
    local73 =
      "drawer-handle-" +
      arg10 +
      "-" +
      local67 +
      "-" +
      local66.id +
      (local68 ? "-alu20" : "") +
      "-v1",
    local74 = local67
      ? local65.sku + "-" + local67 + "-" + local66.id.toUpperCase()
      : local65.sku + "-" + local66.id.toUpperCase(),
    local75 =
      arg10 === "t_bar_001"
        ? local66.label +
          " · 304不锈钢 · 孔距 " +
          local67 +
          " mm · 总长 " +
          local70 +
          " mm · 管径 Ø12 · 高 " +
          local71 +
          " mm"
        : arg10 === "knob_101"
          ? local66.label + " · 拉丝不锈钢 · 单孔 · Ø25×25 mm"
          : arg10 === "arch_6834"
            ? local66.label +
              " · 锌合金 · 孔距 " +
              local67 +
              " mm · 总长 " +
              local70 +
              " mm · 管径 Ø10 · 高 " +
              local71 +
              " mm"
            : local66.label +
              " · 304不锈钢 · 总长 224 mm · 孔距 195 mm · 管径 Ø10 · 高 38 mm";
  return {
    id: local73,
    abstractId: local73.toUpperCase(),
    sku: local74,
    name: local65.name + "（" + local66.label + "）",
    vendor: "YUJING_HANDLE",
    sourceHash:
      "drawer-handle:" +
      arg10 +
      ":" +
      local67 +
      ":" +
      local66.id +
      (local68 ? ":alu20" : ""),
    category: "ACCESSORY",
    kind: "part",
    programmatic: "drawer-handle",
    status: "display-mesh",
    manufacturing: "display-assumption",
    fitStatus: "reference-only",
    meshHash: local73,
    bounds: local72,
    meshData: {
      format: "alu-display-mesh",
      version: 1,
      units: "mm",
      axis: "Z",
      bounds: local72,
      parts: local69,
    },
    materialId: local66.materialId,
    partMaterials: Object.fromEntries(
      local69.map((arg14, arg15) => [
        arg15,
        arg14.role === "handle-rail-screw" || arg14.role === "handle-rail-t-nut"
          ? "steel-polished"
          : local66.materialId,
      ]),
    ),
    drawerHandleSpec: {
      version: 1,
      styleId: arg10,
      color: local66.id,
      colorLabel: local66.label,
      name: local65.fullName + "（" + local66.label + "）",
      specLabel: local75,
      pitchMm: local67,
      totalLengthMm: local70,
      heightMm: local71,
      holeCount: local65.holeCount,
    },
  };
}
function export_c(arg16) {
  let local76 = (arg16?.meshData?.parts || []).find(
    (arg17) => arg17.role === "cover" || arg17.role === "drawer_cover",
  );
  if (!local76?.positions?.length) return null;
  let local77 = fn2([local76]);
  return {
    minX: local77.min[0],
    maxX: local77.max[0],
    width: local77.size[0],
    frontY: local77.min[1],
    backY: local77.max[1],
    thickness: local77.size[1],
    minZ: local77.min[2],
    maxZ: local77.max[2],
    height: local77.size[2],
    centerX: (local77.min[0] + local77.max[0]) / 2,
    centerZ: (local77.min[2] + local77.max[2]) / 2,
  };
}
function export_d(arg18, arg19) {
  return (
    (arg18.entities || []).find(
      (arg20) => arg20.drawerHandleMount?.drawerId === arg19 && !arg20.hidden,
    ) || null
  );
}
function export_e(arg21, arg22) {
  if (!arg21 || !arg22) return [];
  let local78 = arg21.width / 2 + (arg22.horizontalOffsetMm || 0),
    local79 = arg21.height - (arg22.topOffsetMm ?? arg21.height / 2),
    local80 = arg22.holeDiameterMm || 5,
    local81 = arg22.holePitchMm || 0;
  return local81 <= 0
    ? [
        {
          x: Math.round(local78 * 10) / 10,
          y: Math.round(local79 * 10) / 10,
          diameter: local80,
        },
      ]
    : [
        {
          x: Math.round((local78 - local81 / 2) * 10) / 10,
          y: Math.round(local79 * 10) / 10,
          diameter: local80,
        },
        {
          x: Math.round((local78 + local81 / 2) * 10) / 10,
          y: Math.round(local79 * 10) / 10,
          diameter: local80,
        },
      ];
}
function export_f(arg23) {
  let local82 = (arg23?.meshData?.parts || []).find(
    (arg24) => arg24.role === "door-leaf",
  );
  if (!local82?.positions?.length) return null;
  let local83 = fn2([local82]);
  return {
    minX: local83.min[0],
    maxX: local83.max[0],
    width: local83.size[0],
    frontY: local83.min[1],
    backY: local83.max[1],
    thickness: local83.size[1],
    minZ: local83.min[2],
    maxZ: local83.max[2],
    height: local83.size[2],
    centerX: (local83.min[0] + local83.max[0]) / 2,
    centerZ: (local83.min[2] + local83.max[2]) / 2,
  };
}
function export_g(arg25, arg26) {
  return (
    (arg25.entities || []).find(
      (arg27) => arg27.doorHandleMount?.doorId === arg26 && !arg27.hidden,
    ) || null
  );
}
function export_h(arg28, arg29) {
  if (!arg28)
    return {
      orientation: "vertical",
      topOffsetMm: 100,
      horizontalOffsetMm: 0,
    };
  let local84 = Math.min(45, Math.max(22, Math.round(arg28.width * 0.1))),
    local85 = Math.min(48, Math.max(24, Math.round(arg28.height * 0.12)));
  if (arg29 === "bottom")
    return {
      orientation: "horizontal",
      topOffsetMm: local85,
      horizontalOffsetMm: 0,
    };
  if (arg29 === "top")
    return {
      orientation: "horizontal",
      topOffsetMm: Math.round((arg28.height - local85) * 2) / 2,
      horizontalOffsetMm: 0,
    };
  let local86 =
    arg29 === "left"
      ? Math.round((arg28.width / 2 - local84) * 2) / 2
      : -Math.round((arg28.width / 2 - local84) * 2) / 2;
  return {
    orientation: "vertical",
    topOffsetMm: Math.round((arg28.height / 2) * 2) / 2,
    horizontalOffsetMm: local86,
  };
}
function export_i(arg30, arg31) {
  if (!arg30 || !arg31) return [];
  let local87 = arg30.width / 2 + (arg31.horizontalOffsetMm || 0),
    local88 = arg30.height - (arg31.topOffsetMm ?? arg30.height / 2),
    local89 = arg31.holeDiameterMm || 5,
    local90 = arg31.holePitchMm || 0;
  return local90 <= 0
    ? [
        {
          x: Math.round(local87 * 10) / 10,
          y: Math.round(local88 * 10) / 10,
          diameter: local89,
        },
      ]
    : arg31.orientation === "vertical"
      ? [
          {
            x: Math.round(local87 * 10) / 10,
            y: Math.round((local88 - local90 / 2) * 10) / 10,
            diameter: local89,
          },
          {
            x: Math.round(local87 * 10) / 10,
            y: Math.round((local88 + local90 / 2) * 10) / 10,
            diameter: local89,
          },
        ]
      : [
          {
            x: Math.round((local87 - local90 / 2) * 10) / 10,
            y: Math.round(local88 * 10) / 10,
            diameter: local89,
          },
          {
            x: Math.round((local87 + local90 / 2) * 10) / 10,
            y: Math.round(local88 * 10) / 10,
            diameter: local89,
          },
        ];
}
function export_j(
  arg32,
  arg33,
  {
    styleId: arg34,
    color: arg39 = "silver",
    orientation: arg35,
    holePitchMm: arg36,
    topOffsetMm: arg37,
    horizontalOffsetMm: arg38,
    holeDiameterMm: arg40 = 5,
  } = {},
) {
  let local91 = arg32.state,
    local92 = local91.entities.find((arg41) => arg41.id === arg33);
  if (!local92 || local92.locked) throw Error("门体不存在或已锁定");
  let local93 = local91.definitions[local92.componentId];
  if (local93?.doorSpec?.kind !== "wood")
    throw Error("当前仅支持海洋板木门配置拉手");
  let local94 = export_g(local91, arg33);
  if (!arg34 || arg34 === "none")
    return local94
      ? (arg32.transact("移除木门拉手", (arg42) => {
          arg42.entities = arg42.entities.filter(
            (arg43) => arg43.id !== local94.id,
          );
        }),
        {
          removed: true,
        })
      : {
          removed: false,
        };
  let local95 = export_f(local93);
  if (!local95) throw Error("未找到木门门板几何");
  let local96 = export_a[arg34];
  if (!local96) throw Error("未知的拉手款式");
  let local97 = export_h(local95, local93.doorSpec.hingeSide),
    local98 =
      arg35 === "vertical" || arg35 === "horizontal"
        ? arg35
        : local97.orientation,
    local99 =
      local96.holeCount === 1
        ? 0
        : Math.max(0, Number(arg36 ?? local96.defaultPitchMm)),
    local100 = Number.isFinite(Number(arg37))
      ? Number(arg37)
      : local97.topOffsetMm,
    local101 = Number.isFinite(Number(arg38))
      ? Number(arg38)
      : local97.horizontalOffsetMm,
    local102 =
      Number.isFinite(Number(arg40)) && Number(arg40) > 0
        ? Number(arg40)
        : local96.defaultHoleDiameterMm,
    local103 = local98 === "horizontal" ? local99 / 2 + 12 : 12,
    local104 = local98 === "vertical" ? local99 / 2 + 12 : 12;
  if (local100 < local104 || local100 > local95.height - local104)
    throw Error(
      "拉手距顶边距须在 " +
        Math.ceil(local104) +
        "—" +
        Math.floor(local95.height - local104) +
        " mm 之间",
    );
  if (
    local95.width / 2 + local101 < local103 ||
    local95.width / 2 - local101 < local103
  )
    throw Error("拉手孔距或水平偏移超出门板宽度");
  let local105 = export_b[arg39] ? arg39 : "silver",
    local106 = fn4(arg34, local99, local105),
    local107 = new THREE.Vector3(
      local95.centerX + local101,
      local95.frontY,
      local95.maxZ - local100,
    ),
    local108 = modelTransforms_buildEntityTransformMatrix(local92, local91),
    local109 = local107.applyMatrix4(local108).toArray(),
    local110 = new THREE.Quaternion(...local92.quaternion);
  local98 === "vertical" &&
    local110.multiply(
      new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        Math.PI / 2,
      ),
    );
  let local111 = local110.toArray(),
    local112 = {
      doorId: arg33,
      styleId: arg34,
      color: local105,
      orientation: local98,
      holePitchMm: local99,
      topOffsetMm: Math.round(local100 * 2) / 2,
      horizontalOffsetMm: Math.round(local101 * 2) / 2,
      holeDiameterMm: Math.round(local102 * 2) / 2,
    },
    local113 = export_i(local95, local112);
  return (
    arg32.transact("配置木门拉手（" + local96.name + "）", (arg44) => {
      arg44.definitions[local106.id] ||
        (arg44.definitions[local106.id] = local106);
      let local114 = arg44.entities.find(
        (arg45) => arg45.doorHandleMount?.doorId === arg33,
      );
      local114
        ? ((local114.componentId = local106.id),
          (local114.name = local106.name),
          (local114.position = local109),
          (local114.quaternion = local111),
          (local114.doorHandleMount = local112),
          (local114.handleDrills = local113))
        : arg44.entities.push(
            geometryCore_Wb("component", {
              componentId: local106.id,
              name: local106.name,
              position: local109,
              quaternion: local111,
              doorHandleMount: local112,
              handleDrills: local113,
            }),
          );
    }),
    {
      handleDef: local106,
      mount: local112,
      drills: local113,
    }
  );
}
function export_k(
  arg46,
  arg47,
  {
    styleId: arg48,
    color: arg51 = "silver",
    holePitchMm: arg49,
    topOffsetMm: arg50,
    horizontalOffsetMm: arg52 = 0,
    holeDiameterMm: arg53 = 5,
  } = {},
) {
  let local115 = arg46.state,
    local116 = local115.entities.find((arg54) => arg54.id === arg47);
  if (!local116 || local116.locked) throw Error("抽屉不存在或已锁定");
  let local117 = local115.definitions[local116.componentId],
    local118 = local117?.drawerSpec?.kind;
  if (!["wood", "aluminum-acrylic"].includes(local118))
    throw Error("当前仅支持海洋板或铝框抽屉配置拉手");
  let local119 = export_d(local115, arg47);
  if (!arg48 || arg48 === "none")
    return local119
      ? (arg46.transact("移除抽屉拉手", (arg55) => {
          arg55.entities = arg55.entities.filter(
            (arg56) => arg56.id !== local119.id,
          );
        }),
        {
          removed: true,
        })
      : {
          removed: false,
        };
  let local120 = null;
  if (local118 === "wood") {
    if (((local120 = export_c(local117)), !local120))
      throw Error("未找到抽屉面板几何");
  } else {
    let local136 = local117.meshData?.parts || [],
      local137 = local136.filter(
        (arg57) =>
          arg57.drawerStage === "drawer" &&
          (arg57.role === "front-frame" || arg57.role === "front-infill"),
      ),
      local138 = local137.length
        ? local137
        : local136.filter(
            (arg58) =>
              arg58.drawerStage === "drawer" &&
              arg58.role === "reference-profile",
          ),
      local139 = 1 / 0,
      local140 = -1 / 0,
      local141 = 1 / 0,
      local142 = 1 / 0,
      local143 = -1 / 0;
    for (let local144 of local138) {
      let local145 = local144.positions || [];
      for (let local146 = 0; local146 < local145.length; local146 += 3)
        (local145[local146] < local139 && (local139 = local145[local146]),
          local145[local146] > local140 && (local140 = local145[local146]),
          local145[local146 + 1] < local141 &&
            (local141 = local145[local146 + 1]),
          local145[local146 + 2] < local142 &&
            (local142 = local145[local146 + 2]),
          local145[local146 + 2] > local143 &&
            (local143 = local145[local146 + 2]));
    }
    if (!Number.isFinite(local139)) throw Error("未找到铝框抽屉前脸几何");
    local120 = {
      minX: local139,
      maxX: local140,
      centerX: (local139 + local140) / 2,
      width: local140 - local139,
      frontY: local141,
      minZ: local142,
      maxZ: local143,
      height: local143 - local142,
      hasFront: local137.length > 0,
    };
  }
  let local121 = export_a[arg48];
  if (!local121) throw Error("未知的拉手款式");
  let local122 =
      local121.holeCount === 1
        ? 0
        : Math.max(0, Number(arg49 ?? local121.defaultPitchMm)),
    local123 =
      local118 === "aluminum-acrylic" && !local120.hasFront
        ? 10
        : Math.round((local120.height / 2) * 2) / 2,
    local124 = Number.isFinite(Number(arg50)) ? Number(arg50) : local123,
    local125 = Number.isFinite(Number(arg52)) ? Number(arg52) : 0,
    local126 =
      Number.isFinite(Number(arg53)) && Number(arg53) > 0
        ? Number(arg53)
        : local121.defaultHoleDiameterMm,
    local127 = local118 === "aluminum-acrylic" && !local120.hasFront ? 8 : 12;
  if (local124 < local127 || local124 > local120.height - local127)
    throw Error(
      "拉手距顶边距须在 " +
        local127 +
        "—" +
        Math.round(local120.height - local127) +
        " mm 之间",
    );
  let local128 = local122 / 2 + 12;
  if (
    local120.width / 2 + local125 < local128 ||
    local120.width / 2 - local125 < local128
  )
    throw Error("拉手孔距或水平偏移超出抽面宽度");
  let local129 = export_b[arg51] ? arg51 : "silver",
    local130 = fn4(arg48, local122, local129, {
      withAluRailFasteners: local118 === "aluminum-acrylic",
    }),
    local131 = new THREE.Vector3(
      local120.centerX + local125,
      local120.frontY,
      local120.maxZ - local124,
    ),
    local132 = modelTransforms_buildEntityTransformMatrix(local116, local115),
    local133 = local131.applyMatrix4(local132).toArray(),
    local134 = {
      drawerId: arg47,
      drawerKind: local118,
      styleId: arg48,
      color: local129,
      holePitchMm: local122,
      topOffsetMm: Math.round(local124 * 2) / 2,
      horizontalOffsetMm: Math.round(local125 * 2) / 2,
      holeDiameterMm: Math.round(local126 * 2) / 2,
    },
    local135 = local118 === "wood" ? export_e(local120, local134) : [];
  return (
    arg46.transact("配置抽屉拉手（" + local121.name + "）", (arg59) => {
      arg59.definitions[local130.id] ||
        (arg59.definitions[local130.id] = local130);
      let local147 = arg59.entities.find(
        (arg60) => arg60.drawerHandleMount?.drawerId === arg47,
      );
      local147
        ? ((local147.componentId = local130.id),
          (local147.name = local130.name),
          (local147.position = local133),
          (local147.quaternion = [...local116.quaternion]),
          (local147.drawerHandleMount = local134),
          (local147.handleDrills = local135))
        : arg59.entities.push(
            geometryCore_Wb("component", {
              componentId: local130.id,
              name: local130.name,
              position: local133,
              quaternion: [...local116.quaternion],
              drawerHandleMount: local134,
              handleDrills: local135,
            }),
          );
    }),
    {
      handleDef: local130,
      mount: local134,
      drills: local135,
    }
  );
}
function export_l(
  arg61,
  arg62,
  { styleId: arg63, color: arg64 = "silver", holePitchMm: arg65 = null } = {},
) {
  if (!arg63 || arg63 === "none") return null;
  let local148 = export_a[arg63];
  if (!local148) return null;
  let local149 = arg61.definitions?.[arg62?.componentId],
    local150 = local149?.drawerSpec?.kind;
  if (!local150) return null;
  let local151,
    local152,
    local153,
    local154,
    local155 = null;
  if (local150 === "wood") {
    let local167 = export_c(local149);
    if (!local167) return null;
    ((local151 = local167.centerX),
      (local152 = local167.frontY),
      (local153 = (local167.minZ + local167.maxZ) / 2),
      (local154 = local167.width),
      (local155 = local167));
  } else {
    if (local150 === "aluminum-acrylic") {
      let local168 = local149.meshData?.parts || [],
        local169 = local168.filter(
          (arg66) =>
            arg66.drawerStage === "drawer" &&
            (arg66.role === "front-frame" || arg66.role === "front-infill"),
        ),
        local170 = local169.length
          ? local169
          : local168.filter(
              (arg67) =>
                arg67.drawerStage === "drawer" &&
                arg67.role === "reference-profile",
            );
      if (!local170.length) return null;
      let local171 = 1 / 0,
        local172 = -1 / 0,
        local173 = 1 / 0,
        local174 = 1 / 0,
        local175 = -1 / 0;
      for (let local176 of local170) {
        let local177 = local176.positions || [];
        for (let local178 = 0; local178 < local177.length; local178 += 3)
          (local177[local178] < local171 && (local171 = local177[local178]),
            local177[local178] > local172 && (local172 = local177[local178]),
            local177[local178 + 1] < local173 &&
              (local173 = local177[local178 + 1]),
            local177[local178 + 2] < local174 &&
              (local174 = local177[local178 + 2]),
            local177[local178 + 2] > local175 &&
              (local175 = local177[local178 + 2]));
      }
      if (!Number.isFinite(local171)) return null;
      ((local151 = (local171 + local172) / 2),
        (local152 = local173),
        (local153 = local169.length
          ? (local174 + local175) / 2
          : local175 - 10),
        (local154 = local172 - local171));
    } else return null;
  }
  let local156 = (local148.pitchesMm || [local148.defaultPitchMm]).filter(
      (arg68) => arg68 + 32 <= local154,
    ),
    local157 =
      local148.holeCount === 1 ? 0 : Number(arg65 ?? local148.defaultPitchMm);
  if (
    local148.holeCount > 1 &&
    local157 + 32 > local154 &&
    ((local157 = local156.length ? local156[local156.length - 1] : 0),
    !local157)
  )
    return null;
  let local158 = export_b[arg64] ? arg64 : "silver",
    local159 = fn4(arg63, local157, local158, {
      withAluRailFasteners: local150 === "aluminum-acrylic",
    }),
    local160 = new THREE.Vector3(local151, local152, local153),
    local161 = modelTransforms_buildEntityTransformMatrix(arg62, arg61),
    local162 = local160.applyMatrix4(local161).toArray(),
    local163 = local155 ? Math.round((local155.maxZ - local153) * 2) / 2 : 10,
    local164 = {
      drawerId: arg62.id,
      drawerKind: local150,
      styleId: arg63,
      color: local158,
      holePitchMm: local157,
      topOffsetMm: local163,
      horizontalOffsetMm: 0,
      holeDiameterMm: local148.defaultHoleDiameterMm,
    },
    local165 = local155 ? export_e(local155, local164) : [];
  arg61.definitions[local159.id] || (arg61.definitions[local159.id] = local159);
  let local166 = geometryCore_Wb("component", {
    componentId: local159.id,
    name: local159.name,
    position: local162,
    quaternion: [...arg62.quaternion],
    drawerHandleMount: local164,
    ...(local165.length
      ? {
          handleDrills: local165,
        }
      : {}),
  });
  return (arg61.entities.push(local166), local166);
}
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
  export_k as k,
  export_l as l,
};
