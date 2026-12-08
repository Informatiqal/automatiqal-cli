import typescript from "@rollup/plugin-typescript";
import del from "rollup-plugin-delete";
import replace from "@rollup/plugin-replace";
import { readFileSync } from "fs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";

const pkg = JSON.parse(readFileSync("./package.json"));

export default [
    {
        input: "src/index.ts",
        output: {
            dir: "dist",
            format: "es",
            sourcemap: process.env.NODE_ENV == "prod" ? false : true,
        },
        external: ["fs", "https", "os", "events"],
        plugins: [
            del({
                targets: "dist/*",
            }),
            nodeResolve(),
            json(),
            commonjs(),
            typescript({
                sourceMap: process.env.NODE_ENV == "prod" ? false : true,
                inlineSourceMap: process.env.NODE_ENV == "prod" ? false : true,
            }),
            replace({
                values: {
                    __VERSION: pkg.version,
                },
                preventAssignment: true,
            }),
        ],
    },
];
