import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "./App";

beforeEach(() => {
  vi.stubGlobal("scrollTo", vi.fn());
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true, addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => { cleanup(); window.history.replaceState(null, "", "/"); vi.unstubAllGlobals(); });
it("opens a project directly and returns to the home project section", async () => {
  window.history.replaceState(null, "", "/#/projects/ai-infocus");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("AI-Infocus");
  expect(screen.getByRole("heading", { name: "From ingestion to publication." })).toBeTruthy();
  expect(screen.getByRole("link", { name: /View source/ }).href).toContain("github.com/HHristov22/ai-infocus");
  await act(async () => { window.location.hash = "projects"; window.dispatchEvent(new Event("hashchange")); });
  await waitFor(() => expect(screen.getByRole("heading", { name: "Built to explore." })).toBeTruthy());
  expect(screen.getByRole("link", { name: "Explore AI-Infocus" }).getAttribute("href")).toBe("#/projects/ai-infocus");
});
it("shows a recovery link for unknown project URLs", () => {
  window.history.replaceState(null, "", "/#/projects/missing");
  render(<App />);
  expect(screen.getByRole("heading", { name: "Project not found" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Back to projects" }).getAttribute("href")).toBe("#projects");
});
