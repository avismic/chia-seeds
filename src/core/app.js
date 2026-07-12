import { initRouter } from "./router.js";

document.addEventListener("DOMContentLoaded", () => {
  initRouter();

  window.addEventListener("hashchange", initRouter);
});
