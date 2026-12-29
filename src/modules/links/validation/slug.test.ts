import{describe,expect,it}from"vitest";
import{normalizeSlug,slugSchema}from"./slug";
describe("slugSchema",()=>{it("accepts valid identifiers",()=>expect(slugSchema.safeParse("alvine-2026").success).toBe(true));it("rejects invalid identifiers",()=>{expect(slugSchema.safeParse("ab").success).toBe(false);expect(slugSchema.safeParse("bad slug").success).toBe(false);expect(slugSchema.safeParse("../admin").success).toBe(false);});it("normalizes case and whitespace",()=>expect(normalizeSlug("  Alvine  ")).toBe("alvine"));});
