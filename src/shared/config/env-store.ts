import type { HostServiceEnv } from "@saltbox/saltbox-frontend-common";
import { makeObservable, type ObservableMap, observable } from "mobx";

export class EnvStore {
  @observable isLoading: boolean;
  @observable services: ObservableMap<string, HostServiceEnv>;
  @observable error: Error | undefined;

  constructor() {
    makeObservable(this);
    this.isLoading = false;
    this.services = observable.map();
  }
}

export const envStore = new EnvStore();
