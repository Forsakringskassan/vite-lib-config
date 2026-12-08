import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import {
    type Plugin,
    type UserConfig as ViteUserConfig,
    type UserConfigFn,
    defineConfig as viteDefineConfig,
} from "vite";
import { vitePlugin as apimockPlugin } from "@forsakringskassan/apimock-express";
import uFuzzy from "@leeoniya/ufuzzy";
import vue3plugin, {
    type Options as Vue3PluginOptions,
} from "@vitejs/plugin-vue";
import deepmerge from "deepmerge";
import colors from "picocolors";
import { PluginPure } from "rollup-plugin-pure";
import { type FKConfig } from "./fk-config";
import {
    babelPlugin,
    customMappingPlugin,
    indexHtmlPlugin,
    packageJsonPlugin,
} from "./plugins";
import { detectVueMajor, lookupFile, prettyList, readJsonFile } from "./utils";

export { type FKConfig } from "./fk-config";
export {
    type MockEntry,
    vitePlugin as apimockPlugin,
} from "@forsakringskassan/apimock-express";

const defaultEntrypoint = "src/vite-dev/app.vue";

/**
 * @public
 */
export type UserConfig = ViteUserConfig & { fk?: FKConfig };

function isExternal(externals: Array<string | RegExp>, name: string): boolean {
    for (const external of externals) {
        const matchRegexp = external instanceof RegExp && external.test(name);
        const matchString = external === name;
        if (matchRegexp || matchString) {
            return true;
        }
    }
    return false;
}

function isBundled(externals: Array<string | RegExp>, name: string): boolean {
    return !isExternal(externals, name);
}

/**
 * @public
 */
export function vuePlugin(config?: Record<string, unknown>): Plugin {
    const defaultConfig = {
        template: {
            compilerOptions: {
                /**
                 * Cypress tests will include comments if not this flag is set,
                 * even though the default value is `false`.
                 */
                comments: false,
                /**
                 * Keep whitespaces in contents coming from a slot and displayed in a pre for instance.
                 */
                whitespace: "preserve",

                /**
                 * Any element starting with `<ce-[...]>` is considered a custom
                 * element (webcomponent).
                 */
                isCustomElement(tagName) {
                    return tagName.startsWith("ce-");
                },
            },
        },
    } satisfies Vue3PluginOptions;

    const resolvedConfig = config
        ? deepmerge(defaultConfig, config, { arrayMerge: overwriteMerge })
        : defaultConfig;

    switch (vueMajor) {
        case 2:
            throw new Error("Vue 2 is no longer supported");
        case 3:
            return vue3plugin(resolvedConfig);
    }
}

async function* getExamples(rootDir: string): AsyncGenerator<string, void> {
    const iterator = fs.glob("**/{examples,docs,tests}/**/*.vue", {
        cwd: rootDir,
        exclude: ["node_modules/**"],
        withFileTypes: true,
    });
    for await (const dirent of iterator) {
        if (!dirent.isFile()) {
            continue;
        }
        const filePath = path.join(dirent.parentPath, dirent.name);
        yield filePath.replaceAll("\\", "/");
    }
}

async function findEntrypoint(
    rootDir: string,
    pattern: string | null,
): Promise<string> {
    if (!pattern) {
        const defaultEntrypoint = "/src/vite-dev/app.vue";
        return defaultEntrypoint;
    }

    const uf = new uFuzzy({ intraIns: Infinity });
    const files = await Array.fromAsync(getExamples(rootDir));
    const idxs = uf.filter(files, pattern);
    if (!idxs || idxs.length === 0) {
        throw new Error(`No files matching "${pattern}"`);
    }
    const info = uf.info(idxs, files, pattern);
    const order = uf.sort(info, files, pattern);
    const matches = order.map((it) => files[info.idx[it]]);

    if (matches.length > 1) {
        console.error(
            `Multiple files matching "${pattern}", using first one from:`,
            matches,
        );
    }

    return matches[0];
}

const vueMajor = detectVueMajor();
const packageJson = readJsonFile("package.json");
const dependencies = Object.keys(packageJson.dependencies ?? {});
const peerDependencies = Object.keys(packageJson.peerDependencies ?? {});
const externalDependencies = packageJson.externalDependencies;
const allDependencies = [...dependencies, ...peerDependencies].toSorted(
    (a, b) => a.localeCompare(b),
);
const external = new Set([
    ...(externalDependencies ?? dependencies),
    ...peerDependencies,
]);

console.log(
    "Building",
    colors.cyan(packageJson.name),
    `v${packageJson.version} (Vue ${String(vueMajor)})`,
);
console.log();

/**
 * @public
 */
export const defaultPlugins = [
    indexHtmlPlugin(),
    packageJsonPlugin(),
    PluginPure({
        functions: ["defineComponent"],
        sourcemap: true,
    }),
    vuePlugin(),
    customMappingPlugin(),
    babelPlugin(),
];

const optimizeDeps = (() => {
    if (process.env.CYPRESS) {
        /* Prevent Page reloading during test run */
        return {
            entries: [
                "cypress/**/*.{ts,vue}",
                "packages/**/src/**/*.{ts,vue}",
                "src/**/*.{ts,vue}",
                "!**/*.spec.ts",
            ],
            include: ["@forsakringskassan/vite-lib-config/vue-fallback"],
        };
    }
    return {};
})();

const defaultConfig = {
    fk: {},
    plugins: defaultPlugins,
    define: {},

    build: {
        emptyOutDir: false,
        minify: false,
        sourcemap: true,
        outDir: "dist/[custom-format]",
        lib: {
            entry: lookupFile("src/index"),
            formats: ["es", "cjs"],

            /* use a fixed and deterministic filename */
            cssFileName: "style",
        },
        rollupOptions: {
            output: {
                entryFileNames: `[name].[custom-format].js`,
                globals: {
                    vue: "Vue",
                },
            },
            external: Array.from(external),
        },
    },

    optimizeDeps,

    resolve: {
        alias: {
            /* enable vue runtime template compiler needed by both jest/vitest
             * and by cypress component.
             *
             * tests. https://github.com/vuejs/core/tree/main/packages/vue#which-dist-file-to-use */
            vue: "vue/dist/vue.esm-bundler.js",

            /* resolve the package itself to the source-code instead of the
             * output `dist` folder, so examples can use the actual package name
             * instead of relative paths */
            [packageJson.name]: path.resolve("src/index.ts"),
        },
    },

    server: {
        port: 8080,
    },
    clearScreen: false,
} satisfies UserConfig & { fk: FKConfig };

function overwriteMerge<T>(_a: T[], b: T[]): T[] {
    return b;
}

/**
 * @public
 */
export function defineConfig(
    rootDir: string,
    config: UserConfig = {},
): UserConfigFn {
    /* this can only happen when the `vite.config.mts` file is not typechecked */
    if (typeof rootDir !== "string") {
        throw new TypeError(
            `Expected first argument to be a "string", got "${typeof rootDir}"`,
        );
    }

    return viteDefineConfig(({ mode }) => {
        return fkDefineConfig(rootDir, mode, config);
    });
}

/**
 * @internal
 */
function shouldUseCustomEntrypoint(options: {
    config: UserConfig;
    positional: string[];
    mode: string;
}): boolean {
    const { config, positional, mode } = options;

    /* only use custom entrypoints in development mode */
    if (mode !== "development") {
        return false;
    }

    /* don't apply custom entrypoints when running inside vitest or cypress */
    if (process.env.VITEST || process.env.CYPRESS) {
        return false;
    }

    /* no custom entrypoints requested */
    if (positional.length === 0) {
        return false;
    }

    return !config.fk?.entrypoint;
}

/**
 * @internal
 */
async function fkDefineConfig(
    rootDir: string,
    mode: string,
    config: UserConfig = {},
): Promise<UserConfig> {
    const argv = process.argv.slice(2);
    const positional = argv.filter((it) => !it.startsWith("-"));

    config.fk ??= {};
    const { mocks = [] } = config.fk;

    if (mocks.length > 0) {
        defaultConfig.plugins.push(apimockPlugin(mocks));
    }

    const useCustomEntrypoint = shouldUseCustomEntrypoint({
        config,
        positional,
        mode,
    });
    config.fk.entrypoint = `/${defaultEntrypoint}`;

    if (!existsSync(defaultEntrypoint)) {
        config.fk.entrypoint =
            "@forsakringskassan/vite-lib-config/vue-fallback";
    }

    if (useCustomEntrypoint) {
        config.fk.entrypoint = `/${await findEntrypoint(rootDir, positional[0])}`;
    }

    let result: UserConfig & { fk: FKConfig };
    /* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- technical debt */
    if (config) {
        result = deepmerge<UserConfig & { fk: FKConfig }>(
            defaultConfig,
            config,
            { arrayMerge: overwriteMerge },
        );
    } else {
        result = defaultConfig;
    }

    const examples = await Array.fromAsync(getExamples(rootDir));

    result.define = {
        ...result.define,
        __AVAILABLE_EXAMPLES__: JSON.stringify(examples),
        __PACKAGE_NAME__: JSON.stringify(packageJson.name),
    };

    const { build } = result;
    const external =
        (build?.rolldownOptions?.external as
            Array<string | RegExp> | undefined) ??
        /* `rollupOptions` is used by Vite 7 (and deprecated in Vite 8 in favour
         * of `rolldownOptions`), this fallback can be removed when support for
         * Vite 7 is dropped (together with migrating `defaultConfig` above to
         * use `rolldownOptions`) */
        /* eslint-disable-next-line @typescript-eslint/no-deprecated -- for backwards compatibility */
        (build?.rollupOptions?.external as
            Array<string | RegExp> | undefined) ??
        [];
    console.group(colors.bold("Configuration:"));
    console.log(
        "Internal dependencies:",
        prettyList(result.optimizeDeps?.include ?? []),
    );
    console.log(
        "External dependencies:",
        prettyList(allDependencies, (it) => isExternal(external, it)),
    );
    console.log(
        "Bundled dependencies:",
        prettyList(allDependencies, (it) => isBundled(external, it)),
    );
    if (useCustomEntrypoint) {
        console.log("Entrypoint:", config.fk.entrypoint);
    }
    console.groupEnd();
    console.log();

    return result;
}
