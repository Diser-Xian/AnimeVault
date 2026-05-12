

let lastIndex = -1;

export async function initAnimePlayer() {

    const title = document.getElementById("title");
    const videoContainer = document.getElementById("videocontainer");
    const video = document.getElementById("vidSrc");
    const button = document.getElementById("generateBtn");
    const episodeSection = document.getElementById("episodeSection");

    button.addEventListener("click", async () => {

        const animeList = await fetchAnimeData();

        episodeSection.innerHTML = "";
        episodeSection.style.display = "grid";

        let randomIndex;

        if (animeList.length === 1) {
            randomIndex = 0;
        } else {
            do {
                randomIndex = Math.floor(Math.random() * animeList.length);
            } while (randomIndex === lastIndex);
        }

        lastIndex = randomIndex;

        const selectedAnime = animeList[randomIndex];
        const episodes = selectedAnime.episodes;

        episodes.forEach((ep) => {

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

        // auto play first episode
        if (episodes.length > 0) {
            title.textContent = episodes[0].title;
            video.src = episodes[0].vid;
            videoContainer.load();
            videoContainer.play();
        }
    });
}

export async function fetchAnimeData() {
    const response = await fetch("./data/animeLibrary.json");
    const data = await response.json();
    return data;
}