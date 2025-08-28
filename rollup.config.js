import resolve from "rollup-plugin-node-resolve";
import commonjs from "rollup-plugin-commonjs";

export default {
  input: "src/index.js",
  output: {
    file: "dist/gaussian-splats-3d.umd.js",
    format: "umd",
    name: "GaussianSplats3D", // exposes window.GaussianSplats3D
    globals: {
      three: "THREE"
    }
  },
  external: ["three"], // don’t bundle three, 8th Wall already provides it
  plugins: [
    commonjs(),
    resolve()
  ]
};
