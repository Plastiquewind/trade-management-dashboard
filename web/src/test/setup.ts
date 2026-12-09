import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom has no modal dialog support; these stand-ins only toggle the open state.
HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
  this.open = true;
};
HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
  this.open = false;
  this.dispatchEvent(new Event("close"));
};

// Each test renders into a fresh document and sets up its own fetch stub.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
