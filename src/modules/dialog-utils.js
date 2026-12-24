// 模块：dialog-utils
// 职责：原生 dialog 弹窗兼容与焦点管理工具
// 说明：Phase 1 机械反混淆源码（保真基线 baseline-v1），语义重命名时同步更新本注释。

var dialogStack = [];
function enhanceDialogWindow(
  dialog,
  content,
  { remember: remember_2 = null } = {},
) {
  if (
    dialog.localName === "dialog" &&
    !dialog.matches(":modal") &&
    !dialog.style.left &&
    !dialog.style.top
  ) {
    let local6 = Math.max(0, (innerWidth - dialog.offsetWidth) / 2),
      local7 = Math.max(0, (innerHeight - dialog.offsetHeight) / 2);
    Object.assign(dialog.style, {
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
      !dialog.isConnected ||
      dialog.hidden ||
      dialog.matches(":modal") ||
      ("open" in dialog && !dialog.open) ||
      dialogStack.at(-1) === dialog
    )
      return;
    let local8 = dialogStack.indexOf(dialog);
    (local8 >= 0 && dialogStack.splice(local8, 1),
      dialogStack.push(dialog),
      dialogStack.forEach(
        (arg4, arg5) =>
          (arg4.style.zIndex = String(Math.min(9000, 1001 + arg5))),
      ));
  };
  if (
    (dialog.addEventListener("pointerdown", fn1, {
      capture: true,
    }),
    dialog.addEventListener("focusin", fn1),
    fn1(),
    !content.querySelector(".window-actions,.bom-window-controls"))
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
    let local12 = content.querySelector("button");
    (local12
      ? local9.append(local10, local11, local12)
      : local9.append(local10, local11),
      content.append(local9),
      (local10.onclick = () => {
        let local14 = dialog.classList.toggle("window-collapsed");
        ((local10.textContent = local14 ? "+" : "−"),
          local10.setAttribute(
            "aria-label",
            local14 ? "展开窗口" : "收起窗口",
          ));
      }));
    let local13 = null;
    local11.onclick = () => {
      if (dialog.classList.contains("window-maximized"))
        (dialog.classList.remove("window-maximized"),
          Object.assign(dialog.style, local13),
          (local13 = null));
      else {
        let local15 = dialog.getBoundingClientRect();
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
          dialog.classList.remove("window-collapsed"),
          (local10.textContent = "−"),
          local10.setAttribute("aria-label", "收起窗口"),
          dialog.classList.add("window-maximized"),
          Object.assign(dialog.style, {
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
  let local1 = remember_2?.position,
    local2 = remember_2?.size,
    fn2 = () => ({
      left: Math.max(0, innerWidth - dialog.offsetWidth),
      top: Math.max(0, innerHeight - dialog.offsetHeight),
    }),
    fn3 = () => {
      if (dialog.hidden || !dialog.isConnected) return;
      let local16 = dialog.getBoundingClientRect(),
        local17 = fn2(),
        local18 = Math.max(0, Math.min(local16.left, local17.left)),
        local19 = Math.max(0, Math.min(local16.top, local17.top));
      (local18 !== local16.left || local19 !== local16.top) &&
        ((dialog.style.left = local18 + "px"),
        (dialog.style.top = local19 + "px"),
        remember_2 &&
          (remember_2.position = {
            left: local18,
            top: local19,
          }));
    };
  (local2 &&
    ((dialog.style.width = Math.min(local2.width, innerWidth - 16) + "px"),
    (dialog.style.height = Math.min(local2.height, innerHeight - 16) + "px")),
    local1 &&
      ((dialog.style.position = "fixed"),
      (dialog.style.right = "auto"),
      (dialog.style.bottom = "auto"),
      (dialog.style.left = local1.left + "px"),
      (dialog.style.top = local1.top + "px"),
      (dialog.style.margin = "0"),
      (dialog.style.transform = "none"),
      queueMicrotask(fn3)));
  let local3 = null,
    fn4 = () => {
      if (!local3) return;
      let local20 = local3.pointerId;
      ((local3 = null),
        content.hasPointerCapture(local20) &&
          content.releasePointerCapture(local20),
        document.body.classList.remove("floating-dragging"));
    },
    fn5 = (arg6) => {
      if (
        arg6.button !== 0 ||
        dialog.classList.contains("window-maximized") ||
        arg6.target.closest("button,input,select,a,textarea,[contenteditable]")
      )
        return;
      let local21 = dialog.getBoundingClientRect();
      ((local3 = {
        x: arg6.clientX,
        y: arg6.clientY,
        left: local21.left,
        top: local21.top,
        pointerId: arg6.pointerId,
      }),
        (dialog.style.position = "fixed"),
        (dialog.style.right = "auto"),
        (dialog.style.bottom = "auto"),
        (dialog.style.left = local21.left + "px"),
        (dialog.style.top = local21.top + "px"),
        (dialog.style.margin = "0"),
        (dialog.style.transform = "none"),
        content.setPointerCapture(arg6.pointerId),
        document.body.classList.add("floating-dragging"),
        arg6.preventDefault(),
        arg6.stopPropagation());
    },
    fn6 = (arg7) => {
      if (!local3) return;
      let local22 = fn2();
      ((dialog.style.left =
        Math.max(
          0,
          Math.min(local3.left + arg7.clientX - local3.x, local22.left),
        ) + "px"),
        (dialog.style.top =
          Math.max(
            0,
            Math.min(local3.top + arg7.clientY - local3.y, local22.top),
          ) + "px"),
        remember_2 &&
          (remember_2.position = {
            left: parseFloat(dialog.style.left),
            top: parseFloat(dialog.style.top),
          }),
        arg7.preventDefault());
    };
  (content.addEventListener("pointerdown", fn5),
    content.addEventListener("pointermove", fn6),
    content.addEventListener("pointerup", fn4),
    content.addEventListener("pointercancel", fn4),
    content.addEventListener("lostpointercapture", fn4));
  let local4 = ["n", "ne", "e", "se", "s", "sw", "w", "nw"].map((arg8) => {
      let local23 = document.createElement("span");
      ((local23.className = "window-resize window-resize-" + arg8),
        (local23.dataset.direction = arg8),
        local23.setAttribute("aria-hidden", "true"),
        dialog.append(local23));
      let local24 = null,
        fn7 = (arg9) => {
          if (
            arg9.button !== 0 ||
            dialog.classList.contains("window-maximized") ||
            dialog.classList.contains("window-collapsed")
          )
            return;
          let local25 = dialog.getBoundingClientRect();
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
            Object.assign(dialog.style, {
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
            remember_2 &&
              ((remember_2.position = {
                left: local31,
                top: local32,
              }),
              (remember_2.size = {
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
    local5.observe(dialog),
    addEventListener("blur", fn4),
    addEventListener("resize", fn3),
    () => {
      (fn4(), local5.disconnect(), local4.forEach((arg11) => arg11.remove()));
      let local35 = dialogStack.indexOf(dialog);
      (local35 >= 0 && dialogStack.splice(local35, 1),
        dialog.removeEventListener("pointerdown", fn1, {
          capture: true,
        }),
        dialog.removeEventListener("focusin", fn1),
        content.removeEventListener("pointerdown", fn5),
        content.removeEventListener("pointermove", fn6),
        content.removeEventListener("pointerup", fn4),
        content.removeEventListener("pointercancel", fn4),
        content.removeEventListener("lostpointercapture", fn4),
        removeEventListener("blur", fn4),
        removeEventListener("resize", fn3));
    }
  );
}
export { enhanceDialogWindow };
