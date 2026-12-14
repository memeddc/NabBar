import defaults, { type RegionalConfig } from "./default";

export default { ...defaults, currency: "USD" } satisfies RegionalConfig;
