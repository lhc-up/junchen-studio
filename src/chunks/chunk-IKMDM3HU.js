var value1 = Object.defineProperty,
  export_a = (arg1, arg2) => {
    for (var local1 in arg2)
      value1(arg1, local1, {
        get: arg2[local1],
        enumerable: true,
      });
  };
export { export_a as a };
