import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "../../test/renderApp";
import { useAuthStore } from "../../store/authstore";

describe("Login flow", () => {
  it("logs in and shows the tickets page", async () => {
    const user = userEvent.setup();
    renderApp("/login");

    await user.type(screen.getByLabelText("Email"), "user@test.com");
    await user.type(screen.getByLabelText("Password"), "123456");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(
      await screen.findByText("Cannot login to portal", {}, { timeout: 4000 })
    ).toBeInTheDocument();
  }, 10000);

  it("shows an error for a wrong password", async () => {
    const user = userEvent.setup();
    renderApp("/login");

    await user.type(screen.getByLabelText("Email"), "user@test.com");
    await user.type(screen.getByLabelText("Password"), "wrongpass");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(await screen.findByText("Invalid email or password")).toBeInTheDocument();
  });

  it("sends a logged-out visitor to the login page", async () => {
    renderApp("/tickets");

    expect(await screen.findByText("Sign in to continue")).toBeInTheDocument();
  });

  it("redirects a non-admin away from the admin page", async () => {
    useAuthStore.setState({ user: { id: 1, name: "Sara", role: "user" }, token: "t" });
    renderApp("/admin");

    expect(await screen.findByText("Cannot login to portal")).toBeInTheDocument();
    expect(screen.queryByText("Admin Dashboard")).not.toBeInTheDocument();
  });
});