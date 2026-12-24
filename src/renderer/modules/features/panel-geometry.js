// 模块：panel-geometry
// 职责：板材/面板几何、纹理方向与直纹亚克力规则
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import {
  f as hardwareCatalog_f,
  g as hardwareCatalog_g,
  i as hardwareCatalog_i,
} from "../materials/hardware-catalog.js";
import { PRODUCT_TEMPLATES as productTemplates_PRODUCT_TEMPLATES } from "../materials/product-templates.js";
import { createEntityFingerprint as cloneUtils_createEntityFingerprint } from "../core/clone-utils.js";
import { I as geometryCore_I, Y as geometryCore_Y } from "../geometry/geometry-core.js";
import {
  I as materialCatalog_I,
  e as materialCatalog_e,
  l as materialCatalog_l,
  m as materialCatalog_m,
  o as materialCatalog_o,
} from "../materials/material-catalog.js";
import {
  BUILTIN_MATERIALS as materialAssets_BUILTIN_MATERIALS,
  getFlutedAcrylicAxis as materialAssets_getFlutedAcrylicAxis,
  resolvePartMaterialId as materialAssets_resolvePartMaterialId,
} from "../materials/material-assets.js";
var export_a =
    "  0\nSECTION\n  2\nHEADER\n  9\n$ACADVER\n  1\nAC1015\n  9\n$ACADMAINTVER\n 70\n6\n  9\n$DWGCODEPAGE\n  3\nANSI_1252\n  9\n$INSBASE\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$EXTMIN\n 10\n1e+20\n 20\n1e+20\n 30\n1e+20\n  9\n$EXTMAX\n 10\n-1e+20\n 20\n-1e+20\n 30\n-1e+20\n  9\n$LIMMIN\n 10\n0.0\n 20\n0.0\n  9\n$LIMMAX\n 10\n420.0\n 20\n297.0\n  9\n$ORTHOMODE\n 70\n0\n  9\n$REGENMODE\n 70\n1\n  9\n$FILLMODE\n 70\n1\n  9\n$QTEXTMODE\n 70\n0\n  9\n$MIRRTEXT\n 70\n1\n  9\n$LTSCALE\n 40\n1.0\n  9\n$ATTMODE\n 70\n1\n  9\n$TEXTSIZE\n 40\n2.5\n  9\n$TRACEWID\n 40\n1.0\n  9\n$TEXTSTYLE\n  7\nStandard\n  9\n$CLAYER\n  8\n0\n  9\n$CELTYPE\n  6\nByLayer\n  9\n$CECOLOR\n 62\n256\n  9\n$CELTSCALE\n 40\n1.0\n  9\n$DISPSILH\n 70\n0\n  9\n$DIMSCALE\n 40\n1.0\n  9\n$DIMASZ\n 40\n2.5\n  9\n$DIMEXO\n 40\n0.625\n  9\n$DIMDLI\n 40\n3.75\n  9\n$DIMRND\n 40\n0.0\n  9\n$DIMDLE\n 40\n0.0\n  9\n$DIMEXE\n 40\n1.25\n  9\n$DIMTP\n 40\n0.0\n  9\n$DIMTM\n 40\n0.0\n  9\n$DIMTXT\n 40\n2.5\n  9\n$DIMCEN\n 40\n2.5\n  9\n$DIMTSZ\n 40\n0.0\n  9\n$DIMTOL\n 70\n0\n  9\n$DIMLIM\n 70\n0\n  9\n$DIMTIH\n 70\n0\n  9\n$DIMTOH\n 70\n0\n  9\n$DIMSE1\n 70\n0\n  9\n$DIMSE2\n 70\n0\n  9\n$DIMTAD\n 70\n1\n  9\n$DIMZIN\n 70\n8\n  9\n$DIMBLK\n  1\n\n  9\n$DIMASO\n 70\n1\n  9\n$DIMSHO\n 70\n1\n  9\n$DIMPOST\n  1\n\n  9\n$DIMAPOST\n  1\n\n  9\n$DIMALT\n 70\n0\n  9\n$DIMALTD\n 70\n3\n  9\n$DIMALTF\n 40\n0.03937007874\n  9\n$DIMLFAC\n 40\n1.0\n  9\n$DIMTOFL\n 70\n1\n  9\n$DIMTVP\n 40\n0.0\n  9\n$DIMTIX\n 70\n0\n  9\n$DIMSOXD\n 70\n0\n  9\n$DIMSAH\n 70\n0\n  9\n$DIMBLK1\n  1\n\n  9\n$DIMBLK2\n  1\n\n  9\n$DIMSTYLE\n  2\nISO-25\n  9\n$DIMCLRD\n 70\n0\n  9\n$DIMCLRE\n 70\n0\n  9\n$DIMCLRT\n 70\n0\n  9\n$DIMTFAC\n 40\n1.0\n  9\n$DIMGAP\n 40\n0.625\n  9\n$DIMJUST\n 70\n0\n  9\n$DIMSD1\n 70\n0\n  9\n$DIMSD2\n 70\n0\n  9\n$DIMTOLJ\n 70\n0\n  9\n$DIMTZIN\n 70\n8\n  9\n$DIMALTZ\n 70\n0\n  9\n$DIMALTTZ\n 70\n0\n  9\n$DIMUPT\n 70\n0\n  9\n$DIMDEC\n 70\n2\n  9\n$DIMTDEC\n 70\n2\n  9\n$DIMALTU\n 70\n2\n  9\n$DIMALTTD\n 70\n3\n  9\n$DIMTXSTY\n  7\nStandard\n  9\n$DIMAUNIT\n 70\n0\n  9\n$DIMADEC\n 70\n0\n  9\n$DIMALTRND\n 40\n0.0\n  9\n$DIMAZIN\n 70\n0\n  9\n$DIMDSEP\n 70\n44\n  9\n$DIMATFIT\n 70\n3\n  9\n$DIMFRAC\n 70\n0\n  9\n$DIMLDRBLK\n  1\n\n  9\n$DIMLUNIT\n 70\n2\n  9\n$DIMLWD\n 70\n-2\n  9\n$DIMLWE\n 70\n-2\n  9\n$DIMTMOVE\n 70\n0\n  9\n$LUNITS\n 70\n2\n  9\n$LUPREC\n 70\n4\n  9\n$SKETCHINC\n 40\n1.0\n  9\n$FILLETRAD\n 40\n10.0\n  9\n$AUNITS\n 70\n0\n  9\n$AUPREC\n 70\n2\n  9\n$MENU\n  1\n.\n  9\n$ELEVATION\n 40\n0.0\n  9\n$PELEVATION\n 40\n0.0\n  9\n$THICKNESS\n 40\n0.0\n  9\n$LIMCHECK\n 70\n0\n  9\n$CHAMFERA\n 40\n0.0\n  9\n$CHAMFERB\n 40\n0.0\n  9\n$CHAMFERC\n 40\n0.0\n  9\n$CHAMFERD\n 40\n0.0\n  9\n$SKPOLY\n 70\n0\n  9\n$TDCREATE\n 40\n2461343.791365741\n  9\n$TDUCREATE\n 40\n2458532.153996898\n  9\n$TDUPDATE\n 40\n2461343.791365741\n  9\n$TDUUPDATE\n 40\n2458532.1544311\n  9\n$TDINDWG\n 40\n0.0\n  9\n$TDUSRTIMER\n 40\n0.0\n  9\n$USRTIMER\n 70\n1\n  9\n$ANGBASE\n 50\n0.0\n  9\n$ANGDIR\n 70\n0\n  9\n$PDMODE\n 70\n0\n  9\n$PDSIZE\n 40\n0.0\n  9\n$PLINEWID\n 40\n0.0\n  9\n$SPLFRAME\n 70\n0\n  9\n$SPLINETYPE\n 70\n6\n  9\n$SPLINESEGS\n 70\n8\n  9\n$HANDSEED\n  5\n__ALU_HANDSEED__\n  9\n$SURFTAB1\n 70\n6\n  9\n$SURFTAB2\n 70\n6\n  9\n$SURFTYPE\n 70\n6\n  9\n$SURFU\n 70\n6\n  9\n$SURFV\n 70\n6\n  9\n$UCSBASE\n  2\n\n  9\n$UCSNAME\n  2\n\n  9\n$UCSORG\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSXDIR\n 10\n1.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSYDIR\n 10\n0.0\n 20\n1.0\n 30\n0.0\n  9\n$UCSORTHOREF\n  2\n\n  9\n$UCSORTHOVIEW\n 70\n0\n  9\n$UCSORGTOP\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSORGBOTTOM\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSORGLEFT\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSORGRIGHT\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSORGFRONT\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$UCSORGBACK\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSBASE\n  2\n\n  9\n$PUCSNAME\n  2\n\n  9\n$PUCSORG\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSXDIR\n 10\n1.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSYDIR\n 10\n0.0\n 20\n1.0\n 30\n0.0\n  9\n$PUCSORTHOREF\n  2\n\n  9\n$PUCSORTHOVIEW\n 70\n0\n  9\n$PUCSORGTOP\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSORGBOTTOM\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSORGLEFT\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSORGRIGHT\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSORGFRONT\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PUCSORGBACK\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$USERI1\n 70\n0\n  9\n$USERI2\n 70\n0\n  9\n$USERI3\n 70\n0\n  9\n$USERI4\n 70\n0\n  9\n$USERI5\n 70\n0\n  9\n$USERR1\n 40\n0.0\n  9\n$USERR2\n 40\n0.0\n  9\n$USERR3\n 40\n0.0\n  9\n$USERR4\n 40\n0.0\n  9\n$USERR5\n 40\n0.0\n  9\n$WORLDVIEW\n 70\n1\n  9\n$SHADEDGE\n 70\n3\n  9\n$SHADEDIF\n 70\n70\n  9\n$TILEMODE\n 70\n1\n  9\n$MAXACTVP\n 70\n64\n  9\n$PINSBASE\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  9\n$PLIMCHECK\n 70\n0\n  9\n$PEXTMIN\n 10\n1e+20\n 20\n1e+20\n 30\n1e+20\n  9\n$PEXTMAX\n 10\n-1e+20\n 20\n-1e+20\n 30\n-1e+20\n  9\n$PLIMMIN\n 10\n0.0\n 20\n0.0\n  9\n$PLIMMAX\n 10\n420.0\n 20\n297.0\n  9\n$UNITMODE\n 70\n0\n  9\n$VISRETAIN\n 70\n1\n  9\n$PLINEGEN\n 70\n0\n  9\n$PSLTSCALE\n 70\n1\n  9\n$TREEDEPTH\n 70\n3020\n  9\n$CMLSTYLE\n  2\nStandard\n  9\n$CMLJUST\n 70\n0\n  9\n$CMLSCALE\n 40\n20.0\n  9\n$PROXYGRAPHICS\n 70\n1\n  9\n$MEASUREMENT\n 70\n1\n  9\n$CELWEIGHT\n370\n-1\n  9\n$ENDCAPS\n280\n0\n  9\n$JOINSTYLE\n280\n0\n  9\n$LWDISPLAY\n290\n0\n  9\n$INSUNITS\n 70\n4\n  9\n$HYPERLINKBASE\n  1\n\n  9\n$STYLESHEET\n  1\n\n  9\n$XEDIT\n290\n1\n  9\n$CEPSNTYPE\n380\n0\n  9\n$PSTYLEMODE\n290\n1\n  9\n$FINGERPRINTGUID\n  2\n{A1C39C88-45B2-45F0-B44E-2BDE16C7A1D2}\n  9\n$VERSIONGUID\n  2\n{FDE6B13F-D3B3-405C-8215-1819EB128457}\n  9\n$EXTNAMES\n290\n1\n  9\n$PSVPSCALE\n 40\n0.0\n  9\n$OLESTARTUP\n290\n0\n  0\nENDSEC\n  0\nSECTION\n  2\nCLASSES\n  0\nCLASS\n  1\nACDBDICTIONARYWDFLT\n  2\nAcDbDictionaryWithDefault\n  3\nObjectDBX Classes\n 90\n0\n280\n0\n281\n0\n  0\nCLASS\n  1\nSUN\n  2\nAcDbSun\n  3\nSCENEOE\n 90\n1153\n280\n0\n281\n0\n  0\nCLASS\n  1\nVISUALSTYLE\n  2\nAcDbVisualStyle\n  3\nObjectDBX Classes\n 90\n4095\n280\n0\n281\n0\n  0\nCLASS\n  1\nMATERIAL\n  2\nAcDbMaterial\n  3\nObjectDBX Classes\n 90\n1153\n280\n0\n281\n0\n  0\nCLASS\n  1\nSCALE\n  2\nAcDbScale\n  3\nObjectDBX Classes\n 90\n1153\n280\n0\n281\n0\n  0\nCLASS\n  1\nTABLESTYLE\n  2\nAcDbTableStyle\n  3\nObjectDBX Classes\n 90\n4095\n280\n0\n281\n0\n  0\nCLASS\n  1\nMLEADERSTYLE\n  2\nAcDbMLeaderStyle\n  3\nACDB_MLEADERSTYLE_CLASS\n 90\n4095\n280\n0\n281\n0\n  0\nCLASS\n  1\nDICTIONARYVAR\n  2\nAcDbDictionaryVar\n  3\nObjectDBX Classes\n 90\n0\n280\n0\n281\n0\n  0\nCLASS\n  1\nCELLSTYLEMAP\n  2\nAcDbCellStyleMap\n  3\nObjectDBX Classes\n 90\n1152\n280\n0\n281\n0\n  0\nCLASS\n  1\nMENTALRAYRENDERSETTINGS\n  2\nAcDbMentalRayRenderSettings\n  3\nSCENEOE\n 90\n1024\n280\n0\n281\n0\n  0\nCLASS\n  1\nACDBDETAILVIEWSTYLE\n  2\nAcDbDetailViewStyle\n  3\nObjectDBX Classes\n 90\n1025\n280\n0\n281\n0\n  0\nCLASS\n  1\nACDBSECTIONVIEWSTYLE\n  2\nAcDbSectionViewStyle\n  3\nObjectDBX Classes\n 90\n1025\n280\n0\n281\n0\n  0\nCLASS\n  1\nRASTERVARIABLES\n  2\nAcDbRasterVariables\n  3\nISM\n 90\n0\n280\n0\n281\n0\n  0\nCLASS\n  1\nACDBPLACEHOLDER\n  2\nAcDbPlaceHolder\n  3\nObjectDBX Classes\n 90\n0\n280\n0\n281\n0\n  0\nCLASS\n  1\nLAYOUT\n  2\nAcDbLayout\n  3\nObjectDBX Classes\n 90\n0\n280\n0\n281\n0\n  0\nENDSEC\n  0\nSECTION\n  2\nTABLES\n  0\nTABLE\n  2\nVPORT\n  5\n8\n330\n0\n100\nAcDbSymbolTable\n 70\n1\n  0\nVPORT\n  5\n23\n330\n8\n100\nAcDbSymbolTableRecord\n100\nAcDbViewportTableRecord\n  2\n*Active\n 70\n0\n 10\n0.0\n 20\n0.0\n 11\n1.0\n 21\n1.0\n 12\n0.0\n 22\n0.0\n 13\n0.0\n 23\n0.0\n 14\n0.5\n 24\n0.5\n 15\n0.5\n 25\n0.5\n 16\n0.0\n 26\n0.0\n 36\n1.0\n 17\n0.0\n 27\n0.0\n 37\n0.0\n 40\n1000.0\n 41\n1.34\n 42\n50.0\n 43\n0.0\n 44\n0.0\n 50\n0.0\n 51\n0.0\n 71\n0\n 72\n1000\n 73\n1\n 74\n3\n 75\n0\n 76\n0\n 77\n0\n 78\n0\n281\n0\n 65\n0\n146\n0.0\n  0\nENDTAB\n  0\nTABLE\n  2\nLTYPE\n  5\n2\n330\n0\n100\nAcDbSymbolTable\n 70\n3\n  0\nLTYPE\n  5\n24\n330\n2\n100\nAcDbSymbolTableRecord\n100\nAcDbLinetypeTableRecord\n  2\nByBlock\n 70\n0\n  3\n\n 72\n65\n 73\n0\n 40\n0.0\n  0\nLTYPE\n  5\n25\n330\n2\n100\nAcDbSymbolTableRecord\n100\nAcDbLinetypeTableRecord\n  2\nByLayer\n 70\n0\n  3\n\n 72\n65\n 73\n0\n 40\n0.0\n  0\nLTYPE\n  5\n26\n330\n2\n100\nAcDbSymbolTableRecord\n100\nAcDbLinetypeTableRecord\n  2\nContinuous\n 70\n0\n  3\n\n 72\n65\n 73\n0\n 40\n0.0\n  0\nENDTAB\n  0\nTABLE\n  2\nLAYER\n  5\n1\n330\n0\n100\nAcDbSymbolTable\n 70\n11\n  0\nLAYER\n  5\n27\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\n0\n 70\n0\n 62\n7\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n28\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nDefpoints\n 70\n0\n 62\n7\n  6\nContinuous\n290\n0\n370\n-3\n390\n13\n  0\nLAYER\n  5\n30\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nOUTLINE\n 70\n0\n 62\n7\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n31\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nHOLE\n 70\n0\n 62\n1\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n32\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nCENTER\n 70\n0\n 62\n4\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n33\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nNOTE\n 70\n0\n 62\n7\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n34\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nREF\n 70\n0\n 62\n8\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n35\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nDIM\n 70\n0\n 62\n5\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n36\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nMODEL_1_1\n 70\n0\n 62\n7\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n37\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nMODEL_HOLE\n 70\n0\n 62\n1\n  6\nContinuous\n370\n-3\n390\n13\n  0\nLAYER\n  5\n38\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\nMODEL_NOTE\n 70\n0\n 62\n5\n  6\nContinuous\n370\n-3\n390\n13\n  0\nENDTAB\n  0\nTABLE\n  2\nSTYLE\n  5\n5\n330\n0\n100\nAcDbSymbolTable\n 70\n2\n  0\nSTYLE\n  5\n29\n330\n5\n100\nAcDbSymbolTableRecord\n100\nAcDbTextStyleTableRecord\n  2\nStandard\n 70\n0\n 40\n0.0\n 41\n1.0\n 50\n0.0\n 71\n0\n 42\n2.5\n  3\ntxt\n  4\n\n  0\nSTYLE\n  5\n2F\n330\n5\n100\nAcDbSymbolTableRecord\n100\nAcDbTextStyleTableRecord\n  2\nALU_CJK\n 70\n0\n 40\n0.0\n 41\n1.0\n 50\n0.0\n 71\n0\n 42\n2.5\n  3\nsimhei.ttf\n  4\n\n  0\nENDTAB\n  0\nTABLE\n  2\nVIEW\n  5\n7\n330\n0\n100\nAcDbSymbolTable\n 70\n0\n  0\nENDTAB\n  0\nTABLE\n  2\nUCS\n  5\n6\n330\n0\n100\nAcDbSymbolTable\n 70\n0\n  0\nENDTAB\n  0\nTABLE\n  2\nAPPID\n  5\n3\n330\n0\n100\nAcDbSymbolTable\n 70\n3\n  0\nAPPID\n  5\n2A\n330\n3\n100\nAcDbSymbolTableRecord\n100\nAcDbRegAppTableRecord\n  2\nACAD\n 70\n0\n  0\nAPPID\n  5\n39\n330\n3\n100\nAcDbSymbolTableRecord\n100\nAcDbRegAppTableRecord\n  2\nHATCHBACKGROUNDCOLOR\n 70\n0\n  0\nAPPID\n  5\n3A\n330\n3\n100\nAcDbSymbolTableRecord\n100\nAcDbRegAppTableRecord\n  2\nEZDXF\n 70\n0\n  0\nENDTAB\n  0\nTABLE\n  2\nDIMSTYLE\n  5\n4\n330\n0\n100\nAcDbSymbolTable\n 70\n1\n100\nAcDbDimStyleTable\n  0\nDIMSTYLE\n105\n2B\n330\n4\n100\nAcDbSymbolTableRecord\n100\nAcDbDimStyleTableRecord\n  2\nStandard\n 70\n0\n  3\n\n  4\n\n 40\n1.0\n 41\n2.5\n 42\n0.625\n 43\n3.75\n 44\n1.25\n 45\n0.0\n 46\n0.0\n 47\n0.0\n 48\n0.0\n140\n2.5\n141\n2.5\n142\n0.0\n143\n0.03937007874\n144\n1.0\n145\n0.0\n146\n1.0\n147\n0.625\n148\n0.0\n 71\n0\n 72\n0\n 73\n0\n 74\n0\n 75\n0\n 76\n0\n 77\n1\n 78\n8\n 79\n3\n170\n0\n171\n3\n172\n1\n173\n0\n174\n0\n175\n0\n176\n0\n177\n0\n178\n0\n179\n2\n271\n2\n272\n2\n273\n2\n274\n3\n275\n0\n276\n0\n277\n2\n278\n44\n279\n0\n280\n0\n281\n0\n282\n0\n283\n0\n284\n8\n285\n0\n286\n0\n288\n0\n289\n3\n371\n-2\n372\n-2\n  0\nENDTAB\n  0\nTABLE\n  2\nBLOCK_RECORD\n  5\n9\n330\n0\n100\nAcDbSymbolTable\n 70\n2\n  0\nBLOCK_RECORD\n  5\n17\n330\n9\n100\nAcDbSymbolTableRecord\n100\nAcDbBlockTableRecord\n  2\n*Model_Space\n340\n1A\n  0\nBLOCK_RECORD\n  5\n1B\n330\n9\n100\nAcDbSymbolTableRecord\n100\nAcDbBlockTableRecord\n  2\n*Paper_Space\n340\n1E\n  0\nENDTAB\n  0\nENDSEC\n  0\nSECTION\n  2\nBLOCKS\n  0\nBLOCK\n  5\n18\n330\n17\n100\nAcDbEntity\n  8\n0\n100\nAcDbBlockBegin\n  2\n*Model_Space\n 70\n0\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  3\n*Model_Space\n  1\n\n  0\nENDBLK\n  5\n19\n330\n17\n100\nAcDbEntity\n  8\n0\n100\nAcDbBlockEnd\n  0\nBLOCK\n  5\n1C\n330\n1B\n100\nAcDbEntity\n  8\n0\n100\nAcDbBlockBegin\n  2\n*Paper_Space\n 70\n0\n 10\n0.0\n 20\n0.0\n 30\n0.0\n  3\n*Paper_Space\n  1\n\n  0\nENDBLK\n  5\n1D\n330\n1B\n100\nAcDbEntity\n  8\n0\n100\nAcDbBlockEnd\n  0\nENDSEC\n  0\nSECTION\n  2\nENTITIES\n__ALU_ENTITIES__  0\nENDSEC\n  0\nSECTION\n  2\nOBJECTS\n  0\nDICTIONARY\n  5\nA\n330\n0\n100\nAcDbDictionary\n281\n1\n  3\nACAD_COLOR\n350\nB\n  3\nACAD_GROUP\n350\nC\n  3\nACAD_LAYOUT\n350\nD\n  3\nACAD_MATERIAL\n350\nE\n  3\nACAD_MLEADERSTYLE\n350\nF\n  3\nACAD_MLINESTYLE\n350\n10\n  3\nACAD_PLOTSETTINGS\n350\n11\n  3\nACAD_PLOTSTYLENAME\n350\n12\n  3\nACAD_SCALELIST\n350\n14\n  3\nACAD_TABLESTYLE\n350\n15\n  3\nACAD_VISUALSTYLE\n350\n16\n  3\nEZDXF_META\n350\n2D\n  0\nDICTIONARY\n  5\nB\n330\nA\n100\nAcDbDictionary\n281\n1\n  0\nDICTIONARY\n  5\nC\n330\nA\n100\nAcDbDictionary\n281\n1\n  0\nDICTIONARY\n  5\nD\n330\nA\n100\nAcDbDictionary\n281\n1\n  3\nModel\n350\n1A\n  3\nLayout1\n350\n1E\n  0\nDICTIONARY\n  5\nE\n330\nA\n100\nAcDbDictionary\n281\n1\n  3\nByBlock\n350\n1F\n  3\nByLayer\n350\n20\n  3\nGlobal\n350\n21\n  0\nDICTIONARY\n  5\nF\n330\nA\n100\nAcDbDictionary\n281\n1\n  3\nStandard\n350\n2C\n  0\nDICTIONARY\n  5\n10\n330\nA\n100\nAcDbDictionary\n281\n1\n  3\nStandard\n350\n22\n  0\nDICTIONARY\n  5\n11\n330\nA\n100\nAcDbDictionary\n281\n1\n  0\nACDBDICTIONARYWDFLT\n  5\n12\n330\nA\n100\nAcDbDictionary\n281\n1\n  3\nNormal\n350\n13\n100\nAcDbDictionaryWithDefault\n340\n13\n  0\nACDBPLACEHOLDER\n  5\n13\n330\n12\n  0\nDICTIONARY\n  5\n14\n330\nA\n100\nAcDbDictionary\n281\n1\n  0\nDICTIONARY\n  5\n15\n330\nA\n100\nAcDbDictionary\n281\n1\n  0\nDICTIONARY\n  5\n16\n330\nA\n100\nAcDbDictionary\n281\n1\n  0\nLAYOUT\n  5\n1A\n330\nD\n100\nAcDbPlotSettings\n  1\n\n  4\nA3\n  6\n\n 40\n7.5\n 41\n20.0\n 42\n7.5\n 43\n20.0\n 44\n420.0\n 45\n297.0\n 46\n0.0\n 47\n0.0\n 48\n0.0\n 49\n0.0\n140\n0.0\n141\n0.0\n142\n1.0\n143\n1.0\n 70\n1024\n 72\n1\n 73\n0\n 74\n5\n  7\n\n 75\n16\n 76\n0\n 77\n2\n 78\n300\n147\n1.0\n148\n0.0\n149\n0.0\n100\nAcDbLayout\n  1\nModel\n 70\n1\n 71\n0\n 10\n0.0\n 20\n0.0\n 11\n420.0\n 21\n297.0\n 12\n0.0\n 22\n0.0\n 32\n0.0\n 14\n1e+20\n 24\n1e+20\n 34\n1e+20\n 15\n-1e+20\n 25\n-1e+20\n 35\n-1e+20\n146\n0.0\n 13\n0.0\n 23\n0.0\n 33\n0.0\n 16\n1.0\n 26\n0.0\n 36\n0.0\n 17\n0.0\n 27\n1.0\n 37\n0.0\n 76\n1\n330\n17\n  0\nLAYOUT\n  5\n1E\n330\nD\n100\nAcDbPlotSettings\n  1\n\n  4\nA3\n  6\n\n 40\n7.5\n 41\n20.0\n 42\n7.5\n 43\n20.0\n 44\n420.0\n 45\n297.0\n 46\n0.0\n 47\n0.0\n 48\n0.0\n 49\n0.0\n140\n0.0\n141\n0.0\n142\n1.0\n143\n1.0\n 70\n0\n 72\n1\n 73\n0\n 74\n5\n  7\n\n 75\n16\n 76\n0\n 77\n2\n 78\n300\n147\n1.0\n148\n0.0\n149\n0.0\n100\nAcDbLayout\n  1\nLayout1\n 70\n1\n 71\n1\n 10\n0.0\n 20\n0.0\n 11\n420.0\n 21\n297.0\n 12\n0.0\n 22\n0.0\n 32\n0.0\n 14\n1e+20\n 24\n1e+20\n 34\n1e+20\n 15\n-1e+20\n 25\n-1e+20\n 35\n-1e+20\n146\n0.0\n 13\n0.0\n 23\n0.0\n 33\n0.0\n 16\n1.0\n 26\n0.0\n 36\n0.0\n 17\n0.0\n 27\n1.0\n 37\n0.0\n 76\n1\n330\n1B\n  0\nMATERIAL\n  5\n1F\n102\n{ACAD_REACTORS\n330\nE\n102\n}\n330\nE\n100\nAcDbMaterial\n  1\nByBlock\n  2\n\n 70\n0\n 40\n1.0\n 71\n1\n 41\n1.0\n 91\n-1023410177\n 42\n1.0\n 72\n1\n  3\n\n 73\n1\n 74\n1\n 75\n1\n 44\n0.5\n 73\n0\n 45\n1.0\n 46\n1.0\n 77\n1\n  4\n\n 78\n1\n 79\n1\n170\n1\n 48\n1.0\n171\n1\n  6\n\n172\n1\n173\n1\n174\n1\n140\n1.0\n141\n1.0\n175\n1\n  7\n\n176\n1\n177\n1\n178\n1\n143\n1.0\n179\n1\n  8\n\n270\n1\n271\n1\n272\n1\n145\n1.0\n146\n1.0\n273\n1\n  9\n\n274\n1\n275\n1\n276\n1\n 42\n1.0\n 72\n1\n  3\n\n 73\n1\n 74\n1\n 75\n1\n 94\n63\n  0\nMATERIAL\n  5\n20\n102\n{ACAD_REACTORS\n330\nE\n102\n}\n330\nE\n100\nAcDbMaterial\n  1\nByLayer\n  2\n\n 70\n0\n 40\n1.0\n 71\n1\n 41\n1.0\n 91\n-1023410177\n 42\n1.0\n 72\n1\n  3\n\n 73\n1\n 74\n1\n 75\n1\n 44\n0.5\n 73\n0\n 45\n1.0\n 46\n1.0\n 77\n1\n  4\n\n 78\n1\n 79\n1\n170\n1\n 48\n1.0\n171\n1\n  6\n\n172\n1\n173\n1\n174\n1\n140\n1.0\n141\n1.0\n175\n1\n  7\n\n176\n1\n177\n1\n178\n1\n143\n1.0\n179\n1\n  8\n\n270\n1\n271\n1\n272\n1\n145\n1.0\n146\n1.0\n273\n1\n  9\n\n274\n1\n275\n1\n276\n1\n 42\n1.0\n 72\n1\n  3\n\n 73\n1\n 74\n1\n 75\n1\n 94\n63\n  0\nMATERIAL\n  5\n21\n102\n{ACAD_REACTORS\n330\nE\n102\n}\n330\nE\n100\nAcDbMaterial\n  1\nGlobal\n  2\n\n 70\n0\n 40\n1.0\n 71\n1\n 41\n1.0\n 91\n-1023410177\n 42\n1.0\n 72\n1\n  3\n\n 73\n1\n 74\n1\n 75\n1\n 44\n0.5\n 73\n0\n 45\n1.0\n 46\n1.0\n 77\n1\n  4\n\n 78\n1\n 79\n1\n170\n1\n 48\n1.0\n171\n1\n  6\n\n172\n1\n173\n1\n174\n1\n140\n1.0\n141\n1.0\n175\n1\n  7\n\n176\n1\n177\n1\n178\n1\n143\n1.0\n179\n1\n  8\n\n270\n1\n271\n1\n272\n1\n145\n1.0\n146\n1.0\n273\n1\n  9\n\n274\n1\n275\n1\n276\n1\n 42\n1.0\n 72\n1\n  3\n\n 73\n1\n 74\n1\n 75\n1\n 94\n63\n  0\nMLINESTYLE\n  5\n22\n102\n{ACAD_REACTORS\n330\n10\n102\n}\n330\n10\n100\nAcDbMlineStyle\n  2\nStandard\n 70\n0\n  3\n\n 62\n256\n 51\n90.0\n 52\n90.0\n 71\n2\n 49\n0.5\n 62\n256\n  6\nBYLAYER\n 49\n-0.5\n 62\n256\n  6\nBYLAYER\n  0\nMLEADERSTYLE\n  5\n2C\n102\n{ACAD_REACTORS\n330\nF\n102\n}\n330\nF\n100\nAcDbMLeaderStyle\n179\n2\n170\n2\n171\n1\n172\n0\n 90\n2\n 40\n0.0\n 41\n0.0\n173\n1\n 91\n-1056964608\n 92\n-2\n290\n1\n 42\n2.0\n291\n1\n 43\n8.0\n  3\nStandard\n 44\n4.0\n300\n\n342\n29\n174\n1\n175\n1\n176\n0\n178\n1\n 93\n-1056964608\n 45\n4.0\n292\n0\n297\n0\n 46\n4.0\n 94\n-1056964608\n 47\n1.0\n 49\n1.0\n140\n1.0\n294\n1\n141\n0.0\n177\n0\n142\n1.0\n295\n0\n296\n0\n143\n3.75\n271\n0\n272\n9\n273\n9\n  0\nDICTIONARY\n  5\n2D\n330\nA\n100\nAcDbDictionary\n280\n1\n281\n1\n  3\nCREATED_BY_EZDXF\n350\n2E\n  3\nWRITTEN_BY_EZDXF\n350\n3B\n  0\nDICTIONARYVAR\n  5\n2E\n330\n2D\n100\nDictionaryVariables\n280\n0\n  1\n1.4.5 @ 2026-10-29T10:59:34.240375+00:00\n  0\nDICTIONARYVAR\n  5\n3B\n330\n2D\n100\nDictionaryVariables\n280\n0\n  1\n1.4.5 @ 2026-10-29T10:59:34.242877+00:00\n  0\nENDSEC\n  0\nEOF\n",
  fn1 = (arg1) =>
    Array.isArray(arg1) && arg1.length === 2 && arg1.every(Number.isFinite),
  fn2 = (arg2) => Number(Number(arg2).toFixed(5)),
  fn3 = (arg3, arg4) => arg3 + "\n" + arg4 + "\n",
  fn4 = (arg5) =>
    String(arg5).replace(/[^\x20-\x7e]/gu, (arg6) =>
      [...arg6]
        .map(
          (arg7) =>
            "\\U+" +
            arg7.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"),
        )
        .join(""),
    ),
  fn5 = (arg8) => {
    let local1 = arg8.map((arg9) => arg9[0]),
      local2 = arg8.map((arg10) => arg10[1]);
    return {
      minX: Math.min(...local1),
      minY: Math.min(...local2),
      width: Math.max(...local1) - Math.min(...local1),
      height: Math.max(...local2) - Math.min(...local2),
    };
  },
  value1 = {
    width: 1220,
    height: 2440,
    edgeMargin: 10,
    partGap: 15,
  },
  fn6 = (arg11) => (arg11 === "x" ? "y" : "x"),
  fn7 = (arg12, arg13) =>
    materialAssets_getFlutedAcrylicAxis(
      typeof arg12 == "string"
        ? {
            id: arg12,
          }
        : arg12?.materialId
          ? {
              id: arg12.materialId,
              baseMaterialId: arg12.baseMaterialId,
            }
          : {
              id: arg13,
              ...arg12,
            },
    ),
  export_b = (arg14, arg15) =>
    fn7({
      id: arg14,
      baseMaterialId: arg15,
    })
      ? "acrylic-fluted"
      : arg14,
  fn8 = (arg16, arg17) =>
    arg17?.grainAxis ?? (fn7(arg16) ? "y" : (arg16.grainAxis ?? null)),
  fn9 = (arg18, arg19) =>
    arg18.groups?.find(
      (arg20) =>
        arg20.materialId === export_b(arg19.materialId, arg19.baseMaterialId) &&
        arg20.thickness === arg19.thickness,
    );
function fn10(arg21) {
  let local3 = fn7(arg21);
  if (local3 && arg21.grainAxis !== local3)
    throw Error("板件 " + arg21.id + " 直纹方向与材质不一致");
}
function fn11(arg22, arg23) {
  if (
    fn7(arg22) &&
    arg23?.grainAxis !== void 0 &&
    !["x", "y"].includes(arg23.grainAxis)
  )
    throw Error("直纹透明亚克力原片必须指定沿宽或沿长的纹向");
}
var fn12 = (arg24, arg25) =>
  ["x", "y"].includes(arg24.grainAxis) && ["x", "y"].includes(arg25)
    ? arg24.grainAxis === arg25
      ? 0
      : 90
    : null;
function fn13(arg26, arg27) {
  return arg26.map((arg28) => {
    let local4 = arg27.boardGrainOverrides?.[arg28.id];
    if (fn7(arg28) && local4 !== void 0 && local4 !== fn7(arg28))
      throw Error("板件 " + arg28.id + " 直纹方向由材质确定，不能改为无方向");
    return local4 === void 0
      ? arg28
      : {
          ...arg28,
          sourceSignature: fn28(arg28),
          grainAxis: local4,
        };
  });
}
function fn14(arg29, arg30) {
  let local5 = fn9(arg30, arg29),
    local6 = local5?.stocks || [
      {
        width: arg30.width,
        height: arg30.height,
      },
    ],
    local7 = arg30.edgeMargin,
    { width: local8, height: local9 } = arg29.bounds,
    local10 = fn12(arg29, fn8(arg29, local5));
  return (
    (local10 !== null &&
      local6.some((arg31) =>
        local10 === 0
          ? local8 + 2 * local7 <= arg31.width + 0.000001 &&
            local9 + 2 * local7 <= arg31.height + 0.000001
          : local9 + 2 * local7 <= arg31.width + 0.000001 &&
            local8 + 2 * local7 <= arg31.height + 0.000001,
      )) ||
    (local10 === null &&
      !["x", "y"].includes(arg29.grainAxis) &&
      local6.some(
        (arg32) =>
          (local8 + 2 * local7 <= arg32.width + 0.000001 &&
            local9 + 2 * local7 <= arg32.height + 0.000001) ||
          (local9 + 2 * local7 <= arg32.width + 0.000001 &&
            local8 + 2 * local7 <= arg32.height + 0.000001),
      ))
  );
}
var fn15 = (arg33, arg34, arg35) =>
    arg33.materials?.[arg34] ||
    arg35?.resources?.materials?.[arg34] ||
    materialAssets_BUILTIN_MATERIALS[arg34],
  fn16 = (arg36, arg37, arg38) =>
    fn15(arg36, arg37, arg38)?.baseMaterialId ||
    materialAssets_BUILTIN_MATERIALS[arg37]?.id ||
    null,
  fn17 = (arg39) => !Number.isFinite(arg39) || arg39 <= 30,
  value2 = Object.freeze({
    cutterDiameter: 6,
    dogboneRadius: 3,
    dogbone: true,
    pocketDogbone: false,
  });
function fn18(arg40) {
  let local11 = {
    ...value2,
    ...arg40,
  };
  if (
    (arg40 !== void 0 &&
      (!arg40 ||
        typeof arg40 != "object" ||
        Array.isArray(arg40) ||
        Object.keys(arg40).some((arg41) => !Object.hasOwn(value2, arg41)))) ||
    ![local11.cutterDiameter, local11.dogboneRadius].every(
      (arg42) => Number.isFinite(arg42) && arg42 > 0,
    ) ||
    local11.dogboneRadius + 0.000001 < local11.cutterDiameter / 2 ||
    typeof local11.dogbone != "boolean" ||
    typeof local11.pocketDogbone != "boolean"
  )
    throw Error("刀径、小耳朵半径或加工开关无效；半径不得小于刀具半径");
  return local11;
}
function fn19(arg43, arg44 = []) {
  let local12 = arg43.map((arg45) => arg45[0]),
    local13 = arg43.map((arg46) => arg46[1]);
  for (let local14 = 0; local14 < arg43.length; local14++) {
    let local15 = arg44[local14] || 0;
    if (Math.abs(local15) < 1e-8) continue;
    let local16 = arg43[local14],
      local17 = arg43[(local14 + 1) % arg43.length],
      local18 = local17[0] - local16[0],
      local19 = local17[1] - local16[1],
      local20 = Math.hypot(local18, local19),
      local21 = 4 * Math.atan(local15);
    if (!local20 || !Number.isFinite(local21)) throw Error("加工圆弧无效");
    let local22 = (1 - local15 * local15) / (4 * local15),
      local23 = (local16[0] + local17[0]) / 2 - local19 * local22,
      local24 = (local16[1] + local17[1]) / 2 + local18 * local22,
      local25 = Math.hypot(local16[0] - local23, local16[1] - local24),
      local26 = Math.atan2(local16[1] - local24, local16[0] - local23);
    for (let local27 of [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2])
      ((((local27 - local26) * Math.sign(local21)) % (Math.PI * 2)) +
        Math.PI * 2) %
        (Math.PI * 2) <=
        Math.abs(local21) + 1e-8 &&
        (local12.push(local23 + local25 * Math.cos(local27)),
        local13.push(local24 + local25 * Math.sin(local27)));
  }
  return {
    minX: Math.min(...local12),
    minY: Math.min(...local13),
    width: Math.max(...local12) - Math.min(...local12),
    height: Math.max(...local13) - Math.min(...local13),
  };
}
async function export_c(arg47, arg48 = {}, arg49 = null) {
  let local28 = fn18(arg48.machining),
    local29 = arg47.filter(
      (arg50) => arg50.cutting?.source === "verified-wood-drawer",
    );
  if (!local29.length) return arg47;
  if (typeof arg49 != "function")
    throw Error("本地加工准备器未安装，无法生成已核验抽屉的加工轮廓");
  let local30 = await arg49({
    boards: local29.map((arg51) => ({
      id: arg51.id,
      name: arg51.name,
      thickness: arg51.thickness,
      polygon: arg51.polygon,
      holes: arg51.holes,
      operations: arg51.operations,
      bounds: arg51.bounds,
      cutting: arg51.cutting,
    })),
    machining: local28,
  });
  if (
    !Array.isArray(local30?.contours) ||
    local30.contours.length !== local29.length
  )
    throw Error("加工准备器返回板件数量不符");
  let local31 = new Map(local30.contours.map((arg52) => [arg52.id, arg52]));
  if (
    local31.size !== local29.length ||
    local29.some((arg53) => !local31.has(arg53.id))
  )
    throw Error("加工准备器返回板件身份不符");
  return arg47.map((arg54) => {
    if (!local31.has(arg54.id)) return arg54;
    let local32 = local31.get(arg54.id),
      local33 = local32.polygon,
      local34 = local32.profileBulges;
    if (
      !Array.isArray(local33) ||
      local33.length < 3 ||
      !Array.isArray(local34) ||
      local34.length !== local33.length ||
      local34.some((arg55) => !Number.isFinite(arg55))
    )
      throw Error("板件 " + arg54.id + " 加工轮廓无效");
    let local35 = local32.cuts || [];
    if (
      !Array.isArray(local35) ||
      local35.some(
        (arg56) =>
          (!["THROUGH_CUT"].includes(arg56.layer) &&
            !/^POCKET_D\d+_\d+$/.test(arg56.layer)) ||
          !Array.isArray(arg56.polygon) ||
          !Array.isArray(arg56.bulges) ||
          arg56.polygon.length !== arg56.bulges.length,
      )
    )
      throw Error("板件 " + arg54.id + " 加工切口无效");
    let local36 = local35
        .filter((arg57) => arg57.layer === "THROUGH_CUT")
        .map((arg58) => arg58.polygon),
      local37 = local35
        .filter((arg59) => arg59.layer === "THROUGH_CUT")
        .map((arg60) => arg60.bulges),
      local38 = local35
        .filter((arg61) => arg61.layer.startsWith("POCKET_D"))
        .map((arg62) => ({
          kind: "pocket",
          id: arg62.featureUuid,
          polygon: arg62.polygon,
          bulges: arg62.bulges,
          layer: arg62.layer,
          depth: Number(
            arg62.layer
              .match(/^POCKET_D(\d+)_(\d+)$/)
              ?.slice(1)
              .join(".") || NaN,
          ),
          face: arg62.face || "front",
          through: false,
          dogboneCount: arg62.dogboneCount,
          dogboneArcIndices: arg62.dogboneArcIndices,
          dogboneRadius: arg62.dogboneRadius,
          innerProfiles: arg62.innerProfiles || [],
        }));
    return (
      materialCatalog_e(local33, local36),
      {
        ...arg54,
        sourceSignature: fn27(arg54),
        polygon: local33,
        profileBulges: local34,
        holes: local36,
        holeBulges: local37,
        operations: local38,
        bounds: fn19(local33, local34),
        preparedMachining: local28,
        profileDogboneCount: local32.profileDogboneCount,
        profileDogboneArcIndices: local32.profileDogboneArcIndices,
        profileDogboneRadius: local32.profileDogboneRadius,
      }
    );
  });
}
function fn20(arg63, arg64) {
  let local39 = productTemplates_PRODUCT_TEMPLATES;
  if (
    !local39.boards.find(
      (arg65) => arg65.memberKey === arg64.cabinetBoard?.memberKey,
    ) ||
    arg64.cabinetBoard?.templateId !== local39.id
  )
    throw Error("柜体板件榫卯尚未与插件完成轮廓及孔深对照");
  let local40 = arg63.entities.find(
      (arg66) =>
        arg66.productId === arg64.productId &&
        arg66.productSpec?.verifiedTemplateId === local39.id,
    ),
    local41 = local40?.productSpec;
  if (
    !local41 ||
    !Object.entries(local39.params).every(
      ([arg67, arg68]) => local41[arg67] === arg68,
    ) ||
    local41.memberIds?.length !== local39.boards.length
  )
    throw Error("已验证柜体实例参数或成员缺失");
  let local42 = arg63.entities.filter(
      (arg69) => arg69.productId === arg64.productId && arg69.cabinetBoard,
    ),
    local43 = local40.position.map(
      (arg70, arg71) => arg70 - local41.anchorPosition[arg71],
    );
  if (
    local42.length !== local39.boards.length ||
    new Set(local42.map((arg72) => arg72.cabinetBoard.memberKey)).size !==
      local39.boards.length ||
    local42.some((arg73) => {
      let local44 = local39.boards.find(
          (arg74) => arg74.memberKey === arg73.cabinetBoard.memberKey,
        ),
        local45 = local41.memberGeometry?.[arg73.id];
      return (
        !local44 ||
        !local45 ||
        !local41.memberIds.includes(arg73.id) ||
        arg73.cabinetBoard.templateId !== local39.id ||
        cloneUtils_createEntityFingerprint(arg73) !== local45.fingerprint ||
        arg73.position.some(
          (arg75, arg76) =>
            Math.abs(arg75 - local45.position[arg76] - local43[arg76]) > 0.001,
        ) ||
        arg73.depth !== local44.thickness ||
        JSON.stringify(arg73.polygon) !== JSON.stringify(local44.profile) ||
        JSON.stringify(arg73.holes || []) !== JSON.stringify(local44.holes)
      );
    })
  )
    throw Error("已验证柜体板件或相邻配对成员已修改");
  return true;
}
var fn21 = (arg77, arg78 = null) =>
    arg77.partNumber && !/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(arg77.partNumber)
      ? "" + arg77.partNumber + (arg78 === null ? "" : "-" + (arg78 + 1))
      : /^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(arg77.id)
        ? "P-" +
          arg77.id.slice(0, 8).toUpperCase() +
          (arg78 === null ? "" : "-" + (arg78 + 1))
        : arg78 === null
          ? arg77.id
          : arg77.id + "-" + (arg78 + 1),
  fn22 = (arg79, arg80, arg81, arg82, arg83 = "") =>
    arg79 +
    " " +
    arg80 +
    "mm " +
    fn2(arg81.width) +
    "×" +
    fn2(arg81.height) +
    (arg83 ? " · " + arg83 : "") +
    " · " +
    arg82;
function fn23(arg84, arg85, arg86) {
  let local46 = arg86.productionBoard,
    local47 = arg86.material === "acrylic";
  if (!local46 && !local47) throw Error("独立板缺少已核实的加工轮廓");
  if (local46 && !local46.verified) throw Error("独立板生产轮廓未核实");
  let [local48, local49, local50] = arg86.cutSize || [];
  if (
    ![local48, local49, local50].every(
      (arg87) => Number.isFinite(arg87) && arg87 > 0,
    )
  )
    throw Error("独立板缺少有效下料尺寸");
  let local51 = arg85.scale || [1, 1, 1];
  if (
    local51.length !== 3 ||
    local51.some((arg88) => !Number.isFinite(arg88) || arg88 <= 0)
  )
    throw Error("独立板镜像或缩放无效，无法核定加工尺寸");
  let local52 = [0, 1, 2].map((arg89) => {
      let local71 = arg86.positions.filter(
        (arg90, arg91) => arg91 % 3 === arg89,
      );
      return Math.max(...local71) - Math.min(...local71);
    }),
    local53 = [
      [0, 1, 2],
      [0, 2, 1],
      [1, 0, 2],
      [1, 2, 0],
      [2, 0, 1],
      [2, 1, 0],
    ].filter((arg92) =>
      arg92.every(
        (arg93, arg94) =>
          Math.abs(local52[arg93] - [local48, local49, local50][arg94]) < 0.01,
      ),
    );
  if (!local53.length)
    throw Error("独立板显示实体与下料尺寸不一致，已阻止生产");
  let local54 = local53.map((arg95) => arg95.map((arg96) => local51[arg96]));
  if (
    local54.some((arg97) =>
      arg97.some((arg98, arg99) => Math.abs(arg98 - local54[0][arg99]) > 1e-8),
    )
  )
    throw Error("独立板尺寸轴不明确，非等比缩放不能生成加工图");
  let [local55, local56, local57] = local54[0],
    fn30 = (arg100) =>
      arg100.map(([arg101, arg102]) => [arg101 * local55, arg102 * local56]),
    local58 = local46
      ? structuredClone(local46.polygon)
      : arg86.cutPolygon
        ? structuredClone(arg86.cutPolygon)
        : arg86.cornerNotch
          ? (() => {
              let local72 = arg86.cornerNotch,
                local73 = local48,
                local74 = local49;
              if (local72 < 0 || 2 * local72 >= Math.min(local73, local74))
                throw Error("独立板角部让位无效");
              return [
                [local72, 0],
                [local73 - local72, 0],
                [local73 - local72, local72],
                [local73, local72],
                [local73, local74 - local72],
                [local73 - local72, local74 - local72],
                [local73 - local72, local74],
                [local72, local74],
                [local72, local74 - local72],
                [0, local74 - local72],
                [0, local72],
                [local72, local72],
              ];
            })()
          : [
              [0, 0],
              [local48, 0],
              [local48, local49],
              [0, local49],
            ],
    local59 = fn30(local58),
    local60 = (local46?.holes || []).map(fn30),
    local61 = (local46?.operations || []).map((arg103) => {
      let local75 = structuredClone(arg103);
      if (((local75.depth *= local57), local75.kind === "pocket"))
        local75.polygon = fn30(local75.polygon);
      else {
        if (local75.kind === "drill") {
          if (Math.abs(local55 - local56) > 1e-8)
            throw Error("独立板圆孔经非等比缩放已非圆形");
          ((local75.center = [
            local75.center[0] * local55,
            local75.center[1] * local56,
          ]),
            (local75.diameter *= local55));
        } else throw Error("独立板存在未映射加工工序");
      }
      return local75;
    }),
    local62 = local50 * local57;
  if (local46 && Math.abs(local46.thickness - local50) > 0.01)
    throw Error("独立板加工板厚与可见实体不一致");
  if (
    local61.some(
      (arg104) =>
        !Number.isFinite(arg104.depth) ||
        arg104.depth <= 0 ||
        !["front", "reverse"].includes(arg104.face) ||
        (arg104.kind === "pocket" &&
          (!Array.isArray(arg104.polygon) ||
            arg104.polygon.length < 3 ||
            arg104.depth >= local62)) ||
        (arg104.kind === "drill" &&
          (!fn1(arg104.center) ||
            !Number.isFinite(arg104.diameter) ||
            arg104.diameter <= 0 ||
            (arg104.through
              ? Math.abs(arg104.depth - local62) > 0.01
              : arg104.depth >= local62))),
    )
  )
    throw Error("独立板孔槽位置、直径或深度无效");
  materialCatalog_e(local59, local60);
  let local63 = fn5(local59);
  if (
    Math.abs(local63.width - local48 * local55) > 0.01 ||
    Math.abs(local63.height - local49 * local56) > 0.01
  )
    throw Error("独立板加工轮廓与下料尺寸不一致");
  let local64 =
      arg85.partMaterials?.["0"] ||
      arg85.materialId ||
      arg85.sourceAssemblyPart?.productionMaterialId ||
      (local47 ? "acrylic" : "marine-plywood"),
    local65 = fn15(arg84, local64, arg84.definitions?.[arg85.componentId]),
    local66 = local65?.name || (local64 === "acrylic" ? "透明亚克力" : null);
  if (!local66) throw Error("独立板材质 " + local64 + " 不存在");
  let local67 = arg85.partNumber || arg85.id,
    local68 = fn21(arg85),
    local69 =
      arg85.name &&
      arg85.name !== arg85.sourceAssemblyPart?.initialName &&
      !/ · (?:bottom|side|front|back|cover|infill)(?: \d+)?$/i.test(arg85.name)
        ? arg85.name
        : "",
    local70 =
      local46?.role === "drawer_cover"
        ? []
        : local46
          ? (() => {
              let local76 = Math.sign(
                local59.reduce((arg105, arg106, arg107) => {
                  let local77 = local59[(arg107 + 1) % local59.length];
                  return (
                    arg105 + arg106[0] * local77[1] - local77[0] * arg106[1]
                  );
                }, 0),
              );
              return local59.filter((arg108, arg109) => {
                let local78 =
                    local59[(arg109 - 1 + local59.length) % local59.length],
                  local79 = local59[(arg109 + 1) % local59.length];
                return (
                  ((arg108[0] - local78[0]) * (local79[1] - arg108[1]) -
                    (arg108[1] - local78[1]) * (local79[0] - arg108[0])) *
                    local76 <
                  -0.00001
                );
              });
            })()
          : [];
  return {
    id: local67,
    entityId: arg85.id,
    partNumber: local68,
    name: fn22(local66, local62, local63, local68, local69),
    materialId: local64,
    baseMaterialId: fn16(
      arg84,
      local64,
      arg84.definitions?.[arg85.componentId],
    ),
    material: local66,
    color: local65?.color || (local47 ? "#D9EEF5" : null),
    thickness: local62,
    polygon: local59,
    holes: local60,
    operations: local61,
    grainAxis: fn7(local65, local64) ?? arg85.grainAxis ?? null,
    face: "front",
    bounds: local63,
    status: "ready",
    cutting: local46
      ? {
          allowance: false,
          dogbone: local46.role !== "drawer_cover",
          pocketDogbone: local61.some((arg110) => arg110.kind === "pocket"),
          source: "verified-wood-drawer",
          sourceProfile: local46.source,
          joineryCorners: local70,
        }
      : {
          allowance: false,
          dogbone: false,
        },
  };
}
function export_d(arg111) {
  let local80 = [],
    local81 = [],
    local82 = [];
  for (let local84 of arg111.entities || []) {
    if (local84.hidden || local84.productionRole === "reference") continue;
    let local85 = arg111.definitions?.[local84.componentId],
      local86 = local84.sourceAssemblyPart && local85?.meshData?.parts?.[0];
    if (
      local86?.productionBoard ||
      local86?.pluginBoard ||
      ["acrylic", "marine-plywood"].includes(local86?.material)
    ) {
      try {
        local80.push(fn23(arg111, local84, local86));
      } catch (local89) {
        local81.push({
          id: local84.partNumber || local84.id,
          entityId: local84.id,
          name: local84.name || local84.id,
          reason: local89.message,
        });
      }
      continue;
    }
    if (
      !["panel", "face"].includes(local84.type) &&
      !local85?.pegboard &&
      !local85?.drawerSpec &&
      !local85?.doorSpec
    )
      continue;
    let local87 = local84.partNumber || local84.id,
      local88 = local84.name || local87;
    if (
      local85?.doorSpec?.kind === "aluminum" ||
      local85?.drawerSpec?.kind === "aluminum-acrylic"
    ) {
      let local90 = local85.doorSpec ? "door" : "drawer";
      for (let [local91, local92] of local85.meshData.parts.entries()) {
        if (!["acrylic", "marine-plywood"].includes(local92.material)) continue;
        let local93 = local84.id + ":" + local90 + ":" + (local91 + 1);
        try {
          if (!fn17(local92.cutSize?.[2])) continue;
          if (local84.scale?.some((arg112) => Math.abs(arg112 - 1) > 1e-8))
            throw Error("抽屉或门板整体缩放已改变，原始下料尺寸失效");
          let [local94, local95, local96] = local92.cutSize || [];
          if (
            ![local94, local95, local96].every(
              (arg113) => Number.isFinite(arg113) && arg113 > 0,
            )
          )
            throw Error("亚克力板下料尺寸缺失");
          let local97 = local92.cornerNotch || 0;
          if (local97 < 0 || local97 * 2 >= Math.min(local94, local95))
            throw Error("亚克力板角部让位无效");
          let local98 =
              local84.doorPanelMachining?.partIndex === local91
                ? local84.doorPanelMachining
                : null,
            local99 = local98
              ? structuredClone(local98.polygon)
              : local97
                ? [
                    [local97, 0],
                    [local94 - local97, 0],
                    [local94 - local97, local97],
                    [local94, local97],
                    [local94, local95 - local97],
                    [local94 - local97, local95 - local97],
                    [local94 - local97, local95],
                    [local97, local95],
                    [local97, local95 - local97],
                    [0, local95 - local97],
                    [0, local97],
                    [local97, local97],
                  ]
                : [
                    [0, 0],
                    [local94, 0],
                    [local94, local95],
                    [0, local95],
                  ],
            local100 = local98 ? structuredClone(local98.holes || []) : [],
            local101 = local98
              ? (local98.pocketOps || []).map((arg114) => ({
                  ...arg114,
                  id: local93 + ":" + arg114.id,
                }))
              : [];
          materialCatalog_e(local99, local100);
          let local102 = materialAssets_resolvePartMaterialId(
              local84,
              local85,
              local91,
            ),
            local103 = fn15(arg111, local102, local85),
            local104 =
              local103?.name || (local102 === "acrylic" ? "透明亚克力" : null);
          if (!local104)
            throw Error("板件 " + local93 + " 材质 " + local102 + " 不存在");
          let local105 = fn5(local99),
            local106 = fn21(local84, local91);
          local80.push({
            id: local93,
            entityId: local84.id,
            parentEntityId: local84.id,
            sourcePartIndex: local91,
            partNumber: local106,
            name: fn22(local104, local96, local105, local106),
            materialId: local102,
            baseMaterialId: fn16(arg111, local102, local85),
            material: local104,
            color:
              local103?.color || (local102 === "acrylic" ? "#D9EEF5" : null),
            thickness: local96,
            polygon: local99,
            holes: local100,
            operations: local101,
            grainAxis: fn7(local103, local102) ?? "none",
            face: "front",
            bounds: local105,
            status: "ready",
            cutting: {
              allowance: false,
              dogbone: false,
            },
          });
        } catch (local107) {
          local81.push({
            id: local93,
            entityId: local84.id,
            parentEntityId: local84.id,
            name: local88 + " · " + local92.role,
            reason: local107.message,
          });
        }
      }
      continue;
    }
    if (local85?.doorSpec?.kind === "wood") {
      try {
        let local108 = local85.doorSpec,
          local109 = Number(local108.thickness || 18);
        if (!fn17(local109)) continue;
        if (local84.scale?.some((arg115) => Math.abs(arg115 - 1) > 1e-8))
          throw Error("木门整体缩放已改变，生产板轮廓失效");
        let local110 =
            local108.version === 2
              ? local108.leafWidth
              : local108.openingWidth - 2 * local108.clearance,
          local111 =
            local108.version === 2
              ? local108.leafHeight
              : local108.openingHeight - 2 * local108.clearance;
        if (
          !Number.isFinite(local110) ||
          local110 <= 0 ||
          !Number.isFinite(local111) ||
          local111 <= 0
        )
          throw Error("木门板尺寸无效");
        let local112 = local84.doorPanelMachining || null,
          local113 = local112?.polygon
            ? structuredClone(local112.polygon)
            : [
                [0, 0],
                [local110, 0],
                [local110, local111],
                [0, local111],
              ],
          local114 = local112?.holes ? structuredClone(local112.holes) : [],
          local115 = local112?.pocketOps
            ? local112.pocketOps.map((arg116) => ({
                ...arg116,
                id: local87 + ":" + arg116.id,
              }))
            : [];
        for (let local125 of geometryCore_Y(local84, local85))
          local115.push({
            kind: "drill",
            id: local87 + ":" + local125.id,
            center: [local125.cx, local125.cy],
            diameter: local125.diameter,
            depth: local125.depth,
            face: "reverse",
            through: false,
          });
        let local116 = hardwareCatalog_g(arg111, local84.id),
          local117 = local116?.doorHandleMount
            ? hardwareCatalog_f(local85)
            : null;
        if (local117 && local116?.doorHandleMount)
          for (let [local126, local127] of hardwareCatalog_i(
            local117,
            local116.doorHandleMount,
          ).entries()) {
            let local128 = local127.x ?? local127.cx,
              local129 = local127.y ?? local127.cy;
            !Number.isFinite(local128) ||
              !Number.isFinite(local129) ||
              local115.push({
                kind: "drill",
                id: local87 + ":HANDLE-" + (local126 + 1),
                center: [local128, local129],
                diameter: local127.diameter,
                depth: local109,
                face: "front",
                through: true,
              });
          }
        materialCatalog_e(local113, local114);
        let local118 = local84.materialId || "marine-plywood",
          local119 = fn15(arg111, local118, local85),
          local120 = local119?.name || "海洋板",
          local121 = fn5(local113),
          local122 = fn21(local84),
          local123 =
            (local84.woodDoorHinges &&
              {
                full: "直弯铰链",
                half: "中弯铰链",
                inset: "大弯铰链+转接片",
              }[local84.woodDoorHinges.bend]) ||
            "",
          local124 =
            "" +
            (local84.name || "木门板") +
            (local123
              ? "（20型材" +
                local123 +
                "×" +
                local84.woodDoorHinges.count +
                "）"
              : "");
        local80.push({
          id: local87,
          entityId: local84.id,
          partNumber: local122,
          name: fn22(local120, local109, local121, local122, local124),
          materialId: local118,
          baseMaterialId: fn16(arg111, local118, local85),
          material: local120,
          color: local119?.color || null,
          thickness: local109,
          polygon: local113,
          holes: local114,
          operations: local115,
          grainAxis: fn7(local119, local118) ?? local84.grainAxis ?? null,
          face: "front",
          bounds: local121,
          status: "ready",
          cutting: {
            allowance: false,
            dogbone: false,
          },
        });
      } catch (local130) {
        local81.push({
          id: local87,
          entityId: local84.id,
          name: local88,
          reason: local130.message,
        });
      }
      continue;
    }
    if (
      local85?.drawerSpec?.kind === "wood" &&
      local85.drawerSpec.handleStyle === "bevel_45" &&
      !local85.drawerSpec.productionRecipe &&
      !local85.meshData?.parts?.some((arg117) => arg117.productionBoard)
    ) {
      local81.push({
        id: local84.id + ":wood:drawer_cover",
        entityId: local84.id,
        parentEntityId: local84.id,
        name: local88 + " · 抽面",
        reason:
          "45°抽面需要原版插件的 BEVEL_45_D 深度专用工序；当前生产 DXF 尚不能表达斜切，整组抽屉已阻断导出",
      });
      continue;
    }
    if (
      local85?.drawerSpec?.kind === "wood" &&
      (local85.drawerSpec.productionRecipe ||
        local85.meshData?.parts?.some((arg118) => arg118.productionBoard))
    ) {
      try {
        if (local84.scale?.some((arg119) => Math.abs(arg119 - 1) > 1e-8))
          throw Error("抽屉整体缩放已改变，生产板轮廓失效");
        let local131 = geometryCore_I(local85, local84).map((arg120) => {
          materialCatalog_e(arg120.polygon, arg120.holes);
          let local132 = fn5(arg120.polygon);
          if (
            !Number.isFinite(arg120.thickness) ||
            arg120.thickness <= 0 ||
            local132.width <= 0 ||
            local132.height <= 0 ||
            !arg120.verified
          )
            throw Error("抽屉生产子板参数无效");
          let local133 = fn21(local84, arg120.sourcePartIndex),
            local134 =
              local84.partMaterials?.[String(arg120.sourcePartIndex)] ||
              local84.materialId ||
              arg120.materialId,
            local135 = fn15(arg111, local134, local85),
            local136 = local135?.name;
          if (!local136)
            throw Error("板件 " + arg120.id + " 材质 " + local134 + " 不存在");
          return {
            ...arg120,
            partNumber: local133,
            name: fn22(local136, arg120.thickness, local132, local133),
            materialId: local134,
            baseMaterialId: fn16(arg111, local134, local85),
            material: local136,
            color: local135.color,
            grainAxis: fn7(local135, local134) ?? arg120.grainAxis,
            bounds: local132,
            status: "ready",
          };
        });
        local80.push(...local131.filter((arg121) => fn17(arg121.thickness)));
      } catch (local137) {
        for (let local138 of [
          "drawer_cover",
          "drawer_front",
          "drawer_back",
          "drawer_left",
          "drawer_right",
          "drawer_bottom",
        ])
          local81.push({
            id: local84.id + ":wood:" + local138,
            entityId: local84.id,
            parentEntityId: local84.id,
            name: local88 + " · " + local138,
            reason: local137.message,
          });
      }
      continue;
    }
    try {
      let local139 =
          local85?.pegboard?.thickness ??
          (local84.type === "panel"
            ? local84.size?.[2]
            : local84.type === "face"
              ? Math.abs(local84.depth)
              : void 0),
        local140 =
          Number.isFinite(local139) && Number.isFinite(local84.scale?.[2])
            ? local139 * Math.abs(local84.scale[2])
            : local139;
      if (!fn17(local140)) continue;
      if (local85?.drawerSpec)
        throw Error(
          "抽屉板件仅有展示网格与连接路线，缺少逐板完成轮廓和加工深度",
        );
      if (local85?.doorSpec?.kind === "wood")
        throw Error("海洋板门板仅有展示网格，合页孔位和生产轮廓尚未核实");
      let local141 = local84.cabinetBoard ? fn20(arg111, local84) : false;
      if (local84.type === "component" && !local85?.pegboard) continue;
      if (
        !local141 &&
        local84.scale?.some(
          (arg122) => arg122 <= 0 || Math.abs(arg122 - 1) > 1e-8,
        )
      )
        throw Error("缩放板件需先固化最终轮廓");
      if (
        local84.boardSegment &&
        !arg111.entities.some(
          (arg123) =>
            arg123.id === local84.boardSegment.designId && arg123.boardSurface,
        )
      )
        throw Error("分板缺少原设计板");
      let local142 = local85?.pegboard,
        local143 =
          local84.materialId ||
          local85?.materialId ||
          (local142 ? "pegboard-" + local142.material : null),
        local144 =
          arg111.materials?.[local143]?.name ||
          materialAssets_BUILTIN_MATERIALS[local143]?.name ||
          (local142 && local143 === "pegboard-" + local142.material
            ? {
                metal: "金属",
                wood: "木质",
                acrylic: "亚克力",
              }[local142.material]
            : null),
        local145,
        local146,
        local147 = [],
        local148;
      if (local142) {
        if (local84.partMaterials || local84.surfaceMaterials)
          throw Error("板件分面材质无法确定原片材料");
        if (
          ((local145 = [
            [0, 0],
            [local142.width, 0],
            [local142.width, local142.height],
            [0, local142.height],
          ]),
          (local146 = []),
          (local148 = local142.thickness),
          (local142.version === 2 || local142.smallHoleDiameter !== void 0) &&
            materialCatalog_o(local142),
          !["through", "blind"].includes(local142.holeMode) ||
            !Number.isFinite(local142.holeDepth) ||
            local142.holeDepth <= 0 ||
            (local142.holeMode === "blind" && local142.holeDepth >= local148) ||
            (local142.holeMode === "through" &&
              Math.abs(local142.holeDepth - local148) > 0.000001))
        )
          throw Error("洞洞板孔深或工序无效");
        local147 = materialCatalog_l(local142).map(
          ({ center: arg124, diameter: arg125 }, arg126) => ({
            kind: "drill",
            id: local87 + ":H" + (arg126 + 1),
            center: arg124,
            diameter: arg125,
            depth: local142.holeDepth,
            face: "front",
            through: local142.holeMode === "through",
          }),
        );
      } else
        local84.type === "panel"
          ? ((local145 = [
              [0, 0],
              [local84.size[0], 0],
              [local84.size[0], local84.size[1]],
              [0, local84.size[1]],
            ]),
            (local146 = []),
            (local148 = local84.size[2]))
          : ((local145 = local84.polygon),
            (local146 = local84.holes || []),
            (local148 = Math.abs(local84.depth)));
      if (local84.pegboard) {
        let local153 = materialCatalog_m(local84);
        local147 = local153.holes.map(
          ({ center: arg127, diameter: arg128 }, arg129) => ({
            kind: "drill",
            id: local87 + ":H" + (arg129 + 1),
            center: arg127,
            diameter: arg128,
            depth: local153.spec.holeDepth,
            face: "front",
            through: true,
          }),
        );
      }
      if (
        (local147.push(
          ...materialCatalog_I(local84).map((arg130) => ({
            ...arg130,
            id: local87 + ":" + arg130.id,
          })),
        ),
        !Number.isFinite(local148) ||
          local148 <= 0 ||
          !Array.isArray(local145) ||
          local145.some((arg131) => !fn1(arg131)) ||
          !Array.isArray(local146))
      )
        throw Error("板件厚度或局部轮廓无效");
      if (
        (materialCatalog_e(local145, local146),
        local84.boardSurface &&
          Math.abs(local148 - local84.boardSurface.thickness) > 0.00001)
      )
        throw Error("板材面厚度与实体不一致");
      if (local84.boardSegment) {
        let local154 = arg111.entities.find(
          (arg132) => arg132.id === local84.boardSegment.designId,
        );
        if (Math.abs(local148 - local154.boardSurface.thickness) > 0.00001)
          throw Error("分板厚度与整板设计不一致");
      }
      if (
        [local84.machining, local84.productionOperations].some(
          (arg133) =>
            arg133 != null && (!Array.isArray(arg133) || arg133.length > 0),
        )
      )
        throw Error("存在尚未映射的板件加工工序");
      let local149 =
        fn7(fn15(arg111, local143, local85), local143) ??
        local84.grainAxis ??
        null;
      if (local149 !== null && !["x", "y", "none"].includes(local149))
        throw Error("板件纹向无效");
      let local150 = fn5(local145);
      if (local150.width <= 0 || local150.height <= 0)
        throw Error("板件外包尺寸无效");
      if (!local143) {
        if (local84.productionRole === "board") {
          local82.push({
            id: local87,
            entityId: local84.id,
            name: local88,
            reason: "待指定板材材质",
          });
          continue;
        }
        throw Error("未指定板材材质");
      }
      if (!local144) throw Error("板材材质 " + local143 + " 不存在");
      let local151 = fn21(local84),
        local152 =
          local84.name &&
          local84.name !== local87 &&
          !/^板材面(?: · 第\d+ 块)?$/.test(local84.name)
            ? local84.name
            : "";
      local80.push({
        id: local87,
        entityId: local84.id,
        partNumber: local151,
        name: fn22(local144, local148, local150, local151, local152),
        materialId: local143,
        baseMaterialId: fn16(arg111, local143),
        material: local144,
        color:
          arg111.materials?.[local143]?.color ||
          materialAssets_BUILTIN_MATERIALS[local143]?.color ||
          null,
        thickness: local148,
        polygon: structuredClone(local145),
        holes: structuredClone(local146),
        operations: structuredClone(local147),
        grainAxis: local149,
        face: "front",
        bounds: local150,
        status: "ready",
        cutting: local141
          ? structuredClone(productTemplates_PRODUCT_TEMPLATES.cutting)
          : {
              allowance: false,
              dogbone: false,
            },
      });
    } catch (local155) {
      local81.push({
        id: local87,
        entityId: local84.id,
        name: local88,
        reason: local155.message,
      });
    }
  }
  let local83 = new Set();
  for (let local156 of local80)
    (local83.has(local156.id) &&
      local81.push({
        id: local156.id,
        entityId: local156.entityId,
        name: local156.name,
        reason: "板件件号重复",
      }),
      local83.add(local156.id));
  return {
    boards: local80.filter(
      (arg134) => !local81.some((arg135) => arg135.id === arg134.id),
    ),
    issues: local81,
    pendingMaterials: local82,
  };
}
function fn24(arg136, arg137 = {}) {
  let local157 = {
      ...value1,
      ...arg137,
      machining: fn18(arg137.machining),
    },
    fn31 = (arg138) =>
      arg138 &&
      Number.isFinite(arg138.width) &&
      Number.isFinite(arg138.height) &&
      arg138.width > 0 &&
      arg138.height > 0 &&
      local157.edgeMargin * 2 < arg138.width &&
      local157.edgeMargin * 2 < arg138.height;
  if (
    Object.keys(arg137).some(
      (arg139) =>
        ![
          ...Object.keys(value1),
          "groups",
          "machining",
          "boardGrainOverrides",
        ].includes(arg139),
    ) ||
    ![local157.edgeMargin, local157.partGap].every(Number.isFinite) ||
    local157.edgeMargin < 0 ||
    local157.partGap < 0 ||
    !fn31(local157) ||
    (local157.groups !== void 0 &&
      (!Array.isArray(local157.groups) ||
        local157.groups.some(
          (arg140) =>
            !arg140 ||
            typeof arg140.materialId != "string" ||
            !Number.isFinite(arg140.thickness) ||
            arg140.thickness <= 0 ||
            (arg140.grainAxis !== void 0 &&
              !["x", "y", "none"].includes(arg140.grainAxis)) ||
            !Array.isArray(arg140.stocks) ||
            !arg140.stocks.length ||
            arg140.stocks.some((arg141) => !fn31(arg141)),
        ))) ||
    (local157.boardGrainOverrides !== void 0 &&
      (!local157.boardGrainOverrides ||
        typeof local157.boardGrainOverrides != "object" ||
        Array.isArray(local157.boardGrainOverrides) ||
        Object.values(local157.boardGrainOverrides).some(
          (arg142) => !["x", "y", "none"].includes(arg142),
        )))
  )
    throw Error("原片尺寸、边距或件间距无效");
  let local158 = new Set();
  for (let local162 of local157.groups || []) {
    let local163 = JSON.stringify([local162.materialId, local162.thickness]);
    if (local158.has(local163)) throw Error("同材质厚度原片分组重复");
    local158.add(local163);
  }
  let local159 = [],
    local160 = [],
    local161 = new Map();
  for (let local164 of arg136) {
    if (
      local164.status !== "ready" ||
      !local164.id ||
      !local164.materialId ||
      !Number.isFinite(local164.thickness) ||
      local164.thickness <= 0 ||
      !local164.bounds ||
      !Array.isArray(local164.polygon) ||
      (local164.grainAxis != null &&
        !["x", "y", "none"].includes(local164.grainAxis))
    )
      throw Error("板件 " + (local164.id || "?") + " 未通过加工校验");
    (fn10(local164), fn11(local164, fn9(local157, local164)));
    let local165 = [
      export_b(local164.materialId, local164.baseMaterialId),
      local164.thickness,
      local164.face,
      fn7(local164)
        ? fn8(local164, fn9(local157, local164))
        : local164.grainAxis || "unspecified",
    ].join("|");
    (local161.has(local165) || local161.set(local165, []),
      local161.get(local165).push(local164));
  }
  for (let local166 of local161.values()) {
    let local167 = local166[0],
      local168 = fn9(local157, local167),
      local169 = (
        local168?.stocks || [
          {
            width: local157.width,
            height: local157.height,
          },
        ]
      )
        .slice()
        .sort(
          (arg143, arg144) =>
            arg143.width * arg143.height - arg144.width * arg144.height,
        ),
      local170 = [];
    for (let local171 of local166) {
      let local172 = fn7(local171)
          ? fn12(local171, fn8(local171, local168))
          : 0,
        { width: local173, height: local174 } = local171.bounds,
        local175 = local172 === 90 ? local174 : local173,
        local176 = local172 === 90 ? local173 : local174,
        local177 = local157.edgeMargin,
        local178 = local157.partGap,
        local179 = local169.find(
          (arg145) =>
            local175 + 2 * local177 <= arg145.width + 0.000001 &&
            local176 + 2 * local177 <= arg145.height + 0.000001,
        );
      if (!local179) {
        local160.push({
          id: local171.id,
          entityId: local171.entityId,
          reason:
            "板件 " +
            local171.id +
            " 超出本组全部原片尺寸，请调整原片或拆分板件",
          materialId: local171.materialId,
          thickness: local171.thickness,
          board: local171,
        });
        continue;
      }
      let local180 = null;
      for (let local181 of local170) {
        let local182 = local181.sheet;
        if (
          local175 + 2 * local177 > local182.width + 0.000001 ||
          local176 + 2 * local177 > local182.height + 0.000001
        )
          continue;
        let local183 = local181.x,
          local184 = local181.y,
          local185 = local181.rowHeight;
        if (
          (local183 + local175 + local177 > local182.width + 0.000001 &&
            ((local183 = local177),
            (local184 += local185 + local178),
            (local185 = 0)),
          local184 + local176 + local177 <= local182.height + 0.000001)
        ) {
          local180 = {
            entry: local181,
            x: local183,
            y: local184,
            rowHeight: local185,
          };
          break;
        }
      }
      if (!local180) {
        let local186 = {
            id: "S" + String(local159.length + 1).padStart(3, "0"),
            materialId: export_b(local171.materialId, local171.baseMaterialId),
            material: fn7(local171) ? "直纹透明亚克力" : local171.material,
            thickness: local171.thickness,
            face: local171.face,
            grainAxis: fn7(local171)
              ? fn8(local171, local168)
              : local171.grainAxis || null,
            width: local179.width,
            height: local179.height,
            edgeMargin: local177,
            partGap: local178,
            placements: [],
          },
          local187 = {
            sheet: local186,
            x: local177,
            y: local177,
            rowHeight: 0,
          };
        (local159.push(local186),
          local170.push(local187),
          (local180 = {
            entry: local187,
            x: local177,
            y: local177,
            rowHeight: 0,
          }));
      }
      (local180.entry.sheet.placements.push({
        board: local171,
        x: local180.x,
        y: local180.y,
        rotation: local172,
      }),
        (local180.entry.x = local180.x + local175 + local178),
        (local180.entry.y = local180.y),
        (local180.entry.rowHeight = Math.max(local180.rowHeight, local176)));
    }
  }
  return {
    sheets: local159,
    settings: local157,
    unplaced: local160,
  };
}
async function export_e(arg146, arg147 = {}, arg148 = null) {
  let local188 = fn24([], arg147).settings;
  if (typeof arg148 != "function")
    throw Error("本地板材排版器未安装，无法生成加工原片");
  let local189 = new Map(),
    local190 = [],
    local191 = [];
  for (let local195 of fn13(arg146, local188)) {
    if (
      local195.status !== "ready" ||
      !local195.id ||
      !local195.materialId ||
      !Number.isFinite(local195.thickness) ||
      local195.thickness <= 0 ||
      !local195.bounds ||
      !Array.isArray(local195.polygon)
    )
      throw Error("板件 " + (local195.id || "?") + " 未通过加工校验");
    fn10(local195);
    let local196 = fn9(local188, local195);
    fn11(local195, local196);
    let local197 = JSON.stringify([
      export_b(local195.materialId, local195.baseMaterialId),
      local195.thickness,
      local195.face,
      fn8(local195, local196),
    ]);
    (local189.has(local197) || local189.set(local197, []),
      local189.get(local197).push(local195));
  }
  for (let local198 of local189.values()) {
    let local199 = local198[0],
      local200 = fn9(local188, local199),
      local201 = fn8(local199, local200),
      local202 = (
        local200?.stocks || [
          {
            width: local188.width,
            height: local188.height,
          },
        ]
      )
        .slice()
        .sort(
          (arg149, arg150) =>
            arg149.width * arg149.height - arg150.width * arg150.height,
        ),
      local203 = new Map();
    for (let local204 of local198) {
      let local205 = fn12(local204, local201),
        fn32 = (arg151) =>
          local204.bounds.width + 2 * local188.edgeMargin <=
            arg151.width + 0.000001 &&
          local204.bounds.height + 2 * local188.edgeMargin <=
            arg151.height + 0.000001,
        fn33 = (arg152) =>
          local204.bounds.height + 2 * local188.edgeMargin <=
            arg152.width + 0.000001 &&
          local204.bounds.width + 2 * local188.edgeMargin <=
            arg152.height + 0.000001,
        local206 = local202.find((arg153) =>
          local205 === 0
            ? fn32(arg153)
            : local205 === 90
              ? fn33(arg153)
              : !["x", "y"].includes(local204.grainAxis) &&
                (fn32(arg153) || fn33(arg153)),
        );
      if (!local206) {
        let local209 = fn7(local204) ? "直纹" : "木纹";
        local190.push({
          id: local204.id,
          entityId: local204.entityId,
          reason:
            "板件 " +
            local204.id +
            " 的加工轮廓 " +
            local204.bounds.width +
            "×" +
            local204.bounds.height +
            " mm 在" +
            local209 +
            "方向与 " +
            local188.edgeMargin +
            " mm 留边限制下无法放入本组任何原片，请核对原片、" +
            local209 +
            "方向或拆分板件",
          materialId: local204.materialId,
          thickness: local204.thickness,
          board: local204,
        });
        continue;
      }
      let local207 = JSON.stringify([local206.width, local206.height]);
      local203.has(local207) ||
        local203.set(local207, {
          size: local206,
          boards: [],
          rotationById: new Map(),
        });
      let local208 = local203.get(local207);
      (local208.boards.push(local204),
        local208.rotationById.set(
          local204.id,
          local205 === null ? (fn32(local206) ? 0 : 90) : local205,
        ));
    }
    for (let {
      size: local210,
      boards: local211,
      rotationById: local212,
    } of local203.values())
      local191.push({
        stock: local210,
        allowRotation: local211.some(
          (arg154) => !["x", "y"].includes(arg154.grainAxis),
        ),
        rotationById: local212,
        boards: local211,
        materialId: export_b(local199.materialId, local199.baseMaterialId),
        material: fn7(local199) ? "直纹透明亚克力" : local199.material,
        thickness: local199.thickness,
        face: local199.face,
        grainAxis: local201,
      });
  }
  if (!local191.length)
    return {
      sheets: [],
      settings: local188,
      unplaced: local190,
    };
  let local192 = await arg148({
    edgeMargin: local188.edgeMargin,
    partGap: local188.partGap,
    groups: local191.map((arg155) => ({
      stock: arg155.stock,
      allowRotation: arg155.allowRotation,
      boards: arg155.boards.map((arg156) => ({
        id: arg156.id,
        width: arg155.rotationById.get(arg156.id)
          ? arg156.bounds.height
          : arg156.bounds.width,
        height: arg155.rotationById.get(arg156.id)
          ? arg156.bounds.width
          : arg156.bounds.height,
        allowRotation: !["x", "y"].includes(arg156.grainAxis),
      })),
    })),
  });
  if (
    !Array.isArray(local192?.groups) ||
    local192.groups.length !== local191.length
  )
    throw Error("加工排版器返回分组数量不符");
  let local193 = [],
    local194 = new Set();
  for (let [local213, local214] of local191.entries()) {
    let local215 = local192.groups[local213],
      local216 = new Map(local214.boards.map((arg157) => [arg157.id, arg157])),
      local217 = new Map();
    if (!Array.isArray(local215?.sheets) || !Array.isArray(local215.placements))
      throw Error("加工排版器返回原片数据无效");
    for (let local218 of local215.sheets) {
      if (
        !Number.isInteger(local218.index) ||
        local217.has(local218.index) ||
        local218.width !== local214.stock.width ||
        local218.height !== local214.stock.height ||
        !Number.isFinite(local218.x) ||
        !Number.isFinite(local218.y)
      )
        throw Error("加工排版器返回原片尺寸无效");
      let local219 = {
        id: "S" + String(local193.length + 1).padStart(3, "0"),
        materialId: local214.materialId,
        material: local214.material,
        thickness: local214.thickness,
        face: local214.face,
        grainAxis: local214.grainAxis,
        width: local218.width,
        height: local218.height,
        edgeMargin: local188.edgeMargin,
        partGap: local188.partGap,
        placements: [],
      };
      (local217.set(local218.index, {
        sheet: local219,
        originX: local218.x,
        originY: local218.y,
      }),
        local193.push(local219));
    }
    for (let local220 of local215.placements) {
      let local221 = local216.get(local220.id),
        local222 = local217.get(local220.sheet);
      if (
        !local221 ||
        local194.has(local220.id) ||
        !local222 ||
        ![0, 90].includes(local220.rotation) ||
        (local220.rotation === 90 && ["x", "y"].includes(local221.grainAxis))
      )
        throw Error("加工排版器返回板件身份或方向无效");
      (local194.add(local220.id),
        local222.sheet.placements.push({
          board: local221,
          x: local220.x - local222.originX,
          y: local220.y - local222.originY,
          rotation: local214.rotationById.get(local220.id) + local220.rotation,
        }));
    }
    if (local214.boards.some((arg158) => !local194.has(arg158.id)))
      throw Error("加工排版器遗漏板件");
  }
  for (let local223 of local193) fn26(local223);
  return {
    sheets: local193,
    settings: local188,
    unplaced: local190,
  };
}
function fn25(arg159, arg160) {
  let {
      board: local224,
      x: local225,
      y: local226,
      rotation: local227,
    } = arg160,
    {
      minX: local228,
      minY: local229,
      width: local230,
      height: local231,
    } = local224.bounds,
    local232 = arg159[0] - local228,
    local233 = arg159[1] - local229;
  if (local227 === 0) return [local232 + local225, local233 + local226];
  if (local227 === 90)
    return [local231 - local233 + local225, local232 + local226];
  if (local227 === 180)
    return [local230 - local232 + local225, local231 - local233 + local226];
  if (local227 === 270)
    return [local233 + local225, local230 - local232 + local226];
  throw Error("板件排版旋转角度无效");
}
function export_f(arg161) {
  let {
    board: local234,
    x: local235,
    y: local236,
    rotation: local237,
  } = arg161;
  if (![0, 90, 180, 270].includes(local237))
    throw Error("板件排版旋转角度无效");
  let local238 =
      local237 % 180 ? local234.bounds.height : local234.bounds.width,
    local239 = local237 % 180 ? local234.bounds.width : local234.bounds.height;
  return {
    polygon: local234.polygon.map((arg162) => fn25(arg162, arg161)),
    profileBulges: local234.profileBulges || [],
    holes: local234.holes.map((arg163) =>
      arg163.map((arg164) => fn25(arg164, arg161)),
    ),
    holeBulges: local234.holeBulges || [],
    operations: local234.operations.map((arg165) =>
      arg165.kind === "drill"
        ? {
            ...arg165,
            center: fn25(arg165.center, arg161),
          }
        : arg165.kind === "pocket"
          ? {
              ...arg165,
              polygon: arg165.polygon.map((arg166) => fn25(arg166, arg161)),
              innerProfiles: arg165.innerProfiles?.map((arg167) =>
                arg167.map((arg168) => fn25(arg168, arg161)),
              ),
            }
          : arg165,
    ),
    bounds: {
      x: local235,
      y: local236,
      width: local238,
      height: local239,
    },
  };
}
function fn26(arg169) {
  if (
    !arg169?.placements?.length ||
    !Number.isFinite(arg169.width) ||
    !Number.isFinite(arg169.height) ||
    !Number.isFinite(arg169.edgeMargin) ||
    !Number.isFinite(arg169.partGap)
  )
    throw Error("原片排版记录无效");
  let local240 = new Set(),
    local241 = [];
  for (let local242 of arg169.placements) {
    let {
      board: local243,
      x: local244,
      y: local245,
      rotation: local246,
    } = local242;
    if (
      !local243?.id ||
      local240.has(local243.id) ||
      export_b(local243.materialId, local243.baseMaterialId) !==
        arg169.materialId ||
      local243.thickness !== arg169.thickness ||
      local243.face !== arg169.face ||
      !Number.isFinite(local244) ||
      !Number.isFinite(local245) ||
      ![0, 90, 180, 270].includes(local246)
    )
      throw Error("板件身份、材质、厚度、加工面或摆位无效");
    if (
      (fn10(local243),
      ["x", "y"].includes(local243.grainAxis) &&
        (!["x", "y"].includes(arg169.grainAxis) ||
          (local246 % 180 ? fn6(local243.grainAxis) : local243.grainAxis) !==
            arg169.grainAxis))
    )
      throw Error(
        "板件 " +
          local243.id +
          " 旋转后" +
          (fn7(local243) ? "直纹" : "木纹") +
          "方向与原片不一致",
      );
    let local247 = export_f(local242).bounds,
      local248 = arg169.edgeMargin,
      local249 = arg169.partGap;
    if (
      local247.x < local248 - 0.000001 ||
      local247.y < local248 - 0.000001 ||
      local247.x + local247.width > arg169.width - local248 + 0.000001 ||
      local247.y + local247.height > arg169.height - local248 + 0.000001
    )
      throw Error("板件 " + local243.id + " 超出原片安全边距");
    if (
      local241.some(
        (arg170) =>
          local247.x < arg170.x + arg170.width + local249 - 0.000001 &&
          local247.x + local247.width + local249 > arg170.x + 0.000001 &&
          local247.y < arg170.y + arg170.height + local249 - 0.000001 &&
          local247.y + local247.height + local249 > arg170.y + 0.000001,
      )
    )
      throw Error("板件 " + local243.id + " 与其他板件间距不足");
    (local240.add(local243.id), local241.push(local247));
  }
  return true;
}
function export_g(
  arg171,
  arg172,
  arg173,
  { x: arg174, y: arg175, rotation: arg176 },
) {
  if (!arg171?.sheets?.[arg172]?.placements?.[arg173])
    throw Error("请选择有效原片和板件");
  let local250 = arg171.sheets.map((arg177, arg178) =>
    arg178 === arg172
      ? {
          ...arg177,
          placements: arg177.placements.map((arg179, arg180) =>
            arg180 === arg173
              ? {
                  ...arg179,
                  x: arg174,
                  y: arg175,
                  rotation: arg176,
                }
              : arg179,
          ),
        }
      : arg177,
  );
  return (
    fn26(local250[arg172]),
    {
      ...arg171,
      sheets: local250,
    }
  );
}
function fn27(arg181) {
  let local251 = [
    arg181.id,
    arg181.materialId,
    arg181.thickness,
    arg181.face,
    arg181.grainAxis,
    arg181.polygon,
    arg181.holes,
    arg181.operations,
    arg181.cutting,
  ];
  ((arg181.baseMaterialId && arg181.baseMaterialId !== arg181.materialId) ||
    arg181.missingFastenerHoles) &&
    local251.push(arg181.baseMaterialId || null, !!arg181.missingFastenerHoles);
  let local252 = JSON.stringify(local251),
    local253 = 0x6c62272e07bb014262b821756295c58dn;
  for (let local254 of new TextEncoder().encode(local252))
    local253 =
      ((local253 ^ BigInt(local254)) * 0x1000000000000000000013bn) &
      ((0x1n << 0x80n) - 0x1n);
  return local253.toString(16).padStart(32, "0");
}
var fn28 = (arg182) => arg182.sourceSignature || fn27(arg182);
function export_h(arg183, arg184) {
  let { boards: local255, issues: local256 } = export_d(arg183);
  if (local256.length)
    throw Error(
      "板件预检未通过：" + local256[0].name + " · " + local256[0].reason,
    );
  if (
    !Array.isArray(arg184?.sheets) ||
    !arg184.settings ||
    !Array.isArray(arg184.unplaced)
  )
    throw Error("没有可保存的板材排版");
  let local257 = new Map(local255.map((arg185) => [arg185.id, arg185])),
    local258 = new Set();
  if (local257.size !== local255.length)
    throw Error("板件身份重复，不能保存排版");
  let local259 = arg184.sheets.map((arg186) => {
      fn26(arg186);
      for (let { board: local262 } of arg186.placements)
        if (
          local262.preparedMachining &&
          JSON.stringify(local262.preparedMachining) !==
            JSON.stringify(fn18(arg184.settings.machining))
        )
          throw Error(
            "板件 " + local262.id + " 的加工设置已变化，请重新准备排版",
          );
      let local261 = fn9(arg184.settings, arg186.placements[0].board);
      if (
        (fn11(arg186.placements[0].board, local261),
        arg186.edgeMargin !== arg184.settings.edgeMargin ||
          arg186.partGap !== arg184.settings.partGap ||
          !(
            local261?.stocks || [
              {
                width: arg184.settings.width,
                height: arg184.settings.height,
              },
            ]
          ).some(
            (arg187) =>
              arg187.width === arg186.width && arg187.height === arg186.height,
          ) ||
          arg186.grainAxis !== fn8(arg186.placements[0].board, local261))
      )
        throw Error("原片参数与排版记录不一致");
      return {
        id: arg186.id,
        materialId: arg186.materialId,
        thickness: arg186.thickness,
        face: arg186.face,
        grainAxis: arg186.grainAxis,
        width: arg186.width,
        height: arg186.height,
        edgeMargin: arg186.edgeMargin,
        partGap: arg186.partGap,
        placements: arg186.placements.map(
          ({ board: arg188, x: arg189, y: arg190, rotation: arg191 }) => {
            let local263 = local257.get(arg188.id);
            if (
              !local263 ||
              local258.has(arg188.id) ||
              fn27(local263) !== fn28(arg188)
            )
              throw Error("板件 " + arg188.id + " 已变化或重复，不能保存排版");
            return (
              local258.add(arg188.id),
              {
                boardId: arg188.id,
                signature: fn27(local263),
                x: arg189,
                y: arg190,
                rotation: arg191,
              }
            );
          },
        ),
      };
    }),
    local260 = arg184.unplaced.map((arg192) => {
      let local264 = local257.get(arg192.id),
        local265 = arg192.board;
      if (
        !local264 ||
        local258.has(arg192.id) ||
        arg192.materialId !== local264.materialId ||
        arg192.thickness !== local264.thickness ||
        !local265 ||
        fn28(local265) !== fn27(local264) ||
        (local265.preparedMachining &&
          JSON.stringify(local265.preparedMachining) !==
            JSON.stringify(fn18(arg184.settings.machining))) ||
        fn14(local265, arg184.settings)
      )
        throw Error("未排板件 " + arg192.id + " 已变化或重复");
      return (
        local258.add(arg192.id),
        {
          boardId: arg192.id,
          signature: fn27(local264),
          reason: arg192.reason,
        }
      );
    });
  if (local258.size !== local255.length) throw Error("排版缺少板件，不能保存");
  return {
    version: 2,
    settings: structuredClone(arg184.settings),
    sheets: local259,
    unplaced: local260,
  };
}
function export_i(arg193, arg194) {
  let local266 = arg193.boardLayout;
  if (!local266)
    return {
      layout: null,
      reason: null,
    };
  try {
    if (
      ![1, 2].includes(local266.version) ||
      !Array.isArray(local266.sheets) ||
      !local266.settings ||
      (local266.version === 2 && !Array.isArray(local266.unplaced))
    )
      throw Error("保存的排版格式无效");
    let local267 = {
      ...value1,
      ...local266.settings,
    };
    fn24([], local267);
    let local268 = new Map(
        fn13(arg194, local267).map((arg195) => [arg195.id, arg195]),
      ),
      local269 = new Set();
    if (local268.size !== arg194.length) throw Error("当前板件身份重复");
    let local270 = local266.sheets.map((arg196, arg197) => {
        if (
          arg196.id !== "S" + String(arg197 + 1).padStart(3, "0") ||
          !Array.isArray(arg196.placements) ||
          !arg196.placements.length
        )
          throw Error("保存的原片或板件记录无效");
        let local272 = arg196.placements.map((arg198) => {
            let local277 = local268.get(arg198.boardId);
            if (!local277)
              throw Error("板件 " + arg198.boardId + " 已从工程删除");
            if (
              local269.has(arg198.boardId) ||
              arg198.signature !== fn28(local277)
            )
              throw Error(
                "板件 " +
                  arg198.boardId +
                  " 的材质、厚度、轮廓、孔或工序已变化",
              );
            return (
              local269.add(arg198.boardId),
              {
                board: local277,
                x: arg198.x,
                y: arg198.y,
                rotation: arg198.rotation,
              }
            );
          }),
          { board: local273 } = local272[0],
          local274 = fn9(local267, local273);
        if (
          (fn11(local273, local274),
          arg196.materialId !==
            export_b(local273.materialId, local273.baseMaterialId) ||
            arg196.thickness !== local273.thickness ||
            arg196.face !== local273.face ||
            arg196.grainAxis !== fn8(local273, local274))
        )
          throw Error("原片 " + arg196.id + " 的板材属性已变化");
        let local275 = local266.version === 1 ? local267 : arg196;
        if (
          local266.version === 2 &&
          !(
            local274?.stocks || [
              {
                width: local267.width,
                height: local267.height,
              },
            ]
          ).some(
            (arg199) =>
              arg199.width === local275.width &&
              arg199.height === local275.height,
          )
        )
          throw Error("原片 " + arg196.id + " 尺寸不在当前材质厚度分组");
        let local276 = {
          id: arg196.id,
          materialId: arg196.materialId,
          material:
            arg196.materialId === "acrylic-fluted"
              ? "直纹透明亚克力"
              : local273.material,
          thickness: arg196.thickness,
          face: arg196.face,
          grainAxis: arg196.grainAxis,
          width: local275.width,
          height: local275.height,
          edgeMargin: local275.edgeMargin,
          partGap: local275.partGap,
          placements: local272,
        };
        return (fn26(local276), local276);
      }),
      local271 = (local266.unplaced || []).map((arg200) => {
        let local278 = local268.get(arg200.boardId);
        if (
          !local278 ||
          local269.has(arg200.boardId) ||
          arg200.signature !== fn28(local278) ||
          fn14(local278, local267)
        )
          throw Error("未排板件 " + arg200.boardId + " 已变化或重复");
        return (
          local269.add(arg200.boardId),
          {
            id: local278.id,
            entityId: local278.entityId,
            reason: arg200.reason,
            materialId: local278.materialId,
            thickness: local278.thickness,
            board: local278,
          }
        );
      });
    if (local269.size !== arg194.length) throw Error("当前工程板件数量已变化");
    return {
      layout: {
        sheets: local270,
        settings: local267,
        unplaced: local271,
      },
      reason: null,
    };
  } catch (local279) {
    return {
      layout: null,
      reason: "已保存排版失效：" + local279.message + "。请重新计算并保存。",
    };
  }
}
function fn29(
  arg201,
  { sheet: arg202 = null, referenceReason: arg203 = null } = {},
) {
  let local280 = [
    ["SHEET", 8],
    ["PROFILE", 1],
    ["THROUGH_CUT", 5],
    ["DRILL_THROUGH", 2],
    ["LABEL", 7],
    ["GRAIN", 6],
  ];
  for (let { board: local287 } of arg201)
    for (let local288 of local287.operations) {
      let local289 =
        local288.kind === "drill" && !local288.through
          ? "DRILL_" +
            (local288.face === "reverse" ? "R" : "F") +
            "_D" +
            fn2(local288.depth)
          : local288.kind === "pocket"
            ? local288.layer ||
              "POCKET_" +
                (local288.face === "reverse" ? "R" : "F") +
                "_D" +
                fn2(local288.depth)
            : null;
      local289 &&
        !local280.some(([arg204]) => arg204 === local289) &&
        local280.push([local289, 3]);
    }
  let local281 = [],
    local282 = 4096,
    fn34 = (arg205, arg206, arg207, arg208) =>
      local281.push(
        "0\n" +
          arg205 +
          "\n5\n" +
          (local282++).toString(16).toUpperCase() +
          "\n330\n17\n100\nAcDbEntity\n8\n" +
          arg206 +
          "\n100\n" +
          arg207 +
          "\n" +
          arg208 +
          (arg205 === "TEXT" ? "7\nALU_CJK\n100\nAcDbText\n" : ""),
      ),
    fn35 = (arg209, arg210, arg211 = []) => {
      if (arg211.length && arg211.length !== arg210.length)
        throw Error("加工圆弧与轮廓顶点数量不一致");
      let local290 = "90\n" + arg210.length + "\n70\n1\n";
      for (let [local291, [local292, local293]] of arg210.entries())
        local290 +=
          fn3(10, fn2(local292)) +
          fn3(20, fn2(local293)) +
          (arg211[local291] ? fn3(42, fn2(arg211[local291])) : "");
      fn34("LWPOLYLINE", arg209, "AcDbPolyline", local290);
    },
    fn36 = (arg212, arg213, arg214) =>
      fn34(
        "LINE",
        arg212,
        "AcDbLine",
        fn3(10, fn2(arg213[0])) +
          fn3(20, fn2(arg213[1])) +
          fn3(11, fn2(arg214[0])) +
          fn3(21, fn2(arg214[1])),
      ),
    fn37 = (arg215, arg216, arg217) =>
      fn34(
        "TEXT",
        "LABEL",
        "AcDbText",
        fn3(10, fn2(arg215)) +
          fn3(20, fn2(arg216)) +
          fn3(40, 5) +
          fn3(1, fn4(arg217)),
      );
  if (arg202) {
    fn35("SHEET", [
      [0, 0],
      [arg202.width, 0],
      [arg202.width, arg202.height],
      [0, arg202.height],
    ]);
    let local294 =
        !materialAssets_BUILTIN_MATERIALS[arg202.materialId] &&
        arg202.materialId !== "acrylic"
          ? arg201[0].board.color
          : null,
      local295 = arg202.material
        .replace(/^板材\s*·\s*/, "")
        .replace(/^亚克力\s*·\s*透明$/, "透明亚克力");
    fn34(
      "TEXT",
      "LABEL",
      "AcDbText",
      fn3(10, 0) +
        fn3(20, fn2(arg202.height + 200)) +
        fn3(40, 100) +
        fn3(
          1,
          fn4(
            local295 +
              " " +
              arg202.thickness +
              " mm" +
              (local294 ? " " + local294 : ""),
          ),
        ),
    );
  }
  (arg203 && fn37(0, -18, "设计参考 不可投产 孔位未核实 - " + arg203),
    !arg202 &&
      arg201.some(({ board: arg218 }) => arg218.missingFastenerHoles) &&
      fn37(0, -24, "仅轮廓DXF 固定件板孔未含 不可按完整加工图投产"));
  for (let local296 of arg201) {
    let {
        board: local297,
        x: local298,
        y: local299,
        rotation: local300,
      } = local296,
      local301 = export_f(local296);
    fn35("PROFILE", local301.polygon, local301.profileBulges);
    for (let [local302, local303] of local301.holes.entries())
      fn35("THROUGH_CUT", local303, local301.holeBulges[local302]);
    for (let local304 of local301.operations) {
      if (
        !Number.isFinite(local304.depth) ||
        local304.depth <= 0 ||
        !["front", "reverse"].includes(local304.face) ||
        (local304.kind === "pocket" &&
          (!Array.isArray(local304.polygon) ||
            local304.polygon.length < 3 ||
            local304.polygon.some((arg219) => !fn1(arg219)) ||
            local304.depth >= local297.thickness)) ||
        (local304.kind === "drill" &&
          (!fn1(local304.center) ||
            !Number.isFinite(local304.diameter) ||
            local304.diameter <= 0 ||
            (local304.through &&
              Math.abs(local304.depth - local297.thickness) > 0.000001) ||
            (!local304.through && local304.depth >= local297.thickness))) ||
        !["drill", "pocket"].includes(local304.kind)
      )
        throw Error("板件 " + local297.id + " 加工工序无效");
      if (local304.kind === "pocket") {
        fn35(
          local304.layer ||
            "POCKET_" +
              (local304.face === "reverse" ? "R" : "F") +
              "_D" +
              fn2(local304.depth),
          local304.polygon,
          local304.bulges,
        );
        for (let local307 of local304.innerProfiles || [])
          fn35(
            local304.layer ||
              "POCKET_" +
                (local304.face === "reverse" ? "R" : "F") +
                "_D" +
                fn2(local304.depth),
            local307,
          );
        continue;
      }
      let [local305, local306] = local304.center;
      fn34(
        "CIRCLE",
        local304.through
          ? "DRILL_THROUGH"
          : "DRILL_" +
              (local304.face === "reverse" ? "R" : "F") +
              "_D" +
              fn2(local304.depth),
        "AcDbCircle",
        fn3(10, fn2(local305)) +
          fn3(20, fn2(local306)) +
          fn3(40, fn2(local304.diameter / 2)),
      );
    }
    if (!arg202) {
      let local308 = local299 + local301.bounds.height;
      fn37(
        local298,
        local308 + 6,
        local297.id +
          " " +
          local297.material +
          " T=" +
          local297.thickness +
          " FACE=" +
          local297.face +
          " GRAIN=" +
          (local297.grainAxis === "none"
            ? "NONDIRECTIONAL"
            : local297.grainAxis || "UNSPECIFIED") +
          " " +
          (arg203
            ? "设计参考 不可投产 孔位未核实"
            : local297.missingFastenerHoles
              ? "仅轮廓 固定件板孔未含"
              : "NOMINAL 1:1 MM; CAM TOOL OFFSET REQUIRED"),
      );
    }
    if (["x", "y"].includes(local297.grainAxis)) {
      let local309 = [
          local297.bounds.minX + local297.bounds.width / 2,
          local297.bounds.minY + local297.bounds.height / 2,
        ],
        local310 =
          Math.min(
            40,
            local297.grainAxis === "x"
              ? local297.bounds.width
              : local297.bounds.height,
          ) / 2,
        local311 =
          local297.grainAxis === "x"
            ? [local309[0] - local310, local309[1]]
            : [local309[0], local309[1] - local310],
        local312 =
          local297.grainAxis === "x"
            ? [local309[0] + local310, local309[1]]
            : [local309[0], local309[1] + local310];
      fn36("GRAIN", fn25(local311, local296), fn25(local312, local296));
    }
  }
  let local283 = export_a.indexOf("  0\nTABLE\n  2\nLAYER\n"),
    local284 = export_a.indexOf("  0\nENDTAB", local283);
  if (
    local283 < 0 ||
    local284 < 0 ||
    !export_a.includes("__ALU_ENTITIES__") ||
    !export_a.includes("__ALU_HANDSEED__")
  )
    throw Error("DXF 基础结构缺少图层表或实体标记");
  let local285 = local280
      .map(
        ([arg220, arg221]) =>
          "  0\nLAYER\n  5\n" +
          (local282++).toString(16).toUpperCase() +
          "\n330\n1\n100\nAcDbSymbolTableRecord\n100\nAcDbLayerTableRecord\n  2\n" +
          arg220 +
          "\n 70\n0\n 62\n" +
          arg221 +
          "\n  6\nContinuous\n370\n-3\n390\n13\n",
      )
      .join(""),
    local286 =
      export_a
        .slice(local283, local284)
        .replace(" 70\n11\n", " 70\n" + (11 + local280.length) + "\n") +
      local285;
  return (export_a.slice(0, local283) + local286 + export_a.slice(local284))
    .replace("__ALU_ENTITIES__", local281.join(""))
    .replace("__ALU_HANDSEED__", local282.toString(16).toUpperCase());
}
function export_j(arg222) {
  if (arg222.status !== "ready")
    throw Error("板件 " + arg222.id + " 未通过加工校验");
  return fn29([
    {
      board: arg222,
      x: 0,
      y: 0,
      rotation: 0,
    },
  ]);
}
function export_k(arg223, arg224, arg225) {
  let local313 = arg223.entities.find((arg226) => arg226.id === arg224.id);
  if (!local313 || !["panel", "face"].includes(local313.type))
    throw Error("板件 " + arg224.id + " 缺少可核实的完成轮廓");
  let local314 =
      local313.type === "panel"
        ? [
            [0, 0],
            [local313.size?.[0], 0],
            [local313.size?.[0], local313.size?.[1]],
            [0, local313.size?.[1]],
          ]
        : local313.polygon,
    local315 = local313.type === "face" ? local313.holes || [] : [],
    local316 =
      local313.type === "panel" ? local313.size?.[2] : Math.abs(local313.depth);
  if (
    !Number.isFinite(local316) ||
    local316 <= 0 ||
    !Array.isArray(local314) ||
    local314.some((arg227) => !fn1(arg227)) ||
    !Array.isArray(local315)
  )
    throw Error("板件 " + arg224.id + " 厚度或真实轮廓无效");
  if (
    (materialCatalog_e(local314, local315),
    local313.scale?.some((arg228) => Math.abs(arg228 - 1) > 1e-8))
  )
    throw Error("板件 " + arg224.id + " 缩放后轮廓未固化");
  let local317 = {
    id: arg224.id,
    name: local313.name || arg224.id,
    material:
      arg223.materials?.[local313.materialId]?.name ||
      materialAssets_BUILTIN_MATERIALS[local313.materialId]?.name ||
      "MATERIAL UNVERIFIED",
    thickness: local316,
    polygon: local314,
    holes: local315,
    operations: [],
    grainAxis: local313.grainAxis ?? null,
    face: "front",
    bounds: fn5(local314),
    status: "reference",
  };
  return fn29(
    [
      {
        board: local317,
        x: 0,
        y: 0,
        rotation: 0,
      },
    ],
    {
      referenceReason: arg225,
    },
  );
}
function export_l(arg229) {
  return (
    fn26(arg229),
    fn29(arg229.placements, {
      sheet: arg229,
    })
  );
}
function export_m(arg230) {
  if (
    !Array.isArray(arg230?.sheets) ||
    !arg230.sheets.length ||
    !Array.isArray(arg230.unplaced)
  )
    throw Error("请先准备并保存实际板材排版");
  let local318 = new Set(["marine-plywood", "wood-oak"]),
    local319 = new Set([
      "glass-clear",
      "acrylic",
      "acrylic-clear",
      "plastic-clear",
      "plastic-charcoal",
      "aluminum-natural",
      "aluminum-black",
      "steel-polished",
    ]),
    fn38 = (arg231) => arg231?.baseMaterialId || arg231?.materialId,
    local320 = arg230.unplaced.filter(
      (arg232) =>
        local318.has(fn38(arg232.board)) ||
        arg232.board?.cutting?.source === "verified-wood-drawer",
    );
  if (local320.length)
    throw Error("仍有 " + local320.length + " 块海洋板未排，已阻止NC导出");
  let local321 = [],
    local322 = [],
    local323 = 0,
    local324 = 0;
  for (let local325 of arg230.sheets) {
    if ((fn26(local325), local325.materialId === "acrylic-fluted")) continue;
    let local326 = fn38(local325.placements[0]?.board);
    if (
      local325.placements.some(({ board: arg233 }) => fn38(arg233) !== local326)
    )
      throw Error("原片 " + local325.id + " 的制造材料类别不一致");
    if (local319.has(local326)) continue;
    if (!local318.has(local326))
      throw Error(
        "材质 " + local325.material + " 缺少明确木工制造类别，已阻止NC导出",
      );
    let local327 = Number(local325.id.match(/^S(\d+)$/)?.[1]);
    if (!Number.isSafeInteger(local327) || local327 <= 0)
      throw Error("原片编号无效");
    local321.push({
      index: local327,
      width: local325.width,
      height: local325.height,
      thickness: local325.thickness,
      x: 0,
      y: 0,
    });
    for (let local328 of local325.placements) {
      let local329 = local328.board,
        local330 = export_f(local328);
      if (local329.missingFastenerHoles)
        throw Error(
          "板件 " + local329.id + " 固定件板孔缺少已核实加工记录，已阻止NC导出",
        );
      if (
        !local318.has(fn38(local329)) ||
        local329.thickness !== local325.thickness ||
        (local329.preparedMachining &&
          JSON.stringify(local329.preparedMachining) !==
            JSON.stringify(fn18(arg230.settings?.machining)))
      )
        throw Error("板件 " + local329.id + " 加工来源或配置已失效");
      let local331 = local330.holes.map((arg234, arg235) => ({
        layer: "THROUGH_CUT",
        points: arg234,
        bulges: local330.holeBulges[arg235] || Array(arg234.length).fill(0),
      }));
      for (let local332 of local330.operations) {
        if (
          local332.kind !== "pocket" ||
          local332.face !== "front" ||
          !/^POCKET_D\d+_\d+$/.test(local332.layer || "")
        )
          throw Error(
            "板件 " + local329.id + " 含未核验正面木工工序，已阻止NC导出",
          );
        (local331.push({
          layer: local332.layer,
          points: local332.polygon,
          bulges: local332.bulges || Array(local332.polygon.length).fill(0),
          dogbone_count: local332.dogboneCount || 0,
          dogbone_arc_indices: local332.dogboneArcIndices || [],
          dogbone_radius: local332.dogboneRadius,
          feature_uuid: local332.id,
          inner_profiles: local332.innerProfiles || [],
        }),
          (local323 += local332.dogboneCount || 0),
          local324++);
      }
      ((local323 += local329.profileDogboneCount || 0),
        local322.push({
          id: local329.id,
          name: local329.name,
          display_number: local329.partNumber || local329.id,
          sheet: local327,
          board: {
            length: local329.bounds.width,
            width: local329.bounds.height,
            thickness: local329.thickness,
          },
          profile: local330.polygon,
          profile_bulges: local330.profileBulges,
          profile_dogbone_count: local329.profileDogboneCount || 0,
          profile_dogbone_arc_indices: local329.profileDogboneArcIndices || [],
          profile_dogbone_radius: local329.profileDogboneRadius,
          cuts: local331,
        }));
    }
  }
  if (!local321.length || !local322.length)
    throw Error("当前排版没有可导出的海洋板NC");
  return {
    sheets: local321,
    parts: local322,
    part_count: local322.length,
    sheet_count: local321.length,
    dogbone_count: local323,
    mortise_count: local324,
    mortise_allowance_verified_count: 0,
  };
}
export {
  export_a as a,
  export_b as b,
  export_c as c,
  export_d as d,
  export_e as e,
  export_f as f,
  export_g as g,
  export_h as h,
  export_i as i,
  export_j as j,
  export_k as k,
  export_l as l,
  export_m as m,
};
