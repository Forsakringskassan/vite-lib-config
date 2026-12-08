import fs from "node:fs";
import { build as viteBuild } from "vite";
import { Extractor, ExtractorConfig } from "@microsoft/api-extractor";
import vue from "@vitejs/plugin-vue";
import esbuild from "esbuild";
import isCI from "is-ci";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
const externalDependencies = Object.values(pkg.externalDependencies);
const peerDependencies = Object.keys(pkg.peerDependencies);

/**
 * @param {import("esbuild").BuildOptions} options
 * @returns {Promise<void>}
 */
async function build(options) {
    const result = await esbuild.build({
        outdir: "dist",
        bundle: true,
        metafile: true,
        platform: "node",
        logLevel: "info",
        target: "node22",
        format: "esm",
        outExtension: { ".js": ".mjs" },
        external: [...peerDependencies, ...externalDependencies],
        ...options,
    });
    console.log(await esbuild.analyzeMetafile(result.metafile));
}

/**
 * @param {string} filename
 * @returns {Promise<void>}
 */
async function apiExtractor(filename) {
    const config = ExtractorConfig.loadFileAndPrepare(filename);
    const result = Extractor.invoke(config, {
        localBuild: !isCI,
        showVerboseMessages: true,
    });

    if (result.succeeded) {
        console.log(`API Extractor completed successfully`);
    } else {
        const { errorCount, warningCount } = result;
        console.error(
            [
                "API Extractor completed with",
                `${errorCount} error(s) and ${warningCount} warning(s)`,
            ].join("\n"),
        );
        process.exitCode = 1;
    }
}

async function run() {
    await build({
        entryPoints: [
            "src/api-extractor.ts",
            "src/babel.config.ts",
            "src/build-selectors.ts",
            "src/index.ts",
            "src/vite.config.ts",
            "src/write-config.ts",
        ],
        define: {
            "process.env.ROOT_DIR": "undefined",
        },
    });
    await build({
        entryPoints: ["src/cli.ts"],
        banner: {
            js: [
                `import { createRequire } from "node:module";`,
                `const require = createRequire(import.meta.url);`,
            ].join("\n"),
        },
    });

    /* copy this one as-is instead of running api-extractor as there is very
     * little in this file anyway */
    fs.copyFileSync("temp/types/babel.config.d.ts", "dist/babel.config.d.ts");

    await apiExtractor("api-extractor.vite.json");
    await apiExtractor("api-extractor.lib.json");

    await viteBuild({
        plugins: [vue(), cssInjectedByJsPlugin()],
        build: {
            emptyOutDir: false,
            outDir: "dist",
            lib: {
                entry: "src/fallback/index.ts",
                formats: ["es"],
                fileName: () => `fallback.mjs`,
            },
            rollupOptions: {
                external: ["vue", "vue-router"],
            },
        },
    });
}

try {
    await run();
} catch (err) {
    console.error(err);
    process.exitCode = 1;
}
