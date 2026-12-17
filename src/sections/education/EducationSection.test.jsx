import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import EducationSection from "./EducationSection";

afterEach(cleanup);
it("opens a certificate preview, keeps its credential link and closes with Escape", async () => {
  render(<EducationSection />);
  const trigger = screen.getByRole("button", { name: "Enlarge JavaScript certificate" });
  trigger.focus();
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: "JavaScript certificate" });
  expect(dialog.querySelector("img").getAttribute("src")).toBe("/images/certificate_udemy_js_image.webp");
  expect(screen.getByRole("link", { name: /Open credential/ }).getAttribute("href")).toContain("udemy.com/certificate/");
  fireEvent.keyDown(dialog, { key: "Escape", code: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(trigger);
});
