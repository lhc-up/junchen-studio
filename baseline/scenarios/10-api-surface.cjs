'use strict';

module.exports = {
  id: 'api-surface',
  title: '桌面 IPC 只读接口契约（账号/权益/成品库/渲染/报价）',
  waitMs: 500,
  eval: `(async () => {
    const d = window.desktop;
    const catalog = await d.catalogList();
    const items = (catalog.items || [])
      .map((item) => ({
        id: item.id,
        sha256: item.sha256,
        name: item.name,
        description: item.description,
        category: item.category,
        uploaderName: item.uploaderName,
        dimensions: item.dimensions,
        hasThumbnail: item.hasThumbnail,
        ratingAverage: item.ratingAverage,
        ratingCount: item.ratingCount,
        commentCount: item.commentCount,
      }))
      .sort((a, b) => a.id.localeCompare(b.id));
    const first = items[0];
    const preview = first ? await d.catalogPreview(first.id) : null;
    const previewImage = first ? await d.catalogPreviewImage(first.id) : null;
    const thumbnail = first ? await d.catalogThumbnail(first.id) : null;
    const bytesInfo = (value) => {
      const bytes = value && value.bytes;
      if (!bytes) return null;
      const length = typeof bytes.byteLength === 'number' ? bytes.byteLength : bytes.length ?? null;
      return { byteLength: length, isUint8Array: bytes instanceof Uint8Array, sha256: value.sha256 || null, mimeType: value.mimeType || null };
    };
    return {
      desktopKeys: Object.keys(d).sort(),
      loginStatus: await d.loginStatus(),
      me: await d.accountMe(),
      entitlement: await d.accountEntitlement(),
      report: {
        access: await d.reportAccess(),
        previewAccess: await d.reportPreviewAccess(),
        quota: await d.reportQuota(),
      },
      renderStudioStatus: await d.renderStudioStatus(),
      catalog: { total: catalog.total, items },
      firstItemAssets: {
        id: first?.id || null,
        preview: preview ? { id: preview.id, name: preview.name, sha256Matches: preview.sha256 === first.sha256, ...bytesInfo(preview) } : null,
        previewImage: previewImage ? { sha256Matches: previewImage.sha256 === first.sha256, ...bytesInfo(previewImage) } : null,
        thumbnail: bytesInfo(thumbnail),
      },
      recentProjects: await d.recentProjects(),
      viewSettings: await d.readViewSettings(),
      shortcuts: await d.readShortcuts(),
      camProfile: await d.readCamProfile(),
      recovery: await d.recovery(),
      startupProject: await d.startupProject(),
    };
  })()`,
};
