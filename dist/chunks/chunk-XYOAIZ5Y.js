function t(_0x3cd179) {
  let _0x2f98ae = structuredClone(_0x3cd179);
  return (
    delete _0x2f98ae["position"],
    delete _0x2f98ae["partNumber"],
    delete _0x2f98ae["productSpec"],
    delete _0x2f98ae["groupId"],
    delete _0x2f98ae["groupName"],
    _0x2f98ae["boardSurface"]?.["sourceDesign"] &&
      delete _0x2f98ae["boardSurface"]["sourceDesign"]["position"],
    JSON["stringify"](_0x2f98ae)
  );
}
export { t as a };
