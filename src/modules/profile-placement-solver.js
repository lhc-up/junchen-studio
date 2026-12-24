// 模块：profile-placement-solver
// 职责：型材布局与候选位置求解
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  Eb as geometryCore_Eb,
  O as geometryCore_O,
  P as geometryCore_P,
} from "./geometry-core.js";
import * as THREE from "three";
var WORLD_UP = new THREE.Vector3(0, 0, 1),
  toVector3 = (arg1) => new THREE.Vector3(...arg1),
  roundCoordinate = (arg2) => Math.round(arg2 * 100000) / 100000,
  projectExtent = (arg3, arg4) => {
    let local1 = arg3.map((arg5) => arg5.dot(arg4));
    return [Math.min(...local1), Math.max(...local1)];
  },
  overlapLength = (arg6, arg7) =>
    Math.min(arg6[1], arg7[1]) - Math.max(arg6[0], arg7[0]);
function findProfilePlacementCandidates(
  doc,
  {
    cameraPosition: cameraPosition_2 = null,
    minHeight: minHeight_2 = 200,
  } = {},
) {
  let local2 = doc.entities
      .filter(
        (arg11) =>
          arg11.type === "component" &&
          !arg11.hidden &&
          doc.definitions[arg11.componentId]?.kind === "profile" &&
          Number.isFinite(arg11.length),
      )
      .map((arg12) => {
        let local10 = doc.definitions[arg12.componentId],
          local11 = geometryCore_O(arg12, local10);
        return {
          entity: arg12,
          axis: local11.axis,
          corners: [
            ...geometryCore_P(arg12, local10, 0, local11),
            ...geometryCore_P(arg12, local10, 1, local11),
          ],
        };
      }),
    local3 = new Map(local2.map((arg13) => [arg13.entity.id, arg13])),
    local4 = new Map(),
    local5 = geometryCore_Eb(doc, {
      cameraPosition: cameraPosition_2,
    }),
    local6 = new Set(
      local5.map(
        (arg14) =>
          [...arg14.profileIds].sort().join("|") +
          "|" +
          arg14.axes.n.map((arg15) => Math.round(arg15)).join(","),
      ),
    ),
    local7 = local2.filter(
      (arg16) => Math.abs(arg16.axis.dot(WORLD_UP)) > 0.999,
    ),
    local8 = local2.filter(
      (arg17) => Math.abs(arg17.axis.dot(WORLD_UP)) < 0.001,
    );
  for (let local12 of local8)
    for (let local13 of cameraPosition_2 ? [1, -1] : [1]) {
      let local14 = local12.axis
          .clone()
          .setZ(0)
          .normalize()
          .multiplyScalar(local13),
        local15 = local14.clone().cross(WORLD_UP).normalize(),
        fn5 = (arg18) => ({
          member: arg18,
          u: projectExtent(arg18.corners, local14),
          v: projectExtent(arg18.corners, WORLD_UP),
          n: projectExtent(arg18.corners, local15),
        }),
        local16 = fn5(local12);
      for (let local17 of local8) {
        if (local17 === local12 || Math.abs(local17.axis.dot(local14)) < 0.999)
          continue;
        let local18 = fn5(local17);
        if (
          Math.abs(local16.u[0] - local18.u[0]) > 0.5 ||
          Math.abs(local16.u[1] - local18.u[1]) > 0.5 ||
          overlapLength(local16.n, local18.n) < 0.1 ||
          local18.v[0] - local16.v[1] < minHeight_2 - 0.5 ||
          local18.v[0] - local16.v[1] > 3000
        )
          continue;
        let local19 = local7
            .map(fn5)
            .filter(
              (arg19) =>
                overlapLength(arg19.n, local16.n) > 0.1 &&
                overlapLength(arg19.n, local18.n) > 0.1 &&
                arg19.v[0] <= local16.v[1] + 0.5 &&
                arg19.v[1] >= local18.v[0] - 0.5,
            ),
          local20 = local19.find(
            (arg20) => Math.abs(arg20.u[1] - local16.u[0]) <= 0.5,
          ),
          local21 = local19.find(
            (arg21) => Math.abs(arg21.u[0] - local16.u[1]) <= 0.5,
          );
        if (!local20 || !local21 || local20.member === local21.member) continue;
        let local22 = [
            local12.entity.id,
            local21.member.entity.id,
            local17.entity.id,
            local20.member.entity.id,
          ],
          local23 =
            [...local22].sort().join("|") +
            "|" +
            local15
              .toArray()
              .map((arg22) => Math.round(arg22))
              .join(",");
        local6.has(local23) ||
          (local6.add(local23),
          local5.push({
            profileIds: local22,
            axes: {
              n: local15.toArray(),
            },
          }));
      }
    }
  for (let local24 of local8)
    for (let local25 of cameraPosition_2 ? [1, -1] : [1]) {
      let local26 = local24.axis
          .clone()
          .setZ(0)
          .normalize()
          .multiplyScalar(local25),
        local27 = local26.clone().cross(WORLD_UP).normalize(),
        fn6 = (arg23) => ({
          member: arg23,
          u: projectExtent(arg23.corners, local26),
          v: projectExtent(arg23.corners, WORLD_UP),
          n: projectExtent(arg23.corners, local27),
        }),
        local28 = fn6(local24),
        local29 = local7
          .map(fn6)
          .filter(
            (arg24) =>
              overlapLength(arg24.n, local28.n) > 0.1 &&
              arg24.v[0] < local28.v[0] - (minHeight_2 - 0.5) &&
              arg24.v[1] >= local28.v[0] - 0.5,
          ),
        local30 = local29.filter(
          (arg25) => Math.abs(arg25.u[1] - local28.u[0]) <= 0.5,
        ),
        local31 = local29.filter(
          (arg26) => Math.abs(arg26.u[0] - local28.u[1]) <= 0.5,
        );
      for (let local32 of local30)
        for (let local33 of local31) {
          if (
            local32.member === local33.member ||
            Math.abs(local32.v[0] - local33.v[0]) > 0.5
          )
            continue;
          let local34 = [
              null,
              local33.member.entity.id,
              local24.entity.id,
              local32.member.entity.id,
            ],
            local35 =
              "open-bottom|" +
              local34.filter(Boolean).sort().join("|") +
              "|" +
              local27
                .toArray()
                .map((arg27) => Math.round(arg27))
                .join(",");
          local6.has(local35) ||
            (local6.add(local35),
            local5.push({
              profileIds: local34,
              axes: {
                n: local27.toArray(),
              },
              bottomDatum: "post-ends",
            }));
        }
    }
  for (let local36 of local5) {
    let local37 = toVector3(local36.axes.n);
    if (Math.abs(local37.dot(WORLD_UP)) > 0.001) continue;
    let local38 = WORLD_UP.clone().cross(local37).normalize(),
      local39 = WORLD_UP,
      local40 = local36.profileIds.map((arg28) =>
        arg28 ? local3.get(arg28) : null,
      ),
      local41 = local36.bottomDatum === "post-ends";
    if (local40.some((arg29, arg30) => !arg29 && !(local41 && arg30 === 0)))
      continue;
    let local42 = local40.filter(
        (arg31) => arg31 && Math.abs(arg31.axis.dot(local39)) > 0.999,
      ),
      local43 = local40.filter(
        (arg32) => arg32 && Math.abs(arg32.axis.dot(local38)) > 0.999,
      );
    if (local42.length !== 2 || local43.length !== (local41 ? 1 : 2)) continue;
    let fn7 = (arg33) => ({
        member: arg33,
        u: projectExtent(arg33.corners, local38),
        v: projectExtent(arg33.corners, local39),
        n: projectExtent(arg33.corners, local37),
      }),
      local44 = local42
        .map(fn7)
        .sort((arg34, arg35) => arg34.u[0] - arg35.u[0]),
      local45 = local43
        .map(fn7)
        .sort((arg36, arg37) => arg36.v[0] - arg37.v[0]),
      [local46, local47] = local44,
      [local48, local49] = local41 ? [null, local45[0]] : local45,
      local50 = Math.max(local46.v[0], local47.v[0]),
      local51 = [
        local46.u[1],
        local47.u[0],
        local41 ? local50 : local48.v[1],
        local49.v[0],
      ],
      local52 = [
        local46.u[0],
        local47.u[1],
        local41 ? local50 : local48.v[0],
        local49.v[1],
      ];
    if (
      local51[1] - local51[0] < 150 ||
      local51[3] - local51[2] < minHeight_2 - 0.5 ||
      local51[1] - local51[0] > 12000 ||
      local51[3] - local51[2] > 3000
    )
      continue;
    let local53 = [local48, local47, local49, local46],
      local54 = local53.filter(Boolean),
      local55 = Math.max(...local54.map((arg38) => arg38.n[0]));
    if (Math.min(...local54.map((arg39) => arg39.n[1])) - local55 < 0.1)
      continue;
    let local56 = Math.max(...local54.map((arg40) => arg40.n[1]));
    if (
      cameraPosition_2 &&
      toVector3(cameraPosition_2).dot(local37) - local56 < -0.1
    )
      continue;
    let local57 = local2
      .filter((arg41) => !local54.some((arg42) => arg42.member === arg41))
      .map(fn7)
      .filter(
        (arg43) =>
          overlapLength(arg43.u, [local51[0], local51[1]]) > 0.1 &&
          overlapLength(arg43.v, [local51[2], local51[3]]) > 0.1,
      );
    if (
      local57.some(
        (arg44) => overlapLength(arg44.n, [local56 - 6, local56]) > 0.1,
      )
    )
      continue;
    let local58 = {
        u: local38.toArray(),
        v: local39.toArray(),
        n: local37.toArray(),
      },
      local59 = local38
        .clone()
        .multiplyScalar(local51[0])
        .addScaledVector(local39, local51[2])
        .addScaledVector(local37, local56),
      local60 = new THREE.Quaternion().setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(local38, local39, local37),
      ),
      local61 = {
        id:
          (local41 ? "open-bottom|" : "") +
          local54
            .map((arg45) => arg45.member.entity.id)
            .sort()
            .join("|"),
        profileIds: local53.map((arg46) => arg46?.member.entity.id || null),
        sourceTransforms: local53.map((arg47) => {
          if (!arg47) return null;
          let {
            position: local64,
            quaternion: local65,
            length: local66,
            scale: local67,
          } = arg47.member.entity;
          return {
            position: [...local64],
            quaternion: [...local65],
            length: local66,
            scale: local67 ? [...local67] : void 0,
          };
        }),
        ...(local41
          ? {
              bottomDatum: "post-ends",
            }
          : {}),
        obstacles: local57.map((arg48) => ({
          id: arg48.member.entity.id,
          u: arg48.u,
          v: arg48.v,
          n: arg48.n,
        })),
        axes: local58,
        outer: local52.map(roundCoordinate),
        inner: local51.map(roundCoordinate),
        plane: roundCoordinate(local56),
        position: local59.toArray().map(roundCoordinate),
        center: local59
          .clone()
          .addScaledVector(local38, (local51[1] - local51[0]) / 2)
          .addScaledVector(local39, (local51[3] - local51[2]) / 2)
          .toArray()
          .map(roundCoordinate),
        quaternion: local60.toArray(),
        openingWidth: roundCoordinate(local51[1] - local51[0]),
        openingHeight: roundCoordinate(local51[3] - local51[2]),
        borderWidths: {
          left: roundCoordinate(local46.u[1] - local46.u[0]),
          right: roundCoordinate(local47.u[1] - local47.u[0]),
          top: roundCoordinate(local49.v[1] - local49.v[0]),
          bottom: local41 ? 0 : roundCoordinate(local48.v[1] - local48.v[0]),
        },
        sharedSides: {
          left: false,
          right: false,
          top: false,
          bottom: false,
        },
      },
      local62 = [...local61.inner, ...local61.axes.n]
        .map(roundCoordinate)
        .join("|"),
      local63 = local4.get(local62);
    (!local63 ||
      !cameraPosition_2 ||
      toVector3(cameraPosition_2).dot(local37) - local61.plane <
        toVector3(cameraPosition_2).dot(local37) - local63.plane) &&
      local4.set(local62, local61);
  }
  let local9 = [...local4.values()];
  for (let local68 of local9)
    for (let local69 of local9)
      if (!(
        local69 === local68 ||
        local68.axes.n.some(
          (arg49, arg50) => Math.abs(arg49 - local69.axes.n[arg50]) > 0.001,
        ) ||
        Math.abs(local68.plane - local69.plane) > 0.5
      )) {
        for (let [local70, local71, local72] of [
          ["left", 3, 1],
          ["right", 1, 3],
          ["top", 2, 0],
          ["bottom", 0, 2],
        ])
          local68.profileIds[local71] &&
            local68.profileIds[local71] === local69.profileIds[local72] &&
            (local68.sharedSides[local70] = true);
      }
  return local9.sort((arg51, arg52) =>
    cameraPosition_2
      ? toVector3(arg51.position).distanceTo(toVector3(cameraPosition_2)) -
        toVector3(arg52.position).distanceTo(toVector3(cameraPosition_2))
      : arg51.id.localeCompare(arg52.id),
  );
}
export { findProfilePlacementCandidates };
