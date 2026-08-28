import { describe, expect, it } from "vitest";

describe("Resend API Key Validation", () => {
  it("should have RESEND_API_KEY configured", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey).toBeDefined();
    expect(apiKey).toMatch(/^re_/);
  });

  it("should be able to validate the Resend API key", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY not configured");
    }

    // Test the API key by making a simple request to Resend
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "clint@finelinequalitypainting.com",
        to: "clint@finelinequalitypainting.com",
        subject: "Test Email",
        html: "<p>This is a test email to validate the API key.</p>",
      }),
    });

    // We expect either success (200-299) or a 422 error about the sender domain
    // Both indicate the API key is valid
    expect([200, 201, 422]).toContain(response.status);
    
    if (response.status === 422) {
      const data = await response.json();
      // If we get a 422, it should be about the sender domain not being verified
      // This is expected if the domain hasn't been verified with Resend yet
      expect(data.message || data.error).toBeDefined();
    }
  });
});
