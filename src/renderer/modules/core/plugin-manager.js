// 模块：plugin-manager
// 职责：插件生命周期、注册表（命令/工具/面板/实体类型）与插件 API 门面

export class PluginManager {
  constructor(arg1) {
    ((this.app = arg1),
      (this.loaded = new Map()),
      (this.commands = new Map()),
      (this.tools = new Map()),
      (this.panels = new Map()),
      (this.providers = new Map()),
      (this.contextActions = new Map()));
  }
  async ["load"](arg2, arg3) {
    if (this.loaded.has(arg2.id)) throw Error("重复插件 ID：" + arg2.id);
    if (arg2.apiVersion !== 1) throw Error("插件 API 版本不兼容：" + arg2.id);
    for (let local3 of arg2.requires || [])
      if (!this.loaded.has(local3)) throw Error("缺少依赖插件：" + local3);
    let local1 = [],
      fn157 = (arg4, arg5, arg6) => {
        if (arg4.has(arg5)) throw Error("重复注册：" + arg5);
        arg4.set(arg5, {
          ...arg6,
          owner: arg2.id,
        });
        let fn158 = () => arg4.delete(arg5);
        return (local1.push(fn158), fn158);
      },
      local2 = {
        version: 1,
        THREE: this.app.THREE,
        registerCommand: (arg7) => fn157(this.commands, arg7.id, arg7),
        registerTool: (arg8, arg9) =>
          fn157(this.tools, arg8, {
            factory: arg9,
          }),
        registerPanel: (arg10) => fn157(this.panels, arg10.id, arg10),
        registerContextAction: (arg11) =>
          fn157(this.contextActions, arg11.id, arg11),
        registerEntityType: (arg12, arg13) =>
          fn157(this.providers, arg12, {
            create: arg13,
          }),
        on: (arg14, arg15) => {
          let local4 = this.app.doc.on(arg14, arg15);
          return (local1.push(local4), local4);
        },
        document: {
          read: () => this.app.doc.snapshot(),
          transact: (arg16, arg17, arg18) => {
            if (this.app.boardMode?.active)
              throw Error("板材面添加模式中不能修改其他对象");
            return this.app.doc.transact(
              arg16,
              (arg19) => {
                if (arg17(arg19)?.then) throw Error("插件事务必须同步");
                for (let local5 of arg19.entities)
                  if (
                    ![
                      "component",
                      "line",
                      "panel",
                      "face",
                      "curve",
                      "guide",
                    ].includes(local5.type) &&
                    !this.providers.has(local5.type)
                  )
                    throw Error("缺少实体类型插件：" + local5.type);
              },
              arg18,
            );
          },
          selection: () => [...this.app.doc.selection],
          select: (arg20) => {
            if (this.app.boardMode?.active)
              throw Error("板材面添加模式中不能切换选择");
            return this.app.doc.select(arg20);
          },
        },
        tools: {
          activate: (arg21, arg22) => this.app.input.activate(arg21, arg22),
          kit: this.app.toolkit,
        },
        catalog: {
          items: () => structuredClone(this.app.catalog.items),
          current: () => this.app.activeDefinition,
          choose: (arg23) => this.app.library.open(arg23),
          load: (arg24) => this.app.catalog.load(arg24),
        },
        ui: {
          message: (arg25, arg26) => this.app.ui.message(arg25, arg26),
          form: (arg27) => this.app.ui.form(arg27),
          dialog: (arg28, arg29, arg30) =>
            this.app.ui.dialog(arg28, arg29, arg30),
          refresh: () => this.app.refreshUI(),
        },
        files: {
          exportText: (arg31, arg32) => this.app.exportText(arg31, arg32),
        },
        model: {
          entity: this.app.makeEntity,
        },
        view: {
          fit: () => this.app.viewport.fit(),
          standard: (arg33) => this.app.viewport.standard(arg33),
          style: () => this.app.viewport.style.snapshot(),
          setStyle: (arg34) => this.app.viewport.style.set(arg34),
        },
        viewport: this.app.viewport,
        materials: this.app.materials
          ? {
              list: () => this.app.materials.list(),
              get: (arg35) => this.app.materials.get(arg35),
              register: (arg36) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.register(arg36);
              },
              assign: (arg37, arg38, arg39 = null, arg40 = null) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.assign(arg37, arg38, arg39, arg40);
              },
              select: (arg41) => this.app.materials.select(arg41),
              current: () => this.app.materials.currentId,
              clear: (arg42, arg43 = null) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.clear(arg42, arg43);
              },
              importTexture: (arg44, arg45, arg46) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.importTexture(arg44, arg45, arg46);
              },
              attachTexture: (arg47, arg48, arg49) => {
                if (this.app.boardMode?.active)
                  throw Error("请先退出板材面添加模式");
                return this.app.materials.attachTexture(arg47, arg48, arg49);
              },
              assetUrl: (arg50) => this.app.materials.assetUrl(arg50),
            }
          : void 0,
      };
    try {
      let local6 = await arg3.activate(Object.freeze(local2));
      (typeof local6 == "function" && local1.push(local6),
        this.loaded.set(arg2.id, {
          manifest: arg2,
          disposers: local1,
        }));
    } catch (local7) {
      for (let local8 of local1.reverse()) local8();
      throw local7;
    }
    this.app.refreshUI?.();
  }
  ["unload"](arg51) {
    for (let local10 of this.loaded.values())
      if ((local10.manifest.requires || []).includes(arg51))
        throw Error("请先停用依赖插件：" + local10.manifest.name);
    let local9 = this.loaded.get(arg51);
    if (local9) {
      for (let [local11, local12] of this.providers)
        if (
          local12.owner === arg51 &&
          this.app.doc.state.entities.some((arg52) => arg52.type === local11)
        )
          throw Error("当前工程包含此插件的实体，请先关闭该工程");
      this.tools.get(this.app.input?.toolId)?.owner === arg51 &&
        this.app.input.activate("select");
      for (let local13 of local9.disposers.reverse())
        try {
          local13();
        } catch (local14) {
          console.error(local14);
        }
      (this.loaded.delete(arg51), this.app.refreshUI?.());
    }
  }
  async ["run"](arg53, arg54) {
    let local15 = this.commands.get(arg53);
    if (local15)
      try {
        if (this.app.boardMode?.active && arg53 !== "main.panel-slot")
          throw Error("板材面添加模式中只能添加板材");
        return await local15.execute(arg54);
      } catch (local16) {
        this.app.ui.message(local16.message, true);
      }
  }
};
