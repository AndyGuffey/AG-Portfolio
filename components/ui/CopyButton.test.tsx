import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { CopyButton } from "@/components/ui/CopyButton";

afterEach(() => vi.unstubAllGlobals());

describe("CopyButton", () => {
  it("copies the value and confirms it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<CopyButton value="andy@example.com" label="email address" />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /copy email address/i }));
    });

    expect(writeText).toHaveBeenCalledWith("andy@example.com");
    expect(screen.getByRole("status")).toHaveTextContent("email address copied");
  });

  it("stays quiet when the clipboard is blocked", async () => {
    vi.stubGlobal("navigator", {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });
    render(<CopyButton value="andy@example.com" label="email address" />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });

    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});
