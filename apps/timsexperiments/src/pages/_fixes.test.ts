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
});
