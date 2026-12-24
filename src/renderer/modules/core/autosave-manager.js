// 模块：autosave-manager
// 职责：自动保存定时器与读写去重

export class AutosaveManager {
  constructor({
    read: arg1519,
    write: arg1520,
    error: arg1521,
    setIntervalFn: arg1522 = (arg1524, arg1525) =>
      setInterval(arg1524, arg1525),
    clearIntervalFn: arg1523 = (arg1526) => clearInterval(arg1526),
  }) {
    (Object.assign(this, {
      read: arg1519,
      write: arg1520,
      error: arg1521,
      setIntervalFn: arg1522,
      clearIntervalFn: arg1523,
    }),
      (this.last = null),
      (this.busy = false));
  }
  ["configure"]({
    autosaveEnabled: arg1527 = true,
    autosaveMinutes: arg1528 = 30,
  } = {}) {
    (this.clearIntervalFn(this.timer),
      (this.timer = null),
      arg1527 &&
        (this.timer = this.setIntervalFn(
          () => this.tick(),
          Math.max(1, Math.min(1440, arg1528)) * 60000,
        )));
  }
  ["reset"]() {
    ((this.last = null), this.configure(this.settings));
  }
  async ["tick"]() {
    if (this.busy) return;
    let local3216 = this.read();
    if (!(!local3216 || local3216 === this.last)) {
      this.busy = true;
      try {
        (await this.write(local3216), (this.last = local3216));
      } catch (local3217) {
        this.error(local3217);
      } finally {
        this.busy = false;
      }
    }
  }
  ["set"](arg1529) {
    ((this.settings = arg1529), this.configure(arg1529));
  }
};
