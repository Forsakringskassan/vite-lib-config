import path from "node:path";
import uFuzzy from "@leeoniya/ufuzzy";

/**
 * Normalize a user-provided pattern to the same format as returned by
 * `getExamples()`: relative to `rootDir`, using `/` as separator and without
 * leading `./` or `/`.
 */
function normalizePattern(rootDir: string, pattern: string): string {
    /* absolute paths inside rootDir are made relative, other paths starting
     * with `/` are treated as relative to rootDir (same as the URL path) */
    let result = pattern;
    if (path.isAbsolute(pattern)) {
        const relative = path.relative(rootDir, pattern);
        if (!relative.startsWith("..") && !path.isAbsolute(relative)) {
            result = relative;
        }
    }
    return result.replaceAll("\\", "/").replace(/^(?:\.\/|\/)+/, "");
}

function depth(filePath: string): number {
    return filePath.split("/").length;
}

/**
 * Find files where the pattern matches the full path or the trailing path
 * segments (e.g. the filename), with or without the `.vue` extension.
 *
 * Sorted by depth (shallowest first) and then alphabetically so the result is
 * deterministic regardless of the order files are found in.
 */
function exactMatches(files: string[], pattern: string): string[] {
    const candidates = pattern.endsWith(".vue")
        ? [pattern]
        : [pattern, `${pattern}.vue`];
    return files
        .filter((file) =>
            candidates.some(
                (candidate) =>
                    file === candidate || file.endsWith(`/${candidate}`),
            ),
        )
        .toSorted((a, b) => depth(a) - depth(b) || a.localeCompare(b, "en"));
}

function fuzzyMatches(files: string[], pattern: string): string[] {
    const uf = new uFuzzy({ intraIns: Infinity });
    const idxs = uf.filter(files, pattern);
    if (!idxs || idxs.length === 0) {
        return [];
    }
    const info = uf.info(idxs, files, pattern);
    const order = uf.sort(info, files, pattern);
    return order.map((it) => files[info.idx[it]]);
}

/**
 * Find examples matching the given pattern, best match first.
 *
 * Exact matches (full path or trailing path segments such as the filename)
 * take precedence, otherwise a fuzzy search is performed.
 *
 * @internal
 * @param rootDir - Directory the paths in `files` are relative to.
 * @param files - Example files as returned by `getExamples()`.
 * @param pattern - Pattern given by the user.
 */
export function matchExamples(
    rootDir: string,
    files: string[],
    pattern: string,
): string[] {
    const normalized = normalizePattern(rootDir, pattern);
    if (normalized === "") {
        return [];
    }
    const exact = exactMatches(files, normalized);
    if (exact.length > 0) {
        return exact;
    }
    return fuzzyMatches(files, normalized);
}
