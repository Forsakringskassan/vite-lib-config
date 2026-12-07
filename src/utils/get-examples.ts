import fs from "node:fs/promises";
import path from "node:path";

/**
 * Find all example components (`.vue` files in `examples`, `docs` or `tests`
 * folders) under `rootDir`.
 *
 * Yields paths relative to `rootDir` using `/` as separator.
 *
 * @internal
 */
export async function* getExamples(
    rootDir: string,
): AsyncGenerator<string, void> {
    const iterator = fs.glob("**/{examples,docs,tests}/**/*.vue", {
        cwd: rootDir,
        exclude: ["**/node_modules/**", "dist/**", "temp/**"],
        withFileTypes: true,
    });
    for await (const dirent of iterator) {
        if (!dirent.isFile()) {
            continue;
        }
        /* `parentPath` is absolute when `cwd` is set, make it relative to
         * `rootDir` so it can be used as an URL path */
        const filePath = path.relative(
            rootDir,
            path.join(dirent.parentPath, dirent.name),
        );
        yield filePath.replaceAll("\\", "/");
    }
}
