import React from "react";
import { render, screen, act } from "@testing-library/react";
import DotLoading from "../index"; // Adjust the import path as necessary

// Mock CSS Module (if needed)
jest.mock("../styles.css", () => ({}));

describe("DotLoading", () => {
  it("should render and contain the correct elements", () => {
    render(<DotLoading />);

    // Check if the Card component is present
    expect(screen.getByRole("presentation")).toBeInTheDocument();

    // Check if all dot elements are rendered
    const dots = screen.getAllByRole("presentation-dot");
    expect(dots.length).toBe(3);
    dots.forEach((dot) => {
      expect(dot).toHaveClass("dot");
    });
  });

  it("should start animation loop and apply styles", async () => {
    render(<DotLoading />);

    // Wait for the animation to start
    await act(async () => {
      // Wait a bit to let the animations trigger
      await new Promise((r) => setTimeout(r, 600)); // wait longer than animation duration
    });

    // Check that dots have opacity changes (note: direct style checks might be limited)
    const dots = screen.getAllByRole("presentation-dot");
    
    expect(dots[0]).toHaveStyle("opacity: 0");
    expect(dots[1]).toHaveStyle("opacity: 1");
    expect(dots[2]).toHaveStyle("opacity: 1");
  });
});
