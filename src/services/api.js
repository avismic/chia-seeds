import { API_BASE_URL } from '../config/env.js';

export async function loginUser(payload) {
    const response = await fetch(
        `${API_BASE_URL}/auth/login`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        }
    );

    return response.json();
}