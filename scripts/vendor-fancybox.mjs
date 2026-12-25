import { copyFile, mkdir } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const src = new URL("node_modules/@fancyapps/ui/", root);
const dest = new URL("assets/vendor/fancybox/", root);

await mkdir(dest, { recursive: true });
await copyFile(new URL("dist/fancybox/fancybox.css", src), new URL("fancybox.css", dest));
await copyFile(new URL("dist/fancybox/fancybox.umd.js", src), new URL("fancybox.umd.js", dest));
await copyFile(new URL("dist/fancybox/fancybox.esm.js", src), new URL("fancybox.esm.js", dest));
await copyFile(new URL("LICENSE.md", src), new URL("LICENSE.md", dest));
console.log("copied Fancybox into assets/vendor/fancybox");
