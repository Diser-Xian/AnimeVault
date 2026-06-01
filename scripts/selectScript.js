    import { fetchAnimeData } from "./animeService.js";
    import { initAnimePlayer } from "./generate.js";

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

    const selectedIndex = e.target.value;
    const selectedAnime = animeList[selectedIndex];

    const title = document.getElementById("title");
    const videoContainer = document.getElementById("videocontainer");
    const video = document.getElementById("vidSrc");
    const episodeSection = document.getElementById("episodeSection");

    episodeSection.innerHTML = "";

    selectedAnime.episodes.forEach((ep) => {

        const btn = document.createElement("button");

        btn.className = "epvid";
        btn.textContent = ep.title;

        btn.addEventListener("click", () => {
            title.textContent = ep.title;
            video.src = ep.vid;
            videoContainer.load();
            videoContainer.play();
        });

        episodeSection.appendChild(btn);
    });

    // autoplay first episode
    if (selectedAnime.episodes.length > 0) {
        title.textContent = selectedAnime.episodes[0].title;
        video.src = selectedAnime.episodes[0].vid;
        videoContainer.load();
    }
});
    }