import { describe, it, expect } from "bun:test";
import { join } from "path";

describe("pages/fixes.astro", () => {
    it("should exist", async () => {
        const fs = await import("fs");
        expect(fs.existsSync(join(import.meta.dir, "fixes.astro"))).toBe(true);
    });

    it("should not be linked from the site header", async () => {
        const fs = await import("fs");
        const header = fs.readFileSync(
            join(import.meta.dir, "..", "components", "Header.astro"),
            "utf8"
        );
        expect(header).not.toContain("/fixes");
    });

    it("should stay out of site navigation", async () => {
        const fs = await import("fs");
        for (const file of ["Header.astro", "Footer.astro"]) {
            const source = fs.readFileSync(
                join(import.meta.dir, "..", "components", file),
                "utf8"
            );
            expect(source).not.toContain("/fixes");
        }
    });

    it("should ask search engines not to index it", async () => {
        const fs = await import("fs");
        const page = fs.readFileSync(join(import.meta.dir, "fixes.astro"), "utf8");
        expect(page).toMatch(/<BaseHead[^>]*\bnoindex\b/);
    });

    it("should be filtered out of the sitemap", async () => {
        const fs = await import("fs");
        const config = fs.readFileSync(
            join(import.meta.dir, "..", "..", "astro.config.ts"),
            "utf8"
        );
        expect(config).toContain("site: 'https://timsexperiments.foo'");
        expect(config).toMatch(/sitemap\(\{[\s\S]*filter:[\s\S]*'\/fixes'/);
    });
});
