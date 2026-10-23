import { loginSchema } from "./loginSchema";

describe("loginSchema", () => {
  it("accepts valid data", () => {
    const result = loginSchema.safeParse({ email: "user@test.com", password: "123456" });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
 const result = loginSchema.safeParse({ email: "abc", password: "123456" });
    expect(result.success).toBe(false);
  });

  it("rejects a short password", () => {
    const result = loginSchema.safeParse({ email: "user@test.com", password: "123" });
    expect(result.success).toBe(false);
  });
});