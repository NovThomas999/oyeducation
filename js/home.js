const albumPhotos = document.querySelectorAll(".hero-album .album-slide");
const albumSlots = ["album-slot-a", "album-slot-b", "album-slot-c"];

if (albumPhotos.length === 3) {
  let currentOrder = [...albumSlots];
  let visibleIndex = 0;

  window.setInterval(() => {
    currentOrder = [currentOrder[2], currentOrder[0], currentOrder[1]];
    visibleIndex = (visibleIndex + 1) % albumPhotos.length;

    albumPhotos.forEach((photo, index) => {
      photo.classList.remove(...albumSlots);
      photo.classList.add(currentOrder[index]);
      photo.classList.toggle("is-visible", index === visibleIndex);
    });
  }, 2800);
}
