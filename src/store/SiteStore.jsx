import { types } from "mobx-state-tree";

export const SiteStore = types.model(
  {
    is_dark_mode: false
  }
).actions((self) => ({
  setrDarkMode() {
    self.is_dark_mode = !self.is_dark_mode
  }
})).views((self) => ({
  CheckDarkMode() {
    return self.is_dark_mode
  }
}));