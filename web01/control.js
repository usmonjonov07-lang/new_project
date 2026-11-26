const carousel = document.querySelector("#featured-carousel");
const carouselButtons = document.querySelectorAll("[data-carousel-direction]");

carouselButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const slide = carousel.querySelector(".carousel-slide");
        const distance = slide.getBoundingClientRect().width + 16;
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        const direction = Number(button.dataset.carouselDirection);

        if (direction > 0 && carousel.scrollLeft >= maxScroll - 3) {
            carousel.scrollTo({ left: 0, behavior: "smooth" });
            return;
        }

        if (direction < 0 && carousel.scrollLeft <= 2) {
            carousel.scrollTo({ left: maxScroll, behavior: "smooth" });
            return;
        }

        carousel.scrollBy({ left: direction * distance, behavior: "smooth" });
    });
}); 