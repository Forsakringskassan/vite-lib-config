import path from "node:path";
import { describe, expect, it } from "vitest";
import { matchExamples } from "./match-examples";

const rootDir = path.resolve("/project");

const files = [
    "src/components/cat-info/examples/cat-info-example.vue",
    "src/components/cat-info/examples/cat-info-live-example.vue",
    "src/components/table/examples/TableExample.vue",
    "src/components/table/examples/TableExampleSelectable.vue",
    "src/components/table/docs/table-docs.vue",
    "src/components/table/tests/table-docs.vue",
];

describe("matchExamples()", () => {
    it("should return only the exact match for a full path", () => {
        expect.assertions(1);
        const pattern = "src/components/cat-info/examples/cat-info-example.vue";
        const result = matchExamples(rootDir, files, pattern);
        expect(result).toEqual([
            "src/components/cat-info/examples/cat-info-example.vue",
        ]);
    });

    it("should return only the exact match for a filename", () => {
        expect.assertions(1);
        const result = matchExamples(rootDir, files, "cat-info-example.vue");
        expect(result).toEqual([
            "src/components/cat-info/examples/cat-info-example.vue",
        ]);
    });

    it("should return only the exact match for a filename without extension", () => {
        expect.assertions(1);
        const result = matchExamples(rootDir, files, "TableExample");
        expect(result).toEqual([
            "src/components/table/examples/TableExample.vue",
        ]);
    });

    it("should return only the exact match for trailing path segments", () => {
        expect.assertions(1);
        const result = matchExamples(rootDir, files, "tests/table-docs");
        expect(result).toEqual(["src/components/table/tests/table-docs.vue"]);
    });

    it("should not match partial path segments as exact", () => {
        expect.assertions(1);
        /* "example.vue" is a suffix of "cat-info-example.vue" but not a
         * full segment so it should fall back to fuzzy matching */
        const result = matchExamples(rootDir, files, "info-example.vue");
        expect(result[0]).toBe(
            "src/components/cat-info/examples/cat-info-example.vue",
        );
    });

    it("should return all exact matches when filename is ambiguous", () => {
        expect.assertions(1);
        const result = matchExamples(rootDir, files, "table-docs");
        expect(result).toEqual([
            "src/components/table/docs/table-docs.vue",
            "src/components/table/tests/table-docs.vue",
        ]);
    });

    it("should sort exact matches by depth and then alphabetically", () => {
        expect.assertions(1);
        const files = [
            "src/components/cat/examples/catinfo.vue",
            "src/examples/catinfo.vue",
            "src/components/b/examples/catinfo.vue",
            "src/components/a/examples/catinfo.vue",
        ];
        const result = matchExamples(rootDir, files, "catinfo");
        expect(result).toEqual([
            "src/examples/catinfo.vue",
            "src/components/a/examples/catinfo.vue",
            "src/components/b/examples/catinfo.vue",
            "src/components/cat/examples/catinfo.vue",
        ]);
    });

    it("should handle leading ./ and /", () => {
        expect.assertions(2);
        const expected = ["src/components/table/examples/TableExample.vue"];
        expect(
            matchExamples(
                rootDir,
                files,
                "./src/components/table/examples/TableExample.vue",
            ),
        ).toEqual(expected);
        expect(
            matchExamples(
                rootDir,
                files,
                "/src/components/table/examples/TableExample.vue",
            ),
        ).toEqual(expected);
    });

    it("should handle backslashes", () => {
        expect.assertions(1);
        const pattern = "src\\components\\table\\examples\\TableExample.vue";
        const result = matchExamples(rootDir, files, pattern);
        expect(result).toEqual([
            "src/components/table/examples/TableExample.vue",
        ]);
    });

    it("should handle absolute path inside rootDir", () => {
        expect.assertions(1);
        const pattern = path.join(
            rootDir,
            "src/components/table/examples/TableExample.vue",
        );
        const result = matchExamples(rootDir, files, pattern);
        expect(result).toEqual([
            "src/components/table/examples/TableExample.vue",
        ]);
    });

    it("should fall back to fuzzy matching", () => {
        expect.assertions(1);
        const result = matchExamples(rootDir, files, "selectable");
        expect(result).toEqual([
            "src/components/table/examples/TableExampleSelectable.vue",
        ]);
    });

    it("should return empty array when nothing matches", () => {
        expect.assertions(1);
        const result = matchExamples(rootDir, files, "nonexistent");
        expect(result).toEqual([]);
    });
});
