import { Eb as _0x37e669, O, P as _0x40226c } from "./chunk-WOMNMX6Q.js";
import * as _0x406280 from "three";
var x = new _0x406280["Vector3"](0x0, 0x0, 0x1),
  I = (_0xc4fcb8) => new _0x406280["Vector3"](..._0xc4fcb8),
  v = (_0x2557e6) => Math["round"](_0x2557e6 * 0x186a0) / 0x186a0,
  y = (_0xbd6bb2, _0x43a235) => {
    let _0x21b15f = _0xbd6bb2["map"]((_0x3e0f2) => _0x3e0f2["dot"](_0x43a235));
    return [Math["min"](..._0x21b15f), Math["max"](..._0x21b15f)];
  },
  j = (_0x3a89a5, _0x591bf4) =>
    Math["min"](_0x3a89a5[0x1], _0x591bf4[0x1]) - Math["max"](_0x3a89a5[0x0], _0x591bf4[0x0]);
function eo(_0x587ed0, { cameraPosition: _0x834323 = null, minHeight: _0x2af79f = 0xc8 } = {}) {
  let _0xa743ca = _0x587ed0["entities"]
      ["filter"](
        (_0x500840) =>
          _0x500840["type"] === "component" &&
          !_0x500840["hidden"] &&
          _0x587ed0["definitions"][_0x500840["componentId"]]?.["kind"] === "profile" &&
          Number["isFinite"](_0x500840["length"]),
      )
      ["map"]((_0x3ff134) => {
        let _0x2c5e62 = _0x587ed0["definitions"][_0x3ff134["componentId"]],
          _0x22ecb4 = O(_0x3ff134, _0x2c5e62);
        return {
          entity: _0x3ff134,
          axis: _0x22ecb4["axis"],
          corners: [
            ..._0x40226c(_0x3ff134, _0x2c5e62, 0x0, _0x22ecb4),
            ..._0x40226c(_0x3ff134, _0x2c5e62, 0x1, _0x22ecb4),
          ],
        };
      }),
    _0x3bec50 = new Map(_0xa743ca["map"]((_0x4f1b9b) => [_0x4f1b9b["entity"]["id"], _0x4f1b9b])),
    _0x261b8c = new Map(),
    _0x17508a = _0x37e669(_0x587ed0, { cameraPosition: _0x834323 }),
    _0x5c132e = new Set(
      _0x17508a["map"](
        (_0x868f01) =>
          [..._0x868f01["profileIds"]]["sort"]()["join"]("|") +
          "|" +
          _0x868f01["axes"]["n"]["map"]((_0x547133) => Math["round"](_0x547133))["join"](","),
      ),
    ),
    _0x579b14 = _0xa743ca["filter"](
      (_0x196f79) => Math["abs"](_0x196f79["axis"]["dot"](x)) > 0.999,
    ),
    _0x3d4e96 = _0xa743ca["filter"](
      (_0x5a7341) => Math["abs"](_0x5a7341["axis"]["dot"](x)) < 0.001,
    );
  for (let _0x2196fd of _0x3d4e96)
    for (let _0x56fe08 of _0x834323 ? [0x1, -0x1] : [0x1]) {
      let _0x1e44db = _0x2196fd["axis"]
          ["clone"]()
          ["setZ"](0x0)
          ["normalize"]()
          ["multiplyScalar"](_0x56fe08),
        _0x168716 = _0x1e44db["clone"]()["cross"](x)["normalize"](),
        _0x226370 = (_0x21310a) => ({
          member: _0x21310a,
          u: y(_0x21310a["corners"], _0x1e44db),
          v: y(_0x21310a["corners"], x),
          n: y(_0x21310a["corners"], _0x168716),
        }),
        _0x3e24bc = _0x226370(_0x2196fd);
      for (let _0x320fa5 of _0x3d4e96) {
        if (_0x320fa5 === _0x2196fd || Math["abs"](_0x320fa5["axis"]["dot"](_0x1e44db)) < 0.999)
          continue;
        let _0x2a45ea = _0x226370(_0x320fa5);
        if (
          Math["abs"](_0x3e24bc["u"][0x0] - _0x2a45ea["u"][0x0]) > 0.5 ||
          Math["abs"](_0x3e24bc["u"][0x1] - _0x2a45ea["u"][0x1]) > 0.5 ||
          j(_0x3e24bc["n"], _0x2a45ea["n"]) < 0.1 ||
          _0x2a45ea["v"][0x0] - _0x3e24bc["v"][0x1] < _0x2af79f - 0.5 ||
          _0x2a45ea["v"][0x0] - _0x3e24bc["v"][0x1] > 0xbb8
        )
          continue;
        let _0x3b7443 = _0x579b14["map"](_0x226370)["filter"](
            (_0x52cde8) =>
              j(_0x52cde8["n"], _0x3e24bc["n"]) > 0.1 &&
              j(_0x52cde8["n"], _0x2a45ea["n"]) > 0.1 &&
              _0x52cde8["v"][0x0] <= _0x3e24bc["v"][0x1] + 0.5 &&
              _0x52cde8["v"][0x1] >= _0x2a45ea["v"][0x0] - 0.5,
          ),
          _0xf45d = _0x3b7443["find"](
            (_0x47a469) => Math["abs"](_0x47a469["u"][0x1] - _0x3e24bc["u"][0x0]) <= 0.5,
          ),
          _0x336388 = _0x3b7443["find"](
            (_0x40697b) => Math["abs"](_0x40697b["u"][0x0] - _0x3e24bc["u"][0x1]) <= 0.5,
          );
        if (!_0xf45d || !_0x336388 || _0xf45d["member"] === _0x336388["member"]) continue;
        let _0xee0a44 = [
            _0x2196fd["entity"]["id"],
            _0x336388["member"]["entity"]["id"],
            _0x320fa5["entity"]["id"],
            _0xf45d["member"]["entity"]["id"],
          ],
          _0x2cb301 =
            [..._0xee0a44]["sort"]()["join"]("|") +
            "|" +
            _0x168716["toArray"]()
              ["map"]((_0x1da23a) => Math["round"](_0x1da23a))
              ["join"](",");
        _0x5c132e["has"](_0x2cb301) ||
          (_0x5c132e["add"](_0x2cb301),
          _0x17508a["push"]({ profileIds: _0xee0a44, axes: { n: _0x168716["toArray"]() } }));
      }
    }
  for (let _0x460399 of _0x3d4e96)
    for (let _0x396225 of _0x834323 ? [0x1, -0x1] : [0x1]) {
      let _0x27ee6e = _0x460399["axis"]
          ["clone"]()
          ["setZ"](0x0)
          ["normalize"]()
          ["multiplyScalar"](_0x396225),
        _0xb164ab = _0x27ee6e["clone"]()["cross"](x)["normalize"](),
        _0x398e78 = (_0x3519f5) => ({
          member: _0x3519f5,
          u: y(_0x3519f5["corners"], _0x27ee6e),
          v: y(_0x3519f5["corners"], x),
          n: y(_0x3519f5["corners"], _0xb164ab),
        }),
        _0x343253 = _0x398e78(_0x460399),
        _0x416b42 = _0x579b14["map"](_0x398e78)["filter"](
          (_0x3a7290) =>
            j(_0x3a7290["n"], _0x343253["n"]) > 0.1 &&
            _0x3a7290["v"][0x0] < _0x343253["v"][0x0] - (_0x2af79f - 0.5) &&
            _0x3a7290["v"][0x1] >= _0x343253["v"][0x0] - 0.5,
        ),
        _0x35584e = _0x416b42["filter"](
          (_0x563673) => Math["abs"](_0x563673["u"][0x1] - _0x343253["u"][0x0]) <= 0.5,
        ),
        _0x5b3703 = _0x416b42["filter"](
          (_0x4c3e91) => Math["abs"](_0x4c3e91["u"][0x0] - _0x343253["u"][0x1]) <= 0.5,
        );
      for (let _0x17d1b0 of _0x35584e)
        for (let _0x1cffe5 of _0x5b3703) {
          if (
            _0x17d1b0["member"] === _0x1cffe5["member"] ||
            Math["abs"](_0x17d1b0["v"][0x0] - _0x1cffe5["v"][0x0]) > 0.5
          )
            continue;
          let _0x2f06fb = [
              null,
              _0x1cffe5["member"]["entity"]["id"],
              _0x460399["entity"]["id"],
              _0x17d1b0["member"]["entity"]["id"],
            ],
            _0x2bbe78 =
              "open-bottom|" +
              _0x2f06fb["filter"](Boolean)["sort"]()["join"]("|") +
              "|" +
              _0xb164ab["toArray"]()
                ["map"]((_0x5e8a90) => Math["round"](_0x5e8a90))
                ["join"](",");
          _0x5c132e["has"](_0x2bbe78) ||
            (_0x5c132e["add"](_0x2bbe78),
            _0x17508a["push"]({
              profileIds: _0x2f06fb,
              axes: { n: _0xb164ab["toArray"]() },
              bottomDatum: "post-ends",
            }));
        }
    }
  for (let _0x532cfb of _0x17508a) {
    let _0x3225f4 = I(_0x532cfb["axes"]["n"]);
    if (Math["abs"](_0x3225f4["dot"](x)) > 0.001) continue;
    let _0x5b8900 = x["clone"]()["cross"](_0x3225f4)["normalize"](),
      _0x24fd38 = x,
      _0x1d67d8 = _0x532cfb["profileIds"]["map"]((_0x4c13fb) =>
        _0x4c13fb ? _0x3bec50["get"](_0x4c13fb) : null,
      ),
      _0x560491 = _0x532cfb["bottomDatum"] === "post-ends";
    if (
      _0x1d67d8["some"]((_0x23bbee, _0x2f8fe8) => !_0x23bbee && !(_0x560491 && _0x2f8fe8 === 0x0))
    )
      continue;
    let _0x149ba0 = _0x1d67d8["filter"](
        (_0x67fc2b) => _0x67fc2b && Math["abs"](_0x67fc2b["axis"]["dot"](_0x24fd38)) > 0.999,
      ),
      _0x549843 = _0x1d67d8["filter"](
        (_0x589ac9) => _0x589ac9 && Math["abs"](_0x589ac9["axis"]["dot"](_0x5b8900)) > 0.999,
      );
    if (_0x149ba0["length"] !== 0x2 || _0x549843["length"] !== (_0x560491 ? 0x1 : 0x2)) continue;
    let _0x62ecf3 = (_0x3bfc65) => ({
        member: _0x3bfc65,
        u: y(_0x3bfc65["corners"], _0x5b8900),
        v: y(_0x3bfc65["corners"], _0x24fd38),
        n: y(_0x3bfc65["corners"], _0x3225f4),
      }),
      _0x47a082 = _0x149ba0["map"](_0x62ecf3)["sort"](
        (_0x47ba5b, _0x3e7f9b) => _0x47ba5b["u"][0x0] - _0x3e7f9b["u"][0x0],
      ),
      _0x34854a = _0x549843["map"](_0x62ecf3)["sort"](
        (_0x28e34d, _0x1c1b78) => _0x28e34d["v"][0x0] - _0x1c1b78["v"][0x0],
      ),
      [_0x462679, _0x4d7a13] = _0x47a082,
      [_0x22bb6a, _0x55bf0c] = _0x560491 ? [null, _0x34854a[0x0]] : _0x34854a,
      _0x264b45 = Math["max"](_0x462679["v"][0x0], _0x4d7a13["v"][0x0]),
      _0xd33369 = [
        _0x462679["u"][0x1],
        _0x4d7a13["u"][0x0],
        _0x560491 ? _0x264b45 : _0x22bb6a["v"][0x1],
        _0x55bf0c["v"][0x0],
      ],
      _0x2e9b6d = [
        _0x462679["u"][0x0],
        _0x4d7a13["u"][0x1],
        _0x560491 ? _0x264b45 : _0x22bb6a["v"][0x0],
        _0x55bf0c["v"][0x1],
      ];
    if (
      _0xd33369[0x1] - _0xd33369[0x0] < 0x96 ||
      _0xd33369[0x3] - _0xd33369[0x2] < _0x2af79f - 0.5 ||
      _0xd33369[0x1] - _0xd33369[0x0] > 0x2ee0 ||
      _0xd33369[0x3] - _0xd33369[0x2] > 0xbb8
    )
      continue;
    let _0x9c2132 = [_0x22bb6a, _0x4d7a13, _0x55bf0c, _0x462679],
      _0x98fa60 = _0x9c2132["filter"](Boolean),
      _0x4b385f = Math["max"](..._0x98fa60["map"]((_0x3ea8f5) => _0x3ea8f5["n"][0x0]));
    if (Math["min"](..._0x98fa60["map"]((_0x398ab7) => _0x398ab7["n"][0x1])) - _0x4b385f < 0.1)
      continue;
    let _0x472d2b = Math["max"](..._0x98fa60["map"]((_0x2f3c4d) => _0x2f3c4d["n"][0x1]));
    if (_0x834323 && I(_0x834323)["dot"](_0x3225f4) - _0x472d2b < -0.1) continue;
    let _0x31ba49 = _0xa743ca["filter"](
      (_0xcc34fb) => !_0x98fa60["some"]((_0x1165f2) => _0x1165f2["member"] === _0xcc34fb),
    )
      ["map"](_0x62ecf3)
      ["filter"](
        (_0x3e9769) =>
          j(_0x3e9769["u"], [_0xd33369[0x0], _0xd33369[0x1]]) > 0.1 &&
          j(_0x3e9769["v"], [_0xd33369[0x2], _0xd33369[0x3]]) > 0.1,
      );
    if (_0x31ba49["some"]((_0xafa479) => j(_0xafa479["n"], [_0x472d2b - 0x6, _0x472d2b]) > 0.1))
      continue;
    let _0x271e44 = {
        u: _0x5b8900["toArray"](),
        v: _0x24fd38["toArray"](),
        n: _0x3225f4["toArray"](),
      },
      _0x315749 = _0x5b8900["clone"]()
        ["multiplyScalar"](_0xd33369[0x0])
        ["addScaledVector"](_0x24fd38, _0xd33369[0x2])
        ["addScaledVector"](_0x3225f4, _0x472d2b),
      _0x14971e = new _0x406280["Quaternion"]()["setFromRotationMatrix"](
        new _0x406280["Matrix4"]()["makeBasis"](_0x5b8900, _0x24fd38, _0x3225f4),
      ),
      _0x5acbeb = {
        id:
          (_0x560491 ? "open-bottom|" : "") +
          _0x98fa60["map"]((_0x2c882f) => _0x2c882f["member"]["entity"]["id"])
            ["sort"]()
            ["join"]("|"),
        profileIds: _0x9c2132["map"]((_0x4f0714) => _0x4f0714?.["member"]["entity"]["id"] || null),
        sourceTransforms: _0x9c2132["map"]((_0x49be99) => {
          if (!_0x49be99) return null;
          let {
            position: _0x2703ce,
            quaternion: _0x121526,
            length: _0x11045f,
            scale: _0x179cee,
          } = _0x49be99["member"]["entity"];
          return {
            position: [..._0x2703ce],
            quaternion: [..._0x121526],
            length: _0x11045f,
            scale: _0x179cee ? [..._0x179cee] : void 0x0,
          };
        }),
        ...(_0x560491 ? { bottomDatum: "post-ends" } : {}),
        obstacles: _0x31ba49["map"]((_0x2e9a43) => ({
          id: _0x2e9a43["member"]["entity"]["id"],
          u: _0x2e9a43["u"],
          v: _0x2e9a43["v"],
          n: _0x2e9a43["n"],
        })),
        axes: _0x271e44,
        outer: _0x2e9b6d["map"](v),
        inner: _0xd33369["map"](v),
        plane: v(_0x472d2b),
        position: _0x315749["toArray"]()["map"](v),
        center: _0x315749["clone"]()
          ["addScaledVector"](_0x5b8900, (_0xd33369[0x1] - _0xd33369[0x0]) / 0x2)
          ["addScaledVector"](_0x24fd38, (_0xd33369[0x3] - _0xd33369[0x2]) / 0x2)
          ["toArray"]()
          ["map"](v),
        quaternion: _0x14971e["toArray"](),
        openingWidth: v(_0xd33369[0x1] - _0xd33369[0x0]),
        openingHeight: v(_0xd33369[0x3] - _0xd33369[0x2]),
        borderWidths: {
          left: v(_0x462679["u"][0x1] - _0x462679["u"][0x0]),
          right: v(_0x4d7a13["u"][0x1] - _0x4d7a13["u"][0x0]),
          top: v(_0x55bf0c["v"][0x1] - _0x55bf0c["v"][0x0]),
          bottom: _0x560491 ? 0x0 : v(_0x22bb6a["v"][0x1] - _0x22bb6a["v"][0x0]),
        },
        sharedSides: { left: !0x1, right: !0x1, top: !0x1, bottom: !0x1 },
      },
      _0x10119f = [..._0x5acbeb["inner"], ..._0x5acbeb["axes"]["n"]]["map"](v)["join"]("|"),
      _0x1ec7ee = _0x261b8c["get"](_0x10119f);
    (!_0x1ec7ee ||
      !_0x834323 ||
      I(_0x834323)["dot"](_0x3225f4) - _0x5acbeb["plane"] <
        I(_0x834323)["dot"](_0x3225f4) - _0x1ec7ee["plane"]) &&
      _0x261b8c["set"](_0x10119f, _0x5acbeb);
  }
  let _0x282f5b = [..._0x261b8c["values"]()];
  for (let _0x14c181 of _0x282f5b)
    for (let _0x274096 of _0x282f5b)
      if (!(
        _0x274096 === _0x14c181 ||
        _0x14c181["axes"]["n"]["some"](
          (_0x57b252, _0xee0246) =>
            Math["abs"](_0x57b252 - _0x274096["axes"]["n"][_0xee0246]) > 0.001,
        ) ||
        Math["abs"](_0x14c181["plane"] - _0x274096["plane"]) > 0.5
      )) {
        for (let [_0x4f812b, _0x4300fe, _0x441845] of [
          ["left", 0x3, 0x1],
          ["right", 0x1, 0x3],
          ["top", 0x2, 0x0],
          ["bottom", 0x0, 0x2],
        ])
          _0x14c181["profileIds"][_0x4300fe] &&
            _0x14c181["profileIds"][_0x4300fe] === _0x274096["profileIds"][_0x441845] &&
            (_0x14c181["sharedSides"][_0x4f812b] = !0x0);
      }
  return _0x282f5b["sort"]((_0x399c7b, _0x528586) =>
    _0x834323
      ? I(_0x399c7b["position"])["distanceTo"](I(_0x834323)) -
        I(_0x528586["position"])["distanceTo"](I(_0x834323))
      : _0x399c7b["id"]["localeCompare"](_0x528586["id"]),
  );
}
export { eo as a };
