import{describe,expect,it}from"vitest";
import{safeUrlSchema}from"./safe-url";
describe("safeUrlSchema",()=>{it.each(["https://example.com","http://example.com","mailto:hello@example.com","tel:+242060000000"])("accepts %s",value=>expect(safeUrlSchema.safeParse(value).success).toBe(true));it.each(["javascript:alert(1)","data:text/html,hello","file:///etc/passwd","not a url"])("rejects %s",value=>expect(safeUrlSchema.safeParse(value).success).toBe(false));});
