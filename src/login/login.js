import { loginUser } from "../services/api.js";
import { saveToken } from "../utils/auth.js";

export function renderLoginPage() {
  const app = document.getElementById("app");

  app.innerHTML = `
        <div class="login-page">
            <div class="login-card">
                <h1 class="login-title">Login</h1>

                <form class="login-form" id="login-form">
                    <div class="login-field">
                        <label>Username</label>

                        <input
                            id="username"
                            type="text"
                            placeholder="Enter username"
                        />
                    </div>

                    <div class="login-field">
                        <label>Password</label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter password"
                        />
                    </div>

                    <button
                        type="submit"
                        class="login-button"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    `;

  initializeLoginForm();
}

function initializeLoginForm() {
  const form = document.getElementById("login-form");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    const response = await loginUser({
      username,
      password,
    });

    console.log(response);

    if (response.success) {
      saveToken(response.token);

      window.location.hash = "#dashboard";
    } else {
      alert(response.message);
    }
  });
}
