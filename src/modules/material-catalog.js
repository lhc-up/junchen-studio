// 模块：material-catalog
// 职责：材质分类、颜色与属性目录
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var value1 = {
    metal: {
      label: "金属",
      color: "#9aafbd",
    },
    wood: {
      label: "木质",
      color: "#c69a67",
    },
    acrylic: {
      label: "亚克力",
      color: "#c7dce7",
    },
  },
  value2 = 2500,
  fn1 = (arg1, arg2) => Math.abs(arg1 - arg2) < 0.00001,
  fn2 = (arg3) =>
    Array.isArray(arg3)
      ? [
          ...new Set(
            arg3
              .map((arg4) => Math.trunc(Number(arg4)))
              .filter((arg5) => Number.isInteger(arg5) && arg5 >= 1),
          ),
        ].sort((arg6, arg7) => arg6 - arg7)
      : typeof arg3 != "string" || !arg3.trim()
        ? []
        : [
            ...new Set(
              arg3
                .split(/[,，\s]+/)
                .map((arg8) => Math.trunc(Number(arg8)))
                .filter((arg9) => Number.isInteger(arg9) && arg9 >= 1),
            ),
          ].sort((arg10, arg11) => arg10 - arg11),
  fn3 = (arg12, arg13, arg14) => {
    let local1 = arg14[0] - arg13[0],
      local2 = arg14[1] - arg13[1],
      local3 = Math.max(
        0,
        Math.min(
          1,
          ((arg12[0] - arg13[0]) * local1 + (arg12[1] - arg13[1]) * local2) /
            (local1 * local1 + local2 * local2),
        ),
      );
    return Math.hypot(
      arg12[0] - arg13[0] - local3 * local1,
      arg12[1] - arg13[1] - local3 * local2,
    );
  },
  fn4 = (arg15, arg16) => {
    let local4 = false;
    for (
      let local5 = 0, local6 = arg16.length - 1;
      local5 < arg16.length;
      local6 = local5++
    ) {
      let local7 = arg16[local6],
        local8 = arg16[local5];
      local7[1] > arg15[1] != local8[1] > arg15[1] &&
        arg15[0] <
          ((local8[0] - local7[0]) * (arg15[1] - local7[1])) /
            (local8[1] - local7[1]) +
            local7[0] &&
        (local4 = !local4);
    }
    return local4;
  };
function export_l(arg17) {
  let local9 =
    arg17.holeShape === "slot"
      ? arg17.centers.map((arg18) => ({
          center: arg18,
          diameter: arg17.holeDiameter,
          shape: "slot",
          slotLength: arg17.slotLength,
        }))
      : arg17.centers.map((arg19, arg20) => ({
          center: arg19,
          diameter:
            arg17.smallHoleDiameter !== void 0 &&
            ((arg20 % arg17.countX) % 2 || Math.floor(arg20 / arg17.countX) % 2)
              ? arg17.smallHoleDiameter
              : arg17.holeDiameter,
        }));
  if (Array.isArray(arg17.extraHoles) && arg17.extraHoles.length) {
    for (let local10 of arg17.extraHoles)
      local9.push({
        center: [local10.x, local10.y],
        diameter: local10.diameter,
        extra: true,
      });
  }
  return local9;
}
function export_m(arg21) {
  if (!arg21?.pegboard) return null;
  if (!["panel", "face"].includes(arg21.type))
    throw Error("洞洞孔必须属于板件实体");
  let local11 = export_o(arg21.pegboard),
    local12 =
      arg21.type === "panel"
        ? [
            [0, 0],
            [arg21.size[0], 0],
            [arg21.size[0], arg21.size[1]],
            [0, arg21.size[1]],
          ]
        : arg21.polygon,
    local13 = arg21.type === "face" ? arg21.holes || [] : [],
    local14 = Math.min(...local12.map((arg22) => arg22[0])),
    local15 = Math.min(...local12.map((arg23) => arg23[1])),
    local16 = Math.max(...local12.map((arg24) => arg24[0])),
    local17 = Math.max(...local12.map((arg25) => arg25[1])),
    local18 = arg21.type === "panel" ? arg21.size[2] : Math.abs(arg21.depth);
  if (
    !fn1(local11.width, local16 - local14) ||
    !fn1(local11.height, local17 - local15) ||
    !fn1(local11.thickness, local18)
  )
    throw Error("洞洞孔尺寸与原板实体不一致，请重新设定孔阵");
  if (local11.holeMode !== "through")
    throw Error("已有板件原位开孔仅支持通孔；盲孔需另行核实实体工艺");
  let local19 = export_l(local11).map(
    ({
      center: [arg29, arg30],
      diameter: arg26,
      shape: arg27,
      slotLength: arg28,
    }) => ({
      center: [arg29 + local14, arg30 + local15],
      diameter: arg26,
      ...(arg27 === "slot"
        ? {
            shape: arg27,
            slotLength: arg28,
          }
        : {}),
    }),
  );
  for (let {
    center: local20,
    diameter: local21,
    shape: local22,
    slotLength: local23,
  } of local19) {
    let local24 = local22 === "slot" ? (local23 - local21) / 2 : 0,
      local25 =
        local22 === "slot"
          ? [
              [local20[0], local20[1] - local24],
              [local20[0], local20[1]],
              [local20[0], local20[1] + local24],
            ]
          : [local20];
    for (let local26 of local25)
      if (
        !fn4(local26, local12) ||
        local13.some((arg31) => fn4(local26, arg31)) ||
        [local12, ...local13].some((arg32) =>
          arg32.some(
            (arg33, arg34) =>
              fn3(local26, arg33, arg32[(arg34 + 1) % arg32.length]) <=
              local21 / 2 + 0.00001,
          ),
        )
      )
        throw Error("洞洞孔与原板边缘或已有孔相交");
  }
  return {
    spec: local11,
    holes: local19,
  };
}
function fn5(arg35, arg36, arg37) {
  if (!Array.isArray(arg35) || !arg35.length) return;
  let local27 = [];
  for (let local28 of arg35) {
    let local29 = Number(local28?.x),
      local30 = Number(local28?.y),
      local31 = Number(local28?.diameter);
    if (
      !Number.isFinite(local29) ||
      !Number.isFinite(local30) ||
      !Number.isFinite(local31) ||
      local31 < 1 ||
      local31 > 200
    )
      throw Error("安装通孔参数无效");
    if (
      local29 - local31 / 2 <= 0 ||
      local29 + local31 / 2 >= arg36 ||
      local30 - local31 / 2 <= 0 ||
      local30 + local31 / 2 >= arg37
    )
      throw Error("安装通孔必须留在板内");
    local27.push({
      x: Math.round(local29 * 100) / 100,
      y: Math.round(local30 * 100) / 100,
      diameter: Math.round(local31 * 100) / 100,
    });
  }
  return local27;
}
function export_n(arg38) {
  let fn43 = (arg39, arg40, arg41) => {
      let local55 = Number(arg38[arg39]);
      if (!Number.isFinite(local55) || local55 < arg40 || local55 > arg41)
        throw Error(arg39 + " 必须在 " + arg40 + "—" + arg41 + " mm 之间");
      return local55;
    },
    local32 = String(arg38.material || "metal"),
    local33 = String(arg38.holeMode || "through");
  if (!value1[local32]) throw Error("请选择金属、木质或亚克力");
  if (!["through", "blind"].includes(local33)) throw Error("请选择通孔或盲孔");
  let local34 = arg38.holeShape === "slot";
  if (arg38.holeShape !== void 0 && arg38.holeShape !== "circle" && !local34)
    throw Error("洞洞板孔型无效");
  let local35 = fn43("width", 10, 12000),
    local36 = fn43("height", 10, 12000),
    local37 = fn43("thickness", 0.5, 200),
    local38 = fn43("holeDiameter", 0.5, 200),
    local39 = fn43("pitchX", 0.5, 12000),
    local40 = fn43("pitchY", 0.5, 12000),
    local41 = local33 === "through" ? local37 : fn43("holeDepth", 0.1, 200);
  if (local33 === "blind" && local41 >= local37)
    throw Error("盲孔深度必须小于板厚；通孔请切换孔型");
  if (arg38.gridMode === "explicit" || arg38.version === 4) {
    let local56 = Math.trunc(fn43("countX", 1, 200)),
      local57 = Math.trunc(fn43("countY", 1, 200)),
      local58 = fn43("edgeMargin", 0, 5000),
      local59 = Number.isFinite(Number(arg38.offsetX))
        ? Number(arg38.offsetX)
        : 0,
      local60 = Number.isFinite(Number(arg38.offsetY))
        ? Number(arg38.offsetY)
        : 0,
      local61 = arg38.autoCenter !== false,
      local62 = fn2(arg38.excludeCols),
      local63 = fn2(arg38.excludeRows),
      local64 = new Set(local62),
      local65 = new Set(local63),
      local66 = local34 ? fn43("slotLength", local38 + 0.5, 12000) : void 0,
      local67 = local34 ? arg38.staggered !== false : false,
      local68 = local38 / 2,
      local69 = local34 ? local66 / 2 : local38 / 2;
    if (local56 > 1 && local39 <= local38)
      throw Error("横向中心距必须大于孔径/槽宽");
    if (local57 > 1 && local40 <= (local34 ? local66 : local38))
      throw Error("纵向中心距必须大于孔径/槽长");
    let local70 = (local56 - 1) * local39,
      local71 = (local57 - 1) * local40,
      local72 =
        (local61 ? (local35 - local70) / 2 : local58 + local68) + local59,
      local73 =
        (local61 ? (local36 - local71) / 2 : local58 + local69) + local60,
      local74 = [];
    for (let local76 = 0; local76 < local57; local76++) {
      if (local65.has(local76 + 1)) continue;
      let local77 = local67 && local76 % 2 === 1,
        local78 = local77 ? Math.max(0, local56 - 1) : local56,
        local79 = local77 ? local72 + local39 / 2 : local72;
      for (let local80 = 0; local80 < local78; local80++) {
        if (local64.has(local80 + 1)) continue;
        let local81 = Math.round((local79 + local80 * local39) * 1000) / 1000,
          local82 = Math.round((local73 + local76 * local40) * 1000) / 1000;
        if (
          local81 - local68 < local58 - 0.00001 ||
          local81 + local68 > local35 - local58 + 0.00001 ||
          local82 - local69 < local58 - 0.00001 ||
          local82 + local69 > local36 - local58 + 0.00001
        )
          throw Error(
            "第 " +
              (local80 + 1) +
              " 列第 " +
              (local76 + 1) +
              " 行孔超出板边或边缘净距（" +
              local58 +
              " mm），请减小行列数、孔距或偏移",
          );
        if (
          local81 - local68 <= 0 ||
          local81 + local68 >= local35 ||
          local82 - local69 <= 0 ||
          local82 + local69 >= local36
        )
          throw Error("完整孔位必须留在板内");
        local74.push([local81, local82]);
      }
    }
    if (!local74.length)
      throw Error("排除后没有剩余孔位，请调整行列数或排除设置");
    if (local74.length > value2)
      throw Error(
        "当前共 " + local74.length + " 孔，超过单板上限 " + value2 + " 孔",
      );
    let local75 = fn5(arg38.extraHoles, local35, local36);
    return {
      version: 4,
      gridMode: "explicit",
      material: local32,
      width: local35,
      height: local36,
      thickness: local37,
      holeDiameter: local38,
      ...(local34
        ? {
            holeShape: "slot",
            slotLength: local66,
            staggered: local67,
          }
        : {
            holeShape: "circle",
          }),
      pitchX: local39,
      pitchY: local40,
      edgeMargin: local58,
      marginX: Math.round(local72 * 1000) / 1000,
      marginY: Math.round(local73 * 1000) / 1000,
      offsetX: local59,
      offsetY: local60,
      autoCenter: local61,
      excludeCols: local62,
      excludeRows: local63,
      holeMode: local33,
      holeDepth: local41,
      countX: local56,
      countY: local57,
      centers: local74,
      ...(local75
        ? {
            extraHoles: local75,
          }
        : {}),
    };
  }
  let local42 = fn43("marginX", 0.5, 12000),
    local43 = fn43("marginY", 0.5, 12000);
  if (local34) {
    let local83 = fn43("slotLength", local38 + 0.5, 12000),
      local84 = arg38.staggered !== false;
    if (local84) {
      if (local39 / 2 <= local38)
        throw Error("交错跑道孔 X 孔中心距必须大于槽宽的 2 倍");
      if (2 * local40 <= local83)
        throw Error("交错跑道孔 Y 行距的 2 倍必须大于槽长");
    } else {
      if (local39 <= local38) throw Error("X 孔中心距必须大于槽宽");
      if (local40 <= local83) throw Error("Y 孔中心距必须大于槽长");
    }
    if (local42 <= local38 / 2 || local43 <= local83 / 2)
      throw Error("板边到首孔中心必须大于半槽宽 / 半槽长");
    if (2 * local42 > local35 || 2 * local43 > local36)
      throw Error("首孔边距超过板尺寸，孔阵无法排入");
    let local85 = Math.floor((local35 - 2 * local42) / local39 + 1e-9) + 1,
      local86 = Math.floor((local36 - 2 * local43) / local40 + 1e-9) + 1,
      local87 = (local35 - (local85 - 1) * local39) / 2,
      local88 = (local36 - (local86 - 1) * local40) / 2,
      local89 = [];
    for (let local92 = 0; local92 < local86; local92++) {
      let local93 = local84 && local92 % 2 === 1,
        local94 = local93 ? Math.max(0, local85 - 1) : local85,
        local95 = local93 ? local87 + local39 / 2 : local87;
      for (let local96 = 0; local96 < local94; local96++)
        local89.push([
          local95 + local96 * local39,
          local88 + local92 * local40,
        ]);
    }
    if (!local89.length) throw Error("当前板尺寸下无法排入跑道孔");
    if (local89.length > value2)
      throw Error(
        "当前孔阵 " +
          local89.length +
          " 孔超过 " +
          value2 +
          " 孔的单板建模上限，请增大孔距或拆分板件",
      );
    let local90 = fn5(arg38.extraHoles, local35, local36),
      local91 = {
        version: 3,
        holeShape: "slot",
        slotLength: local83,
        staggered: local84,
        material: local32,
        width: local35,
        height: local36,
        thickness: local37,
        holeDiameter: local38,
        pitchX: local39,
        pitchY: local40,
        marginX: local42,
        marginY: local43,
        holeMode: local33,
        holeDepth: local41,
        countX: local85,
        countY: local86,
        centers: local89,
        ...(local90
          ? {
              extraHoles: local90,
            }
          : {}),
      };
    if (
      local89.some(
        ([arg42, arg43]) =>
          arg42 - local38 / 2 <= 0 ||
          arg42 + local38 / 2 >= local35 ||
          arg43 - local83 / 2 <= 0 ||
          arg43 + local83 / 2 >= local36,
      )
    )
      throw Error("完整跑道孔必须留在板内");
    return local91;
  }
  let local44 = arg38.smallHoleDiameter !== void 0,
    local45 = local44 ? fn43("smallHoleDiameter", 0.5, 200) : void 0;
  if (arg38.layout !== void 0 && (!local44 || arg38.layout !== "centered"))
    throw Error("洞洞板孔阵布局无效");
  let local46 = local44 && (arg38.version !== 2 || arg38.layout === "centered");
  if (local44 && local45 >= local38) throw Error("小孔直径必须小于大孔直径");
  let local47 = local44 ? (local38 + local45) / 2 : local38;
  if (local39 <= local47 || local40 <= local47)
    throw Error("孔中心距必须大于相邻孔半径之和，保留正的孔间余料");
  if (local42 <= local38 / 2 || local43 <= local38 / 2)
    throw Error("板边到首孔中心必须大于孔半径");
  if (2 * local42 > local35 || 2 * local43 > local36)
    throw Error("首孔边距超过板尺寸，孔阵无法排入");
  let fn44 = (arg44, arg45, arg46) => {
      let local97 = Math.floor((arg44 - 2 * arg45) / arg46 + 1e-9) + 1,
        local98 = local46 && local97 % 2 === 0 ? local97 - 1 : local97;
      return [local98, local46 ? (arg44 - (local98 - 1) * arg46) / 2 : arg45];
    },
    [local48, local49] = fn44(local35, local42, local39),
    [local50, local51] = fn44(local36, local43, local40);
  if (local48 * local50 > value2)
    throw Error(
      "当前孔阵 " +
        local48 * local50 +
        " 孔超过 " +
        value2 +
        " 孔的单板建模上限，请增大孔距或拆分板件",
    );
  let local52 = [];
  for (let local99 = 0; local99 < local50; local99++)
    for (let local100 = 0; local100 < local48; local100++)
      local52.push([local49 + local100 * local39, local51 + local99 * local40]);
  let local53 = fn5(arg38.extraHoles, local35, local36),
    local54 = {
      version: local44 ? 2 : 1,
      ...(local46
        ? {
            layout: "centered",
          }
        : {}),
      material: local32,
      width: local35,
      height: local36,
      thickness: local37,
      holeDiameter: local38,
      ...(local44
        ? {
            smallHoleDiameter: local45,
          }
        : {}),
      pitchX: local39,
      pitchY: local40,
      marginX: local42,
      marginY: local43,
      holeMode: local33,
      holeDepth: local41,
      countX: local48,
      countY: local50,
      centers: local52,
      ...(local53
        ? {
            extraHoles: local53,
          }
        : {}),
    };
  if (
    export_l(local54).some(
      ({ center: [arg48, arg49], diameter: arg47 }) =>
        arg48 - arg47 / 2 <= 0 ||
        arg48 + arg47 / 2 >= local35 ||
        arg49 - arg47 / 2 <= 0 ||
        arg49 + arg47 / 2 >= local36,
    )
  )
    throw Error("完整圆孔必须留在板内");
  return local54;
}
function export_o(arg50) {
  let local101;
  try {
    local101 = export_n(arg50);
  } catch (local107) {
    throw Error("洞洞板规格无效：" + local107.message);
  }
  let {
    centers: local102,
    extraHoles: local103,
    excludeCols: local104,
    excludeRows: local105,
    ...local106
  } = local101;
  if (
    Object.entries(local106).some(([arg51, arg52]) =>
      arg51 === "holeDepth"
        ? !Number.isFinite(arg50[arg51]) ||
          Math.abs(arg50[arg51] - arg52) > 0.000001
        : arg50[arg51] !== arg52,
    ) ||
    (local104 &&
      JSON.stringify(fn2(arg50.excludeCols)) !== JSON.stringify(local104)) ||
    (local105 &&
      JSON.stringify(fn2(arg50.excludeRows)) !== JSON.stringify(local105)) ||
    !Array.isArray(arg50.centers) ||
    arg50.centers.length !== local102.length ||
    local102.some(([arg53, arg54], arg55) => {
      let local108 = arg50.centers[arg55];
      return (
        !Array.isArray(local108) ||
        local108.length !== 2 ||
        !local108.every(Number.isFinite) ||
        Math.abs(local108[0] - arg53) > 0.000001 ||
        Math.abs(local108[1] - arg54) > 0.000001
      );
    })
  )
    throw Error("洞洞板规格或孔位阵列无效");
  return local101;
}
var value3;
async function fn6() {
  return (
    (value3 ??= (async () => {
      let local109 = (await import("manifold-3d")).default,
        local110 = await local109(
          typeof window > "u"
            ? void 0
            : {
                locateFile: () => "/vendor/manifold-3d/manifold.wasm",
              },
        );
      return (local110.setup(), local110);
    })()),
    value3
  );
}
function fn7(arg56, arg57, arg58, arg59, arg60 = 12) {
  let local111 = arg58 / 2,
    local112 = (arg59 - arg58) / 2,
    local113 = [];
  for (let local114 = 0; local114 <= arg60; local114++) {
    let local115 = (Math.PI * local114) / arg60;
    local113.push([
      arg56 + local111 * Math.cos(local115),
      arg57 + local112 + local111 * Math.sin(local115),
    ]);
  }
  for (let local116 = 0; local116 <= arg60; local116++) {
    let local117 = Math.PI + (Math.PI * local116) / arg60;
    local113.push([
      arg56 + local111 * Math.cos(local117),
      arg57 - local112 + local111 * Math.sin(local117),
    ]);
  }
  return local113;
}
async function export_p(arg61) {
  let local118 = export_n(arg61),
    local119 = await fn6(),
    { Manifold: local120 } = local119,
    local121 = [];
  try {
    let local122 = local120.cube(
      [local118.width, local118.height, local118.thickness],
      false,
    );
    local121.push(local122);
    let local123 = Math.min(0.05, local118.thickness * 0.05),
      local124 =
        local118.holeMode === "through"
          ? local118.thickness + 2 * local123
          : local118.holeDepth + local123,
      local125 =
        local118.holeMode === "through"
          ? -local123
          : local118.thickness - local118.holeDepth,
      local126;
    if (local118.holeShape === "slot") {
      let local135 = export_l(local118),
        local136 = local135
          .filter((arg62) => arg62.shape === "slot")
          .map(
            ({ center: [arg65, arg66], diameter: arg63, slotLength: arg64 }) =>
              fn7(arg65, arg66, arg63, arg64),
          ),
        local137 = local120.extrude(local136, local124),
        local138 = local137.translate(0, 0, local125);
      (local137.delete(), local121.push(local138));
      let local139 = local135
        .filter((arg67) => arg67.extra)
        .map(({ center: [arg69, arg70], diameter: arg68 }) => {
          let local140 = local120.cylinder(
              local118.thickness + 2 * local123,
              arg68 / 2,
              arg68 / 2,
              48,
            ),
            local141 = local140.translate(arg69, arg70, -local123);
          return (local140.delete(), local121.push(local141), local141);
        });
      ((local126 = local139.length
        ? local120.compose([local138, ...local139])
        : local138),
        local139.length && local121.push(local126));
    } else {
      let local142 = export_l(local118).map(
        ({ center: [arg73, arg74], diameter: arg71, extra: arg72 }) => {
          let local143 = arg72 ? local118.thickness + 2 * local123 : local124,
            local144 = arg72 ? -local123 : local125,
            local145 = local120.cylinder(local143, arg71 / 2, arg71 / 2, 48),
            local146 = local145.translate(arg73, arg74, local144);
          return (local145.delete(), local121.push(local146), local146);
        },
      );
      ((local126 = local120.compose(local142)), local121.push(local126));
    }
    let local127 = local122.subtract(local126);
    if (
      (local121.push(local127),
      local127.status() !== "NoError" ||
        local127.volume() <= 0 ||
        local127.volume() >= local122.volume())
    )
      throw Error("洞洞板孔阵差集失败");
    let local128 = local127.getMesh(),
      local129 = Array.from(
        local128.vertProperties.filter(
          (arg75, arg76) => arg76 % local128.numProp < 3,
        ),
      ),
      local130 = Array.from(local128.triVerts);
    if (
      !local130.length ||
      local129.length / 3 > 2000000 ||
      local130.length / 3 > 4000000
    )
      throw Error("洞洞板网格过大，请减少孔数");
    let local131 = {
        min: [0, 0, 0],
        max: [local118.width, local118.height, local118.thickness],
        size: [local118.width, local118.height, local118.thickness],
      },
      local132 = {
        format: "alu-display-mesh",
        version: 1,
        units: "mm",
        axis: "Z",
        baseLength: local118.thickness,
        bounds: local131,
        parts: [
          {
            positions: local129,
            indices: local130,
          },
        ],
      },
      local133 = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(JSON.stringify(local118)),
      ),
      local134 = [...new Uint8Array(local133)]
        .map((arg77) => arg77.toString(16).padStart(2, "0"))
        .join("");
    return {
      id: crypto.randomUUID(),
      name:
        value1[local118.material].label +
        "洞洞板 " +
        local118.width +
        "×" +
        local118.height +
        "×" +
        local118.thickness,
      sku: "PEGBOARD-" + local118.material.toUpperCase(),
      kind: "board",
      reusable: true,
      bounds: local131,
      meshData: local132,
      meshHash: local134,
      pegboard: local118,
      color: value1[local118.material].color,
    };
  } finally {
    for (let local147 of local121) local147.delete();
  }
}
function export_q(arg78) {
  return value1[arg78]?.color || value1.metal.color;
}
function export_r(arg79) {
  return value1[arg79]?.label || value1.metal.label;
}
var value4 = Math.PI * 2,
  fn8 = (arg80, arg81) => [arg80[0] - arg81[0], arg80[1] - arg81[1]],
  fn9 = (arg82, arg83) => arg82[0] * arg83[1] - arg82[1] * arg83[0],
  fn10 = (arg84, arg85) => arg84[0] * arg85[0] + arg84[1] * arg85[1],
  fn11 = (arg86) => Math.hypot(...arg86),
  fn12 = (arg87) => ((arg87 % value4) + value4) % value4,
  fn13 = (arg88) => {
    if (
      !Array.isArray(arg88) ||
      arg88.length !== 2 ||
      arg88.some((arg89) => !Number.isFinite(arg89))
    )
      throw Error("二维点无效");
    return arg88;
  },
  export_a = (arg90) =>
    arg90.reduce(
      (arg91, arg92, arg93) =>
        arg91 + fn9(arg92, arg90[(arg93 + 1) % arg90.length]),
      0,
    ) / 2;
function export_b(arg94, arg95) {
  let [local148, local149, local150, local151] = arg95,
    local152 = [
      {
        inside: (arg96) => arg96[0] >= local148,
        intersection: (arg97, arg98) => [
          local148,
          arg97[1] +
            ((arg98[1] - arg97[1]) * (local148 - arg97[0])) /
              (arg98[0] - arg97[0]),
        ],
      },
      {
        inside: (arg99) => arg99[0] <= local148 + local150,
        intersection: (arg100, arg101) => [
          local148 + local150,
          arg100[1] +
            ((arg101[1] - arg100[1]) * (local148 + local150 - arg100[0])) /
              (arg101[0] - arg100[0]),
        ],
      },
      {
        inside: (arg102) => arg102[1] >= local149,
        intersection: (arg103, arg104) => [
          arg103[0] +
            ((arg104[0] - arg103[0]) * (local149 - arg103[1])) /
              (arg104[1] - arg103[1]),
          local149,
        ],
      },
      {
        inside: (arg105) => arg105[1] <= local149 + local151,
        intersection: (arg106, arg107) => [
          arg106[0] +
            ((arg107[0] - arg106[0]) * (local149 + local151 - arg106[1])) /
              (arg107[1] - arg106[1]),
          local149 + local151,
        ],
      },
    ],
    fn45 = (arg108) => {
      let local153 = arg108;
      for (let local154 of local152) {
        if (!local153.length) break;
        let local155 = [];
        for (let local156 = 0; local156 < local153.length; local156++) {
          let local157 = local153[local156],
            local158 = local153[(local156 + 1) % local153.length],
            local159 = local154.inside(local157),
            local160 = local154.inside(local158);
          (local159 && local155.push(local157),
            local159 !== local160 &&
              local155.push(local154.intersection(local157, local158)));
        }
        local153 = local155;
      }
      return local153.length >= 3 ? Math.abs(export_a(local153)) : 0;
    };
  return (
    fn45(arg94.polygon) -
    (arg94.holes || []).reduce((arg109, arg110) => arg109 + fn45(arg110), 0)
  );
}
function fn14(arg111, arg112, arg113) {
  let local161 = fn8(arg113, arg112),
    local162 = fn8(arg111, arg112);
  return (
    Math.abs(fn9(local161, local162)) < 1e-7 &&
    fn10(local162, local161) >= -1e-7 &&
    fn10(local162, local161) <= fn10(local161, local161) + 1e-7
  );
}
function fn15(arg114, arg115, arg116, arg117) {
  return Math.max(
    Math.min(arg114[0], arg115[0]),
    Math.min(arg116[0], arg117[0]),
  ) >
    Math.min(Math.max(arg114[0], arg115[0]), Math.max(arg116[0], arg117[0])) +
      1e-7 ||
    Math.max(Math.min(arg114[1], arg115[1]), Math.min(arg116[1], arg117[1])) >
      Math.min(Math.max(arg114[1], arg115[1]), Math.max(arg116[1], arg117[1])) +
        1e-7
    ? false
    : fn9(fn8(arg115, arg114), fn8(arg116, arg114)) *
        fn9(fn8(arg115, arg114), fn8(arg117, arg114)) <=
        1e-7 * 1e-7 &&
        fn9(fn8(arg117, arg116), fn8(arg114, arg116)) *
          fn9(fn8(arg117, arg116), fn8(arg115, arg116)) <=
          1e-7 * 1e-7;
}
function export_c(arg118) {
  if (
    !Array.isArray(arg118) ||
    arg118.length < 3 ||
    arg118.length > 512 ||
    arg118.some(
      (arg119) =>
        !Array.isArray(arg119) ||
        arg119.length !== 2 ||
        arg119.some(
          (arg120) => !Number.isFinite(arg120) || Math.abs(arg120) > 1000000,
        ),
    )
  )
    throw Error("轮廓需要3至512个有效二维点");
  for (let local163 = 0; local163 < arg118.length; local163++)
    for (let local164 = local163 + 1; local164 < arg118.length; local164++)
      if (fn11(fn8(arg118[local163], arg118[local164])) < 1e-7)
        throw Error("轮廓包含重复点");
  for (let local165 = 0; local165 < arg118.length; local165++) {
    let local166 = arg118[(local165 + arg118.length - 1) % arg118.length],
      local167 = arg118[local165],
      local168 = arg118[(local165 + 1) % arg118.length];
    if (
      Math.abs(fn9(fn8(local167, local166), fn8(local168, local167))) < 1e-7 &&
      fn10(fn8(local167, local166), fn8(local168, local167)) < 0
    )
      throw Error("轮廓边线重叠");
    for (let local169 = local165 + 2; local169 < arg118.length; local169++)
      if (
        !(local165 === 0 && local169 === arg118.length - 1) &&
        fn15(
          arg118[local165],
          arg118[(local165 + 1) % arg118.length],
          arg118[local169],
          arg118[(local169 + 1) % arg118.length],
        )
      )
        throw Error("轮廓自交或边线重叠");
  }
  if (Math.abs(export_a(arg118)) < 1e-7) throw Error("轮廓面积过小");
  return arg118;
}
function export_d(arg121, arg122) {
  let local170 = false;
  for (
    let local171 = 0, local172 = arg122.length - 1;
    local171 < arg122.length;
    local172 = local171++
  ) {
    let local173 = arg122[local172],
      local174 = arg122[local171];
    if (fn14(arg121, local173, local174)) return false;
    local173[1] > arg121[1] != local174[1] > arg121[1] &&
      arg121[0] <
        ((local174[0] - local173[0]) * (arg121[1] - local173[1])) /
          (local174[1] - local173[1]) +
          local173[0] &&
      (local170 = !local170);
  }
  return local170;
}
function fn16(arg123, arg124) {
  return arg123.some((arg125, arg126) =>
    arg124.some((arg127, arg128) =>
      fn15(
        arg125,
        arg123[(arg126 + 1) % arg123.length],
        arg127,
        arg124[(arg128 + 1) % arg124.length],
      ),
    ),
  );
}
function export_e(arg129, arg130 = []) {
  if ((export_c(arg129), !Array.isArray(arg130) || arg130.length > 64))
    throw Error("孔轮廓无效或超过64个");
  for (let local175 = 0; local175 < arg130.length; local175++) {
    let local176 = export_c(arg130[local175]);
    if (
      !local176.every((arg131) => export_d(arg131, arg129)) ||
      fn16(local176, arg129)
    )
      throw Error("孔必须严格位于外轮廓内部");
    for (let local177 = 0; local177 < local175; local177++)
      if (
        fn16(local176, arg130[local177]) ||
        export_d(local176[0], arg130[local177]) ||
        export_d(arg130[local177][0], local176)
      )
        throw Error("孔相交、相切或嵌套");
  }
  return true;
}
function fn17(arg132, arg133, arg134, arg135, arg136) {
  if (
    !Number.isFinite(arg133) ||
    arg133 < 1e-7 ||
    arg133 > 1000000 ||
    !Number.isFinite(arg135) ||
    Math.abs(arg135) < 1e-7 ||
    Math.abs(arg135) > value4 + 1e-7 ||
    !Number.isInteger(arg136) ||
    arg136 < 3 ||
    arg136 > 256
  )
    throw Error("圆弧半径、角度或分段数无效（3至256段）");
  return {
    center: arg132,
    radius: arg133,
    startAngle: arg134,
    sweep: arg135,
    points: Array.from(
      {
        length: arg136 + 1,
      },
      (arg137, arg138) => {
        let local178 = arg134 + (arg135 * arg138) / arg136;
        return [
          arg132[0] + arg133 * Math.cos(local178),
          arg132[1] + arg133 * Math.sin(local178),
        ];
      },
    ),
  };
}
function export_f(arg139, arg140, arg141, arg142 = null, arg143 = 24) {
  (fn13(arg139), fn13(arg140));
  let local179 = fn11(fn8(arg140, arg139)),
    local180 = Math.atan2(arg140[1] - arg139[1], arg140[0] - arg139[0]),
    local181 =
      arg142 === null
        ? fn12(
            Math.atan2(fn13(arg141)[1] - arg139[1], arg141[0] - arg139[0]) -
              local180,
          )
        : (arg142 * Math.PI) / 180;
  return fn17(arg139, local179, local180, local181, arg143);
}
function export_g(arg144, arg145, arg146, arg147 = 24) {
  (fn13(arg144), fn13(arg145), fn13(arg146));
  let local182 = fn8(arg145, arg144),
    local183 = fn8(arg146, arg144),
    local184 = 2 * fn9(local182, local183);
  if (
    Math.abs(local184) < 1e-7 ||
    fn11(local182) < 1e-7 ||
    fn11(local183) < 1e-7 ||
    fn11(fn8(arg146, arg145)) < 1e-7
  )
    throw Error("圆弧三点不能重合或共线");
  let local185 =
      (fn10(local182, local182) * local183[1] -
        fn10(local183, local183) * local182[1]) /
      local184,
    local186 =
      (local182[0] * fn10(local183, local183) -
        local183[0] * fn10(local182, local182)) /
      local184,
    local187 = [arg144[0] + local185, arg144[1] + local186],
    local188 = Math.atan2(arg144[1] - local187[1], arg144[0] - local187[0]),
    local189 = fn12(
      Math.atan2(arg145[1] - local187[1], arg145[0] - local187[0]) - local188,
    ),
    local190 = fn12(
      Math.atan2(arg146[1] - local187[1], arg146[0] - local187[0]) - local188,
    ),
    local191 = local189 < local190 ? local190 : local190 - value4,
    local192 = fn17(
      local187,
      fn11(fn8(arg144, local187)),
      local188,
      local191,
      arg147,
    ),
    local193 = local189 < local190 ? local189 : local189 - value4,
    local194 = Math.max(
      1,
      Math.min(arg147 - 1, Math.round((arg147 * local193) / local191)),
    );
  return (
    (local192.points = Array.from(
      {
        length: arg147 + 1,
      },
      (arg148, arg149) => {
        let local195 =
          arg149 <= local194
            ? (local193 * arg149) / local194
            : local193 +
              ((local191 - local193) * (arg149 - local194)) /
                (arg147 - local194);
        return [
          local187[0] + local192.radius * Math.cos(local188 + local195),
          local187[1] + local192.radius * Math.sin(local188 + local195),
        ];
      },
    )),
    (local192.points[0] = arg144.slice()),
    (local192.points[local194] = arg145.slice()),
    (local192.points[arg147] = arg146.slice()),
    local192
  );
}
function export_h(arg150, arg151, arg152, arg153 = 24) {
  (fn13(arg150), fn13(arg151));
  let local196 = fn8(arg151, arg150),
    local197 = fn11(local196);
  if (local197 < 1e-7 || !Number.isFinite(arg152) || Math.abs(arg152) < 1e-7)
    throw Error("弦长和弧高必须有效且非零");
  let local198 = [
    (arg150[0] + arg151[0]) / 2 - (local196[1] * arg152) / local197,
    (arg150[1] + arg151[1]) / 2 + (local196[0] * arg152) / local197,
  ];
  return export_g(arg150, local198, arg151, arg153);
}
function export_i(arg154, arg155, arg156 = 6, arg157 = 0) {
  if (
    (fn13(arg154),
    !Number.isFinite(arg155) ||
      arg155 <= 1e-7 ||
      arg155 > 1000000 ||
      !Number.isInteger(arg156) ||
      arg156 < 3 ||
      arg156 > 256)
  )
    throw Error("半径须为正数，边数为3至256");
  return Array.from(
    {
      length: arg156,
    },
    (arg158, arg159) => [
      arg154[0] + arg155 * Math.cos(arg157 + (arg159 * value4) / arg156),
      arg154[1] + arg155 * Math.sin(arg157 + (arg159 * value4) / arg156),
    ],
  );
}
function export_j(arg160, arg161, arg162) {
  (fn13(arg160), fn13(arg161));
  let local199 = fn8(arg161, arg160),
    local200 = fn11(local199);
  if (local200 < 1e-7 || !Number.isFinite(arg162) || Math.abs(arg162) < 1e-7)
    throw Error("矩形边长和宽度必须有效");
  let local201 = [
    (-local199[1] * arg162) / local200,
    (local199[0] * arg162) / local200,
  ];
  return [
    arg160.slice(),
    arg161.slice(),
    [arg161[0] + local201[0], arg161[1] + local201[1]],
    [arg160[0] + local201[0], arg160[1] + local201[1]],
  ];
}
function fn18(arg163, arg164, arg165) {
  let local202 = fn8(arg165, arg164),
    local203 = Math.max(
      0,
      Math.min(
        1,
        fn10(fn8(arg163, arg164), local202) / fn10(local202, local202),
      ),
    );
  return fn11(
    fn8(arg163, [
      arg164[0] + local202[0] * local203,
      arg164[1] + local202[1] * local203,
    ]),
  );
}
function export_k(arg166, arg167) {
  if (
    (export_c(arg166),
    !Number.isFinite(arg167) ||
      Math.abs(arg167) < 1e-7 ||
      Math.abs(arg167) > 1000000)
  )
    throw Error("偏移距离必须有效且非零");
  let local204 = arg166.filter(
      (arg168, arg169) =>
        Math.abs(
          fn9(
            fn8(arg168, arg166[(arg169 + arg166.length - 1) % arg166.length]),
            fn8(arg166[(arg169 + 1) % arg166.length], arg168),
          ),
        ) > 1e-7,
    ),
    local205 = Math.sign(export_a(local204)),
    local206 = local204.map((arg170, arg171) => {
      let local208 = fn8(local204[(arg171 + 1) % local204.length], arg170),
        local209 = fn11(local208);
      return {
        p: [
          arg170[0] - (local208[1] / local209) * arg167 * local205,
          arg170[1] + (local208[0] / local209) * arg167 * local205,
        ],
        d: local208,
      };
    }),
    local207 = local206.map((arg172, arg173) => {
      let local210 = local206[(arg173 + local206.length - 1) % local206.length],
        local211 = fn9(local210.d, arg172.d);
      if (Math.abs(local211) < 1e-7) throw Error("偏移边平行或轮廓退化");
      let local212 = fn9(fn8(arg172.p, local210.p), arg172.d) / local211;
      return [
        local210.p[0] + local210.d[0] * local212,
        local210.p[1] + local210.d[1] * local212,
      ];
    });
  if (
    (export_c(local207),
    Math.sign(export_a(local207)) !== local205 ||
      (arg167 > 0 &&
        local207.some(
          (arg174) =>
            !export_d(arg174, arg166) ||
            arg166.some(
              (arg175, arg176) =>
                fn18(arg174, arg175, arg166[(arg176 + 1) % arg166.length]) <
                arg167 - 0.000001,
            ),
        )) ||
      (arg167 < 0 && local207.some((arg177) => export_d(arg177, arg166))))
  )
    throw Error("偏移导致轮廓坍缩、自交或分裂，请减小距离");
  return local207;
}
import * as THREE from "three";
var value5 = [
    [1220, 2440],
    [2440, 1220],
  ],
  fn19 = (arg178) => Math.round(arg178 * 100000) / 100000,
  value6,
  fn20 = () =>
    (value6 ??= (async () => {
      let local213 = (await import("manifold-3d")).default,
        local214 = await local213(
          typeof window > "u"
            ? void 0
            : {
                locateFile: () => "/vendor/manifold-3d/manifold.wasm",
              },
        );
      return (local214.setup(), local214);
    })()),
  fn21 = () => fn20(),
  fn22 = (arg179, arg180) =>
    Math.max(1, Math.ceil((arg179 - 0.00001) / arg180)),
  fn23 = () => ({
    version: 1,
    enabled: true,
    counts: [1, 1, 1, 1],
  }),
  export_s = (arg181, arg182 = arg181) =>
    arg181.boardSegment?.key || arg182.boardSurface?.segmentKey || "whole";
function export_t(arg183, arg184) {
  if (
    !Number.isFinite(arg183) ||
    !Number.isFinite(arg184) ||
    arg183 <= 0 ||
    arg184 <= 0
  )
    throw Error("板材外包尺寸无效");
  let local215 = value5
    .map(([arg185, arg186]) => ({
      width: arg185,
      height: arg186,
      columns: fn22(arg183, arg185),
      rows: fn22(arg184, arg186),
    }))
    .sort(
      (arg187, arg188) =>
        arg187.columns * arg187.rows - arg188.columns * arg188.rows,
    )[0];
  if (local215.columns * local215.rows > 200)
    throw Error("板面超出 200 块上限，请分成多个设计板面");
  return {
    ...local215,
    capacity: [local215.width, local215.height],
    count: local215.columns * local215.rows,
  };
}
function export_u(arg189) {
  let local216 = arg189.boardSurface?.sourceDesign;
  return local216
    ? {
        ...arg189,
        position: [...local216.position],
        quaternion: [...local216.quaternion],
        polygon: structuredClone(local216.polygon),
        holes: structuredClone(local216.holes),
      }
    : arg189;
}
var fn24 = (arg190, arg191 = []) =>
    Math.abs(export_a(arg190)) -
    arg191.reduce((arg192, arg193) => arg192 + Math.abs(export_a(arg193)), 0),
  fn25 = (arg194, arg195, arg196) =>
    arg194.map(([arg197, arg198]) => [
      fn19(arg197 - arg195),
      fn19(arg198 - arg196),
    ]);
async function export_v(arg199, arg200) {
  export_e(arg200, []);
  let { CrossSection: local217 } = await fn20(),
    local218 = [],
    fn46 = (arg201) => (local218.push(arg201), arg201);
  try {
    let local219 = fn46(new local217([arg199.polygon], "EvenOdd"));
    arg199.holes?.length &&
      (local219 = fn46(
        local219.subtract(fn46(new local217(arg199.holes, "EvenOdd"))),
      ));
    let local220 = local219.area(),
      local221 = fn46(
        local219.subtract(fn46(new local217([arg200], "EvenOdd"))),
      );
    if (local221.isEmpty() || local221.area() < 0.000001)
      throw Error("切口会删除整块板");
    if (local220 - local221.area() < 0.000001) throw Error("切口未进入板材");
    let local222 = local221.decompose();
    for (let local226 of local222) fn46(local226);
    if (local222.length !== 1)
      throw Error("切口会把板材分成多块，请缩小或移动轮廓");
    let local223 = local222[0].toPolygons(),
      local224 = local223
        .find((arg202) => export_a(arg202) > 0)
        ?.map((arg203) => arg203.map(fn19)),
      local225 = local223
        .filter((arg204) => export_a(arg204) < 0)
        .map((arg205) => arg205.map((arg206) => arg206.map(fn19)));
    if (!local224) throw Error("切口外轮廓无效");
    return (
      export_e(local224, local225),
      {
        ...arg199,
        polygon: local224,
        holes: local225,
      }
    );
  } finally {
    for (let local227 of local218) local227.delete();
  }
}
async function export_w(arg207, { previous: arg208 = [] } = {}) {
  if (arg207.type !== "face" || !arg207.boardSurface)
    throw Error("缺少完整板材面设计");
  if (arg207.boardSurface.userCutouts?.length) {
    arg207 = structuredClone(arg207);
    for (let local235 of arg207.boardSurface.userCutouts)
      arg207 = await export_v(arg207, local235);
    arg207.boardSurface.editedOutline = {
      polygon: structuredClone(arg207.polygon),
      holes: structuredClone(arg207.holes || []),
    };
  }
  let { width: local228, height: local229 } = arg207.boardSurface,
    local230 = export_t(local228, local229),
    local231 = arg207.boardSurface.pieceFasteners,
    local232 =
      arg207.boardSurface.autoFasteners ||
      Object.values(local231 || {})[0] ||
      fn23(),
    fn47 = (arg209) => structuredClone(local231?.[arg209] || local232);
  if (local230.count === 1) {
    let local236 = structuredClone(arg207);
    delete local236.boardSegment;
    for (let local237 of [
      "designId",
      "segmentIndex",
      "segmentCount",
      "segmentKey",
      "segmentRect",
      "sourceDesign",
      "sheet",
      "autoFasteners",
    ])
      delete local236.boardSurface[local237];
    return (
      (local236.boardSurface.pieceFasteners = {
        whole: fn47("whole"),
      }),
      local236.pegboard &&
        ((local236.pegboard = export_n({
          ...local236.pegboard,
          width: local228,
          height: local229,
          thickness: Math.abs(local236.depth),
        })),
        export_m(local236)),
      {
        faces: [local236],
        grid: {
          ...local230,
          actualCount: 1,
        },
        full: arg207,
      }
    );
  }
  let { CrossSection: local233 } = await fn20(),
    local234 = [],
    fn48 = (arg210) => (local234.push(arg210), arg210);
  try {
    let local238 = fn48(new local233([arg207.polygon], "EvenOdd"));
    if (arg207.holes?.length) {
      let local246 = fn48(new local233(arg207.holes, "EvenOdd"));
      local238 = fn48(local238.subtract(local246));
    }
    let local239 = local238.area(),
      local240 = [];
    for (let local247 = 0; local247 < local230.rows; local247++)
      for (let local248 = 0; local248 < local230.columns; local248++) {
        let local249 = local248 * local230.width,
          local250 = local247 * local230.height,
          local251 = Math.min(local230.width, local228 - local249),
          local252 = Math.min(local230.height, local229 - local250),
          local253 = fn48(local233.square([local251, local252])),
          local254 = fn48(local253.translate(local249, local250)),
          local255 = fn48(local238.intersect(local254));
        if (local255.isEmpty() || local255.area() < 0.000001) continue;
        let local256 = local255.decompose();
        for (let local257 = 0; local257 < local256.length; local257++) {
          let local258 = fn48(local256[local257]);
          if (local258.area() < 0.000001) continue;
          let local259 = local258.toPolygons(),
            local260 = local259.find((arg211) => export_a(arg211) > 0),
            local261 = local259.filter((arg212) => export_a(arg212) < 0);
          if (!local260) throw Error("板材分块外轮廓无效");
          let local262 = fn25(local260, local249, local250),
            local263 = local261.map((arg213) =>
              fn25(arg213, local249, local250),
            );
          (export_e(local262, local263),
            local240.push({
              key:
                local230.width +
                "x" +
                local230.height +
                ":" +
                local248 +
                ":" +
                local247 +
                ":" +
                local257,
              rect: [local249, local250, local251, local252],
              polygon: local262,
              holes: local263,
              area: fn24(local262, local263),
            }));
        }
      }
    if (
      !local240.length ||
      local240.length > 200 ||
      Math.abs(
        local240.reduce((arg214, arg215) => arg214 + arg215.area, 0) - local239,
      ) > 0.2
    )
      throw Error("板材分块面积不守恒，请调整板材轮廓");
    let local241 = new Map(
        arg208
          .filter((arg216) => arg216.boardSegment?.designId === arg207.id)
          .map((arg217) => [arg217.boardSegment.key, arg217]),
      ),
      local242 = new THREE.Quaternion(...arg207.quaternion),
      local243 = new THREE.Vector3(...arg207.position),
      local244 = Object.fromEntries(
        local240.map((arg218) => [arg218.key, fn47(arg218.key)]),
      ),
      local245 = local240.map((arg219, arg220) => {
        let local264 = arg220 ? local241.get(arg219.key) : null,
          local265 = new THREE.Vector3(
            arg219.rect[0],
            arg219.rect[1],
            0,
          ).applyQuaternion(local242),
          local266 = {
            ...structuredClone(arg207),
            id: arg220 ? local264?.id || crypto.randomUUID() : arg207.id,
            name: arg220
              ? arg207.name + " · 第 " + (arg220 + 1) + " 块"
              : arg207.name,
            position: local243.clone().add(local265).toArray(),
            quaternion: [...arg207.quaternion],
            polygon: arg219.polygon,
            holes: arg219.holes,
            depth: arg207.depth,
          };
        return (
          arg220
            ? (delete local266.boardSurface,
              (local266.boardSegment = {
                version: 1,
                designId: arg207.id,
                masterBoardId: arg207.id,
                segmentIndex: arg220,
                key: arg219.key,
                rect: arg219.rect,
              }))
            : (delete local266.boardSegment,
              (local266.boardSurface = {
                ...structuredClone(arg207.boardSurface),
                designId: arg207.id,
                segmentIndex: 0,
                segmentCount: local240.length,
                segmentKey: arg219.key,
                segmentRect: arg219.rect,
                sourceDesign: {
                  polygon: structuredClone(arg207.polygon),
                  holes: structuredClone(arg207.holes || []),
                  position: [...arg207.position],
                  quaternion: [...arg207.quaternion],
                },
                sheet: {
                  version: 1,
                  capacity: local230.capacity,
                  columns: local230.columns,
                  rows: local230.rows,
                },
                pieceFasteners: local244,
              }),
              delete local266.boardSurface.autoFasteners),
          local266
        );
      });
    for (let local267 of local245) {
      let local268 = arg208.find((arg221) =>
        local267.boardSegment
          ? arg221.boardSegment?.key === local267.boardSegment.key
          : arg221.id === local267.id,
      );
      if (
        (local267.boardSegment &&
          local268 &&
          (local268.materialId && (local267.materialId = local268.materialId),
          local268.surfaceMaterials &&
            (local267.surfaceMaterials = structuredClone(
              local268.surfaceMaterials,
            )),
          local268.partMaterials &&
            (local267.partMaterials = structuredClone(local268.partMaterials))),
        local268?.pegboard)
      ) {
        let local269 = local267.polygon.map((arg222) => arg222[0]),
          local270 = local267.polygon.map((arg223) => arg223[1]);
        ((local267.pegboard = export_n({
          ...local268.pegboard,
          width: Math.max(...local269) - Math.min(...local269),
          height: Math.max(...local270) - Math.min(...local270),
          thickness: Math.abs(local267.depth),
        })),
          export_m(local267));
      } else delete local267.pegboard;
    }
    return {
      faces: local245,
      grid: {
        ...local230,
        actualCount: local245.length,
      },
      full: arg207,
    };
  } finally {
    for (let local271 of local234) local271.delete();
  }
}
var export_x = Object.freeze({
    circle: {
      label: "圆孔",
      short: "圆",
    },
    rect: {
      label: "方孔",
      short: "方",
    },
    slot: {
      label: "腰圆孔",
      short: "腰",
    },
    arch: {
      label: "拱形孔",
      short: "拱",
    },
  }),
  export_y = Object.freeze({
    base: "原外形",
    "arch-top": "拱形顶",
    ellipse: "圆 / 椭圆",
  }),
  fn26 = (arg224) => Math.round(arg224 * 10000) / 10000,
  fn27 = (arg225) => Math.round(arg225 * 2) / 2;
function fn28(arg226, arg227) {
  if (!arg226 || arg226.hidden || arg226.type !== "component") return null;
  let local272 = arg227?.definitions?.[arg226.componentId],
    local273 = local272?.meshData?.parts;
  if (!Array.isArray(local273) || !local273.length) return null;
  let local274 = -1,
    local275 = "wood",
    local276 = local272?.doorSpec;
  if (local276) {
    if (local276.kind === "wood")
      ((local274 = local273.findIndex(
        (arg228) =>
          arg228.role === "door-leaf" || arg228.material === "marine-plywood",
      )),
        (local275 = "wood"));
    else {
      if (local276.kind === "aluminum" && local276.infill === "acrylic")
        ((local274 = local273.findIndex(
          (arg229) => arg229.material === "acrylic" || arg229.role === "infill",
        )),
          (local275 = "acrylic"));
      else return null;
    }
  } else {
    if (local272?.drawerSpec?.kind === "wood")
      ((local274 = local273.findIndex((arg230) => arg230.role === "cover")),
        (local275 = "wood"));
    else return null;
  }
  if (local274 < 0) return null;
  let local277 = local273[local274],
    local278 = local277.positions;
  if (!Array.isArray(local278) || local278.length < 9) return null;
  let local279 = 1 / 0,
    local280 = 1 / 0,
    local281 = 1 / 0,
    local282 = -1 / 0,
    local283 = -1 / 0,
    local284 = -1 / 0;
  for (let local290 = 0; local290 < local278.length; local290 += 3)
    (local278[local290] < local279 && (local279 = local278[local290]),
      local278[local290] > local282 && (local282 = local278[local290]),
      local278[local290 + 1] < local280 && (local280 = local278[local290 + 1]),
      local278[local290 + 1] > local283 && (local283 = local278[local290 + 1]),
      local278[local290 + 2] < local281 && (local281 = local278[local290 + 2]),
      local278[local290 + 2] > local284 && (local284 = local278[local290 + 2]));
  let local285 = fn26(local277.cutSize?.[0] ?? local282 - local279),
    local286 = fn26(local277.cutSize?.[1] ?? local284 - local281),
    local287 = fn26(local277.cutSize?.[2] ?? local283 - local280);
  if (!(local285 > 0 && local286 > 0 && local287 > 0)) return null;
  let local288 = Number(local277.cornerNotch) || 0,
    local289 =
      local288 > 0 && local288 * 2 < Math.min(local285, local286)
        ? [
            [local288, 0],
            [local285 - local288, 0],
            [local285 - local288, local288],
            [local285, local288],
            [local285, local286 - local288],
            [local285 - local288, local286 - local288],
            [local285 - local288, local286],
            [local288, local286],
            [local288, local286 - local288],
            [0, local286 - local288],
            [0, local288],
            [local288, local288],
          ]
        : [
            [0, 0],
            [local285, 0],
            [local285, local286],
            [0, local286],
          ];
  return {
    partIndex: local274,
    material: local275,
    polygon: local289,
    holes: [],
    depth: local287,
    origin: [fn26(local279), fn26(local280), fn26(local281)],
  };
}
function fn29(arg231, arg232) {
  let local291 = fn28(arg231, arg232);
  if (local291) return local291.material;
  let local292 = String(
    arg231?.materialId || arg231?.partMaterials?.["0"] || "",
  );
  return /acrylic|glass|plastic/i.test(local292) ? "acrylic" : "wood";
}
function export_z(arg233, arg234) {
  let local293 = fn28(arg233, arg234);
  return local293
    ? local293.depth
    : arg233.type === "panel"
      ? Math.abs(arg233.size[2])
      : Math.abs(arg233.depth);
}
function fn30(arg235) {
  let local294 = arg235.map((arg236) => arg236[0]),
    local295 = arg235.map((arg237) => arg237[1]);
  return {
    minX: Math.min(...local294),
    minY: Math.min(...local295),
    maxX: Math.max(...local294),
    maxY: Math.max(...local295),
    get width() {
      return this.maxX - this.minX;
    },
    get height() {
      return this.maxY - this.minY;
    },
  };
}
function fn31(arg238, arg239, arg240) {
  let local296 = JSON.stringify([
      arg238,
      arg239 || [],
      fn26(Number(arg240) || 0),
    ]),
    local297 = 5381;
  for (let local298 = 0; local298 < local296.length; local298++)
    local297 = ((local297 << 5) + local297 + local296.charCodeAt(local298)) | 0;
  return local296.length + ":" + (local297 >>> 0).toString(36);
}
function export_A(arg241, arg242 = null) {
  return !arg241 || arg241.hidden
    ? false
    : arg241.type === "panel"
      ? Array.isArray(arg241.size) && arg241.size[2] > 0 && !arg241.pegboard
      : arg241.type === "face"
        ? Math.abs(Number(arg241.depth) || 0) > 0.000001 &&
          !arg241.pegboard &&
          !arg241.openShell
        : !!(arg242 && fn28(arg241, arg242));
}
function export_B(arg243) {
  let local299 = arg243?.boardMachining;
  return !!(
    local299 &&
    arg243.type === "face" &&
    local299.resultSig === fn31(arg243.polygon, arg243.holes, arg243.depth)
  );
}
function export_C(arg244, arg245 = null) {
  let local300 = fn28(arg244, arg245);
  if (local300) {
    let local301 = arg244.doorPanelMachining;
    return local301 &&
      local301.partIndex === local300.partIndex &&
      local301.base
      ? {
          polygon: structuredClone(local301.base.polygon),
          holes: structuredClone(local301.base.holes || []),
          depth: local301.base.depth,
        }
      : {
          polygon: structuredClone(local300.polygon),
          holes: [],
          depth: local300.depth,
        };
  }
  if (export_B(arg244)) {
    let local302 = arg244.boardMachining.base;
    return {
      polygon: structuredClone(local302.polygon),
      holes: structuredClone(local302.holes || []),
      depth: local302.depth,
    };
  }
  if (arg244.type === "panel") {
    let [local303, local304, local305] = arg244.size;
    return {
      polygon: [
        [0, 0],
        [local303, 0],
        [local303, local304],
        [0, local304],
      ],
      holes: [],
      depth: local305,
    };
  }
  return {
    polygon: structuredClone(arg244.polygon),
    holes: structuredClone(arg244.holes || []),
    depth: arg244.depth,
  };
}
function export_D(arg246, arg247 = null) {
  let local306 = fn28(arg246, arg247);
  if (local306 && arg246.doorPanelMachining?.partIndex === local306.partIndex) {
    let local307 = arg246.doorPanelMachining;
    return {
      version: 1,
      material: local307.material,
      outline: structuredClone(local307.outline),
      features: structuredClone(local307.features),
    };
  }
  if (export_B(arg246)) {
    let local308 = arg246.boardMachining;
    return {
      version: 1,
      material: local308.material,
      outline: structuredClone(local308.outline),
      features: structuredClone(local308.features),
    };
  }
  return {
    version: 1,
    material: fn29(arg246, arg247),
    outline: {
      kind: "base",
      radii: [0, 0, 0, 0],
      archRise: 0,
    },
    features: [],
  };
}
function fn32(arg248, arg249, arg250, arg251, arg252, arg253) {
  let local309 = [];
  for (let local310 = 0; local310 <= arg253; local310++) {
    let local311 = arg251 + ((arg252 - arg251) * local310) / arg253;
    local309.push([
      arg248 + arg250 * Math.cos(local311),
      arg249 + arg250 * Math.sin(local311),
    ]);
  }
  return local309;
}
function fn33(arg254, arg255, arg256, arg257) {
  let local312 = ((Number(arg257) || 0) * Math.PI) / 180;
  if (Math.abs(local312) < 1e-9) return arg254;
  let local313 = Math.cos(local312),
    local314 = Math.sin(local312);
  return arg254.map(([arg258, arg259]) => [
    arg255 + (arg258 - arg255) * local313 - (arg259 - arg256) * local314,
    arg256 + (arg258 - arg255) * local314 + (arg259 - arg256) * local313,
  ]);
}
function fn34(arg260) {
  let local315 = [];
  for (let local316 of arg260) {
    let local317 = [fn26(local316[0]), fn26(local316[1])],
      local318 = local315[local315.length - 1];
    (!local318 ||
      Math.hypot(local318[0] - local317[0], local318[1] - local317[1]) >
        0.001) &&
      local315.push(local317);
  }
  for (
    ;
    local315.length > 2 &&
    Math.hypot(
      local315[0][0] - local315[local315.length - 1][0],
      local315[0][1] - local315[local315.length - 1][1],
    ) < 0.001;
  )
    local315.pop();
  return local315;
}
function fn35(arg261) {
  return export_a(arg261) < 0 ? [...arg261].reverse() : arg261;
}
function fn36(arg262, arg263, arg264, arg265, arg266) {
  let local319 = Math.max(
      0,
      Math.min(Number(arg266) || 0, arg264 / 2 - 0.001, arg265 / 2 - 0.001),
    ),
    local320 = arg262 - arg264 / 2,
    local321 = arg262 + arg264 / 2,
    local322 = arg263 - arg265 / 2,
    local323 = arg263 + arg265 / 2;
  if (local319 < 0.05)
    return [
      [local320, local322],
      [local321, local322],
      [local321, local323],
      [local320, local323],
    ];
  let local324 = Math.max(4, Math.min(12, Math.ceil(local319 / 1.5)));
  return [
    ...fn32(
      local321 - local319,
      local322 + local319,
      local319,
      -Math.PI / 2,
      0,
      local324,
    ),
    ...fn32(
      local321 - local319,
      local323 - local319,
      local319,
      0,
      Math.PI / 2,
      local324,
    ),
    ...fn32(
      local320 + local319,
      local323 - local319,
      local319,
      Math.PI / 2,
      Math.PI,
      local324,
    ),
    ...fn32(
      local320 + local319,
      local322 + local319,
      local319,
      Math.PI,
      Math.PI * 1.5,
      local324,
    ),
  ];
}
function export_E(arg267) {
  let local325 = Number(arg267.w),
    local326 = Number(arg267.h),
    local327 = Number(arg267.x),
    local328 = Number(arg267.y);
  if (![local325, local327, local328].every(Number.isFinite) || local325 <= 0)
    throw Error("孔位尺寸无效");
  let local329;
  if (arg267.type === "circle") {
    let local330 = local325 / 2,
      local331 = Math.max(24, Math.min(64, Math.ceil(local330 * 1.2)));
    local329 = fn32(
      local327,
      local328,
      local330,
      0,
      Math.PI * 2,
      local331,
    ).slice(0, -1);
  } else {
    if (arg267.type === "rect") {
      if (!(local326 > 0)) throw Error("方孔高度无效");
      local329 = fn36(local327, local328, local325, local326, arg267.r);
    } else {
      if (arg267.type === "slot") {
        if (!(local326 > 0)) throw Error("腰圆孔高度无效");
        let local332 = Math.max(local325, local326),
          local333 = Math.min(local325, local326),
          local334 = local333 / 2,
          local335 = local332 / 2 - local334,
          local336 = 16;
        local329 = (
          local335 < 0.001
            ? fn32(0, 0, local334, 0, Math.PI * 2, 32).slice(0, -1)
            : [
                ...fn32(
                  local335,
                  0,
                  local334,
                  -Math.PI / 2,
                  Math.PI / 2,
                  local336,
                ),
                ...fn32(
                  -local335,
                  0,
                  local334,
                  Math.PI / 2,
                  Math.PI * 1.5,
                  local336,
                ),
              ]
        ).map(([arg268, arg269]) =>
          local325 >= local326
            ? [local327 + arg268, local328 + arg269]
            : [local327 - arg269, local328 + arg268],
        );
      } else {
        if (arg267.type === "arch") {
          if (!(local326 > 0)) throw Error("拱形孔高度无效");
          let local337 = local325 / 2,
            local338 = Math.max(0, local326 - local337),
            local339 = local328 - local326 / 2;
          local329 = [
            [local327 - local337, local339],
            [local327 + local337, local339],
            ...(local338 > 0.001
              ? [[local327 + local337, local339 + local338]]
              : []),
            ...fn32(
              local327,
              local339 + local338,
              local337,
              0,
              Math.PI,
              24,
            ).slice((local338 > 0.001, 1), -1),
            ...(local338 > 0.001
              ? [[local327 - local337, local339 + local338]]
              : []),
          ];
        } else throw Error("未知的加工特征：" + arg267.type);
      }
    }
  }
  return fn35(fn34(fn33(local329, local327, local328, arg267.rotation)));
}
function fn37(arg270, arg271, arg272) {
  let local340 = arg270.length,
    local341 = arg270[arg271],
    local342 = arg270[(arg271 - 1 + local340) % local340],
    local343 = arg270[(arg271 + 1) % local340],
    local344 = [local342[0] - local341[0], local342[1] - local341[1]],
    local345 = [local343[0] - local341[0], local343[1] - local341[1]],
    local346 = Math.hypot(...local344),
    local347 = Math.hypot(...local345);
  if (local346 < 0.000001 || local347 < 0.000001) return [local341];
  let local348 =
      (local344[0] * local345[0] + local344[1] * local345[1]) /
      (local346 * local347),
    local349 = Math.acos(Math.max(-1, Math.min(1, local348)));
  if (local349 < 0.001 || Math.PI - local349 < 0.001) return [local341];
  let local350 = arg272,
    local351 = local350 / Math.tan(local349 / 2),
    local352 = Math.min(local346, local347) / 2 - 0.001;
  if (
    (local351 > local352 &&
      ((local351 = local352), (local350 = local351 * Math.tan(local349 / 2))),
    local350 < 0.05)
  )
    return [local341];
  let local353 = local344[0] / local346,
    local354 = local344[1] / local346,
    local355 = local345[0] / local347,
    local356 = local345[1] / local347,
    local357 = [local353 + local355, local354 + local356],
    local358 = Math.hypot(...local357),
    local359 = local350 / Math.sin(local349 / 2),
    local360 = [
      local341[0] + (local357[0] / local358) * local359,
      local341[1] + (local357[1] / local358) * local359,
    ],
    local361 = [
      local341[0] + local353 * local351,
      local341[1] + local354 * local351,
    ],
    local362 = [
      local341[0] + local355 * local351,
      local341[1] + local356 * local351,
    ],
    local363 = Math.atan2(local361[1] - local360[1], local361[0] - local360[0]),
    local364 = Math.atan2(local362[1] - local360[1], local362[0] - local360[0]),
    local365 = local364 - local363;
  for (; local365 > Math.PI;) local365 -= Math.PI * 2;
  for (; local365 < -Math.PI;) local365 += Math.PI * 2;
  let local366 = Math.max(4, Math.min(16, Math.ceil(local350 / 2)));
  return fn32(
    local360[0],
    local360[1],
    local350,
    local363,
    local363 + local365,
    local366,
  );
}
function fn38(arg273, arg274) {
  let local367 = fn35(arg273),
    local368 = fn30(local367),
    local369 = [
      [local368.minX, local368.minY],
      [local368.maxX, local368.minY],
      [local368.maxX, local368.maxY],
      [local368.minX, local368.maxY],
    ],
    local370 = new Map();
  if (
    (local369.forEach((arg275, arg276) => {
      let local372 = Number(arg274?.[arg276]) || 0;
      if (local372 <= 0) return;
      let local373 = -1,
        local374 = 1 / 0;
      (local367.forEach((arg277, arg278) => {
        let local375 = Math.hypot(arg277[0] - arg275[0], arg277[1] - arg275[1]);
        local375 < local374 && ((local374 = local375), (local373 = arg278));
      }),
        local373 >= 0 &&
          local374 <=
            Math.max(2, Math.min(local368.width, local368.height) * 0.25) &&
          local370.set(
            local373,
            Math.max(local370.get(local373) || 0, local372),
          ));
    }),
    !local370.size)
  )
    return local367;
  let local371 = [];
  return (
    local367.forEach((arg279, arg280) => {
      local370.has(arg280)
        ? local371.push(...fn37(local367, arg280, local370.get(arg280)))
        : local371.push(arg279);
    }),
    fn34(local371)
  );
}
function export_F(arg281, arg282 = {}) {
  let local376 = fn30(arg281);
  if (arg282.kind === "ellipse") {
    let local377 = local376.width / 2,
      local378 = local376.height / 2,
      local379 = local376.minX + local377,
      local380 = local376.minY + local378,
      local381 = 96;
    return fn34(
      Array.from(
        {
          length: local381,
        },
        (arg283, arg284) => {
          let local382 = (arg284 / local381) * Math.PI * 2;
          return [
            local379 + local377 * Math.cos(local382),
            local380 + local378 * Math.sin(local382),
          ];
        },
      ),
    );
  }
  if (arg282.kind === "arch-top") {
    let local383 = Math.max(
        0,
        Math.min(Number(arg282.archRise) || 0, local376.height - 1),
      ),
      local384 = fn38(
        [
          [local376.minX, local376.minY],
          [local376.maxX, local376.minY],
          [local376.maxX, local376.maxY],
          [local376.minX, local376.maxY],
        ],
        [arg282.radii?.[0], arg282.radii?.[1], 0, 0],
      );
    if (local383 < 0.5) return local384;
    let local385 = local376.width / 2,
      local386 = (local385 * local385 + local383 * local383) / (2 * local383),
      local387 = local376.minX + local385,
      local388 = local376.maxY - local386,
      local389 = local376.maxY - local383,
      local390 = Math.atan2(local389 - local388, local376.maxX - local387),
      local391 = Math.atan2(local389 - local388, local376.minX - local387),
      local392 = 48,
      local393 = local384.filter((arg285) => arg285[1] < local389 - 0.000001);
    return fn34(
      fn35([
        ...local393,
        [local376.maxX, local389],
        ...fn32(
          local387,
          local388,
          local386,
          local390,
          local391,
          local392,
        ).slice(1, -1),
        [local376.minX, local389],
      ]),
    );
  }
  return fn38(arg281, arg282.radii || [0, 0, 0, 0]);
}
function fn39(arg286, arg287) {
  if (
    !arg286 ||
    arg286.version !== 1 ||
    !["wood", "acrylic"].includes(arg286.material) ||
    !Array.isArray(arg286.features)
  )
    throw Error("板件加工参数无效");
  if (arg286.features.length > 64) throw Error("单块板件最多 64 个加工特征");
  for (let local394 of arg286.features) {
    if (!export_x[local394.type]) throw Error("未知的加工特征");
    if (local394.depth != null) {
      if (arg286.material === "acrylic")
        throw Error("亚克力板不支持铣槽，请改为通孔");
      if (!Number.isFinite(local394.depth) || local394.depth <= 0)
        throw Error("铣槽深度须大于 0 mm");
      if (local394.depth >= arg287 - 0.5)
        throw Error("铣槽深度须小于板厚 " + arg287 + " mm（至少留 0.5 mm）");
    }
  }
}
var fn40 = (arg288) => {
  let local395 = Math.round(arg288 * 10) / 10,
    local396 = Math.floor(local395),
    local397 = Math.round((local395 - local396) * 10);
  return "POCKET_D" + local396 + "_" + local397;
};
async function fn41(arg289, arg290) {
  let local398 = Math.abs(arg289.depth);
  fn39(arg290, local398);
  let { CrossSection: local399, Manifold: local400 } = await fn21(),
    local401 = [],
    fn49 = (arg291) => (local401.push(arg291), arg291),
    fn50 = (arg292) =>
      arg292
        .toPolygons()
        .map((arg293) => fn34(arg293.map((arg294) => [arg294[0], arg294[1]])))
        .filter((arg295) => arg295.length >= 3);
  try {
    let local402 = fn49(
      new local399([export_F(arg289.polygon, arg290.outline)], "Positive"),
    );
    arg289.holes?.length &&
      (local402 = fn49(
        local402.subtract(fn49(new local399(arg289.holes, "EvenOdd"))),
      ));
    let local403 = arg290.features.filter((arg296) => arg296.depth == null),
      local404 = arg290.features.filter((arg297) => arg297.depth != null);
    if (local403.length) {
      let local414 = fn49(new local399(local403.map(export_E), "Positive"));
      local402 = fn49(local402.subtract(local414));
    }
    if (local402.isEmpty() || local402.area() < 1)
      throw Error("加工后板件面积为零");
    let local405 = local402.decompose();
    for (let local415 of local405) fn49(local415);
    let local406 = local405.filter((arg298) => arg298.area() > 0.001);
    if (local406.length !== 1) throw Error("通孔会把板件切成多块，请调整孔位");
    let local407 = fn50(local406[0]),
      local408 = local407.find((arg299) => export_a(arg299) > 0),
      local409 = local407.filter((arg300) => export_a(arg300) < 0);
    if (!local408) throw Error("加工后外轮廓无效");
    if (local408.length > 512) throw Error("外轮廓点数过多，请减少造型复杂度");
    if (local409.length > 64) throw Error("通孔数量超过 64 个");
    export_e(local408, local409);
    let local410 = fn49(new local399([local408, ...local409], "EvenOdd")),
      local411 = [],
      local412 = [],
      local413 = null;
    if (local404.length) {
      let local416 = [
          ...new Set(
            local404.map((arg301) => Math.round(arg301.depth * 10) / 10),
          ),
        ].sort((arg302, arg303) => arg302 - arg303),
        local417 = 0;
      for (let local424 of local416) {
        let local425 = local404.filter(
            (arg304) => Math.round(arg304.depth * 10) / 10 >= local424,
          ),
          local426 = fn49(
            local410.subtract(
              fn49(new local399(local425.map(export_E), "Positive")),
            ),
          );
        (local411.push({
          z0: local398 - local424,
          z1: local398 - local417,
          rings: local426.isEmpty() ? [] : fn50(local426),
        }),
          (local417 = local424));
      }
      local411.unshift({
        z0: 0,
        z1: local398 - local416[local416.length - 1],
        rings: local407,
      });
      let local418 = fn49(local400.extrude(local410, local398));
      local404.forEach((arg305, arg306) => {
        let local427 = Math.round(arg305.depth * 10) / 10,
          local428 = arg305.face === "back",
          local429 = fn49(new local399([export_E(arg305)], "Positive")),
          local430 = fn49(local410.intersect(local429));
        if (local430.isEmpty() || local430.area() < 0.5)
          throw Error("有铣槽不在板件范围内");
        let local431 = fn49(
          local400
            .extrude(local429, local427 + 0.2)
            .translate([0, 0, local428 ? -0.2 : local398 - local427]),
        );
        local418 = fn49(local418.subtract(local431));
        for (let local432 of fn50(local430).filter(
          (arg307) => export_a(arg307) > 0,
        ))
          local412.push({
            kind: "pocket",
            id: arg305.id || "G" + (arg306 + 1),
            polygon: local432,
            depth: local427,
            face: local428 ? "back" : "front",
            through: false,
            layer: fn40(arg305.depth),
          });
      });
      let local419 = local418.getMesh(),
        local420 = local419.vertProperties,
        local421 = local419.numProp || 3,
        local422 = local420.length / local421,
        local423 = [];
      for (let local433 = 0; local433 < local422; local433++)
        local423.push(
          fn26(local420[local433 * local421]),
          fn26(local420[local433 * local421 + 1]),
          fn26(local420[local433 * local421 + 2]),
        );
      local413 = {
        positions: local423,
        indices: Array.from(local419.triVerts),
      };
    }
    return {
      polygon: local408,
      holes: local409,
      layers: local411,
      pocketOps: local412,
      solidMesh: local413,
    };
  } finally {
    for (let local434 of local401) local434.delete();
  }
}
async function fn42(arg308, arg309, arg310, arg311, arg312) {
  let local435 = arg312;
  if (!local435) {
    let { Manifold: local441, CrossSection: local442 } = await fn21(),
      local443 = [],
      fn51 = (arg313) => (local443.push(arg313), arg313);
    try {
      let local444 = [
          fn35(arg308),
          ...(arg309 || []).map((arg314) => [...fn35(arg314)].reverse()),
        ],
        local445 = fn51(new local442(local444, "NonZero")),
        local446 = fn51(local441.extrude(local445, arg310)).getMesh(),
        local447 = local446.vertProperties,
        local448 = local446.numProp || 3,
        local449 = local447.length / local448,
        local450 = [];
      for (let local451 = 0; local451 < local449; local451++)
        local450.push(
          fn26(local447[local451 * local448]),
          fn26(local447[local451 * local448 + 1]),
          fn26(local447[local451 * local448 + 2]),
        );
      local435 = {
        positions: local450,
        indices: Array.from(local446.triVerts),
      };
    } finally {
      for (let local452 of local443) local452.delete();
    }
  }
  let [local436, local437, local438] = arg311,
    local439 = [],
    local440 = [];
  for (let local453 = 0; local453 < local435.positions.length; local453 += 3)
    local439.push(
      fn26(local436 + local435.positions[local453]),
      fn26(local437 + local435.positions[local453 + 2]),
      fn26(local438 + local435.positions[local453 + 1]),
    );
  for (let local454 = 0; local454 < local435.indices.length; local454 += 3)
    local440.push(
      local435.indices[local454],
      local435.indices[local454 + 2],
      local435.indices[local454 + 1],
    );
  return {
    positions: local439,
    indices: local440,
  };
}
async function export_G(arg315, arg316, arg317 = null) {
  let local455 = fn28(arg315, arg317),
    local456 = export_C(arg315, arg317),
    local457 = await fn41(local456, arg316),
    local458 = structuredClone(arg315),
    local459 =
      !arg316.features.length &&
      (arg316.outline?.kind || "base") === "base" &&
      !(arg316.outline?.radii || []).some((arg318) => Number(arg318) > 0);
  if (local455) {
    if (local459)
      return (
        delete local458.doorPanelMachining,
        {
          entity: local458,
          result: local457,
        }
      );
    let local460 = await fn42(
      local457.polygon,
      local457.holes,
      local456.depth,
      local455.origin,
      local457.solidMesh,
    );
    return (
      (local458.doorPanelMachining = {
        version: 1,
        partIndex: local455.partIndex,
        material: arg316.material,
        outline: structuredClone(arg316.outline),
        features: structuredClone(arg316.features),
        base: {
          polygon: local456.polygon,
          holes: local456.holes,
          depth: local456.depth,
        },
        polygon: local457.polygon,
        holes: local457.holes,
        depth: local456.depth,
        pocketOps: local457.pocketOps,
        meshPart: local460,
      }),
      {
        entity: local458,
        result: local457,
      }
    );
  }
  return (
    local458.type === "panel" &&
      ((local458.type = "face"), delete local458.size),
    (local458.polygon = local457.polygon),
    (local458.holes = local457.holes),
    (local458.depth = local456.depth),
    local459
      ? (delete local458.boardMachining,
        {
          entity: local458,
          result: local457,
        })
      : ((local458.boardMachining = {
          version: 1,
          material: arg316.material,
          outline: structuredClone(arg316.outline),
          features: structuredClone(arg316.features),
          base: {
            polygon: local456.polygon,
            holes: local456.holes,
            depth: local456.depth,
          },
          layers: local457.layers,
          ...(local457.solidMesh
            ? {
                solidMesh: local457.solidMesh,
              }
            : {}),
          pocketOps: local457.pocketOps,
          resultSig: fn31(local457.polygon, local457.holes, local456.depth),
        }),
        {
          entity: local458,
          result: local457,
        })
  );
}
async function export_H(arg319, arg320, arg321) {
  let local461 = arg319.state,
    local462 = local461.entities.find((arg322) => arg322.id === arg320);
  if (!local462) throw Error("板件已不存在");
  if (local462.locked) throw Error("板件已锁定，请先解锁");
  if (!export_A(local462, local461)) throw Error("当前对象不支持板件加工");
  let { entity: local463, result: local464 } = await export_G(
    local462,
    arg321,
    local461,
  );
  if (arg319.state !== local461) throw Error("工程已变化，请重新应用");
  return (
    arg319.transact("板件加工", (arg323) => {
      let local465 = arg323.entities.findIndex(
        (arg324) => arg324.id === arg320,
      );
      if (local465 < 0) throw Error("板件已删除");
      arg323.entities[local465] = local463;
    }),
    local464
  );
}
function export_I(arg325) {
  return export_B(arg325)
    ? structuredClone(arg325.boardMachining.pocketOps || [])
    : [];
}
var export_J = fn27;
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
  export_n as n,
  export_o as o,
  export_p as p,
  export_q as q,
  export_r as r,
  export_s as s,
  export_t as t,
  export_u as u,
  export_v as v,
  export_w as w,
  export_x as x,
  export_y as y,
  export_z as z,
  export_A as A,
  export_B as B,
  export_C as C,
  export_D as D,
  export_E as E,
  export_F as F,
  export_G as G,
  export_H as H,
  export_I as I,
  export_J as J,
};
