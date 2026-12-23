'use strict';

module.exports = {
  id: 'settings-roundtrip',
  title: '设置持久化 IPC：写入/读回',
  waitMs: 400,
  eval: `(async () => {
    const d = window.desktop;
    const initial = {
      view: await d.readViewSettings(),
      shortcuts: await d.readShortcuts(),
      tool: await d.readToolParameters('profile'),
      drawer: await d.readDrawerSettings('drawer'),
      pegboard: await d.readPegboardSettings(),
      manual: await d.readManualSettings('frame'),
    };
    const view = { projection: 'perspective', grid: true, snap: { enabled: true, size: 10 }, camera: { position: [1, 2, 3] } };
    const tool = { defaultLength: 800, thickness: 2 };
    const shortcuts = { 'file.save': ['Ctrl', 'S'], 'edit.undo': ['Ctrl', 'Z'] };
    const drawer = { width: 600, depth: 500 };
    const pegboard = { holeSpacing: 32 };
    const manual = { notes: 'baseline' };
    const writes = {
      view: await d.writeViewSettings(view),
      tool: await d.writeToolParameters('profile', tool),
      shortcuts: await d.writeShortcuts(shortcuts),
      drawer: await d.writeDrawerSettings('drawer', drawer),
      pegboard: await d.writePegboardSettings(pegboard),
      manual: await d.writeManualSettings('frame', manual),
    };
    const reads = {
      view: await d.readViewSettings(),
      tool: await d.readToolParameters('profile'),
      toolMissing: await d.readToolParameters('missing'),
      shortcuts: await d.readShortcuts(),
      drawer: await d.readDrawerSettings('drawer'),
      pegboard: await d.readPegboardSettings(),
      manual: await d.readManualSettings('frame'),
      manualMissing: await d.readManualSettings('missing'),
    };
    return { initial, writes, reads };
  })()`,
};
