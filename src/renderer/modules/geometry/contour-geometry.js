// 模块：contour-geometry
// 职责：闭合轮廓与多边形面积/合法性校验
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  B as materialCatalog_B,
  a as materialCatalog_a,
  c as materialCatalog_c,
  e as materialCatalog_e,
  m as materialCatalog_m,
} from "../materials/material-catalog.js";
import * as THREE from "three";
function buildMachinedBoardGeometry(boardEntity) {
  let local1 = boardEntity.boardMachining?.solidMesh;
  if (!local1?.positions?.length || !local1?.indices?.length) return null;
  let local2 = new THREE.BufferGeometry();
  (local2.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(local1.positions, 3),
  ),
    local2.setIndex(local1.indices));
  let local3 = local2.toNonIndexed();
  (local2.dispose(), local3.computeVertexNormals());
  let local4 = local3.getAttribute("position"),
    local5 = local3.getAttribute("normal"),
    local6 = new Float32Array(local4.count * 2);
  for (let local7 = 0; local7 < local4.count; local7++) {
    let local8 = Math.abs(local5.getX(local7)),
      local9 = Math.abs(local5.getY(local7)),
      local10 = Math.abs(local5.getZ(local7)),
      local11 = local4.getX(local7),
      local12 = local4.getY(local7),
      local13 = local4.getZ(local7);
    local10 >= local8 && local10 >= local9
      ? ((local6[local7 * 2] = local11), (local6[local7 * 2 + 1] = local12))
      : local8 >= local9
        ? ((local6[local7 * 2] = local12), (local6[local7 * 2 + 1] = local13))
        : ((local6[local7 * 2] = local11), (local6[local7 * 2 + 1] = local13));
  }
  return (
    local3.setAttribute("uv", new THREE.BufferAttribute(local6, 2)),
    local3
  );
}
function buildLayeredBoardGeometry(boardEntity_2) {
  let local14 = boardEntity_2.boardMachining.layers,
    local15 = [];
  for (let local17 of local14) {
    let local18 = local17.z1 - local17.z0;
    if (!(local18 > 0.000001) || !local17.rings?.length) continue;
    let local19 = [],
      local20 = [];
    for (let local21 of local17.rings)
      (materialCatalog_a(local21) > 0 ? local19 : local20).push(local21);
    let fn7 = (arg3, arg4) => {
      let local22 = false;
      for (
        let local23 = 0, local24 = arg4.length - 1;
        local23 < arg4.length;
        local24 = local23++
      ) {
        let local25 = arg4[local23],
          local26 = arg4[local24];
        local25[1] > arg3[1] != local26[1] > arg3[1] &&
          arg3[0] <
            ((local26[0] - local25[0]) * (arg3[1] - local25[1])) /
              (local26[1] - local25[1]) +
              local25[0] &&
          (local22 = !local22);
      }
      return local22;
    };
    for (let local27 of local19) {
      let local28 = new THREE.Shape(
        local27.map((arg5) => new THREE.Vector2(...arg5)),
      );
      for (let local30 of local20)
        fn7(local30[0], local27) &&
          local28.holes.push(
            new THREE.Path(local30.map((arg6) => new THREE.Vector2(...arg6))),
          );
      let local29 = new THREE.ExtrudeGeometry(local28, {
        depth: local18,
        steps: 1,
        bevelEnabled: false,
        curveSegments: 1,
      });
      (local29.translate(0, 0, local17.z0),
        local15.push(local29.index ? local29.toNonIndexed() : local29));
    }
  }
  if (!local15.length) return null;
  let local16 = new THREE.BufferGeometry();
  for (let local31 of ["position", "normal", "uv"]) {
    if (!local15.every((arg7) => arg7.getAttribute(local31))) continue;
    let local32 = local15[0].getAttribute(local31).itemSize,
      local33 = local15.reduce(
        (arg8, arg9) => arg8 + arg9.getAttribute(local31).array.length,
        0,
      ),
      local34 = new Float32Array(local33),
      local35 = 0;
    for (let local36 of local15)
      (local34.set(local36.getAttribute(local31).array, local35),
        (local35 += local36.getAttribute(local31).array.length));
    local16.setAttribute(local31, new THREE.BufferAttribute(local34, local32));
  }
  for (let local37 of local15) local37.dispose();
  return local16;
}
function createContourFromPoints(points) {
  if (!Array.isArray(points) || points.length < 3)
    throw Error("闭合轮廓至少需要三个点");
  let local38 = points[0].clone(),
    local39 = points[1].clone().sub(local38);
  if (local39.length() < 0.000001) throw Error("轮廓点重合");
  local39.normalize();
  let local40;
  for (let local45 = 2; local45 < points.length; local45++) {
    let local46 = new THREE.Vector3().crossVectors(
      local39,
      points[local45].clone().sub(local38),
    );
    if (local46.lengthSq() > 1e-12) {
      local40 = local46.normalize();
      break;
    }
  }
  if (!local40) throw Error("轮廓面积过小");
  if (
    points.some(
      (arg11) => Math.abs(arg11.clone().sub(local38).dot(local40)) > 0.00001,
    )
  )
    throw Error("闭合轮廓必须共面");
  let local41 = new THREE.Vector3().crossVectors(local40, local39),
    local42 = new THREE.Matrix4().makeBasis(local39, local41, local40),
    local43 = new THREE.Quaternion().setFromRotationMatrix(local42),
    local44 = points.map((arg12) => {
      let local47 = arg12.clone().sub(local38);
      return [local47.dot(local39), local47.dot(local41)];
    });
  return (
    materialCatalog_c(local44),
    {
      position: local38.toArray(),
      quaternion: local43.toArray(),
      polygon: local44,
      depth: 0,
    }
  );
}
function buildContourSolidGeometry(contour) {
  if (
    (contour.boardMachining?.solidMesh ||
      contour.boardMachining?.layers?.length) &&
    materialCatalog_B(contour)
  ) {
    let local51 =
      buildMachinedBoardGeometry(contour) || buildLayeredBoardGeometry(contour);
    if (local51)
      return (
        contour.depth < 0 && local51.translate(0, 0, contour.depth),
        local51.computeBoundingBox(),
        local51.computeBoundingSphere(),
        local51
      );
  }
  if (
    (materialCatalog_e(contour.polygon, contour.holes),
    !Number.isFinite(contour.depth) || Math.abs(contour.depth) > 1000000)
  )
    throw Error("推拉深度无效");
  let local48 = new THREE.Shape(
    contour.polygon.map((arg14) => new THREE.Vector2(...arg14)),
  );
  for (let local52 of contour.holes || [])
    local48.holes.push(
      new THREE.Path(local52.map((arg15) => new THREE.Vector2(...arg15))),
    );
  for (let {
    center: [local56, local57],
    diameter: local53,
    shape: local54,
    slotLength: local55,
  } of materialCatalog_m(contour)?.holes || []) {
    let local58 = new THREE.Path();
    if (local54 === "slot") {
      let local59 = local53 / 2,
        local60 = (local55 - local53) / 2;
      (local58.absarc(local56, local57 + local60, local59, 0, Math.PI, false),
        local58.lineTo(local56 - local59, local57 - local60),
        local58.absarc(
          local56,
          local57 - local60,
          local59,
          Math.PI,
          Math.PI * 2,
          false,
        ),
        local58.closePath());
    } else local58.absarc(local56, local57, local53 / 2, 0, Math.PI * 2, true);
    local48.holes.push(local58);
  }
  let local49 = Math.abs(contour.depth),
    local50 =
      local49 < 1e-8
        ? new THREE.ShapeGeometry(local48)
        : new THREE.ExtrudeGeometry(local48, {
            depth: local49,
            steps: 1,
            bevelEnabled: false,
            curveSegments: contour.pegboard ? 24 : 1,
          });
  return (
    contour.depth < 0 && local50.translate(0, 0, contour.depth),
    local50.computeVertexNormals(),
    local50.computeBoundingBox(),
    local50.computeBoundingSphere(),
    local50
  );
}
function pushPullContourFace(face, deltaDepth, positionMode = 1) {
  if (face.type !== "face" || face.locked || face.hidden)
    throw Error("请选择未锁定的轮廓面或块体");
  let local61 = face.scale?.[2] ?? 1,
    local62 = ((face.depth < 0 ? -1 : 1) * deltaDepth) / Math.abs(local61);
  if (!Number.isFinite(deltaDepth) || Math.abs(face.depth + local62) > 1000000)
    throw Error("推拉深度须在±1000000 mm以内");
  let local63 = {
    ...structuredClone(face),
    depth: face.depth + local62,
  };
  return (
    positionMode === 0 &&
      (local63.position = new THREE.Vector3(...face.position)
        .add(
          new THREE.Vector3(0, 0, -local62 * local61).applyQuaternion(
            new THREE.Quaternion(...face.quaternion),
          ),
        )
        .toArray()),
    local63
  );
}
var cross2D = (arg19, arg20) => arg19[0] * arg20[1] - arg19[1] * arg20[0],
  sub2D = (arg21, arg22) => [arg21[0] - arg22[0], arg21[1] - arg22[1]],
  isCollinearForward2D = (arg23, arg24, arg25, arg26) => {
    let local64 = sub2D(arg24, arg23),
      local65 = sub2D(arg26, arg25),
      local66 = Math.hypot(...local64) * Math.hypot(...local65);
    return (
      local66 > 1e-9 &&
      Math.abs(cross2D(local64, local65)) < local66 * 1e-7 &&
      local64[0] * local65[0] + local64[1] * local65[1] > 0 &&
      Math.abs(cross2D(local64, sub2D(arg25, arg23))) <
        Math.hypot(...local64) * 0.000001
    );
  };
function intersectLines2D(arg27, arg28, arg29, arg30) {
  let local67 = sub2D(arg28, arg27),
    local68 = sub2D(arg30, arg29),
    local69 = cross2D(local67, local68);
  if (
    Math.abs(local69) <
    1e-10 * Math.hypot(...local67) * Math.hypot(...local68)
  )
    throw Error("侧面相邻边平行，不能保持直线轮廓");
  let local70 = cross2D(sub2D(arg29, arg27), local68) / local69;
  return [arg27[0] + local67[0] * local70, arg27[1] + local67[1] * local70];
}
function pushBoardSideEdge(face_2, edgeIndex, edgePoint) {
  if (
    face_2.type !== "face" ||
    face_2.locked ||
    face_2.hidden ||
    !Array.isArray(face_2.polygon) ||
    !Number.isInteger(edgeIndex) ||
    edgeIndex < 0 ||
    edgeIndex >= face_2.polygon.length ||
    !Array.isArray(edgePoint) ||
    edgePoint.length !== 2 ||
    edgePoint.some(
      (arg34) => !Number.isFinite(arg34) || Math.abs(arg34) > 1000000,
    )
  )
    throw Error("板材侧推参数无效");
  if (face_2.pegboard)
    throw Error("洞洞板参数孔阵不能直接侧推，请在洞洞板尺寸设置中调整外形");
  let local71 = face_2.polygon,
    local72 = local71.length,
    fn8 = (arg35) => (arg35 + 1) % local72,
    fn9 = (arg36) => (arg36 + local72 - 1) % local72,
    local73 = edgeIndex,
    local74 = fn8(edgeIndex),
    local75 = 0;
  for (
    ;
    isCollinearForward2D(
      local71[fn9(local73)],
      local71[local73],
      local71[local73],
      local71[local74],
    ) && ++local75 < local72;
  )
    local73 = fn9(local73);
  for (
    local75 = 0;
    isCollinearForward2D(
      local71[local73],
      local71[local74],
      local71[local74],
      local71[fn8(local74)],
    ) && ++local75 < local72;
  )
    local74 = fn8(local74);
  if (local73 === local74) throw Error("板材侧面边线退化");
  let local76 = structuredClone(face_2),
    local77 = local76.polygon,
    local78 = materialCatalog_a(local71),
    local79 = [
      local71[local73][0] + edgePoint[0],
      local71[local73][1] + edgePoint[1],
    ],
    local80 = [
      local71[local74][0] + edgePoint[0],
      local71[local74][1] + edgePoint[1],
    ];
  local77[local73] = intersectLines2D(
    local71[fn9(local73)],
    local71[local73],
    local79,
    local80,
  );
  for (let local81 = fn8(local73); local81 !== local74; local81 = fn8(local81))
    local77[local81] = [
      local71[local81][0] + edgePoint[0],
      local71[local81][1] + edgePoint[1],
    ];
  if (
    ((local77[local74] = intersectLines2D(
      local79,
      local80,
      local71[local74],
      local71[fn8(local74)],
    )),
    Math.sign(materialCatalog_a(local77)) !== Math.sign(local78))
  )
    throw Error("侧推越过对边，板材轮廓已翻转");
  return (materialCatalog_e(local77, local76.holes || []), local76);
}
export {
  createContourFromPoints,
  buildContourSolidGeometry,
  pushPullContourFace,
  pushBoardSideEdge,
};
