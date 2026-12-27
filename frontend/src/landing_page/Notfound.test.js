import React from "react";
import { render, screen } from "@testing-library/react";
import Notfound from "./Notfound";

test("announces the missing page and offers a route home", () => {
  const previousTitle = document.title;
  const { unmount } = render(<Notfound />);
  const name = "Page not found";
  expect(screen.getByRole("main", { name })).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByRole("heading", { name, level: 1 }));
  expect(document.title).toBe("Page not found | Stockify");
  expect(screen.getByRole("link", { name: "Return to homepage" }).getAttribute("href")).toBe("/");
  unmount();
  expect(document.title).toBe(previousTitle);
});
