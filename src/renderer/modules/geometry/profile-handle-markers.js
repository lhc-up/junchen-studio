// 模块：profile-handle-markers
// 职责：型材捕捉/推拉把手与板件标记的可视化对象构建
import * as THREE from "three";
import { O as geometryCore_O, P as geometryCore_P } from "./geometry-core.js";

export class ProfileHandleMarkers {
  constructor(arg66) {
    ((this.view = arg66),
      (this.root = new THREE.Group()),
      arg66.scene.add(this.root),
      (this.arrows = []),
      (this.markers = []),
      (this.boardMarkers = []),
      (this.id = null));
  }
  ["clear"]() {
    for (let local65 of [...this.root.children])
      (local65.traverse((arg67) => {
        (arg67.geometry?.dispose(), arg67.material?.dispose());
      }),
        this.root.remove(local65));
    ((this.arrows = []), (this.markers = []), (this.boardMarkers = []));
  }
  ["rebuild"](arg68 = null) {
    this.clear();
    let local66 = this.view,
      local67 = [
        ...new Set([
          ...(this.id ? [this.id] : [...local66.app.doc.selection]),
          ...(this.hoverId ? [this.hoverId] : []),
        ]),
      ];
    for (let local68 of local67) {
      let local69 =
          arg68?.id === local68
            ? arg68
            : local66.app.doc.state.entities.find(
                (arg69) => arg69.id === local68,
              ),
        local70 =
          local69 && local66.app.doc.state.definitions[local69.componentId];
      if (!local69 || local69.hidden) continue;
      let local71 = local66.objects.get(local68);
      if (!local71?.visible) continue;
      if (local69.type === "panel" || local69.type === "face") {
        let local73 =
            local69.type === "panel"
              ? [
                  [0, 0],
                  [local69.size[0], 0],
                  [local69.size[0], local69.size[1]],
                  [0, local69.size[1]],
                ]
              : local69.polygon,
          local74 = local69.type === "panel" ? local69.size[2] : local69.depth,
          local75 = Math.abs(local74) > 1e-8 ? [0, local74] : [0],
          local76 = [];
        for (let local79 of local75)
          for (let [local80, local81] of local73)
            local76.push(local80, local81, local79);
        let local77 = new THREE.BufferGeometry();
        local77.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(local76, 3),
        );
        let local78 = new THREE.Points(
          local77,
          new THREE.PointsMaterial({
            color: 1673807,
            size: 7,
            sizeAttenuation: false,
            depthTest: false,
            depthWrite: false,
          }),
        );
        ((local78.userData.boardOwner = local68),
          (local78.matrixAutoUpdate = false),
          (local78.frustumCulled = false),
          (local78.raycast = () => {}),
          (local78.renderOrder = 8),
          this.root.add(local78),
          this.boardMarkers.push(local78));
        continue;
      }
      if (local70?.shaftGuardSpec?.kind === "shaft" && this.id === local68) {
        let local82 = new THREE.Quaternion(
            ...(arg68?.id === local68
              ? local69.quaternion
              : local71.quaternion.toArray()),
          ).normalize(),
          local83 = new THREE.Vector3(
            ...(arg68?.id === local68
              ? local69.position
              : local71.position.toArray()),
          ),
          local84 = new THREE.Vector3(0, 0, 1).applyQuaternion(local82),
          local85 =
            arg68?.id === local68 && Number.isFinite(local69.length)
              ? local69.length
              : local70.shaftGuardSpec.lengthMm * (local71.scale?.z || 1),
          local86 = local83.clone().addScaledVector(local84, local85);
        for (let local87 of [0, 1]) {
          let local88 = new THREE.Group();
          (local88.position.copy(local87 ? local86 : local83),
            local88.quaternion.setFromUnitVectors(
              new THREE.Vector3(0, 1, 0),
              local84.clone().multiplyScalar(local87 ? 1 : -1),
            ),
            (local88.userData.profileOwner = local68),
            (local88.userData.profileOffset = local88.position
              .clone()
              .sub(local71?.position || local83)));
          let local89 = new THREE.MeshBasicMaterial({
              color: local87 ? 2260694 : 14845734,
              depthTest: false,
            }),
            local90 = new THREE.Mesh(
              new THREE.CylinderGeometry(3, 3, 28, 16),
              local89,
            );
          local90.position.y = 16;
          let local91 = new THREE.Mesh(
            new THREE.ConeGeometry(7, 14, 20),
            local89.clone(),
          );
          local91.position.y = 37;
          for (let local92 of [local90, local91])
            ((local92.userData.profileHandle = {
              id: local68,
              end: local87,
            }),
              (local92.renderOrder = 9),
              local88.add(local92));
          (this.root.add(local88), this.arrows.push(local88));
        }
        continue;
      }
      if (local70?.kind !== "profile") continue;
      arg68?.id !== local68 &&
        (local69 = {
          ...local69,
          position: local71.position.toArray(),
          quaternion: local71.quaternion.toArray(),
          length: local71.scale.z,
        });
      let local72 = geometryCore_O(local69, local70);
      for (let local93 of [0, 1]) {
        for (let local94 of geometryCore_P(local69, local70, local93)) {
          let local95 = new THREE.Mesh(
            new THREE.SphereGeometry(1, 10, 8),
            new THREE.MeshBasicMaterial({
              color: 1673807,
              depthTest: false,
            }),
          );
          (local95.position.copy(local94),
            (local95.userData.profileOwner = local68),
            (local95.userData.profileOffset = local94
              .clone()
              .sub(
                local71?.position || new THREE.Vector3(...local69.position),
              )),
            (local95.renderOrder = 8),
            (local95.raycast = () => {}),
            this.root.add(local95),
            this.markers.push(local95));
        }
        if (this.id === local68) {
          let local96 = new THREE.Group();
          (local96.position.copy(local93 ? local72.end : local72.start),
            local96.quaternion.setFromUnitVectors(
              new THREE.Vector3(0, 1, 0),
              local72.axis.clone().multiplyScalar(local93 ? 1 : -1),
            ),
            (local96.userData.profileOwner = local68),
            (local96.userData.profileOffset = local96.position
              .clone()
              .sub(
                local71?.position || new THREE.Vector3(...local69.position),
              )));
          let local97 = new THREE.MeshBasicMaterial({
              color: local93 ? 2260694 : 14845734,
              depthTest: false,
            }),
            local98 = new THREE.Mesh(
              new THREE.CylinderGeometry(3, 3, 28, 16),
              local97,
            );
          local98.position.y = 16;
          let local99 = new THREE.Mesh(
            new THREE.ConeGeometry(7, 14, 20),
            local97.clone(),
          );
          local99.position.y = 37;
          for (let local100 of [local98, local99])
            ((local100.userData.profileHandle = {
              id: local68,
              end: local93,
            }),
              (local100.renderOrder = 9),
              local96.add(local100));
          (this.root.add(local96), this.arrows.push(local96));
        }
      }
    }
    this.updateScale();
  }
  ["updatePositions"]() {
    for (let local101 of [...this.markers, ...this.arrows]) {
      let local102 = this.view.objects.get(local101.userData.profileOwner);
      local102 &&
        local101.position
          .copy(local102.position)
          .add(local101.userData.profileOffset);
    }
    for (let local103 of this.boardMarkers) {
      let local104 = this.view.objects.get(local103.userData.boardOwner);
      ((local103.visible = !!local104?.visible),
        local104 &&
          (local104.updateWorldMatrix(true, false),
          local103.matrix.copy(local104.matrixWorld)));
    }
  }
  ["updateScale"]() {
    let local105 = this.view,
      fn160 = (arg70) =>
        local105.camera.isPerspectiveCamera
          ? (2 *
              local105.camera.position.distanceTo(arg70) *
              Math.tan(THREE.MathUtils.degToRad(local105.camera.fov / 2))) /
            local105.el.clientHeight
          : (local105.camera.top - local105.camera.bottom) /
            local105.camera.zoom /
            local105.el.clientHeight;
    this.updatePositions();
    for (let local106 of this.arrows)
      local106.scale.setScalar(fn160(local106.position));
    for (let local107 of this.markers)
      local107.scale.setScalar(fn160(local107.position) * 3.5);
    this.root.updateMatrixWorld(true);
  }
  ["hit"](arg71, arg72) {
    return (
      this.updateScale(),
      this.view.setRay(arg71, arg72),
      this.view.ray.intersectObjects(this.arrows, true)[0]?.object.userData
        .profileHandle
    );
  }
};
