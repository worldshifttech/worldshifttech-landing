// Lets Node open the site's TypeScript files directly in the checks: "./rules" and "@/lib/site" find their .ts file.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = pathToFileURL(`${fileURLToPath(new URL("../..", import.meta.url))}`).href;

registerHooks({
  resolve(specifier, context, next) {
    const path = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), root)
      : specifier.startsWith(".")
        ? new URL(specifier, context.parentURL)
        : null;
    if (path && !/\.\w+$/.test(path.pathname)) {
      const file = new URL(`${path.href}.ts`);
      if (existsSync(file)) return next(file.href, context);
    }
    return next(path ? path.href : specifier, context);
  },
});
