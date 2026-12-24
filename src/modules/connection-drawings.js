// 模块：connection-drawings
// 职责：连接加工图导出与预览入口
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  getConnectionMachiningRecords as connectionMachining_getConnectionMachiningRecords,
  exportConnectionMachiningDrawings as connectionMachining_exportConnectionMachiningDrawings,
  openConnectionMachiningDrawingPreview as connectionMachining_openConnectionMachiningDrawingPreview,
} from "./connection-machining.js";
import "./machining-plan.js";
import "./profile-catalog.js";
import "./hardware-geometry.js";
import "./report-access.js";
import "./panel-geometry.js";
import "./hardware-catalog.js";
import "./product-templates.js";
import "./clone-utils.js";
import "./report-styles.js";
import "./dialog-utils.js";
import "./geometry-core.js";
import "./number-validation.js";
import "./material-catalog.js";
import "./model-transforms.js";
import "./material-assets.js";
import "./internal-export-helper.js";
export {
  connectionMachining_getConnectionMachiningRecords as connectionDrawingSvg,
  connectionMachining_exportConnectionMachiningDrawings as exportConnectionDrawings,
  connectionMachining_openConnectionMachiningDrawingPreview as openConnectionDrawingPreview,
};
