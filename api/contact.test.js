import { expect, it, vi } from "vitest";
import { deliverContact } from "./contact";
const env = { EMAILJS_SERVICE_ID: "service", EMAILJS_TEMPLATE_ID: "template", EMAILJS_PUBLIC_KEY: "public", EMAILJS_PRIVATE_KEY: "private" };
const body = { from_name: " Test ", user_email: "test@example.com", message: " Hello " };
it("keeps credentials on the server and maps template fields", async () => {
  const send = vi.fn().mockResolvedValue({ ok: true });
  expect(await deliverContact(body, env, send)).toEqual({ status: 200, body: { success: true } });
  const payload = JSON.parse(send.mock.calls[0][1].body);
  expect(payload.accessToken).toBe("private");
  expect(payload.template_params).toEqual({ from_name: "Test", user_name: "Test", user_email: "test@example.com", message: "Hello" });
});
it("does not contact the provider for missing config or invalid input", async () => {
  const send = vi.fn();
  expect((await deliverContact(body, {}, send)).status).toBe(503);
  expect((await deliverContact({ ...body, user_email: "invalid" }, env, send)).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
});
it("does not expose provider details or credentials on failure", async () => {
  const result = await deliverContact(body, env, vi.fn().mockResolvedValue({ ok: false, status: 400 }));
  expect(result.status).toBe(502);
  expect(JSON.stringify(result.body)).not.toContain("private");
});
