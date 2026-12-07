import type NodeFsPromises from "node:fs/promises";
import { vol } from "memfs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getExamples } from "./get-examples";

vi.mock(import("node:fs/promises"), async () => {
    const { fs } = await import("memfs");
    /* memfs types are not fully compatible with node:fs/promises */
    return { default: fs.promises as unknown as typeof NodeFsPromises };
});

const rootDir = "/project";

beforeEach(() => {
    vol.reset();
});

/**
 * Populates the in-memory file system with empty files under `rootDir`.
 */
function createFiles(...filePaths: string[]): void {
    const files = Object.fromEntries(filePaths.map((it) => [it, ""]));
    vol.fromJSON(files, rootDir);
}

async function collect(): Promise<string[]> {
    const result = await Array.fromAsync(getExamples(rootDir));
    return result.toSorted((a, b) => a.localeCompare(b));
}

describe("getExamples()", () => {
    it("should return paths relative to rootDir", async () => {
        expect.assertions(1);
        createFiles("src/components/foo/examples/foo-example.vue");
        const result = await collect();
        expect(result).toEqual(["src/components/foo/examples/foo-example.vue"]);
    });

    it("should find files in examples, docs and tests folders", async () => {
        expect.assertions(1);
        createFiles(
            "src/examples/a.vue",
            "src/docs/b.vue",
            "src/tests/c.vue",
            "src/components/d.vue",
        );
        const result = await collect();
        expect(result).toEqual([
            "src/docs/b.vue",
            "src/examples/a.vue",
            "src/tests/c.vue",
        ]);
    });

    it("should ignore node_modules, dist and temp", async () => {
        expect.assertions(1);
        createFiles(
            "src/examples/a.vue",
            "node_modules/pkg/examples/b.vue",
            "dist/docs/files/src/examples/a.vue",
            "temp/cloneman/files/src/examples/a.vue",
        );
        const result = await collect();
        expect(result).toEqual(["src/examples/a.vue"]);
    });
});
