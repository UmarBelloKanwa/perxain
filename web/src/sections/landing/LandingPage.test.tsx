/**
 * @jest-environment jsdom
 */
import { render, screen } from "@tests/setup/test-utils";
import LandingPage from "@/sections/landing/LandingPage";

describe("LandingPage", () => {
  test("sends a visitor to sign in or to create an account", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        name: "When the work is due, get it done.",
      })
    ).toBeInTheDocument();

    const signInLinks = screen.getAllByRole("link", { name: "Sign in" });
    expect(signInLinks.length).toBeGreaterThan(0);
    for (const link of signInLinks) {
      expect(link).toHaveAttribute("href", "/auth/login");
    }

    const signUpLinks = [
      ...screen.getAllByRole("link", { name: "Create account" }),
      screen.getByRole("link", { name: "Get started" }),
      screen.getByRole("link", { name: "Create your account" }),
    ];
    for (const link of signUpLinks) {
      expect(link).toHaveAttribute("href", "/auth/signup");
    }
  });

  test("lists the jobs a team can get done", () => {
    render(<LandingPage />);

    for (const title of [
      "When the weekly update is due",
      "When a customer asks a hard question",
      "When a new teammate starts",
      "When a long document needs a decision",
    ]) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
  });
});
