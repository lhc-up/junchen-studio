// 模块：dialog-utils
// 职责：原生 dialog 弹窗兼容与焦点管理工具
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var value1 = [];
function export_a(arg1, arg2, { remember: arg3 = null } = {}) {
  if (
    arg1.localName === "dialog" &&
    !arg1.matches(":modal") &&
    !arg1.style.left &&
    !arg1.style.top
  ) {
    let local6 = Math.max(0, (innerWidth - arg1.offsetWidth) / 2),
      local7 = Math.max(0, (innerHeight - arg1.offsetHeight) / 2);
    Object.assign(arg1.style, {
      position: "fixed",
      left: local6 + "px",
      top: local7 + "px",
      right: "auto",
      bottom: "auto",
      margin: "0",
      transform: "none",
    });
  }
  let fn1 = () => {
    if (
      !arg1.isConnected ||
      arg1.hidden ||
      arg1.matches(":modal") ||
      ("open" in arg1 && !arg1.open) ||
      value1.at(-1) === arg1
    )
      return;
    let local8 = value1.indexOf(arg1);
    (local8 >= 0 && value1.splice(local8, 1),
      value1.push(arg1),
      value1.forEach(
        (arg4, arg5) =>
          (arg4.style.zIndex = String(Math.min(9000, 1001 + arg5))),
      ));
  };
  if (
    (arg1.addEventListener("pointerdown", fn1, {
      capture: true,
    }),
    arg1.addEventListener("focusin", fn1),
    fn1(),
    !arg2.querySelector(".window-actions,.bom-window-controls"))
  ) {
    let local9 = document.createElement("span");
    local9.className = "window-actions";
    let local10 = document.createElement("button"),
      local11 = document.createElement("button");
    ((local10.type = local11.type = "button"),
      (local10.title = "收起或展开"),
      (local11.title = "最大化或还原"),
      local10.setAttribute("aria-label", "收起窗口"),
      local11.setAttribute("aria-label", "最大化窗口"),
      (local10.textContent = "−"),
      (local11.textContent = "□"));
    let local12 = arg2.querySelector("button");
    (local12
      ? local9.append(local10, local11, local12)
      : local9.append(local10, local11),
      arg2.append(local9),
      (local10.onclick = () => {
        let local14 = arg1.classList.toggle("window-collapsed");
        ((local10.textContent = local14 ? "+" : "−"),
          local10.setAttribute(
            "aria-label",
            local14 ? "展开窗口" : "收起窗口",
          ));
      }));
    let local13 = null;
    local11.onclick = () => {
      if (arg1.classList.contains("window-maximized"))
        (arg1.classList.remove("window-maximized"),
          Object.assign(arg1.style, local13),
          (local13 = null));
      else {
        let local15 = arg1.getBoundingClientRect();
        ((local13 = {
          position: "fixed",
          left: local15.left + "px",
          top: local15.top + "px",
          right: "auto",
          bottom: "auto",
          width: local15.width + "px",
          height: local15.height + "px",
          margin: "0",
          transform: "none",
        }),
          arg1.classList.remove("window-collapsed"),
          (local10.textContent = "−"),
          local10.setAttribute("aria-label", "收起窗口"),
          arg1.classList.add("window-maximized"),
          Object.assign(arg1.style, {
            left: "8px",
            top: "8px",
            right: "auto",
            bottom: "auto",
            width: "calc(100vw - 16px)",
            height: "calc(100vh - 16px)",
            margin: "0",
            transform: "none",
          }));
      }
      ((local11.textContent = local13 ? "❐" : "□"),
        local11.setAttribute(
          "aria-label",
          local13 ? "还原窗口" : "最大化窗口",
        ));
    };
  }
  let local1 = arg3?.position,
    local2 = arg3?.size,
    fn2 = () => ({
      left: Math.max(0, innerWidth - arg1.offsetWidth),
      top: Math.max(0, innerHeight - arg1.offsetHeight),
    }),
    fn3 = () => {
      if (arg1.hidden || !arg1.isConnected) return;
      let local16 = arg1.getBoundingClientRect(),
        local17 = fn2(),
        local18 = Math.max(0, Math.min(local16.left, local17.left)),
        local19 = Math.max(0, Math.min(local16.top, local17.top));
      (local18 !== local16.left || local19 !== local16.top) &&
        ((arg1.style.left = local18 + "px"),
        (arg1.style.top = local19 + "px"),
        arg3 &&
          (arg3.position = {
            left: local18,
            top: local19,
          }));
    };
  (local2 &&
    ((arg1.style.width = Math.min(local2.width, innerWidth - 16) + "px"),
    (arg1.style.height = Math.min(local2.height, innerHeight - 16) + "px")),
    local1 &&
      ((arg1.style.position = "fixed"),
      (arg1.style.right = "auto"),
      (arg1.style.bottom = "auto"),
      (arg1.style.left = local1.left + "px"),
      (arg1.style.top = local1.top + "px"),
      (arg1.style.margin = "0"),
      (arg1.style.transform = "none"),
      queueMicrotask(fn3)));
  let local3 = null,
    fn4 = () => {
      if (!local3) return;
      let local20 = local3.pointerId;
      ((local3 = null),
        arg2.hasPointerCapture(local20) && arg2.releasePointerCapture(local20),
        document.body.classList.remove("floating-dragging"));
    },
    fn5 = (arg6) => {
      if (
        arg6.button !== 0 ||
        arg1.classList.contains("window-maximized") ||
        arg6.target.closest("button,input,select,a,textarea,[contenteditable]")
      )
        return;
      let local21 = arg1.getBoundingClientRect();
      ((local3 = {
        x: arg6.clientX,
        y: arg6.clientY,
        left: local21.left,
        top: local21.top,
        pointerId: arg6.pointerId,
      }),
        (arg1.style.position = "fixed"),
        (arg1.style.right = "auto"),
        (arg1.style.bottom = "auto"),
        (arg1.style.left = local21.left + "px"),
        (arg1.style.top = local21.top + "px"),
        (arg1.style.margin = "0"),
        (arg1.style.transform = "none"),
        arg2.setPointerCapture(arg6.pointerId),
        document.body.classList.add("floating-dragging"),
        arg6.preventDefault(),
        arg6.stopPropagation());
    },
    fn6 = (arg7) => {
      if (!local3) return;
      let local22 = fn2();
      ((arg1.style.left =
        Math.max(
          0,
          Math.min(local3.left + arg7.clientX - local3.x, local22.left),
        ) + "px"),
        (arg1.style.top =
          Math.max(
            0,
            Math.min(local3.top + arg7.clientY - local3.y, local22.top),
          ) + "px"),
        arg3 &&
          (arg3.position = {
            left: parseFloat(arg1.style.left),
            top: parseFloat(arg1.style.top),
          }),
        arg7.preventDefault());
    };
  (arg2.addEventListener("pointerdown", fn5),
    arg2.addEventListener("pointermove", fn6),
    arg2.addEventListener("pointerup", fn4),
    arg2.addEventListener("pointercancel", fn4),
    arg2.addEventListener("lostpointercapture", fn4));
  let local4 = ["n", "ne", "e", "se", "s", "sw", "w", "nw"].map((arg8) => {
      let local23 = document.createElement("span");
      ((local23.className = "window-resize window-resize-" + arg8),
        (local23.dataset.direction = arg8),
        local23.setAttribute("aria-hidden", "true"),
        arg1.append(local23));
      let local24 = null,
        fn7 = (arg9) => {
          if (
            arg9.button !== 0 ||
            arg1.classList.contains("window-maximized") ||
            arg1.classList.contains("window-collapsed")
          )
            return;
          let local25 = arg1.getBoundingClientRect();
          ((local24 = {
            x: arg9.clientX,
            y: arg9.clientY,
            left: local25.left,
            top: local25.top,
            width: local25.width,
            height: local25.height,
          }),
            local23.setPointerCapture(arg9.pointerId),
            arg9.preventDefault());
        },
        fn8 = (arg10) => {
          if (!local24) return;
          let local26 = arg10.clientX - local24.x,
            local27 = arg10.clientY - local24.y,
            local28 = arg8,
            local29 = Math.min(280, innerWidth - 16),
            local30 = Math.min(90, innerHeight - 16),
            local31 = local24.left,
            local32 = local24.top,
            local33 = local24.width,
            local34 = local24.height;
          (local28.includes("w") &&
            ((local31 = Math.max(
              0,
              Math.min(
                local24.left + local26,
                local24.left + local24.width - local29,
              ),
            )),
            (local33 = local24.width + local24.left - local31)),
            local28.includes("e") &&
              (local33 = Math.max(
                local29,
                Math.min(local24.width + local26, innerWidth - local31),
              )),
            local28.includes("n") &&
              ((local32 = Math.max(
                0,
                Math.min(
                  local24.top + local27,
                  local24.top + local24.height - local30,
                ),
              )),
              (local34 = local24.height + local24.top - local32)),
            local28.includes("s") &&
              (local34 = Math.max(
                local30,
                Math.min(local24.height + local27, innerHeight - local32),
              )),
            Object.assign(arg1.style, {
              position: "fixed",
              left: local31 + "px",
              top: local32 + "px",
              right: "auto",
              bottom: "auto",
              width: local33 + "px",
              height: local34 + "px",
              margin: "0",
              transform: "none",
            }),
            arg3 &&
              ((arg3.position = {
                left: local31,
                top: local32,
              }),
              (arg3.size = {
                width: local33,
                height: local34,
              })),
            arg10.preventDefault());
        },
        fn9 = () => {
          local24 = null;
        };
      return (
        local23.addEventListener("pointerdown", fn7),
        local23.addEventListener("pointermove", fn8),
        local23.addEventListener("pointerup", fn9),
        local23.addEventListener("pointercancel", fn9),
        local23
      );
    }),
    local5 = new ResizeObserver(fn3);
  return (
    local5.observe(arg1),
    addEventListener("blur", fn4),
    addEventListener("resize", fn3),
    () => {
      (fn4(), local5.disconnect(), local4.forEach((arg11) => arg11.remove()));
      let local35 = value1.indexOf(arg1);
      (local35 >= 0 && value1.splice(local35, 1),
        arg1.removeEventListener("pointerdown", fn1, {
          capture: true,
        }),
        arg1.removeEventListener("focusin", fn1),
        arg2.removeEventListener("pointerdown", fn5),
        arg2.removeEventListener("pointermove", fn6),
        arg2.removeEventListener("pointerup", fn4),
        arg2.removeEventListener("pointercancel", fn4),
        arg2.removeEventListener("lostpointercapture", fn4),
        removeEventListener("blur", fn4),
        removeEventListener("resize", fn3));
    }
  );
}
export { export_a as a };
