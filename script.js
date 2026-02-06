const video = document.getElementById("bg-video");
const fallback = document.querySelector(".video-fallback");

const updateVideo = () => {
  if (!video.duration) {
    return;
  }

  const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = scrollMax > 0 ? window.scrollY / scrollMax : 0;
  const targetTime = scrollProgress * video.duration;

  video.currentTime = targetTime;
};

const primeVideo = () => {
  video.pause();
  updateVideo();
};

const showFallback = () => {
  if (fallback) {
    fallback.classList.add("is-visible");
  }
};

video.addEventListener("loadedmetadata", primeVideo);
video.addEventListener("error", showFallback);
window.addEventListener("scroll", () => requestAnimationFrame(updateVideo));
window.addEventListener("resize", updateVideo);
