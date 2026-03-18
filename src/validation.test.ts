import { describe, it, expect } from "vitest";
import { validateEmail, validateUrl, createUserSchema } from "./validation";

describe("validateEmail", () => {
  it("accepts valid emails", () => {
    expect(validateEmail("user@example.com")).toBe(true);
    expect(validateEmail("name+tag@domain.co.uk")).toBe(true);
  });

  it("rejects invalid emails", () => {
    expect(validateEmail("not-an-email")).toBe(false);
    expect(validateEmail("@missing-local.com")).toBe(false);
    expect(validateEmail("")).toBe(false);
  });
});

describe("validateUrl", () => {
  it("accepts valid URLs", () => {
    expect(validateUrl("https://example.com")).toBe(true);
    expect(validateUrl("http://localhost:3000/path")).toBe(true);
  });

  it("rejects invalid URLs", () => {
    expect(validateUrl("not a url")).toBe(false);
    expect(validateUrl("")).toBe(false);
  });
});

describe("createUserSchema", () => {
  it("validates correct user data", () => {
    const schema = createUserSchema(18);
    const result = schema.safeParse({ name: "Alice", email: "alice@example.com", age: 25 });
    expect(result.success).toBe(true);
  });

  it("rejects underage users", () => {
    const schema = createUserSchema(18);
    const result = schema.safeParse({ name: "Bob", email: "bob@example.com", age: 15 });
    expect(result.success).toBe(false);
  });

  it("rejects invalid email in user data", () => {
    const schema = createUserSchema();
    const result = schema.safeParse({ name: "Charlie", email: "bad", age: 30 });
    expect(result.success).toBe(false);
  });
});
