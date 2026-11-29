import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Navbar } from "@/components/Navbar";

function scrollToPosition(position: number) {
  Object.defineProperty(window, "scrollY", { configurable: true, value: position });
  fireEvent.scroll(window);
}

afterEach(() => {
  cleanup();
  scrollToPosition(0);
});

describe("Scroll navigation", () => {
  it("hides at the top and appears after scrolling down", () => {
    render(<Navbar />);
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    scrollToPosition(100);
    expect(screen.getByRole("banner")).toBeVisible();
    scrollToPosition(0);
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
  });

  it("closes the mobile menu when returning to the top", () => {
    render(<Navbar />);
    scrollToPosition(100);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
    scrollToPosition(0);
    scrollToPosition(100);
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  });
});