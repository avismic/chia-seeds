import {
    renderNavbar,
    initializeNavbar,
} from '../components/navbar.js';

export function renderDashboardPage() {
    const app = document.getElementById('app');

    app.innerHTML = `
        ${renderNavbar()}

        <div class="dashboard-page">
            <div class="dashboard-card">
                <h1 class="dashboard-title">
                    Welcome to Chia Seeds
                </h1>

                <p class="dashboard-text">
                    You are logged in successfully.
                </p>
            </div>
        </div>
    `;

    initializeNavbar();
}