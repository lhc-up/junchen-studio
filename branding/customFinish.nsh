; 自定义安装完成页：不使用左侧栏位图，全宽只显示标题 / 安装完成信息 / 运行选项。
; 整个实现放在 customFinishPage 宏内，由 assistedInstaller.nsh 在 MUI2 已加载后展开。
!macro customFinishPage
  Page custom JunchenFinishPageCreate JunchenFinishPageLeave

  Var JunchenFinishRunCheckbox
  Var JunchenFinishRunState

  Function JunchenFinishPageCreate
    !insertmacro MUI_HEADER_TEXT "正在完成 ${PRODUCT_NAME} 安装向导" ""
    ; 完成页只保留标题/信息/运行选项：隐藏页头右上角的品牌图
    ShowWindow $mui.Header.Image 0

    GetDlgItem $0 $HWNDPARENT 1
    SendMessage $0 ${WM_SETTEXT} 0 "STR:完成(&F)"
    GetDlgItem $0 $HWNDPARENT 3
    EnableWindow $0 0
    GetDlgItem $0 $HWNDPARENT 2
    EnableWindow $0 0

    nsDialogs::Create 1018
    Pop $0
    ${If} $0 == error
      Abort
    ${EndIf}

    ${NSD_CreateLabel} 0u 0u 100% 30u "${PRODUCT_NAME} 已安装在你的系统。$\r$\n单击 [完成(F)] 关闭此向导。"
    Pop $0

    ${NSD_CreateCheckBox} 0u 42u 100% 14u "运行 ${PRODUCT_NAME}(&R)"
    Pop $JunchenFinishRunCheckbox
    ${NSD_Check} $JunchenFinishRunCheckbox
    ${NSD_SetFocus} $JunchenFinishRunCheckbox

    nsDialogs::Show
  FunctionEnd

  Function JunchenFinishPageLeave
    ${NSD_GetState} $JunchenFinishRunCheckbox $JunchenFinishRunState
    ${If} $JunchenFinishRunState == ${BST_CHECKED}
      HideWindow
      ${StdUtils.ExecShellAsUser} $0 "$launchLink" "open" ""
    ${EndIf}
  FunctionEnd
!macroend
