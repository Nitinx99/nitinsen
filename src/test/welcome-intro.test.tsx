import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { WELCOME_SEEN_KEY, WelcomeIntro } from "@/components/welcome-intro";

describe("Welcome intro", () => {
  beforeEach(() => window.sessionStorage.clear());
  afterEach(cleanup);

  it("shows the greeting on the first visit of a session", () => {
    render(<WelcomeIntro />);

    const intro = screen.getByTestId("welcome-intro");
    expect(intro.textContent).toContain("राम राम");
    expect(intro.textContent).toContain("BONJOUR");
    expect(window.sessionStorage.getItem(WELCOME_SEEN_KEY)).toBe("1");
  });

  it("does not play again in the same session", () => {
    render(<WelcomeIntro />);
    cleanup();

    render(<WelcomeIntro />);

    expect(screen.queryByTestId("welcome-intro")).toBeNull();
  });
});
