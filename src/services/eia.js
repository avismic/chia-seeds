const EIA_API_KEY =
    '1cyDyKqyGSOdxUlifjGC5lBXnEXhxofN9DVWdWeC';

const EIA_BASE_URL =
    'https://api.eia.gov/v2/seriesid';

export async function fetchUsCrudeInventories() {
    const response = await fetch(
        `${EIA_BASE_URL}/PET.WCESTUS1.W?api_key=${EIA_API_KEY}`
    );

    return response.json();
}

export async function fetchCushingInventories() {
    const response = await fetch(
        `${EIA_BASE_URL}/PET.WCESTOK1.W?api_key=${EIA_API_KEY}`
    );

    return response.json();
}