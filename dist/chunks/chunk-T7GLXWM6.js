var h = [];
function A(_0x47ab9b, _0x178de8, { remember: _0x814415 = null } = {}) {
  if (
    _0x47ab9b["localName"] === "dialog" &&
    !_0x47ab9b["matches"](":modal") &&
    !_0x47ab9b["style"]["left"] &&
    !_0x47ab9b["style"]["top"]
  ) {
    let _0x38cb30 = Math["max"](0x0, (innerWidth - _0x47ab9b["offsetWidth"]) / 0x2),
      _0x3516a6 = Math["max"](0x0, (innerHeight - _0x47ab9b["offsetHeight"]) / 0x2);
    Object["assign"](_0x47ab9b["style"], {
      position: "fixed",
      left: _0x38cb30 + "px",
      top: _0x3516a6 + "px",
      right: "auto",
      bottom: "auto",
      margin: "0",
      transform: "none",
    });
  }
  let _0x108c65 = () => {
    if (
      !_0x47ab9b["isConnected"] ||
      _0x47ab9b["hidden"] ||
      _0x47ab9b["matches"](":modal") ||
      ("open" in _0x47ab9b && !_0x47ab9b["open"]) ||
      h["at"](-0x1) === _0x47ab9b
    )
      return;
    let _0x1b41f8 = h["indexOf"](_0x47ab9b);
    (_0x1b41f8 >= 0x0 && h["splice"](_0x1b41f8, 0x1),
      h["push"](_0x47ab9b),
      h["forEach"](
        (_0x1f9441, _0x418dec) =>
          (_0x1f9441["style"]["zIndex"] = String(Math["min"](0x2328, 0x3e9 + _0x418dec))),
      ));
  };
  if (
    (_0x47ab9b["addEventListener"]("pointerdown", _0x108c65, { capture: !0x0 }),
    _0x47ab9b["addEventListener"]("focusin", _0x108c65),
    _0x108c65(),
    !_0x178de8["querySelector"](".window-actions,.bom-window-controls"))
  ) {
    let _0x2b2966 = document["createElement"]("span");
    _0x2b2966["className"] = "window-actions";
    let _0x37001b = document["createElement"]("button"),
      _0x3bbd7b = document["createElement"]("button");
    ((_0x37001b["type"] = _0x3bbd7b["type"] = "button"),
      (_0x37001b["title"] = "收起或展开"),
      (_0x3bbd7b["title"] = "最大化或还原"),
      _0x37001b["setAttribute"]("aria-label", "收起窗口"),
      _0x3bbd7b["setAttribute"]("aria-label", "最大化窗口"),
      (_0x37001b["textContent"] = "−"),
      (_0x3bbd7b["textContent"] = "□"));
    let _0x4ada39 = _0x178de8["querySelector"]("button");
    (_0x4ada39
      ? _0x2b2966["append"](_0x37001b, _0x3bbd7b, _0x4ada39)
      : _0x2b2966["append"](_0x37001b, _0x3bbd7b),
      _0x178de8["append"](_0x2b2966),
      (_0x37001b["onclick"] = () => {
        let _0x196e13 = _0x47ab9b["classList"]["toggle"]("window-collapsed");
        ((_0x37001b["textContent"] = _0x196e13 ? "+" : "−"),
          _0x37001b["setAttribute"]("aria-label", _0x196e13 ? "展开窗口" : "收起窗口"));
      }));
    let _0x337e79 = null;
    _0x3bbd7b["onclick"] = () => {
      if (_0x47ab9b["classList"]["contains"]("window-maximized"))
        (_0x47ab9b["classList"]["remove"]("window-maximized"),
          Object["assign"](_0x47ab9b["style"], _0x337e79),
          (_0x337e79 = null));
      else {
        let _0x558ab8 = _0x47ab9b["getBoundingClientRect"]();
        ((_0x337e79 = {
          position: "fixed",
          left: _0x558ab8["left"] + "px",
          top: _0x558ab8["top"] + "px",
          right: "auto",
          bottom: "auto",
          width: _0x558ab8["width"] + "px",
          height: _0x558ab8["height"] + "px",
          margin: "0",
          transform: "none",
        }),
          _0x47ab9b["classList"]["remove"]("window-collapsed"),
          (_0x37001b["textContent"] = "−"),
          _0x37001b["setAttribute"]("aria-label", "收起窗口"),
          _0x47ab9b["classList"]["add"]("window-maximized"),
          Object["assign"](_0x47ab9b["style"], {
            left: "8px",
            top: "8px",
            right: "auto",
            bottom: "auto",
            width: "calc(100vw\x20-\x2016px)",
            height: "calc(100vh\x20-\x2016px)",
            margin: "0",
            transform: "none",
          }));
      }
      ((_0x3bbd7b["textContent"] = _0x337e79 ? "❐" : "□"),
        _0x3bbd7b["setAttribute"]("aria-label", _0x337e79 ? "还原窗口" : "最大化窗口"));
    };
  }
  let _0x229e8c = _0x814415?.["position"],
    _0x240eb5 = _0x814415?.["size"],
    _0x29e740 = () => ({
      left: Math["max"](0x0, innerWidth - _0x47ab9b["offsetWidth"]),
      top: Math["max"](0x0, innerHeight - _0x47ab9b["offsetHeight"]),
    }),
    _0x3a7216 = () => {
      if (_0x47ab9b["hidden"] || !_0x47ab9b["isConnected"]) return;
      let _0x86f27a = _0x47ab9b["getBoundingClientRect"](),
        _0x4508f6 = _0x29e740(),
        _0xbca70f = Math["max"](0x0, Math["min"](_0x86f27a["left"], _0x4508f6["left"])),
        _0x518102 = Math["max"](0x0, Math["min"](_0x86f27a["top"], _0x4508f6["top"]));
      (_0xbca70f !== _0x86f27a["left"] || _0x518102 !== _0x86f27a["top"]) &&
        ((_0x47ab9b["style"]["left"] = _0xbca70f + "px"),
        (_0x47ab9b["style"]["top"] = _0x518102 + "px"),
        _0x814415 && (_0x814415["position"] = { left: _0xbca70f, top: _0x518102 }));
    };
  (_0x240eb5 &&
    ((_0x47ab9b["style"]["width"] = Math["min"](_0x240eb5["width"], innerWidth - 0x10) + "px"),
    (_0x47ab9b["style"]["height"] = Math["min"](_0x240eb5["height"], innerHeight - 0x10) + "px")),
    _0x229e8c &&
      ((_0x47ab9b["style"]["position"] = "fixed"),
      (_0x47ab9b["style"]["right"] = "auto"),
      (_0x47ab9b["style"]["bottom"] = "auto"),
      (_0x47ab9b["style"]["left"] = _0x229e8c["left"] + "px"),
      (_0x47ab9b["style"]["top"] = _0x229e8c["top"] + "px"),
      (_0x47ab9b["style"]["margin"] = "0"),
      (_0x47ab9b["style"]["transform"] = "none"),
      queueMicrotask(_0x3a7216)));
  let _0x3ddefa = null,
    _0x45e5b1 = () => {
      if (!_0x3ddefa) return;
      let _0x3d627c = _0x3ddefa["pointerId"];
      ((_0x3ddefa = null),
        _0x178de8["hasPointerCapture"](_0x3d627c) && _0x178de8["releasePointerCapture"](_0x3d627c),
        document["body"]["classList"]["remove"]("floating-dragging"));
    },
    _0x57e6f3 = (_0x244bef) => {
      if (
        _0x244bef["button"] !== 0x0 ||
        _0x47ab9b["classList"]["contains"]("window-maximized") ||
        _0x244bef["target"]["closest"]("button,input,select,a,textarea,[contenteditable]")
      )
        return;
      let _0x54409c = _0x47ab9b["getBoundingClientRect"]();
      ((_0x3ddefa = {
        x: _0x244bef["clientX"],
        y: _0x244bef["clientY"],
        left: _0x54409c["left"],
        top: _0x54409c["top"],
        pointerId: _0x244bef["pointerId"],
      }),
        (_0x47ab9b["style"]["position"] = "fixed"),
        (_0x47ab9b["style"]["right"] = "auto"),
        (_0x47ab9b["style"]["bottom"] = "auto"),
        (_0x47ab9b["style"]["left"] = _0x54409c["left"] + "px"),
        (_0x47ab9b["style"]["top"] = _0x54409c["top"] + "px"),
        (_0x47ab9b["style"]["margin"] = "0"),
        (_0x47ab9b["style"]["transform"] = "none"),
        _0x178de8["setPointerCapture"](_0x244bef["pointerId"]),
        document["body"]["classList"]["add"]("floating-dragging"),
        _0x244bef["preventDefault"](),
        _0x244bef["stopPropagation"]());
    },
    _0x2b5256 = (_0x6c3455) => {
      if (!_0x3ddefa) return;
      let _0x29def1 = _0x29e740();
      ((_0x47ab9b["style"]["left"] =
        Math["max"](
          0x0,
          Math["min"](_0x3ddefa["left"] + _0x6c3455["clientX"] - _0x3ddefa["x"], _0x29def1["left"]),
        ) + "px"),
        (_0x47ab9b["style"]["top"] =
          Math["max"](
            0x0,
            Math["min"](_0x3ddefa["top"] + _0x6c3455["clientY"] - _0x3ddefa["y"], _0x29def1["top"]),
          ) + "px"),
        _0x814415 &&
          (_0x814415["position"] = {
            left: parseFloat(_0x47ab9b["style"]["left"]),
            top: parseFloat(_0x47ab9b["style"]["top"]),
          }),
        _0x6c3455["preventDefault"]());
    };
  (_0x178de8["addEventListener"]("pointerdown", _0x57e6f3),
    _0x178de8["addEventListener"]("pointermove", _0x2b5256),
    _0x178de8["addEventListener"]("pointerup", _0x45e5b1),
    _0x178de8["addEventListener"]("pointercancel", _0x45e5b1),
    _0x178de8["addEventListener"]("lostpointercapture", _0x45e5b1));
  let _0x3b01a9 = ["n", "ne", "e", "se", "s", "sw", "w", "nw"]["map"]((_0x291087) => {
      let _0x27c3da = document["createElement"]("span");
      ((_0x27c3da["className"] = "window-resize\x20window-resize-" + _0x291087),
        (_0x27c3da["dataset"]["direction"] = _0x291087),
        _0x27c3da["setAttribute"]("aria-hidden", "true"),
        _0x47ab9b["append"](_0x27c3da));
      let _0x1c5216 = null,
        _0x498961 = (_0xcf9d3e) => {
          if (
            _0xcf9d3e["button"] !== 0x0 ||
            _0x47ab9b["classList"]["contains"]("window-maximized") ||
            _0x47ab9b["classList"]["contains"]("window-collapsed")
          )
            return;
          let _0x178d32 = _0x47ab9b["getBoundingClientRect"]();
          ((_0x1c5216 = {
            x: _0xcf9d3e["clientX"],
            y: _0xcf9d3e["clientY"],
            left: _0x178d32["left"],
            top: _0x178d32["top"],
            width: _0x178d32["width"],
            height: _0x178d32["height"],
          }),
            _0x27c3da["setPointerCapture"](_0xcf9d3e["pointerId"]),
            _0xcf9d3e["preventDefault"]());
        },
        _0x374884 = (_0x4c476c) => {
          if (!_0x1c5216) return;
          let _0x5286ec = _0x4c476c["clientX"] - _0x1c5216["x"],
            _0x8b4243 = _0x4c476c["clientY"] - _0x1c5216["y"],
            _0x44c43f = _0x291087,
            _0x47ec8f = Math["min"](0x118, innerWidth - 0x10),
            _0x7cf255 = Math["min"](0x5a, innerHeight - 0x10),
            _0x129dbf = _0x1c5216["left"],
            _0x2131cc = _0x1c5216["top"],
            _0xd05ac2 = _0x1c5216["width"],
            _0x38daff = _0x1c5216["height"];
          (_0x44c43f["includes"]("w") &&
            ((_0x129dbf = Math["max"](
              0x0,
              Math["min"](
                _0x1c5216["left"] + _0x5286ec,
                _0x1c5216["left"] + _0x1c5216["width"] - _0x47ec8f,
              ),
            )),
            (_0xd05ac2 = _0x1c5216["width"] + _0x1c5216["left"] - _0x129dbf)),
            _0x44c43f["includes"]("e") &&
              (_0xd05ac2 = Math["max"](
                _0x47ec8f,
                Math["min"](_0x1c5216["width"] + _0x5286ec, innerWidth - _0x129dbf),
              )),
            _0x44c43f["includes"]("n") &&
              ((_0x2131cc = Math["max"](
                0x0,
                Math["min"](
                  _0x1c5216["top"] + _0x8b4243,
                  _0x1c5216["top"] + _0x1c5216["height"] - _0x7cf255,
                ),
              )),
              (_0x38daff = _0x1c5216["height"] + _0x1c5216["top"] - _0x2131cc)),
            _0x44c43f["includes"]("s") &&
              (_0x38daff = Math["max"](
                _0x7cf255,
                Math["min"](_0x1c5216["height"] + _0x8b4243, innerHeight - _0x2131cc),
              )),
            Object["assign"](_0x47ab9b["style"], {
              position: "fixed",
              left: _0x129dbf + "px",
              top: _0x2131cc + "px",
              right: "auto",
              bottom: "auto",
              width: _0xd05ac2 + "px",
              height: _0x38daff + "px",
              margin: "0",
              transform: "none",
            }),
            _0x814415 &&
              ((_0x814415["position"] = { left: _0x129dbf, top: _0x2131cc }),
              (_0x814415["size"] = { width: _0xd05ac2, height: _0x38daff })),
            _0x4c476c["preventDefault"]());
        },
        _0x3993f3 = () => {
          _0x1c5216 = null;
        };
      return (
        _0x27c3da["addEventListener"]("pointerdown", _0x498961),
        _0x27c3da["addEventListener"]("pointermove", _0x374884),
        _0x27c3da["addEventListener"]("pointerup", _0x3993f3),
        _0x27c3da["addEventListener"]("pointercancel", _0x3993f3),
        _0x27c3da
      );
    }),
    _0x5219d1 = new ResizeObserver(_0x3a7216);
  return (
    _0x5219d1["observe"](_0x47ab9b),
    addEventListener("blur", _0x45e5b1),
    addEventListener("resize", _0x3a7216),
    () => {
      (_0x45e5b1(),
        _0x5219d1["disconnect"](),
        _0x3b01a9["forEach"]((_0x4e2f0b) => _0x4e2f0b["remove"]()));
      let _0x42977b = h["indexOf"](_0x47ab9b);
      (_0x42977b >= 0x0 && h["splice"](_0x42977b, 0x1),
        _0x47ab9b["removeEventListener"]("pointerdown", _0x108c65, { capture: !0x0 }),
        _0x47ab9b["removeEventListener"]("focusin", _0x108c65),
        _0x178de8["removeEventListener"]("pointerdown", _0x57e6f3),
        _0x178de8["removeEventListener"]("pointermove", _0x2b5256),
        _0x178de8["removeEventListener"]("pointerup", _0x45e5b1),
        _0x178de8["removeEventListener"]("pointercancel", _0x45e5b1),
        _0x178de8["removeEventListener"]("lostpointercapture", _0x45e5b1),
        removeEventListener("blur", _0x45e5b1),
        removeEventListener("resize", _0x3a7216));
    }
  );
}
export { A as a };
