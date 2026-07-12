import { renderLoginPage } from "../login/login.js";
import { renderDashboardPage } from "../dashboard/dashboard.js";
import { renderApisPage } from "../apis/apis.js";

import { isAuthenticated } from "../utils/auth.js";

export function initRouter() {
  const hash = window.location.hash || "#login";

  if (!isAuthenticated() && hash !== "#login") {
    window.location.hash = "#login";

    renderLoginPage();

    return;
  }

  switch (hash) {
    case "#login":
      renderLoginPage();
      break;

    case "#dashboard":
      renderDashboardPage();
      break;
    case "#apis":
      renderApisPage();
      break;
    default:
      renderLoginPage();
  }
}
