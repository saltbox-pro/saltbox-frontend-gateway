import type { HostAuthStore, PluginsStoreApi } from "@saltbox/saltbox-frontend-common";

class AppStore {
  authStore: HostAuthStore | null = null;
  pluginsStore: PluginsStoreApi | null = null;

  init(authStore: HostAuthStore, pluginsStore: PluginsStoreApi) {
    this.authStore = authStore;
    this.pluginsStore = pluginsStore;
  }
}

export const appStore = new AppStore();
