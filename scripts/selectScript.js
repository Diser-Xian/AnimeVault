import { fetchAnimeData } from "./animeService.js";

export async function initAnimeSelector() {

    const select = document.getElementById("animeselect");

    const animeList = await fetchAnimeData();

    animeList.forEach((anime, index) => {

        const option = document.createElement("option");

        option.value = index;
        option.textContent = anime.title;

        select.appendChild(option);
    });

    select.addEventListener("change", (e) => {
        const selectedAnime = e.target.value;
    });
}