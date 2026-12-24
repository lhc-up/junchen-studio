// 模块：display-settings
// 职责：显示设置（背景/边线/网格/样式）读取、默认值与保存
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
var DEFAULT_DISPLAY_SETTINGS = Object.freeze({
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
function normalizeDisplaySettings(source, base = DEFAULT_DISPLAY_SETTINGS) {
  let next = {
    ...DEFAULT_DISPLAY_SETTINGS,
    ...base,
  };
  for (let [key, rawValue] of Object.entries(source || {}))
    if (key in DEFAULT_DISPLAY_SETTINGS) {
      if (typeof DEFAULT_DISPLAY_SETTINGS[key] == "boolean")
        typeof rawValue == "boolean" && (next[key] = rawValue);
      else {
        if (typeof DEFAULT_DISPLAY_SETTINGS[key] == "string")
          /^#[a-f\d]{6}$/i.test(rawValue) && (next[key] = rawValue);
        else {
          let bounds_2 = {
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
          if (Number.isFinite(rawValue)) {
            let [minValue, maxValue] = bounds_2[key];
            next[key] = Math.max(minValue, Math.min(maxValue, rawValue));
          }
        }
      }
    }
  return next;
}
function computeSunDirection(settings_2) {
  let radians = Math.PI / 180,
    declination =
      23.44 * radians * Math.sin((2 * Math.PI * (284 + settings_2.day)) / 365),
    latitudeRad = settings_2.latitude * radians,
    hourAngle = (settings_2.hour - 12) * 15 * radians;
  return new THREE.Vector3(
    -Math.cos(declination) * Math.sin(hourAngle),
    Math.cos(latitudeRad) * Math.sin(declination) -
      Math.sin(latitudeRad) * Math.cos(declination) * Math.cos(hourAngle),
    Math.sin(latitudeRad) * Math.sin(declination) +
      Math.cos(latitudeRad) * Math.cos(declination) * Math.cos(hourAngle),
  ).normalize();
}
var DisplaySettingsController = class {
  constructor(view_2) {
    ((this.view = view_2),
      (this.settings = {
        ...DEFAULT_DISPLAY_SETTINGS,
      }),
      (this.pending = null),
      (this.bounds = new THREE.Box3()),
      (this.center = new THREE.Vector3()),
      (this.radius = 1000));
    for (let existingLights of view_2.scene.children.filter(
      (arg5) => arg5.isLight,
    ))
      view_2.scene.remove(existingLights);
    ((this.ambient = new THREE.AmbientLight(16777215, 1.1)),
      (this.sun = new THREE.DirectionalLight(16777215, 1.8)),
      (this.sun.castShadow = true),
      this.sun.shadow.mapSize.set(2048, 2048),
      (this.sun.shadow.bias = -0.00002),
      (this.sun.shadow.normalBias = 0.25),
      (view_2.renderer.shadowMap.enabled = true),
      (view_2.renderer.shadowMap.type = THREE.PCFShadowMap),
      (view_2.renderer.shadowMap.autoUpdate = false),
      (view_2.renderer.shadowMap.needsUpdate = true),
      (this.ground = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.ShadowMaterial({
          opacity: 0.28,
          depthWrite: false,
        }),
      )),
      (this.ground.position.z = -0.05),
      (this.ground.receiveShadow = true),
      view_2.scene.add(this.ambient, this.sun, this.sun.target, this.ground),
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
  ["set"](patch, persist = true) {
    this.settings = normalizeDisplaySettings(patch, this.settings);
    let local14 = this.settings,
      local15 = this.view;
    return (
      local15.scene.background.set(local14.background),
      (local15.grid.visible = local14.grid),
      (local15.renderer.shadowMap.enabled = local14.shadows),
      ("autosaveEnabled" in patch || "autosaveMinutes" in patch) &&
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
      "profileSnapDistance" in patch && local15.syncContacts(),
      "gridSpacingMm" in patch && local15.grid.update(),
      persist &&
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
    let settings_3 = this.settings;
    for (let object of this.view.objects.values())
      object.traverse((node) => {
        node.isMesh && !node.isLineSegments2
          ? ((node.castShadow = settings_3.shadows),
            (node.receiveShadow = settings_3.shadows && settings_3.onFaces),
            node.userData.sourceColor ||
              (node.userData.sourceColor = node.material.color?.clone()),
            node.userData.sourceColor &&
              node.material.color &&
              node.material.color.copy(node.userData.sourceColor))
          : node.userData.displayEdge &&
            ((node.visible = settings_3.edges),
            node.material.color.set(settings_3.edgeColor),
            (node.material.transparent = settings_3.edgeOpacity < 1),
            (node.material.opacity = settings_3.edgeOpacity),
            (node.material.linewidth = node.userData.edgeWidth || 1.05),
            (node.material.needsUpdate = true));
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
    let settings_4 = this.settings,
      view_3 = this.view,
      sunDirection =
        settings_4.sunShading || settings_4.shadows
          ? computeSunDirection(settings_4)
          : view_3.camera.position
              .clone()
              .sub(view_3.controls.target)
              .normalize();
    ((this.sun.visible =
      sunDirection.z > 0 || (!settings_4.sunShading && !settings_4.shadows)),
      this.sun.target.position.copy(this.center),
      this.sun.position
        .copy(this.center)
        .addScaledVector(sunDirection, this.radius * 3));
  }
};
export { DEFAULT_DISPLAY_SETTINGS, DisplaySettingsController };
