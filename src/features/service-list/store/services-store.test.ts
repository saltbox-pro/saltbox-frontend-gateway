import type { ServiceSchemaOutput } from "@saltbox/saltbox-gateway-api-client";

import { ServicesStore } from "./services-store";

const mockApi: { discoveryApi?: Record<string, jest.Mock> } = {};

jest.mock("@shared/api", () => ({
  apiGatewayStore: {
    get discoveryApi() {
      return mockApi.discoveryApi;
    },
  },
}));

const service = { name: "scheduler", enabled: true } as ServiceSchemaOutput;

describe("ServicesStore", () => {
  beforeEach(() => {
    mockApi.discoveryApi = undefined;
  });

  it("rejects toggling when the API is not ready and resets the loading flag", async () => {
    const store = new ServicesStore();

    await expect(store.toggleService(service)).rejects.toThrow("Failed to toggle service");
    expect(store.isToggleLoading).toBe(false);
  });

  it("marks an instance as deleting until the request finishes", async () => {
    let finishRequest: () => void = () => undefined;
    mockApi.discoveryApi = {
      removeInstanceApiDiscoveryUnregisterServiceNameInstanceIdDelete: jest.fn(
        () => new Promise<void>((resolve) => (finishRequest = resolve))
      ),
      getServicesApiDiscoveryServicesGet: jest.fn().mockResolvedValue([]),
    };
    const store = new ServicesStore();

    const deleting = store.deleteInstance(service, "instance-1");

    expect(store.isInstanceDeleting("scheduler", "instance-1")).toBe(true);

    finishRequest();
    await deleting;

    expect(store.isInstanceDeleting("scheduler", "instance-1")).toBe(false);
  });
});
