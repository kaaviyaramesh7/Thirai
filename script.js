const galleryMap = {
  dianasri: [
    "images/dianasri-01.jpg","images/dianasri-02.jpg","images/dianasri-03.jpg",
    "images/dianasri-04.jpg","images/dianasri-05.jpg"
  ],
  wedding: [
    "images/ashwin-bhuvaneswari-wedding-01.jpg",
    "images/ashwin-bhuvaneswari-wedding-02.jpg",
    "images/ashwin-bhuvaneswari-wedding-03.jpg"
  ],
  irulan: ["images/irulan-01.jpg","images/irulan-02.jpg","images/irulan-03.jpg"]
};
const box = document.getElementById("lightbox");
const boxImage = box.querySelector(".lightbox-image");
const count = box.querySelector(".lightbox-count");
let activeGallery = [];
let activeIndex = 0;

function showImage(index) {
  activeIndex = (index + activeGallery.length) % activeGallery.length;
  boxImage.src = activeGallery[activeIndex];
  boxImage.alt = "Album photo " + (activeIndex + 1);
  count.textContent = String(activeIndex + 1).padStart(2, "0") + " / " + String(activeGallery.length).padStart(2, "0");
}
function openGallery(name, index) {
  activeGallery = galleryMap[name] || [];
  if (!activeGallery.length) return;
  showImage(index);
  box.classList.add("open");
  box.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeGallery() {
  box.classList.remove("open");
  box.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-gallery]").forEach(card => {
  card.addEventListener("click", () => openGallery(card.dataset.gallery, Number(card.dataset.index)));
});
box.querySelector(".lightbox-close").addEventListener("click", closeGallery);
box.querySelector(".lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
box.querySelector(".lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
box.addEventListener("click", event => { if (event.target === box) closeGallery(); });
document.addEventListener("keydown", event => {
  if (!box.classList.contains("open")) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") showImage(activeIndex - 1);
  if (event.key === "ArrowRight") showImage(activeIndex + 1);
});
