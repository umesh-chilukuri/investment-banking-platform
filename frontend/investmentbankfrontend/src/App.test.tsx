import { describe, test } from "vitest";
import App from "./App";
import { renderWithProviders } from "./tests/test-utils";

describe("App Component", () => {
  test("renders without crashing", () => {
    renderWithProviders(<App />);
  });
});
