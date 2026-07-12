import { renderNavbar, initializeNavbar } from "../components/navbar.js";

import {
  fetchUsCrudeInventories,
  fetchCushingInventories,
} from "../services/eia.js";

export function renderApisPage() {
  const app = document.getElementById("app");

  app.innerHTML = `
        ${renderNavbar()}

        <div class="apis-page">
            <div class="apis-layout">
                <div class="apis-sidebar">
                    <button
                        class="api-button"
                        id="cushing-inventory-button"
                    >
                        Cushing Inventories
                    </button>

                    <button
                        class="api-button"
                        id="crude-inventory-button"
                    >
                        Crude Inventories
                    </button>

                    <button
                        class="api-button"
                        data-content="Crypto API data will appear here."
                    >
                        Crypto API
                    </button>

                    <button
                        class="api-button"
                        data-content="News API data will appear here."
                    >
                        News API
                    </button>

                    <button
                        class="api-button"
                        data-content="Analytics API data will appear here."
                    >
                        Analytics API
                    </button>
                </div>

                <div class="apis-display-card">
                    <div
                        id="api-display-content"
                        class="apis-display-content"
                    >
                        Select an API from the left panel.
                    </div>
                </div>
            </div>
        </div>
    `;

  initializeNavbar();

  initializeApisPage();
}

function initializeApisPage() {
  const buttons = document.querySelectorAll(".api-button");

  const displayBox = document.getElementById("api-display-content");
  const crudeInventoryButton = document.getElementById(
    "crude-inventory-button",
  );

  const cushingInventoryButton = document.getElementById(
    "cushing-inventory-button",
  );

  cushingInventoryButton.addEventListener("click", async () => {
    const response = await fetchCushingInventories();

    const latestData = response.response.data[0];

    displayBox.innerHTML = `
            <h2>
                Cushing Crude Inventories
            </h2>

            <br />

            <p>
                <strong>Date:</strong>
                ${latestData.period}
            </p>

            <br />

            <p>
                <strong>Inventory:</strong>
                ${latestData.value.toLocaleString()}
                ${latestData.units}
            </p>
        `;
  });

  crudeInventoryButton.addEventListener("click", async () => {
    const response = await fetchUsCrudeInventories();

    const latestData = response.response.data[0];

    displayBox.innerHTML = `
            <h2>
                U.S. Crude Inventories
            </h2>

            <br />

            <p>
                <strong>Date:</strong>
                ${latestData.period}
            </p>

            <br />

            <p>
                <strong>Inventory:</strong>
                ${latestData.value.toLocaleString()}
                ${latestData.units}
            </p>
        `;
  });
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const content = button.dataset.content;

      if (!content) {
        return;
      }

      displayBox.textContent = content;
    });
  });
}
