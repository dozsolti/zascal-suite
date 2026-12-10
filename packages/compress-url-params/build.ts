import Bun from "bun";

await Bun.build({
  entrypoints: ["./src/index.ts"],
  tsconfig: "./tsconfig.json",
  outdir: "dist",

  minify: true,
});
