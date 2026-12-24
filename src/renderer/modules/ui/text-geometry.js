// 模块：text-geometry
// 职责：3D 文字几何与字体加载
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

import * as THREE from "three";
import { Font as three_Font } from "three/addons/loaders/FontLoader.js";
import { TextGeometry as three_TextGeometry } from "three/addons/geometries/TextGeometry.js";
import three_default from "three/addons/libs/opentype.module.js";
var TEXT_FONT_PRESETS = Object.freeze([
    {
      id: "noto-sans-sc",
      name: "思源黑体",
      file: "NotoSansSC-Bold.ttf",
      license: "SIL OFL 1.1（免费商用）",
      tag: "现代黑体 · 广告招牌通用",
    },
    {
      id: "zcool-qingke-huangyou",
      name: "站酷庆科黄油体",
      file: "ZCOOLQingKeHuangYou-Regular.ttf",
      license: "SIL OFL 1.1（免费商用）",
      tag: "圆润几何 · 展柜标题",
    },
    {
      id: "zcool-kuaile",
      name: "站酷快乐体",
      file: "ZCOOLKuaiLe-Regular.ttf",
      license: "SIL OFL 1.1（免费商用）",
      tag: "活泼圆体 · 零售标牌",
    },
    {
      id: "zcool-xiaowei",
      name: "站酷小薇体",
      file: "ZCOOLXiaoWei-Regular.ttf",
      license: "SIL OFL 1.1（免费商用）",
      tag: "优雅衬线 · 品牌门头",
    },
    {
      id: "ma-shan-zheng",
      name: "马善政毛笔楷书",
      file: "MaShanZheng-Regular.ttf",
      license: "SIL OFL 1.1（免费商用）",
      tag: "书法手写 · 中式招牌",
    },
  ]),
  DEFAULT_TEXT_OPTIONS = Object.freeze({
    version: 1,
    text: "峻晨木业",
    fontId: "noto-sans-sc",
    sizeMm: 100,
    depthMm: 15,
    bevelMm: 1,
    letterSpacingMm: 0,
    lineHeight: 1.25,
    align: "center",
    orientation: "standing",
  }),
  fontCache = new Map(),
  glyphCache = new Map();
function resolveTextFontPreset(fontId_2) {
  return (
    TEXT_FONT_PRESETS.find((arg2) => arg2.id === fontId_2) ||
    TEXT_FONT_PRESETS[0]
  );
}
async function loadFontBuffer(fontFile) {
  let local1 = "assets/fonts/" + fontFile;
  if (typeof window < "u" && typeof fetch == "function") {
    let local4 = await fetch("/" + local1);
    if (!local4.ok) throw Error("字体文件加载失败：" + fontFile);
    return await local4.arrayBuffer();
  }
  let { readFile: local2 } = await import("node:fs/promises"),
    local3 = await local2(new globalThis.URL("../../" + local1, import.meta.url));
  return local3.buffer.slice(
    local3.byteOffset,
    local3.byteOffset + local3.byteLength,
  );
}
async function loadFont(fontId_3) {
  let local5 = resolveTextFontPreset(fontId_3);
  if (fontCache.has(local5.id)) return fontCache.get(local5.id);
  let local6 = (async () => {
    let local7 = await loadFontBuffer(local5.file);
    return three_default.parse(local7);
  })().catch((arg5) => {
    throw (fontCache.delete(local5.id), arg5);
  });
  return (fontCache.set(local5.id, local6), local6);
}
function encodeGlyphPath(glyph, scale) {
  let local8 = Math.round,
    local9 = {
      ha: local8((glyph.advanceWidth || 0) * scale),
      x_min: local8((glyph.xMin || 0) * scale),
      x_max: local8((glyph.xMax || 0) * scale),
      o: "",
    },
    local10 = glyph.path?.commands || [];
  for (let local11 of local10) {
    let local12 = local11.type.toLowerCase();
    (local12 === "c" && (local12 = "b"),
      (local9.o += local12 + " "),
      local11.x !== void 0 &&
        local11.y !== void 0 &&
        (local9.o +=
          local8(local11.x * scale) + " " + local8(local11.y * scale) + " "),
      local11.x1 !== void 0 &&
        local11.y1 !== void 0 &&
        (local9.o +=
          local8(local11.x1 * scale) + " " + local8(local11.y1 * scale) + " "),
      local11.x2 !== void 0 &&
        local11.y2 !== void 0 &&
        (local9.o +=
          local8(local11.x2 * scale) + " " + local8(local11.y2 * scale) + " "));
  }
  return local9;
}
function buildFontGlyphs(fontId_4, font_2, text_2) {
  let local13 = 100000 / ((font_2.unitsPerEm || 2048) * 72),
    local14 = glyphCache.get(fontId_4);
  local14 || ((local14 = new Map()), glyphCache.set(fontId_4, local14));
  let local15 = {},
    local16 = new Set([...String(text_2 || ""), " ", "?"]);
  for (let local17 of local16) {
    if (local17 === "\n" || local17 === "\r") continue;
    let local18 = local14.get(local17);
    if (!local18) {
      let local19 = font_2.charToGlyph(local17);
      ((local18 = encodeGlyphPath(local19, local13)),
        local14.set(local17, local18));
    }
    local15[local17] = local18;
  }
  return new three_Font({
    glyphs: local15,
    familyName: font_2.getEnglishName("fullName") || fontId_4,
    ascender: Math.round((font_2.ascender || 800) * local13),
    descender: Math.round((font_2.descender || -200) * local13),
    underlinePosition: font_2.tables?.post?.underlinePosition ?? -100,
    underlineThickness: font_2.tables?.post?.underlineThickness ?? 50,
    boundingBox: {
      xMin: font_2.tables?.head?.xMin ?? 0,
      xMax: font_2.tables?.head?.xMax ?? 1000,
      yMin: font_2.tables?.head?.yMin ?? -200,
      yMax: font_2.tables?.head?.yMax ?? 1000,
    },
    resolution: 1000,
  });
}
function normalizeTextOptions(options = {}) {
  let local20 = String(options.text ?? DEFAULT_TEXT_OPTIONS.text).replace(
      /\r\n/g,
      "\n",
    ),
    local21 = local20.trim() ? local20 : DEFAULT_TEXT_OPTIONS.text,
    local22 = resolveTextFontPreset(options.fontId),
    local23 = Math.max(
      10,
      Math.min(2000, Number(options.sizeMm) || DEFAULT_TEXT_OPTIONS.sizeMm),
    ),
    local24 = Math.max(
      1,
      Math.min(300, Number(options.depthMm) || DEFAULT_TEXT_OPTIONS.depthMm),
    ),
    local25 = Math.min(10, local23 * 0.08, local24 * 0.35),
    local26 = Math.max(
      0,
      Math.min(
        local25,
        Number(options.bevelMm ?? DEFAULT_TEXT_OPTIONS.bevelMm) || 0,
      ),
    ),
    local27 = Math.max(
      -local23 * 0.3,
      Math.min(local23 * 2, Number(options.letterSpacingMm) || 0),
    ),
    local28 = Math.max(
      0.9,
      Math.min(
        3,
        Number(options.lineHeight) || DEFAULT_TEXT_OPTIONS.lineHeight,
      ),
    ),
    local29 = ["left", "center", "right"].includes(options.align)
      ? options.align
      : "center",
    local30 = options.orientation === "flat" ? "flat" : "standing";
  return {
    version: 1,
    text: local21,
    fontId: local22.id,
    sizeMm: Math.round(local23 * 100) / 100,
    depthMm: Math.round(local24 * 100) / 100,
    bevelMm: Math.round(local26 * 100) / 100,
    letterSpacingMm: Math.round(local27 * 100) / 100,
    lineHeight: Math.round(local28 * 100) / 100,
    align: local29,
    orientation: local30,
  };
}
function hashString(text_3) {
  let local31 = 2166136261;
  for (let local32 = 0; local32 < text_3.length; local32++)
    ((local31 ^= text_3.charCodeAt(local32)),
      (local31 = Math.imul(local31, 16777619)));
  return (local31 >>> 0).toString(16).padStart(8, "0");
}
function buildTextMeshGeometry(arg13, arg14, arg15) {
  let local33 = arg15.bevelMm > 0.05,
    local34 = {
      font: arg14,
      size: arg15.sizeMm,
      depth: arg15.depthMm,
      curveSegments: 5,
      bevelEnabled: local33,
      bevelThickness: local33 ? arg15.bevelMm : 0,
      bevelSize: local33 ? arg15.bevelMm * 0.8 : 0,
      bevelOffset: 0,
      bevelSegments: local33 ? 2 : 1,
    };
  if (Math.abs(arg15.letterSpacingMm) < 0.05) {
    let local39 = new three_TextGeometry(arg13, local34);
    return (local39.computeBoundingBox(), local39);
  }
  let local35 = [],
    local36 = 0,
    local37 = arg15.sizeMm / (arg14.data.resolution || 1000);
  for (let local40 of [...arg13]) {
    let local41 =
      ((arg14.data.glyphs[local40] || arg14.data.glyphs["?"])?.ha ||
        arg15.sizeMm * 0.5) * local37;
    if (local40.trim()) {
      let local42 = new three_TextGeometry(local40, local34);
      (local42.translate(local36, 0, 0), local35.push(local42));
    }
    local36 += local41 + arg15.letterSpacingMm;
  }
  if (!local35.length) return null;
  let local38 = mergeBufferGeometries(local35);
  for (let local43 of local35) local43.dispose();
  return (local38.computeBoundingBox(), local38);
}
function mergeBufferGeometries(arg16) {
  let local44 = 0,
    local45 = arg16.map((arg17) => {
      let local49 = arg17.index ? arg17.toNonIndexed() : arg17;
      return ((local44 += local49.attributes.position.count), local49);
    }),
    local46 = new Float32Array(local44 * 3),
    local47 = 0;
  for (let local50 of local45) {
    let local51 = local50.attributes.position.array;
    (local46.set(local51, local47),
      (local47 += local51.length),
      arg16.includes(local50) || local50.dispose());
  }
  let local48 = new THREE.BufferGeometry();
  return (
    local48.setAttribute("position", new THREE.BufferAttribute(local46, 3)),
    local48
  );
}
async function buildText3DGeometry(arg18 = {}, arg19 = {}) {
  let local52 = normalizeTextOptions(arg18),
    local53 = resolveTextFontPreset(local52.fontId),
    local54 = await loadFont(local52.fontId),
    local55 = buildFontGlyphs(local52.fontId, local54, local52.text),
    local56 = local52.text.split("\n"),
    local57 = [],
    local58 = 0;
  for (let local77 of local56) {
    if (!local77.trim()) {
      local57.push({
        geom: null,
        width: 0,
      });
      continue;
    }
    let local78 = buildTextMeshGeometry(local77, local55, local52);
    if (!local78 || !local78.attributes.position?.count) {
      (local78?.dispose(),
        local57.push({
          geom: null,
          width: 0,
        }));
      continue;
    }
    let local79 = local78.boundingBox,
      local80 = local79.max.x - local79.min.x;
    (local78.translate(-local79.min.x, 0, 0),
      local80 > local58 && (local58 = local80),
      local57.push({
        geom: local78,
        width: local80,
      }));
  }
  let local59 = [],
    local60 = local52.sizeMm * local52.lineHeight,
    local61 = local57.length;
  for (let local81 = 0; local81 < local61; local81++) {
    let local82 = local57[local81];
    if (!local82.geom) continue;
    let local83 =
        local52.align === "center"
          ? (local58 - local82.width) / 2
          : local52.align === "right"
            ? local58 - local82.width
            : 0,
      local84 = (local61 - 1 - local81) * local60;
    (local82.geom.translate(local83, local84, 0), local59.push(local82.geom));
  }
  if (!local59.length)
    throw Error("当前输入的文字没有可生成的立体轮廓，请检查字符或更换字体");
  let local62 = mergeBufferGeometries(local59);
  for (let local85 of local59) local85.dispose();
  (local52.orientation === "standing" && local62.rotateX(Math.PI / 2),
    local62.computeBoundingBox());
  let local63 = local62.boundingBox,
    local64 = (local63.min.x + local63.max.x) / 2,
    local65 = (local63.min.y + local63.max.y) / 2;
  (local62.translate(-local64, -local65, -local63.min.z),
    local62.computeBoundingBox());
  let local66 = local62.attributes.position,
    local67 = local66.count,
    local68 = new Array(local67 * 3);
  for (let local86 = 0; local86 < local67 * 3; local86++)
    local68[local86] = Math.round(local66.array[local86] * 1000) / 1000;
  let local69 = new Array(local67);
  for (let local87 = 0; local87 < local67; local87++)
    local69[local87] = local87;
  let local70 = local62.boundingBox,
    local71 = local70.min
      .toArray()
      .map((arg20) => Math.round(arg20 * 1000) / 1000),
    local72 = local70.max
      .toArray()
      .map((arg21) => Math.round(arg21 * 1000) / 1000),
    local73 = local72.map(
      (arg22, arg23) => Math.round((arg22 - local71[arg23]) * 1000) / 1000,
    );
  local62.dispose();
  let local74 = hashString(JSON.stringify(local52)),
    local75 = arg19.id || "text3d:" + local74 + ":" + Date.now().toString(36),
    local76 = local52.text.replace(/\s+/g, " ").trim().slice(0, 16);
  return {
    id: local75,
    sku: "TEXT3D-" + local53.id.toUpperCase(),
    name: "3D文字 · " + local76,
    category: "DECOR_TEXT",
    groupName: "3D文字（免费商用字体）",
    kind: "part",
    meshHash: "text3d-" + local74,
    textSpec: local52,
    bounds: {
      min: local71,
      max: local72,
      size: local73,
    },
    meshData: {
      format: "alu-display-mesh",
      version: 1,
      units: "mm",
      axis: "Z",
      bounds: {
        min: local71,
        max: local72,
        size: local73,
      },
      parts: [
        {
          name: "text-body",
          role: "text-body",
          positions: local68,
          indices: local69,
        },
      ],
    },
  };
}
export {
  TEXT_FONT_PRESETS,
  DEFAULT_TEXT_OPTIONS,
  resolveTextFontPreset,
  normalizeTextOptions,
  buildText3DGeometry,
};
