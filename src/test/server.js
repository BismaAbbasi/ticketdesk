import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

const fakeUser = {
  id: 1,
  name: "Sara",
  email: "user@test.com",
  password: "123456",
  role: "user",
};
const fakeTicket = {
  id: 1,
  title: "Cannot login to portal",
  description: "I get an error when I click login.",
  priority: "high",
  status: "open",
  createdBy: 1,
  createdAt: "2026-10-01",
};
export const server = setupServer(
  http.get("*/users", ({ request }) => {
    const url = new URL(request.url);
    const email = url.searchParams.get("email");
    const password = url.searchParams.get("password");
    const correct = email === fakeUser.email && password === fakeUser.password;
    return HttpResponse.json(correct ? [fakeUser] : []);
  }),

  http.get("*/tickets", () => HttpResponse.json([fakeTicket]))
);