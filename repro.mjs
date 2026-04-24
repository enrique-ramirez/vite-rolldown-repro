import { createIdResolver, resolveConfig } from "vite";
const config = await resolveConfig({ configFile: false }, "build");
// Spread the resolved config.resolve the way any plugin would, then hand the
// options to vite's public resolver API. These options conform to vite's
// published `ResolveOptions` type — all listed fields are optional.
const options = {
  ...config.resolve,
  extensions: [".css"],
  mainFields: ["style"],
  conditions: ["style", "development|production"],
  tryIndex: false,
  preferRelative: true,
};
const resolve = createIdResolver(config, options);
// Use a real environment from the resolved config.
const env = { name: "client", config };
await resolve(env, "./anything.css", process.cwd());
