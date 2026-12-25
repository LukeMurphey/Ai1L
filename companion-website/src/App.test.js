import React from "react";
import { render, fireEvent } from "@testing-library/react";
import App from "./App";
import downloads from "./downloads.json";
import { filterFiles, searchFiles, isSlide } from "./Downloads";

beforeEach(() => {
  window.location.hash = "";
});

test("renders download book link", () => {
  const { getByText } = render(<App />);
  expect(getByText(/Download book/i)).toBeInTheDocument();
});

test("buy link points to the printed book", () => {
  const { getByText } = render(<App />);
  const link = getByText(/Buy the printed book/i);
  expect(link.getAttribute("href")).toMatch(/lulu\.com/);
  expect(link.getAttribute("rel")).toMatch(/noopener/);
});

test("navigation marks the current page as active", () => {
  const { getByRole } = render(<App />);
  const nav = getByRole("navigation", { name: "Primary" });
  const home = nav.querySelector("a.is-active");
  expect(home.textContent).toBe("Get the Book");
});

test("downloads page lists every file and filters by search", () => {
  window.location.hash = "#/resources";
  const { container, getByPlaceholderText, getByText } = render(<App />);
  expect(container.querySelectorAll(".download-card")).toHaveLength(downloads.length);

  fireEvent.change(getByPlaceholderText(/Search/i), { target: { value: "Thomas Factor" } });
  expect(container.querySelectorAll(".download-card")).toHaveLength(1);

  fireEvent.change(getByPlaceholderText(/Search/i), { target: { value: "zzzz-no-match" } });
  expect(getByText(/No files match/i)).toBeInTheDocument();
});

test("slides filter only shows slides with a PowerPoint button", () => {
  window.location.hash = "#/prezos";
  const { container } = render(<App />);
  const cards = container.querySelectorAll(".download-card");
  expect(cards).toHaveLength(downloads.filter(isSlide).length);
  cards.forEach((card) => expect(card.textContent).toMatch(/PowerPoint/));
});

test("about page renders its three points", () => {
  window.location.hash = "#/about";
  const { container } = render(<App />);
  expect(container.querySelectorAll(".feature")).toHaveLength(3);
});

test("filter and search helpers", () => {
  const all = filterFiles(downloads, null).length;
  expect(filterFiles(downloads, "pptx").length + filterFiles(downloads, "downloads").length).toBe(all);
  expect(searchFiles(downloads, "").length).toBe(all);
  expect(searchFiles(downloads, "LEWIS").length).toBeGreaterThan(0);
});
