import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useContactForm } from "./useContactForm";
import { sendContactMessage } from "./contactService";

vi.mock("./contactService", () => ({ sendContactMessage: vi.fn() }));
const event = { preventDefault() {} };
function fill(result) {
  act(() => {
    for (const [name, value] of Object.entries({ name: "Hristo", email: "test@example.com", message: "Hello" })) {
      result.current.updateField({ target: { name, value } });
    }
  });
}

describe("contact submission", () => {
  beforeEach(() => vi.resetAllMocks());
  it("blocks duplicate submissions and clears the form after success", async () => {
    let resolve;
    sendContactMessage.mockImplementation(() => new Promise((done) => { resolve = done; }));
    const { result } = renderHook(useContactForm);
    fill(result);
    act(() => { result.current.submit(event); result.current.submit(event); });
    expect(result.current.status).toBe("submitting");
    expect(sendContactMessage).toHaveBeenCalledTimes(1);
    expect(sendContactMessage).toHaveBeenCalledWith({ name: "Hristo", email: "test@example.com", message: "Hello" });
    await act(async () => resolve());
    expect(result.current.status).toBe("success");
    expect(result.current.values).toEqual({ name: "", email: "", message: "" });
  });
  it("preserves the message after failure and allows retry", async () => {
    sendContactMessage.mockRejectedValueOnce(new Error("Service unavailable")).mockResolvedValueOnce(undefined);
    const { result } = renderHook(useContactForm);
    fill(result);
    await act(async () => result.current.submit(event));
    expect(result.current.status).toBe("error");
    expect(result.current.error).toBe("Service unavailable");
    expect(result.current.values.message).toBe("Hello");
    await act(async () => result.current.submit(event));
    await waitFor(() => expect(result.current.status).toBe("success"));
  });
});
