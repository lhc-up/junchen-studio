// 模块：display-settings
// 职责：显示设置（背景/边线/网格/样式）读取、默认值与保存
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
var export_a = Object.freeze({
  background: "#cdcdca",
  edges: true,
  edgeColor: "#202020",
  edgeOpacity: 0.9,
  grid: false,
  gridSpacingMm: 50,
  shadows: false,
  onGround: true,
  onFaces: true,
  sunShading: true,
  light: 80,
  dark: 50,
  hour: 15,
  day: 172,
  latitude: 31,
  orbitSpeed: 0.35,
  wheelZoomSpeed: 0.5,
  profileSnapDistance: 10,
  autosaveEnabled: true,
  autosaveMinutes: 30,
});
function fn1(arg1, arg2 = export_a) {
  let local1 = {
    ...export_a,
    ...arg2,
  };
  for (let [local2, local3] of Object.entries(arg1 || {}))
    if (local2 in export_a) {
      if (typeof export_a[local2] == "boolean")
        typeof local3 == "boolean" && (local1[local2] = local3);
      else {
        if (typeof export_a[local2] == "string")
          /^#[a-f\d]{6}$/i.test(local3) && (local1[local2] = local3);
        else {
          let local4 = {
            orbitSpeed: [0.05, 2],
            wheelZoomSpeed: [0.1, 2],
            profileSnapDistance: [0, 20],
            gridSpacingMm: [1, 1000],
            edgeOpacity: [0, 1],
            light: [0, 100],
            dark: [0, 100],
            hour: [0, 24],
            day: [1, 365],
            latitude: [-85, 85],
            autosaveMinutes: [1, 1440],
          };
          if (Number.isFinite(local3)) {
            let [local5, local6] = local4[local2];
            local1[local2] = Math.max(local5, Math.min(local6, local3));
          }
        }
      }
    }
  return local1;
}
function fn2(arg3) {
  let local7 = Math.PI / 180,
    local8 = 23.44 * local7 * Math.sin((2 * Math.PI * (284 + arg3.day)) / 365),
    local9 = arg3.latitude * local7,
    local10 = (arg3.hour - 12) * 15 * local7;
  return new THREE.Vector3(
    -Math.cos(local8) * Math.sin(local10),
    Math.cos(local9) * Math.sin(local8) -
      Math.sin(local9) * Math.cos(local8) * Math.cos(local10),
    Math.sin(local9) * Math.sin(local8) +
      Math.cos(local9) * Math.cos(local8) * Math.cos(local10),
  ).normalize();
}
var export_b = class {
  constructor(arg4) {
    ((this.view = arg4),
      (this.settings = {
        ...export_a,
      }),
      (this.pending = null),
      (this.bounds = new THREE.Box3()),
      (this.center = new THREE.Vector3()),
      (this.radius = 1000));
    for (let local11 of arg4.scene.children.filter((arg5) => arg5.isLight))
      arg4.scene.remove(local11);
    ((this.ambient = new THREE.AmbientLight(16777215, 1.1)),
      (this.sun = new THREE.DirectionalLight(16777215, 1.8)),
      (this.sun.castShadow = true),
      this.sun.shadow.mapSize.set(2048, 2048),
      (this.sun.shadow.bias = -0.00002),
      (this.sun.shadow.normalBias = 0.25),
      (arg4.renderer.shadowMap.enabled = true),
      (arg4.renderer.shadowMap.type = THREE.PCFShadowMap),
      (arg4.renderer.shadowMap.autoUpdate = false),
      (arg4.renderer.shadowMap.needsUpdate = true),
      (this.ground = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.ShadowMaterial({
          opacity: 0.28,
          depthWrite: false,
        }),
      )),
      (this.ground.position.z = -0.05),
      (this.ground.receiveShadow = true),
      arg4.scene.add(this.ambient, this.sun, this.sun.target, this.ground),
      this.set({}, false));
  }
  ["snapshot"]() {
    return {
      ...this.settings,
    };
  }
  async ["load"]() {
    try {
      let local12 = window.desktop
        ? await window.desktop.readViewSettings()
        : JSON.parse(localStorage.getItem("alu-view-style") || "null");
      this.set(local12 || {}, false);
    } catch (local13) {
      this.view.app.ui.message(
        "显示设置读取失败，使用默认值：" + local13.message,
        true,
      );
    }
  }
  ["set"](arg6, arg7 = true) {
    this.settings = fn1(arg6, this.settings);
    let local14 = this.settings,
      local15 = this.view;
    return (
      local15.scene.background.set(local14.background),
      (local15.grid.visible = local14.grid),
      (local15.renderer.shadowMap.enabled = local14.shadows),
      ("autosaveEnabled" in arg6 || "autosaveMinutes" in arg6) &&
        local15.app.autosave?.set(local14),
      (this.ambient.intensity = 0.35 + (local14.dark / 100) * 1.7),
      (this.sun.intensity = 0.3 + (local14.light / 100) * 1.8),
      (this.ground.visible = local14.shadows && local14.onGround),
      (this.ground.material.opacity = 0.65 - local14.dark * 0.0045),
      this.applyObjects(),
      local15.paintSelection(),
      this.updateShadowBounds(),
      (local15.renderer.shadowMap.needsUpdate = true),
      local15.requestRender?.(),
      "profileSnapDistance" in arg6 && local15.syncContacts(),
      "gridSpacingMm" in arg6 && local15.grid.update(),
      arg7 &&
        (clearTimeout(this.pending),
        (this.pending = setTimeout(async () => {
          try {
            window.desktop
              ? await window.desktop.writeViewSettings(this.settings)
              : localStorage.setItem(
                  "alu-view-style",
                  JSON.stringify(this.settings),
                );
          } catch (local16) {
            local15.app.ui.message(
              "显示设置保存失败：" + local16.message,
              true,
            );
          }
        }, 250))),
      this.snapshot()
    );
  }
  ["applyObjects"]() {
    let local17 = this.settings;
    for (let local18 of this.view.objects.values())
      local18.traverse((arg8) => {
        arg8.isMesh && !arg8.isLineSegments2
          ? ((arg8.castShadow = local17.shadows),
            (arg8.receiveShadow = local17.shadows && local17.onFaces),
            arg8.userData.sourceColor ||
              (arg8.userData.sourceColor = arg8.material.color?.clone()),
            arg8.userData.sourceColor &&
              arg8.material.color &&
              arg8.material.color.copy(arg8.userData.sourceColor))
          : arg8.userData.displayEdge &&
            ((arg8.visible = local17.edges),
            arg8.material.color.set(local17.edgeColor),
            (arg8.material.transparent = local17.edgeOpacity < 1),
            (arg8.material.opacity = local17.edgeOpacity),
            (arg8.material.linewidth = arg8.userData.edgeWidth || 1.05),
            (arg8.material.needsUpdate = true));
      });
  }
  ["updateShadowBounds"]() {
    this.bounds.makeEmpty();
    for (let local21 of this.view.objects.values())
      local21.visible &&
        !local21.userData.auxiliary &&
        this.bounds.expandByObject(local21);
    this.bounds.isEmpty()
      ? (this.center.set(0, 0, 200), (this.radius = 1000))
      : (this.bounds.getCenter(this.center),
        (this.radius = Math.max(
          this.bounds.getSize(new THREE.Vector3()).length(),
          100,
        )));
    let local19 = this.radius,
      local20 = this.sun.shadow.camera;
    ((local20.left = local20.bottom = -local19),
      (local20.right = local20.top = local19),
      (local20.near = 0.1),
      (local20.far = local19 * 8),
      local20.updateProjectionMatrix(),
      this.ground.position.set(this.center.x, this.center.y, -0.05),
      this.ground.scale.set(local19 * 8, local19 * 8, 1),
      this.beforeRender(),
      (this.view.renderer.shadowMap.needsUpdate = true),
      this.view.requestRender?.());
  }
  ["beforeRender"]() {
    let local22 = this.settings,
      local23 = this.view,
      local24 =
        local22.sunShading || local22.shadows
          ? fn2(local22)
          : local23.camera.position
              .clone()
              .sub(local23.controls.target)
              .normalize();
    ((this.sun.visible =
      local24.z > 0 || (!local22.sunShading && !local22.shadows)),
      this.sun.target.position.copy(this.center),
      this.sun.position
        .copy(this.center)
        .addScaledVector(local24, this.radius * 3));
  }
};
export { export_a as a, export_b as b };
