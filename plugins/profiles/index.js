import { f, g as _0x2e0685, h as _0x30572f } from "../../dist/chunks/chunk-FDZ32DBG.js";
import "../../dist/chunks/chunk-IKMDM3HU.js";
import * as _0x4de638 from "three";
function O(_0x3bdb8d) {
  (_0x3bdb8d["registerTool"]("profile", (_0x53675b, _0x29ad4a) =>
    _0x3bdb8d["tools"]["kit"]["drawTool"](_0x53675b, { mode: "profile", ..._0x29ad4a }),
  ),
    _0x3bdb8d["registerTool"]("part", (_0x18030a, _0x2228a5) =>
      _0x3bdb8d["tools"]["kit"]["placeTool"](_0x18030a, _0x2228a5),
    ),
    _0x3bdb8d["registerCommand"]({
      id: "profile-library",
      label: "铝型材目录",
      execute: () => _0x3bdb8d["catalog"]["choose"]("PROFILE"),
    }),
    _0x3bdb8d["registerCommand"]({
      id: "component-library",
      label: "组件库",
      execute: () => _0x3bdb8d["catalog"]["choose"]("PROFILE"),
    }),
    _0x3bdb8d["registerCommand"]({
      id: "profile.roll-quarter",
      label: "截面朝向\x20+90°",
      execute: () => {
        if (_0x3bdb8d["viewport"]["app"]["input"]?.["toolId"] !== "select") return;
        let _0x28b590 = _0x3bdb8d["document"]["read"](),
          _0x203953 = new Set(_0x3bdb8d["document"]["selection"]()),
          _0x32b3eb = _0x28b590["entities"]["filter"](
            (_0x3c718e) =>
              _0x203953["has"](_0x3c718e["id"]) &&
              !_0x3c718e["locked"] &&
              !_0x3c718e["hidden"] &&
              _0x28b590["definitions"][_0x3c718e["componentId"]]?.["kind"] === "profile",
          );
        if (!_0x32b3eb["length"]) return;
        let _0x1c2efc = new Set(_0x32b3eb["map"]((_0x3e4350) => _0x3e4350["id"]));
        _0x3bdb8d["document"]["transact"]("型材截面旋转\x2090°", (_0x433f59) => {
          for (let _0x48e841 of _0x433f59["entities"]["filter"]((_0x58ee55) =>
            _0x1c2efc["has"](_0x58ee55["id"]),
          ))
            Object["assign"](
              _0x48e841,
              _0x30572f(_0x48e841, _0x433f59["definitions"][_0x48e841["componentId"]]),
            );
        });
      },
    }),
    _0x3bdb8d["registerCommand"]({
      id: "profile.orientation",
      label: "型材方向\x20/\x20截面朝向…",
      execute: async () => {
        let _0x1f4f3c = _0x3bdb8d["viewport"]["app"]["doc"]["state"],
          _0x221aa9 = _0x3bdb8d["document"]["read"](),
          _0x4e2d10 = _0x3bdb8d["document"]["selection"](),
          _0x17cbef = _0x221aa9["entities"]["filter"](
            (_0x2c3d6e) =>
              _0x4e2d10["includes"](_0x2c3d6e["id"]) &&
              _0x221aa9["definitions"][_0x2c3d6e["componentId"]]?.["kind"] === "profile" &&
              !_0x2c3d6e["locked"] &&
              !_0x2c3d6e["hidden"],
          );
        if (!_0x17cbef["length"]) throw Error("请先选择可编辑型材");
        let _0x209d59 = [
            ["x", "+X\x20红轴", [0x1, 0x0, 0x0]],
            ["-x", "-X\x20红轴", [-0x1, 0x0, 0x0]],
            ["y", "+Y\x20绿轴", [0x0, 0x1, 0x0]],
            ["-y", "-Y\x20绿轴", [0x0, -0x1, 0x0]],
            ["z", "+Z\x20蓝轴", [0x0, 0x0, 0x1]],
            ["-z", "-Z\x20蓝轴", [0x0, 0x0, -0x1]],
          ],
          _0xc6dc0b = new _0x4de638["Vector3"](0x0, 0x0, 0x1)["applyQuaternion"](
            new _0x4de638["Quaternion"](..._0x17cbef[0x0]["quaternion"]),
          ),
          _0x128a08 = f(_0xc6dc0b["toArray"]())
            ["invert"]()
            ["multiply"](new _0x4de638["Quaternion"](..._0x17cbef[0x0]["quaternion"])),
          _0x3639dd =
            (((Math["round"](
              _0x4de638["MathUtils"]["radToDeg"](
                new _0x4de638["Euler"]()["setFromQuaternion"](_0x128a08, "XYZ")["z"],
              ) / 0x5a,
            ) *
              0x5a) %
              0x168) +
              0x168) %
            0x168,
          _0xc7ab50 = await _0x3bdb8d["ui"]["form"]({
            title: "型材方向\x20/\x20截面朝向（20\x20/\x2040\x20面切换）",
            fields: [
              {
                name: "axis",
                label: "长轴方向（固定截面起点）",
                options: [
                  { value: "keep", label: "保持各自长轴方向" },
                  ..._0x209d59["map"]((_0x57207c) => ({
                    value: _0x57207c[0x0],
                    label: _0x57207c[0x1],
                  })),
                ],
                value: "keep",
              },
              {
                name: "roll",
                label: "截面朝向（90°\x20切换\x2020\x20/\x2040\x20面）",
                options: [0x0, 0x5a, 0xb4, 0x10e]["map"]((_0x22d5db) => ({
                  value: String(_0x22d5db),
                  label: _0x22d5db + "°",
                })),
                value: String(_0x3639dd),
              },
            ],
          });
        if (!_0xc7ab50) return;
        if (
          _0x3bdb8d["viewport"]["app"]["doc"]["state"] !== _0x1f4f3c ||
          JSON["stringify"](_0x3bdb8d["document"]["selection"]()) !== JSON["stringify"](_0x4e2d10)
        )
          throw Error("工程或选择已变化，请重新选择型材");
        let _0x1d4d5a = new Set(_0x17cbef["map"]((_0x2e6354) => _0x2e6354["id"])),
          _0x5497dc = Number(_0xc7ab50["roll"]);
        if (![0x0, 0x5a, 0xb4, 0x10e]["includes"](_0x5497dc))
          throw Error("截面朝向必须为\x200\x20/\x2090\x20/\x20180\x20/\x20270°");
        _0x3bdb8d["document"]["transact"]("调整型材方向与截面朝向", (_0x48f8af) => {
          for (let _0x23a4b8 of _0x48f8af["entities"]["filter"]((_0x557e99) =>
            _0x1d4d5a["has"](_0x557e99["id"]),
          )) {
            let _0xe3cbc7 = _0x209d59["find"](
                (_0x33deb9) => _0x33deb9[0x0] === _0xc7ab50["axis"],
              )?.[0x2],
              _0x381321 =
                _0xe3cbc7 ||
                new _0x4de638["Vector3"](0x0, 0x0, 0x1)
                  ["applyQuaternion"](new _0x4de638["Quaternion"](..._0x23a4b8["quaternion"]))
                  ["toArray"]();
            Object["assign"](
              _0x23a4b8,
              _0x2e0685(
                _0x23a4b8,
                _0x48f8af["definitions"][_0x23a4b8["componentId"]],
                f(_0x381321, _0x5497dc),
              ),
            );
          }
        });
      },
    }),
    _0x3bdb8d["registerContextAction"]({
      id: "profile.orientation",
      label: "型材方向\x20/\x20截面朝向（20\x20/\x2040\x20面）…",
      enabled: () => {
        let _0x3a091b = _0x3bdb8d["document"]["read"]();
        return _0x3a091b["entities"]["some"](
          (_0x53ecdd) =>
            _0x3bdb8d["document"]["selection"]()["includes"](_0x53ecdd["id"]) &&
            _0x3a091b["definitions"][_0x53ecdd["componentId"]]?.["kind"] === "profile" &&
            !_0x53ecdd["locked"] &&
            !_0x53ecdd["hidden"],
        );
      },
    }));
  for (let _0x5e9399 of [
    "ACCESSORY",
    "END_CAP",
    "CONNECTOR",
    "CORNER_PIECE",
    "SLOT_COVER",
    "FLOOR",
    "FASTENERS",
    "ALL",
  ])
    _0x3bdb8d["registerCommand"]({
      id: "library." + _0x5e9399,
      label: _0x5e9399,
      execute: () => _0x3bdb8d["catalog"]["choose"](_0x5e9399),
    });
}
export { O as activate };
