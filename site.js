const menu = document.querySelector("#mobile-menu");
const menuButton = document.querySelector('[aria-controls="mobile-menu"]');
const booksDropdowns = document.querySelectorAll(".books-dropdown");

function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (!open) {
    menu.querySelector(".books-dropdown").open = false;
  }
}

menuButton.addEventListener("click", () => setMenu(menu.hidden));
document.addEventListener("click", (event) => {
  for (const dropdown of booksDropdowns) {
    if (!dropdown.contains(event.target)) dropdown.open = false;
  }
  if (
    !menu.hidden &&
    (event.target.closest("a") || !event.target.closest(".mobile-navigation"))
  ) {
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const dropdown = [...booksDropdowns].find((item) => item.open);
  if (dropdown) {
    dropdown.open = false;
    dropdown.querySelector("summary").focus();
  } else if (!menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll('[aria-controls^="faq-"]').forEach((question) => {
  const answer = document.getElementById(
    question.getAttribute("aria-controls"),
  );
  question.addEventListener("click", () => {
    const open = question.getAttribute("aria-expanded") === "false";
    question.setAttribute("aria-expanded", String(open));
    answer.classList.toggle("expanded", open);
    answer.inert = !open;
    question.querySelector(".icon").classList.toggle("expanded-icon", open);
  });
  question.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      question.click();
    }
  });
});

const gallery = document.querySelector("#gallery-viewer");
if (gallery) {
  const grid = document.querySelector(".gallery-grid");
  const additionalPhotos = document.querySelector("#additional-gallery-photos");
  const photos = [...grid.children, ...additionalPhotos.content.children];
  const visibleCount = grid.childElementCount;

  for (let index = 0; index < visibleCount; index += 1) {
    const randomIndex = index + Math.floor(Math.random() * (photos.length - index));
    [photos[index], photos[randomIndex]] = [photos[randomIndex], photos[index]];
  }

  const links = photos.slice(0, visibleCount);
  grid.replaceChildren(...links);
  const photo = gallery.querySelector("img");
  const caption = gallery.querySelector("figcaption");
  let current = 0;

  function showImage(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    photo.src = link.href;
    photo.alt = link.querySelector("img").alt;
    caption.textContent = photo.alt;
  }

  links.forEach((link, index) =>
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      showImage(index);
      gallery.showModal();
    }),
  );
  gallery
    .querySelector("[data-close]")
    .addEventListener("click", () => gallery.close());
  gallery
    .querySelector("[data-previous]")
    .addEventListener("click", () => showImage(current - 1));
  gallery
    .querySelector("[data-next]")
    .addEventListener("click", () => showImage(current + 1));
  gallery.addEventListener("click", (event) => {
    if (event.target === gallery) gallery.close();
  });
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showImage(current - 1);
    if (event.key === "ArrowRight") showImage(current + 1);
  });
}
