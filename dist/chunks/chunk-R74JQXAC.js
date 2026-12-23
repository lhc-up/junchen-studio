import { j } from "./chunk-MDXOG4FA.js";
import {
  ab as _0x30fcaa,
  db as _0x379b80,
  eb as _0x55ef27,
  ma as _0xe485d3,
  na as _0x56f9d2,
  oa as _0x664000,
  qa as _0xe53528,
} from "./chunk-WOMNMX6Q.js";
import * as _0x334992 from "three";
var g = (_0x2fa832) => new _0x334992["Vector3"](..._0x2fa832),
  Z = (_0x45e8e4, _0x115a02) =>
    _0x115a02["purpose"] === "machining-plan" &&
    _0x45e8e4["entities"]["some"](
      (_0x2ff0a8) => _0x2ff0a8["id"] === _0x115a02["srcEntityId"] && !_0x2ff0a8["hidden"],
    ) &&
    _0x45e8e4["entities"]["some"](
      (_0x286c4f) => _0x286c4f["id"] === _0x115a02["dstEntityId"] && !_0x286c4f["hidden"],
    ) &&
    !_0x115a02["connectorEntityIds"]?.["length"];
function rn(_0x564acd) {
  let _0x11f7a6 = new Map();
  for (let _0x15fbd0 of _0x564acd["connections"] || [])
    if (Z(_0x564acd, _0x15fbd0))
      for (let _0x2ee39e of _0x15fbd0["specifiedHardware"] || []) {
        if (
          !["screw", "clip"]["includes"](_0x2ee39e["role"]) ||
          !Number["isInteger"](_0x2ee39e["quantity"]) ||
          _0x2ee39e["quantity"] <= 0x0
        )
          continue;
        let _0x4c4de2 = [
          _0x2ee39e["role"],
          _0x2ee39e["standard"],
          _0x2ee39e["thread"],
          _0x2ee39e["lengthMm"],
          _0x2ee39e["sku"],
        ]["join"]("|");
        (_0x11f7a6["has"](_0x4c4de2) ||
          _0x11f7a6["set"](_0x4c4de2, {
            role: _0x2ee39e["role"],
            standard: _0x2ee39e["standard"] || "",
            thread: _0x2ee39e["thread"] || "",
            lengthMm: _0x2ee39e["lengthMm"] || null,
            sku: _0x2ee39e["sku"] || "",
            quantity: 0x0,
          }),
          (_0x11f7a6["get"](_0x4c4de2)["quantity"] += _0x2ee39e["quantity"]));
      }
  return [..._0x11f7a6["values"]()];
}
async function dn(_0x8e0628, _0x52b98f, _0x36e917) {
  let _0x1b4c15 = _0x8e0628["connections"]["slice"](),
    _0x3237d1 = new Map(_0x1b4c15["map"]((_0x126df8, _0x589ab8) => [_0x126df8["id"], _0x589ab8])),
    _0x5ae3ab = {
      ..._0x8e0628,
      connections: _0x1b4c15,
      entities: _0x8e0628["entities"]["map"]((_0x18f45a) =>
        _0x18f45a["hidden"] ? { ..._0x18f45a, hidden: !0x1 } : _0x18f45a,
      ),
    },
    _0x579eb9 = 0x0;
  for (let _0x2461ee of _0x8e0628["assemblyNodes"]) {
    if (_0x2461ee["kind"] !== "opposed-stud") continue;
    let _0x1ea34a = _0x3237d1["get"](_0x2461ee["primaryConnectionId"]),
      _0x2b4da7 = _0x1b4c15[_0x1ea34a],
      _0x212175 = _0x2b4da7?.["specifiedHardware"]?.[0x0];
    if (
      _0x2b4da7?.["specification"]?.["series"] !== "2020" ||
      _0x212175?.["thread"] !== "M6" ||
      _0x212175["lengthMm"] !== 0x32 ||
      _0x212175["sku"] ||
      _0x212175["catalogId"] ||
      _0x55ef27(_0x5ae3ab, _0x2b4da7, _0x52b98f)["state"] !== "valid"
    )
      continue;
    _0x1b4c15[_0x1ea34a] = {
      ..._0x2b4da7,
      specifiedHardware: [{ ..._0x212175, lengthMm: _0x30fcaa("2020") }],
    };
    let _0x3dff35 = await en(_0x5ae3ab, _0x52b98f, _0x36e917);
    _0x3dff35["instances"]["some"](
      (_0x28fa8a) => _0x28fa8a["id"] === "planned:" + _0x2461ee["id"] + ":stud",
    ) && j(_0x5ae3ab, _0x2461ee, _0x52b98f, _0x3dff35)["state"] === "valid"
      ? _0x579eb9++
      : (_0x1b4c15[_0x1ea34a] = _0x2b4da7);
  }
  return (_0x579eb9 && (_0x8e0628["connections"] = _0x1b4c15), _0x579eb9);
}
function nn(_0x53269a, _0x2351ce, _0x4f609c) {
  let _0x3dc8c8 = (_0x2c7029, _0x1139f7) =>
    _0x1139f7?.["standard"]?.["replace"](/\s+/g, "\x20")["trim"]() === _0x53269a["standard"] &&
    _0x1139f7["size_code"] === _0x53269a["thread"] &&
    _0x1139f7["length"] === _0x53269a["lengthMm"] &&
    _0x4f609c?.["items"]?.["some"](
      (_0x4d0b56) =>
        _0x4d0b56["sku"] === _0x2c7029 &&
        _0x4d0b56["mesh"] &&
        _0x4d0b56["category"] === "FSNR_SCREW",
    );
  if (
    _0x53269a["catalogId"] &&
    _0x3dc8c8(_0x53269a["sku"], _0x2351ce?.["fasteners"]?.[_0x53269a["sku"]]) &&
    _0x4f609c["items"]["some"](
      (_0x13924f) =>
        _0x13924f["id"] === _0x53269a["catalogId"] && _0x13924f["sku"] === _0x53269a["sku"],
    )
  )
    return _0x53269a["catalogId"];
  let _0x3997b6 = Object["entries"](_0x2351ce?.["fasteners"] || {})["find"](
    ([_0x402e50, _0x20f6ab]) => _0x3dc8c8(_0x402e50, _0x20f6ab),
  )?.[0x0];
  return (
    _0x4f609c?.["items"]?.["find"](
      (_0x200a15) =>
        _0x200a15["sku"] === _0x3997b6 &&
        _0x200a15["mesh"] &&
        _0x200a15["category"] === "FSNR_SCREW",
    )?.["id"] || null
  );
}
async function en(_0x14280e, _0x32dcf1, _0x33e5c9) {
  let _0x2757e7 = [],
    _0x5c6552 = {},
    _0x387535 = [],
    _0x587804 = new Map(_0x14280e["entities"]["map"]((_0x39331f) => [_0x39331f["id"], _0x39331f]));
  for (let _0x3ff894 of _0x14280e["connections"] || []) {
    if (_0x3ff894["purpose"] !== "machining-plan") continue;
    if (_0x3ff894["kind"] === "opposed-stud") {
      let _0x15d860 = (_0x14280e["assemblyNodes"] || [])["find"](
        (_0x161f1d) => _0x161f1d["id"] === _0x3ff894["assemblyNodeId"],
      );
      if (_0x15d860?.["primaryConnectionId"] !== _0x3ff894["id"]) continue;
      let _0x18629d = _0x15d860["memberConnectionIds"]["map"]((_0x4f6b98) =>
          (_0x14280e["connections"] || [])["find"]((_0x4fbdbb) => _0x4fbdbb["id"] === _0x4f6b98),
        ),
        _0x43b83f = _0x55ef27(_0x14280e, _0x3ff894, _0x32dcf1);
      if (_0x43b83f["state"] !== "valid") {
        _0x387535["push"]({ recordId: _0x3ff894["id"], reason: _0x43b83f["reason"] });
        continue;
      }
      if (_0x15d860["profileIds"]["some"]((_0x119f96) => _0x587804["get"](_0x119f96)?.["hidden"]))
        continue;
      let _0x3a4934 = _0x18629d["map"]((_0xf2899f) => {
          let _0x2af2ca = _0x587804["get"](_0xf2899f["srcEntityId"]),
            _0x5f56e5 = new _0x334992["Quaternion"](..._0x2af2ca["quaternion"]),
            _0x3efff7 = _0xf2899f["srcAnchor"]["localPoint"];
          return g([
            _0x3efff7[0x0],
            _0x3efff7[0x1],
            (_0xf2899f["srcAnchor"]["end"] ? _0x2af2ca["length"] : 0x0) + _0x3efff7[0x2],
          ])
            ["applyQuaternion"](_0x5f56e5)
            ["add"](g(_0x2af2ca["position"]));
        }),
        _0x15279c = _0x3ff894["specifiedHardware"][0x0],
        _0x1d5821 = _0x15279c["lengthMm"],
        _0x3da483 = _0x3a4934[0x1]["clone"]()["sub"](_0x3a4934[0x0])["normalize"]();
      if (!Number["isFinite"](_0x3da483["x"])) {
        _0x387535["push"]({ recordId: _0x3ff894["id"], reason: "全牙螺杆共轴位置无效" });
        continue;
      }
      let _0x4f22ab = _0x56f9d2(_0x15279c["thread"], _0x1d5821),
        _0x5af59a = _0x3a4934[0x0]["clone"]()["add"](_0x3a4934[0x1])["multiplyScalar"](0.5),
        _0xea325a = new _0x334992["Quaternion"]()["setFromUnitVectors"](
          new _0x334992["Vector3"](0x0, 0x0, 0x1),
          _0x3da483,
        );
      ((_0x5c6552[_0x4f22ab["id"]] = _0x4f22ab),
        _0x2757e7["push"]({
          id: "planned:" + _0x15d860["id"] + ":stud",
          type: "component",
          componentId: _0x4f22ab["id"],
          position: _0x5af59a["addScaledVector"](_0x3da483, -_0x1d5821 / 0x2)["toArray"](),
          quaternion: _0xea325a["toArray"](),
          connectionId: _0x3ff894["id"],
          assemblyNodeId: _0x15d860["id"],
          role: "stud",
          illustrative: !0x1,
          hidden: !0x1,
        }));
      continue;
    }
    let _0x7157fb = _0x587804["get"](_0x3ff894["srcEntityId"]),
      _0x1d507a = _0x587804["get"](_0x3ff894["dstEntityId"]);
    if (
      !_0x7157fb ||
      !_0x1d507a ||
      !_0x14280e["definitions"][_0x7157fb["componentId"]] ||
      !_0x14280e["definitions"][_0x1d507a["componentId"]]
    ) {
      _0x387535["push"]({ recordId: _0x3ff894["id"], reason: "加工配套型材引用缺失" });
      continue;
    }
    if (_0x7157fb["hidden"] || _0x1d507a["hidden"] || _0x3ff894["connectorEntityIds"]?.["length"])
      continue;
    let _0x33ea43 = _0x379b80(_0x14280e, _0x3ff894, _0x32dcf1);
    if (_0x33ea43["state"] !== "valid") {
      _0x387535["push"]({ recordId: _0x3ff894["id"], reason: _0x33ea43["reason"] });
      continue;
    }
    let _0xa2ca54 = _0x3ff894["machining"]?.["find"](
        (_0x4b0bf2) => _0x4b0bf2["geometryEffect"] === "cut",
      ),
      _0x31f74a = _0x3ff894["specifiedHardware"]?.["find"](
        (_0x1343d8) => _0x1343d8["role"] === "screw",
      );
    if (
      !_0xa2ca54 ||
      !_0x31f74a ||
      !["DIN\x20912", "ISO\x207380-1"]["includes"](_0x31f74a["standard"]) ||
      !["M6", "M8"]["includes"](_0x31f74a["thread"]) ||
      !Number["isFinite"](_0x31f74a["lengthMm"])
    ) {
      _0x387535["push"]({ recordId: _0x3ff894["id"], reason: "加工配套螺钉规格或定位孔缺失" });
      continue;
    }
    let _0x3766df = new _0x334992["Quaternion"](..._0x7157fb["quaternion"]),
      _0x318938 = new _0x334992["Quaternion"](..._0x1d507a["quaternion"]),
      _0x3cac95 = g([
        _0x3ff894["srcAnchor"]["localPoint"][0x0],
        _0x3ff894["srcAnchor"]["localPoint"][0x1],
        (_0x3ff894["srcAnchor"]["end"] ? _0x7157fb["length"] : 0x0) +
          _0x3ff894["srcAnchor"]["localPoint"][0x2],
      ])
        ["applyQuaternion"](_0x3766df)
        ["add"](g(_0x7157fb["position"])),
      _0x465b75 = new _0x334992["Vector3"](0x0, 0x0, _0x3ff894["srcAnchor"]["end"] ? -0x1 : 0x1)[
        "applyQuaternion"
      ](_0x3766df),
      _0x153dbb = new _0x334992["Quaternion"]()["setFromUnitVectors"](
        new _0x334992["Vector3"](0x0, 0x0, 0x1),
        _0x465b75,
      ),
      _0x317df7,
      _0x2255cc = nn(_0x31f74a, _0x32dcf1, _0x33e5c9);
    if (_0x2255cc)
      try {
        let _0xe1d95a = await _0x33e5c9["load"](_0x2255cc);
        if (
          Math["abs"](_0xe1d95a["bounds"]["max"][0x2] - _0x31f74a["lengthMm"]) > 0.05 ||
          _0xe1d95a["bounds"]["min"][0x2] >= 0x0
        )
          throw Error("目录螺钉头下基准与长度不符");
        _0x317df7 = _0xe1d95a;
      } catch (_0x3c6b7b) {
        _0x387535["push"]({
          recordId: _0x3ff894["id"],
          reason: "目录螺钉网格不可用，改用标准参数模型：" + _0x3c6b7b["message"],
        });
      }
    (_0x317df7 ||
      (_0x317df7 = _0xe53528(_0x31f74a["standard"], _0x31f74a["thread"], _0x31f74a["lengthMm"])),
      (_0x5c6552[_0x317df7["id"]] = _0x317df7));
    let _0x570418 =
        _0x3ff894["kind"] === "counterbore-tap"
          ? g(_0xa2ca54["localOrigin"])
              ["addScaledVector"](
                g(_0xa2ca54["localAxis"]),
                _0xa2ca54["parameters"]?.["secondDepth"] || 0x0,
              )
              ["applyQuaternion"](_0x318938)
              ["add"](g(_0x1d507a["position"]))
          : _0x3cac95,
      _0x3351f6 =
        _0x3ff894["kind"] === "counterbore-tap"
          ? new _0x334992["Quaternion"]()["setFromUnitVectors"](
              new _0x334992["Vector3"](0x0, 0x0, 0x1),
              g(_0xa2ca54["localAxis"])["applyQuaternion"](_0x318938),
            )
          : _0x153dbb;
    if (
      (_0x2757e7["push"]({
        id: "planned:" + _0x3ff894["id"] + ":screw",
        type: "component",
        componentId: _0x317df7["id"],
        position: _0x570418["toArray"](),
        quaternion: _0x3351f6["toArray"](),
        connectionId: _0x3ff894["id"],
        role: "screw",
        illustrative: _0x3ff894["kind"] === "spring-clip",
        hidden: !0x1,
      }),
      _0x3ff894["kind"] !== "spring-clip")
    )
      continue;
    let _0x3a731b = _0x3ff894["specifiedHardware"]["find"](
        (_0x3254b9) => _0x3254b9["role"] === "clip",
      ),
      _0x58e9ae = Object["keys"](_0xe485d3)["find"](
        (_0x3ba9fc) => _0xe485d3[_0x3ba9fc]["springSku"] === _0x3a731b?.["sku"],
      );
    if (!_0x58e9ae) {
      _0x387535["push"]({ recordId: _0x3ff894["id"], reason: "弹性扣件规格缺失" });
      continue;
    }
    let _0x9fb82b = _0x664000(_0x58e9ae),
      _0x4db640 = new _0x334992["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](_0x318938),
      _0x1192c1 = _0x465b75,
      _0x101674 = _0x1192c1["clone"]()["cross"](_0x4db640)["normalize"]();
    _0x4db640["copy"](_0x101674)["cross"](_0x1192c1)["normalize"]();
    let _0x5e173f = new _0x334992["Quaternion"]()["setFromRotationMatrix"](
      new _0x334992["Matrix4"]()["makeBasis"](_0x4db640, _0x101674, _0x1192c1),
    );
    ((_0x5c6552[_0x9fb82b["id"]] = _0x9fb82b),
      _0x2757e7["push"]({
        id: "planned:" + _0x3ff894["id"] + ":clip",
        type: "component",
        componentId: _0x9fb82b["id"],
        position: _0x3cac95["toArray"](),
        quaternion: _0x5e173f["toArray"](),
        connectionId: _0x3ff894["id"],
        role: "clip",
        illustrative: !0x0,
        hidden: !0x1,
      }));
  }
  return { instances: _0x2757e7, definitions: _0x5c6552, issues: _0x387535 };
}
export { rn as a, dn as b, en as c };
