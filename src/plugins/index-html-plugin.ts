import fs from "node:fs/promises";
import path from "node:path";
import {
    type Connect,
    type Plugin,
    type UserConfig,
    type ViteDevServer,
} from "vite";
import { type FKConfig } from "../fk-config";
import { lookupFile } from "../utils";

interface TemplateData {
    entrypoint: string;
    entrypointLocal: string;
    [key: string]: string | undefined;
}

const rootDir = process.env.ROOT_DIR ?? path.resolve(import.meta.dirname, "..");
const templateFile = path.join(rootDir, "assets/index.html");
const VIRTUAL_ENTRYPOINT = "index.html";

function isHtmlPage(url: string | undefined): url is string {
    /* v8 ignore if -- should not happen in real usage */
    if (!url) {
        return false;
    }

    return url.startsWith(".html") || url === "/";
}

function middleware(server: ViteDevServer): Connect.NextHandleFunction {
    /* eslint-disable-next-line @typescript-eslint/no-misused-promises -- technical debt */
    return async (req, res, next) => {
        const { url } = req;
        if (isHtmlPage(url)) {
            try {
                res.setHeader("content-type", "text/html; charset=utf-8");
                res.end(await server.transformIndexHtml(url, ""));
            } catch (err) {
                console.error(err);
                res.writeHead(500);
                res.end("Internal Server Error");
            }
        } else {
            next();
        }
    };
}

export function indexHtmlPlugin(): Plugin {
    const templateData: TemplateData = {
        entrypoint: "", // Defined by config
        entrypointLocal: `/${lookupFile("src/local")}`,
    };
    return {
        name: "fk:virtual-entrypoint",

        resolveId: {
            order: "pre",
            handler(source) {
                const { base } = path.parse(source);
                if (base === "index.html") {
                    return VIRTUAL_ENTRYPOINT;
                }
            },
        },

        load: {
            order: "pre",
            handler(id) {
                /* if the virtual entrypoint is about to be loaded we just
                 * return an empty string, the actual template is rendered in
                 * `transformIndexHtml` instead. */
                if (id === VIRTUAL_ENTRYPOINT) {
                    return "";
                }
            },
        },

        transformIndexHtml: {
            order: "pre",
            async handler() {
                const content = await fs.readFile(templateFile, "utf8");
                return content.replaceAll(
                    /\{\{([^}]+)\}\}/g,
                    (match, key: string) => {
                        return templateData[key.trim()] ?? match;
                    },
                );
            },
        },

        config(config: UserConfig & { fk?: FKConfig }) {
            if (!config.fk?.entrypoint) {
                return;
            }

            templateData.entrypoint = config.fk.entrypoint;
        },

        configureServer(server: ViteDevServer) {
            server.middlewares.use(middleware(server));
        },
    };
}
