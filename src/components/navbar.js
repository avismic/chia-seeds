import { logout } from "../utils/auth.js";

export function renderNavbar() {
  return `
    <nav class="navbar">
        <div class="navbar-left">
            <a
                href="#dashboard"
                class="navbar-brand"
            >
                Chia Seeds
            </a>

            <div class="navbar-links">
                <a
                    href="#dashboard"
                    class="navbar-link"
                >
                    Dashboard
                </a>

                <a
                    href="#apis"
                    class="navbar-link"
                >
                    APIs
                </a>
            </div>
        </div>

        <button
            id="logout-button"
            class="navbar-logout-button"
        >
            Logout
        </button>
    </nav>
`;
}

export function initializeNavbar() {
  const logoutButton = document.getElementById("logout-button");

  logoutButton.addEventListener("click", () => {
    logout();

    window.location.hash = "#login";
  });
}
