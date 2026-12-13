import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Header from "./Header";

afterEach(cleanup);
it("opens navigation and closes it after selecting a destination", () => {
  render(<Header />);
  const toggle = screen.getByRole("button", { name: "Open navigation" });
  const menu = document.getElementById("mobile-menu");
  expect(menu.hidden).toBe(true);
  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(menu.hidden).toBe(false);
  fireEvent.click(menu.querySelector('a[href="#projects"]'));
  expect(menu.hidden).toBe(true);
  fireEvent.click(toggle);
  fireEvent.keyDown(menu, { key: "Escape" });
  expect(menu.hidden).toBe(true);
});
