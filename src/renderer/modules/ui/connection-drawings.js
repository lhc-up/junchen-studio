// 模块：connection-drawings
// 职责：连接加工图导出与预览入口
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  getConnectionMachiningRecords as connectionDrawingSvg_2,
  exportConnectionMachiningDrawings as exportConnectionDrawings_2,
  openConnectionMachiningDrawingPreview as openConnectionDrawingPreview_2,
} from "../machining/connection-machining.js";
import "../machining/machining-plan.js";
import "../features/profile-catalog.js";
import "../features/hardware-geometry.js";
import "../core/report-access.js";
import "../features/panel-geometry.js";
import "../materials/hardware-catalog.js";
import "../materials/product-templates.js";
import "../core/clone-utils.js";
import "../core/report-styles.js";
import "../core/dialog-utils.js";
import "../geometry/geometry-core.js";
import "../core/number-validation.js";
import "../materials/material-catalog.js";
import "../geometry/model-transforms.js";
import "../materials/material-assets.js";
import "../core/internal-export-helper.js";
export {
  connectionDrawingSvg_2 as connectionDrawingSvg,
  exportConnectionDrawings_2 as exportConnectionDrawings,
  openConnectionDrawingPreview_2 as openConnectionDrawingPreview,
};
