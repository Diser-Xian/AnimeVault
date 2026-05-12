
export async function fetchAnimeData() {
    const response = await fetch("./data/animeLibrary.json");
    const data = await response.json();
    return data;
}
