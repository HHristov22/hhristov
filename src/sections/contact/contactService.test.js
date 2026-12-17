import { afterEach, expect, it, vi } from "vitest";
import { sendContactMessage } from "./contactService";
afterEach(() => vi.unstubAllGlobals());
it("submits the form to the same-origin server without credentials", async () => {
  const request = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
  vi.stubGlobal("fetch", request);
  await sendContactMessage({ name: "Test", email: "test@example.com", message: "Hello" });
  expect(request).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ body: JSON.stringify({ from_name: "Test", user_email: "test@example.com", message: "Hello" }) }));
});
it("shows the server error and rejects non-JSON success responses", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce({ ok: false, json: async () => ({ error: "Service unavailable" }) }).mockResolvedValueOnce({ ok: true, json: async () => { throw new Error(); } }));
  await expect(sendContactMessage({})).rejects.toThrow("Service unavailable");
  await expect(sendContactMessage({})).rejects.toThrow("Unable to send");
});
