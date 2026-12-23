import { a as _0x299e08 } from "./chunk-XYOAIZ5Y.js";
function x(
  _0x416616,
  {
    kind: _0x4130b9,
    instanceId: _0x3f5ae5,
    origin: _0x428639,
    params: _0x28cd3b,
    anchor: _0x4dcf17,
  },
) {
  let _0x4b2648 = _0x416616["entities"]["filter"](
      (_0x3c0f75) => _0x3c0f75["productId"] === _0x3f5ae5,
    ),
    _0x101936 = _0x416616["connections"]["filter"]((_0x166a37) =>
      _0x4b2648["some"](
        (_0x266260) =>
          _0x166a37["profileIds"]?.["includes"](_0x266260["id"]) ||
          _0x166a37["srcEntityId"] === _0x266260["id"] ||
          _0x166a37["dstEntityId"] === _0x266260["id"],
      ),
    ),
    _0x8e3473 = _0x416616["assemblyNodes"]["filter"]((_0x200905) =>
      _0x101936["some"]((_0x542dd9) =>
        _0x200905["memberConnectionIds"]["includes"](_0x542dd9["id"]),
      ),
    );
  return (
    (_0x4dcf17["productSpec"] = {
      kind: _0x4130b9,
      version: 0x1,
      ..._0x28cd3b,
      instanceId: _0x3f5ae5,
      origin: _0x428639,
      memberIds: _0x4b2648["map"]((_0x1505df) => _0x1505df["id"]),
      connectionIds: _0x101936["map"]((_0x18a673) => _0x18a673["id"]),
      nodeIds: _0x8e3473["map"]((_0x3b4218) => _0x3b4218["id"]),
      anchorPosition: [..._0x4dcf17["position"]],
      memberGeometry: Object["fromEntries"](
        _0x4b2648["map"]((_0x14c594) => [
          _0x14c594["id"],
          { position: [..._0x14c594["position"]], fingerprint: _0x299e08(_0x14c594) },
        ]),
      ),
      connectionGeometry: Object["fromEntries"](
        _0x101936["map"]((_0x324d65) => [_0x324d65["id"], JSON["stringify"](_0x324d65)]),
      ),
    }),
    { members: _0x4b2648, connections: _0x101936, nodes: _0x8e3473 }
  );
}
function N(_0x1f37f0, _0x4f99c3, _0x40ea9c) {
  let _0x42e607 = _0x1f37f0["entities"]["find"](
      (_0x3077dd) =>
        _0x3077dd["productId"] === _0x4f99c3?.["productId"] &&
        _0x3077dd["productSpec"]?.["kind"] === _0x40ea9c,
    ),
    _0x3755a0 = _0x42e607?.["productSpec"];
  if (
    !_0x3755a0 ||
    _0x3755a0["instanceId"] !== _0x42e607["productId"] ||
    !_0x3755a0["memberIds"]["includes"](_0x42e607["id"])
  )
    throw Error("此成品尺寸参数与实例不匹配");
  let _0x3afbe7 = _0x1f37f0["entities"]["filter"](
      (_0x3230f5) => _0x3230f5["productId"] === _0x3755a0["instanceId"],
    ),
    _0x30ca74 = _0x42e607["position"]["map"](
      (_0xc42c00, _0x1b0016) => _0xc42c00 - _0x3755a0["anchorPosition"][_0x1b0016],
    );
  if (
    _0x3afbe7["length"] !== _0x3755a0["memberIds"]["length"] ||
    _0x3afbe7["some"](
      (_0x3e4df7) =>
        !_0x3755a0["memberIds"]["includes"](_0x3e4df7["id"]) ||
        _0x3e4df7["locked"] ||
        (_0x3e4df7["hidden"] && !_0x3755a0["baselineEntities"]?.[_0x3e4df7["id"]]?.["hidden"]) ||
        !_0x3755a0["memberGeometry"][_0x3e4df7["id"]] ||
        _0x3e4df7["position"]["some"](
          (_0x17e0ac, _0x335280) =>
            Math["abs"](
              _0x17e0ac -
                _0x3755a0["memberGeometry"][_0x3e4df7["id"]]["position"][_0x335280] -
                _0x30ca74[_0x335280],
            ) > 0.001,
        ) ||
        _0x299e08(_0x3e4df7) !== _0x3755a0["memberGeometry"][_0x3e4df7["id"]]["fingerprint"],
    )
  )
    throw Error("成品散件已单独修改、隐藏或锁定，请先还原后再整体改尺寸");
  let _0x3fe2b7 = _0x1f37f0["connections"]["filter"]((_0x29318) =>
    _0x3755a0["connectionIds"]["includes"](_0x29318["id"]),
  );
  if (
    _0x3fe2b7["length"] !== _0x3755a0["connectionIds"]["length"] ||
    _0x3fe2b7["some"](
      (_0x1a1ab7) =>
        JSON["stringify"](_0x1a1ab7) !== _0x3755a0["connectionGeometry"][_0x1a1ab7["id"]],
    ) ||
    _0x1f37f0["assemblyNodes"]["filter"]((_0x39b365) =>
      _0x3755a0["nodeIds"]["includes"](_0x39b365["id"]),
    )["length"] !== _0x3755a0["nodeIds"]["length"]
  )
    throw Error("成品连接加工记录已改动，请先还原后再整体改尺寸");
  let _0x5e0a7e = new Set(_0x3755a0["memberIds"]),
    _0x31c5c0 = (_0x30e9a5) =>
      [
        _0x30e9a5["srcEntityId"],
        _0x30e9a5["dstEntityId"],
        ...(_0x30e9a5["profileIds"] || []),
        ...(_0x30e9a5["connectorEntityIds"] || []),
        ...(_0x30e9a5["machining"] || [])["map"]((_0x2f3811) => _0x2f3811["ownerEntityId"]),
        ...(_0x30e9a5["hardware"] || [])["map"]((_0xb7ad0a) => _0xb7ad0a["entityId"]),
      ]["some"]((_0x279108) => _0x5e0a7e["has"](_0x279108));
  if (
    _0x1f37f0["connections"]["some"](
      (_0x260632) =>
        !_0x3755a0["connectionIds"]["includes"](_0x260632["id"]) && _0x31c5c0(_0x260632),
    ) ||
    _0x1f37f0["assemblyNodes"]["some"](
      (_0xdbb962) =>
        !_0x3755a0["nodeIds"]["includes"](_0xdbb962["id"]) &&
        _0xdbb962["profileIds"]?.["some"]((_0xc71ba5) => _0x5e0a7e["has"](_0xc71ba5)),
    ) ||
    _0x1f37f0["entities"]["some"](
      (_0x1f92ac) =>
        !_0x5e0a7e["has"](_0x1f92ac["id"]) &&
        ((_0x1f92ac["connectionId"] &&
          _0x3755a0["connectionIds"]["includes"](_0x1f92ac["connectionId"])) ||
          (_0x1f92ac["mount"] &&
            [
              _0x1f92ac["mount"]["leftRailId"],
              _0x1f92ac["mount"]["rightRailId"],
              ...(_0x1f92ac["mount"]["frontPostIds"] || []),
            ]["some"]((_0x5b1ccb) => _0x5e0a7e["has"](_0x5b1ccb))) ||
          (_0x1f92ac["boardSegment"] && _0x5e0a7e["has"](_0x1f92ac["boardSegment"]["designId"])) ||
          (_0x1f92ac["boardFastenerMount"] &&
            [
              _0x1f92ac["boardFastenerMount"]["boardId"],
              _0x1f92ac["boardFastenerMount"]["referenceProfileId"],
            ]["some"]((_0x4191f9) => _0x5e0a7e["has"](_0x4191f9))) ||
          _0x1f92ac["boardSurface"]?.["frame"]?.["references"]?.["some"]((_0x3909b8) =>
            _0x5e0a7e["has"](_0x3909b8["id"]),
          ) ||
          (!_0x3755a0["baselineEntities"] &&
            _0x1f92ac["endpoints"]?.["some"]((_0x35fd90) =>
              _0x5e0a7e["has"](_0x35fd90["ref"]?.["entityId"]),
            ))),
    )
  )
    throw Error("其他散件或连接记录引用此成品，请先解除外部关联再改尺寸");
  let _0x1ec841 = {
    ..._0x1f37f0,
    entities: _0x1f37f0["entities"]["filter"]((_0x2fd2a1) => !_0x5e0a7e["has"](_0x2fd2a1["id"])),
    connections: _0x1f37f0["connections"]["filter"](
      (_0x3db5df) => !_0x3755a0["connectionIds"]["includes"](_0x3db5df["id"]),
    ),
    assemblyNodes: _0x1f37f0["assemblyNodes"]["filter"](
      (_0x24c728) => !_0x3755a0["nodeIds"]["includes"](_0x24c728["id"]),
    ),
  };
  return { anchor: _0x42e607, spec: _0x3755a0, delta: _0x30ca74, baseState: _0x1ec841 };
}
function P(_0x127f7e, _0x3d52a4) {
  let _0xf49353 = { ..._0x127f7e["definitions"] };
  for (let [_0x4054ee, _0x320c47] of Object["entries"](_0x3d52a4["definitions"])) {
    let _0x55e09d = _0xf49353[_0x4054ee];
    if (_0x55e09d && _0x55e09d["meshHash"] !== _0x320c47["meshHash"])
      throw Error("成品组件定义与当前工程冲突：" + _0x4054ee);
    _0xf49353[_0x4054ee] = _0x320c47;
  }
  return {
    ..._0x127f7e,
    definitions: _0xf49353,
    entities: [..._0x127f7e["entities"], ..._0x3d52a4["entities"]],
    connections: [..._0x127f7e["connections"], ..._0x3d52a4["connections"]],
    assemblyNodes: [..._0x127f7e["assemblyNodes"], ..._0x3d52a4["assemblyNodes"]],
    assets: { ..._0x127f7e["assets"], ..._0x3d52a4["assets"] },
  };
}
var F = "basic-profile-frame",
  V = Object["freeze"]({ width: 0x4b0, depth: 0x258, height: 0x320 }),
  k = (_0x206ddc) => {
    let _0x58fc71 = _0x206ddc["filter"](
      (_0x1bb6f6) =>
        _0x1bb6f6["kind"] === "profile" &&
        _0x1bb6f6["mesh"] &&
        Math["abs"](_0x1bb6f6["bounds"]["size"][0x0] - _0x1bb6f6["bounds"]["size"][0x1]) < 0.000001,
    );
    return (
      _0x58fc71["find"]((_0x3462d2) => _0x3462d2["abstractId"] === "PROF30-PUBLIC-3030L") ||
      _0x58fc71["find"]((_0x2dd9ae) => _0x2dd9ae["abstractId"] === "PROF30-3030L") ||
      _0x58fc71[0x0]
    );
  };
async function z(
  _0x4feef3,
  _0x949e53,
  {
    origin: _0x91b493 = [0x0, 0x0, 0x0],
    instanceId: _0x5ac0cb = crypto["randomUUID"](),
    baseState: _0x25c94d = null,
  } = {},
) {
  let _0x28b664 = await _0x4feef3["catalog"]["load"](_0x949e53["profile"]),
    _0x2c3e8a = _0x4feef3["tools"]["kit"]["profileLengthValue"](_0x949e53["width"]),
    _0x26f7df = _0x4feef3["tools"]["kit"]["profileLengthValue"](_0x949e53["depth"]),
    _0x1c76b2 = _0x4feef3["tools"]["kit"]["profileLengthValue"](_0x949e53["height"]),
    _0x2286a4 = _0x28b664["bounds"]["size"][0x0];
  if (Math["abs"](_0x28b664["bounds"]["size"][0x1] - _0x2286a4) > 0.000001)
    throw Error("方形框架需要方形截面型材");
  if (Math["min"](_0x2c3e8a, _0x26f7df, _0x1c76b2) <= _0x2286a4 * 0x3)
    throw Error("框架尺寸必须大于型材截面尺寸的三倍");
  if (
    Math["max"](_0x2c3e8a - 0x2 * _0x2286a4, _0x26f7df - 0x2 * _0x2286a4, _0x1c76b2) >
    _0x28b664["maxLength"]
  )
    throw Error("杆件超出目录中的最大长度");
  let _0x6368d8 = {
      entities: [],
      connections: [],
      assemblyNodes: [],
      definitions: { [_0x28b664["id"]]: _0x28b664 },
      assets: {},
    },
    _0x1e3832 = _0x4feef3["THREE"],
    _0x3022d9 = (_0x132077) =>
      _0x132077["map"]((_0x217d3e, _0x313e93) => _0x217d3e + _0x91b493[_0x313e93]),
    _0xf1d3f2 = (_0x45a618, _0x1e63ba, _0x28536f) => {
      let _0x57afe7 = new _0x1e3832["Vector3"](..._0x3022d9(_0x45a618)),
        _0x5af858 = new _0x1e3832["Vector3"](..._0x3022d9(_0x1e63ba)),
        _0x5c0387 = _0x57afe7["distanceTo"](_0x5af858),
        _0x156a94 = new _0x1e3832["Quaternion"]()["setFromUnitVectors"](
          new _0x1e3832["Vector3"](0x0, 0x0, 0x1),
          _0x5af858["clone"]()["sub"](_0x57afe7)["normalize"](),
        ),
        _0x1672c8 = new _0x1e3832["Vector3"](
          (_0x28b664["bounds"]["min"][0x0] + _0x28b664["bounds"]["max"][0x0]) / 0x2,
          (_0x28b664["bounds"]["min"][0x1] + _0x28b664["bounds"]["max"][0x1]) / 0x2,
          0x0,
        );
      _0x6368d8["entities"]["push"](
        _0x4feef3["model"]["entity"]("component", {
          name: _0x28536f,
          componentId: _0x28b664["id"],
          position: _0x57afe7["sub"](_0x1672c8["applyQuaternion"](_0x156a94))["toArray"](),
          quaternion: _0x156a94["toArray"](),
          length: _0x5c0387,
          productId: _0x5ac0cb,
        }),
      );
    };
  for (let _0x48f4b7 of [_0x2286a4 / 0x2, _0x2c3e8a - _0x2286a4 / 0x2])
    for (let _0x2238ee of [_0x2286a4 / 0x2, _0x26f7df - _0x2286a4 / 0x2])
      _0xf1d3f2([_0x48f4b7, _0x2238ee, 0x0], [_0x48f4b7, _0x2238ee, _0x1c76b2], "立柱");
  for (let _0x2941d2 of [_0x2286a4 / 0x2, _0x1c76b2 - _0x2286a4 / 0x2]) {
    for (let _0x53bb9a of [_0x2286a4 / 0x2, _0x26f7df - _0x2286a4 / 0x2])
      _0xf1d3f2(
        [_0x2286a4, _0x53bb9a, _0x2941d2],
        [_0x2c3e8a - _0x2286a4, _0x53bb9a, _0x2941d2],
        "横梁",
      );
    for (let _0x3d22c3 of [_0x2286a4 / 0x2, _0x2c3e8a - _0x2286a4 / 0x2])
      _0xf1d3f2(
        [_0x3d22c3, _0x2286a4, _0x2941d2],
        [_0x3d22c3, _0x26f7df - _0x2286a4, _0x2941d2],
        "纵梁",
      );
  }
  let _0xb6d445 = _0x6368d8["entities"][0x0];
  return (
    x(_0x6368d8, {
      kind: F,
      instanceId: _0x5ac0cb,
      origin: _0x91b493,
      params: { profile: _0x28b664["id"], width: _0x2c3e8a, depth: _0x26f7df, height: _0x1c76b2 },
      anchor: _0xb6d445,
    }),
    {
      state: P(_0x25c94d || _0x4feef3["document"]["read"](), _0x6368d8),
      anchor: _0xb6d445,
      instanceId: _0x5ac0cb,
    }
  );
}
async function A(_0x19a5cc, _0x4be9ff, _0x1456ae) {
  let _0x15ecb2 = _0x19a5cc["document"]["read"](),
    { spec: _0x265d3e, delta: _0x14de53, baseState: _0x5e6466 } = N(_0x15ecb2, _0x4be9ff, F),
    _0x161d5e = await z(_0x19a5cc, _0x1456ae, {
      origin: _0x265d3e["origin"]["map"](
        (_0x3e1077, _0x40dff4) => _0x3e1077 + _0x14de53[_0x40dff4],
      ),
      instanceId: _0x265d3e["instanceId"],
      baseState: _0x5e6466,
    });
  if (JSON["stringify"](_0x19a5cc["document"]["read"]()) !== JSON["stringify"](_0x15ecb2))
    throw Error("工程已变化，请重新修改成品");
  return (
    _0x19a5cc["document"]["transact"]("修改方形框架尺寸", (_0x3a2822) =>
      Object["assign"](_0x3a2822, _0x161d5e["state"]),
    ),
    _0x19a5cc["document"]["select"]([_0x161d5e["anchor"]["id"]]),
    _0x19a5cc["view"]["fit"](),
    _0x161d5e
  );
}
export { x as a, N as b, P as c, F as d, V as e, k as f, z as g, A as h };
