import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

const dev = process.env.ROLLUP_WATCH === "true";

export default {
  input: "src/dev.ts",
  output: {
    file: "dist/google-tv-remote-card-dev.js",
    format: "es",
    sourcemap: dev,
  },
  plugins: [resolve(), typescript(), !dev && terser({ format: { comments: false } })],
};
