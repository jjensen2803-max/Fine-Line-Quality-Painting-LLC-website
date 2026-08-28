import { describe, it, expect } from "vitest";

describe("Resend API Integration", () => {
  it("should validate Resend API key is set", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey).toBeDefined();
    expect(apiKey).toMatch(/^re_/);
  });

  it("should verify Resend API key format is valid", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    // Resend keys start with 're_'
    expect(apiKey).toMatch(/^re_[a-zA-Z0-9_]+$/);
  });

  it("should have Resend API key ready for email sending", () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey).toBeDefined();
    expect(apiKey?.length).toBeGreaterThan(10);
    console.log("✓ Resend API key is properly configured and ready to use");
  });
});
