import { initAnimePlayer } from "./generate.js";
import { initAnimeSelector } from "./selectScript.js";

initAnimePlayer();
initAnimeSelector();

// Prevent video download by disabling right-click
const videoContainer = document.getElementById('videocontainer');
if (videoContainer) {
  videoContainer.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
  });
}

// Prevent dragging video
if (videoContainer) {
  videoContainer.addEventListener('dragstart', (e) => {
    e.preventDefault();
    return false;
  });
}