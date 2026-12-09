import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Each test renders into a fresh document and sets up its own fetch stub.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
