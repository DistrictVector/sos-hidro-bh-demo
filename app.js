document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector("[data-form-notice]")?.classList.add("show");
  });
});

const reviewSection = document.querySelector("[data-review-section]");
const reviewModal = document.querySelector("[data-review-modal]");
const reviewModalImg = document.querySelector("[data-review-modal-img]");
const reviewModalName = document.querySelector("[data-review-modal-name]");
const reviewModalLocation = document.querySelector("[data-review-modal-location]");
const reviewModalText = document.querySelector("[data-review-modal-text]");
let activeReviewCard = null;

document.querySelectorAll(".review-track").forEach((track) => {
  if (track.dataset.marqueeReady) return;

  Array.from(track.children).forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("tabindex", "-1");
    clone.dataset.reviewClone = "true";
    track.appendChild(clone);
  });

  track.dataset.marqueeReady = "true";
});

if (reviewSection) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        reviewSection.classList.add("is-in-view");
        observer.disconnect();
      }
    },
    { threshold: 0.28 }
  );

  observer.observe(reviewSection);
}

const openReviewModal = (card) => {
  if (!reviewModal || !reviewModalImg || !reviewModalName || !reviewModalLocation || !reviewModalText) return;

  activeReviewCard = card;
  reviewModalImg.src = card.dataset.reviewImg || "";
  reviewModalImg.alt = `Foto de perfil de ${card.dataset.reviewName || "cliente"}`;
  reviewModalName.textContent = card.dataset.reviewName || "Avaliação";
  reviewModalLocation.textContent = card.dataset.reviewLocation || "";
  reviewModalText.textContent = card.dataset.reviewText || card.querySelector("p")?.textContent || "";
  reviewModal.classList.add("open");
  reviewModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  reviewModal.querySelector(".review-modal-close")?.focus();
};

const closeReviewModal = () => {
  if (!reviewModal) return;

  reviewModal.classList.remove("open");
  reviewModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  activeReviewCard?.focus();
};

document.querySelectorAll(".review-card[role='button']").forEach((card) => {
  card.addEventListener("click", () => openReviewModal(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openReviewModal(card);
    }
  });
});

document.querySelectorAll("[data-review-close]").forEach((element) => {
  element.addEventListener("click", closeReviewModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeReviewModal();
});
