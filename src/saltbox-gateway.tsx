import {
  createSingleSpaErrorBoundary,
  type HostModuleInit,
  type SaltboxModule,
} from "@saltbox/saltbox-frontend-common";
import { autorun, runInAction } from "mobx";
import React from "react";
import ReactDOMClient from "react-dom/client";
import singleSpaReact from "single-spa-react";

import { envStore } from "@shared/config";
import { i18nStore } from "@shared/i18n";
import { appStore } from "@shared/stores";
import Root from "@/root.component";

const lifecycles = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: Root,
  errorBoundary: createSingleSpaErrorBoundary("Gateway"),
  domElementGetter: () => {
    const element = document.getElementById("app-container");
    if (!element) {
      throw new Error('DOM element "#app-container" not found');
    }
    return element;
  },
});

const init: HostModuleInit = (authStore, services, localeStore, pluginsStore) => {
  appStore.init(authStore, pluginsStore);
  runInAction(() => {
    for (const service of services) {
      envStore.services.set(service.service_name, service.env);
    }
    if (!envStore.services.has("gateway")) {
      envStore.services.set("gateway", {
        api_base_path: "",
        ws_server_url: null,
      });
    }
  });
  autorun(() => {
    i18nStore.setLanguage(localeStore.currentLocale);
  });
};

export const saltboxModule = {
  singleSpaLifecycle: lifecycles,
  name: "saltbox-frontend-gate",
  path: "/gateway",
  settingsConfig: {
    priority: 10,
    key: "gateway",
    label: "Gateway",
    children: [
      {
        key: "general",
        label: { en: "General", ru: "Основное" },
        icon: "apps",
        path: "/gateway",
      },
    ],
  },
  init,
} satisfies SaltboxModule;
