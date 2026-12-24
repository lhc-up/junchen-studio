'use strict';

const { contextBridge, ipcRenderer, webUtils } = require('electron');

// Electron 22 没有 webUtils.getPathForFile，使用旧版 File.path 兜底
const getPathForFile = (file) => {
  if (webUtils && typeof webUtils.getPathForFile === 'function') return webUtils.getPathForFile(file);
  return file && typeof file.path === 'string' ? file.path : '';
};

const invoke = (channel) => (...args) => ipcRenderer.invoke(channel, ...args);

const listen = (channel, transform) => (callback) => {
  if (typeof callback !== 'function') return () => {};
  const listener = (_event, ...args) => callback(...(transform ? transform(args) : args));
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
};

const desktop = {
  // 本地账号（不联网，账号仅保存在本机）
  login: invoke('account:login'),
  openRegistration: invoke('account:registration'),
  loginStatus: invoke('account:status'),
  accountMe: invoke('account:me'),
  accountEntitlement: invoke('account:entitlement'),
  refreshEntitlement: invoke('account:refresh-entitlement'),
  accountLogout: invoke('account:logout'),
  showLogin: invoke('account:show-login'),

  // 工程文件
  saveProject: invoke('project:save'),
  saveProjectAs: invoke('project:save-as'),
  openProject: invoke('project:open'),
  openRecentProject: invoke('project:open-recent'),
  recentProjects: invoke('project:recent-list'),
  recentProjectThumbnail: invoke('project:recent-thumbnail'),
  acceptProject: invoke('project:accept'),
  confirmProjectReplace: invoke('project:confirm-replace'),
  dirty: (flag) => ipcRenderer.send('project:dirty', !!flag),
  autosave: invoke('project:autosave'),
  recovery: invoke('project:recovery'),
  cancelProjectOpen: invoke('project:cancel-open'),
  startupProject: invoke('project:startup'),
  importExternal: invoke('project:import-external'),
  exportCad: invoke('project:export-cad'),
  onOpenProject: listen('project:open-from-os'),
  onSaveBeforeClose: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const listener = async (_event, requestId) => {
      let ok = false;
      try {
        ok = (await callback()) === true;
      } catch (error) {
        console.error(error);
      }
      ipcRenderer.send('project:save-before-close:result', requestId, ok === true);
    };
    ipcRenderer.on('project:save-before-close', listener);
    return () => ipcRenderer.removeListener('project:save-before-close', listener);
  },

  // 导出
  exportText: invoke('file:export-text'),
  exportBytes: invoke('file:export-bytes'),
  readComponent: invoke('file:read-component'),
  exportDrawingPdf: invoke('drawing:export-pdf'),
  exportManualHtml: invoke('manual:export-html'),

  // 报告导出（离线放行）
  reportAccess: invoke('report:access'),
  reportPreviewAccess: invoke('report:preview-access'),
  reportQuota: invoke('report:quota'),
  unlockReport: invoke('report:unlock'),
  showReportModel: invoke('report:show-model'),
  beginReportExport: invoke('report:begin'),
  finishReportExport: invoke('report:finish'),
  failReportExport: invoke('report:fail'),
  nativeReportWindows: false,

  // 设置持久化
  readViewSettings: invoke('view:read'),
  writeViewSettings: invoke('view:write'),
  readToolParameters: invoke('tool-parameters:read'),
  writeToolParameters: invoke('tool-parameters:write'),
  readShortcuts: invoke('shortcut:read'),
  writeShortcuts: invoke('shortcut:write'),
  onShortcutsChanged: listen('shortcut:changed'),
  readDrawerSettings: invoke('drawer-settings:read'),
  writeDrawerSettings: invoke('drawer-settings:write'),
  readPegboardSettings: invoke('pegboard-settings:read'),
  writePegboardSettings: invoke('pegboard-settings:write'),
  readManualSettings: invoke('manual-settings:read'),
  writeManualSettings: invoke('manual-settings:write'),

  // 本地成品库
  catalogList: invoke('catalog:list'),
  catalogPreview: invoke('catalog:preview'),
  catalogPreviewImage: invoke('catalog:preview-image'),
  catalogThumbnail: invoke('catalog:thumbnail'),
  catalogSavePreviewImage: invoke('catalog:save-preview-image'),
  catalogOpen: invoke('catalog:open'),
  catalogAccepted: invoke('catalog:accepted'),
  catalogUpload: invoke('catalog:upload'),
  catalogReviews: invoke('catalog:reviews'),
  catalogRate: invoke('catalog:rate'),
  catalogComment: invoke('catalog:comment'),

  // CAM（随包 Ruby）
  prepareBoardContours: invoke('cam:prepare-contours'),
  nestPreparedBoards: invoke('cam:nest'),
  readCamProfile: invoke('cam:profile-read'),
  importCamProfile: invoke('cam:profile-import'),
  exportBoardNc: invoke('cam:export-board-nc'),

  // 报价（离线本地计算）
  quoteAction: invoke('quote:action'),

  // RBZ（可信纯 Ruby 子集）
  loadRbz: invoke('rbz:load'),
  runRbz: invoke('rbz:run'),
  commandRbz: invoke('rbz:command'),
  closeRbz: invoke('rbz:close'),

  // 渲染工作室（离线版不可用）
  renderStudioStatus: invoke('render-studio:status'),
  renderStudioRun: invoke('render-studio:render'),
  renderStudioCancel: invoke('render-studio:cancel'),
  renderStudioSaveImage: invoke('render-studio:save-image'),
  onRenderStudioProgress: listen('render-studio:progress'),

  // 插件
  installPlugin: invoke('plugin:install'),
  openPluginFolder: invoke('plugin:folder'),
};

// 拖放外部工程文件：将真实文件路径交给主进程，由前端执行打开流程
window.addEventListener(
  'dragover',
  (event) => {
    if (event.dataTransfer && Array.from(event.dataTransfer.types || []).includes('Files')) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
    }
  },
  true,
);

window.addEventListener(
  'drop',
  (event) => {
    const files = event.dataTransfer && event.dataTransfer.files;
    if (!files || !files.length) return;
    event.preventDefault();
    if (files.length !== 1) return;
    try {
      const filePath = getPathForFile(files[0]);
      if (filePath) ipcRenderer.send('project:open-dropped', filePath);
    } catch (error) {
      console.error(error);
    }
  },
  true,
);

contextBridge.exposeInMainWorld('desktop', desktop);
