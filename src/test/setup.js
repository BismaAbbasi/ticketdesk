import "@testing-library/jest-dom/vitest";
import axios from "axios";
import { server } from "./server";
import { useAuthStore } from "../store/authstore";

axios.defaults.adapter = "http";

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));

afterEach(() => {
  server.resetHandlers();
  localStorage.clear();
  useAuthStore.setState({ user: null, token: null });
});

afterAll(() => server.close());