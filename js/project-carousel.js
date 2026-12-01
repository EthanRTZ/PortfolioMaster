document.querySelectorAll("[data-project-carousel]").forEach((carousel) => {
    const viewport = carousel.querySelector(".project-carousel-viewport");
    const track = carousel.querySelector(".project-carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".project-carousel-slide"));
    const previousButton = carousel.querySelector("[data-carousel-previous]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    const status = carousel.querySelector("[data-carousel-status]");

    if (!viewport || !track || !previousButton || !nextButton || !status) {
        return;
    }

    if (slides.length === 0) {
        previousButton.disabled = true;
        nextButton.disabled = true;
        status.textContent = "Aucune image disponible.";
        return;
    }

    previousButton.disabled = slides.length < 2;
    nextButton.disabled = slides.length < 2;

    const getCurrentIndex = () => {
        const viewportLeft = viewport.getBoundingClientRect().left;
        return slides.reduce((closestIndex, slide, index) => {
            const closestDistance = Math.abs(
                slides[closestIndex].getBoundingClientRect().left - viewportLeft
            );
            const distance = Math.abs(
                slide.getBoundingClientRect().left - viewportLeft
            );

            return distance < closestDistance ? index : closestIndex;
        }, 0);
    };

    const updateStatus = () => {
        status.textContent = `${getCurrentIndex() + 1} / ${slides.length}`;
    };

    const showSlide = (index) => {
        const target = slides[index];
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        viewport.scrollTo({
            left: viewport.scrollLeft
                + target.getBoundingClientRect().left
                - viewport.getBoundingClientRect().left,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    };

    previousButton.addEventListener("click", () => {
        showSlide(Math.max(0, getCurrentIndex() - 1));
    });

    nextButton.addEventListener("click", () => {
        showSlide(Math.min(slides.length - 1, getCurrentIndex() + 1));
    });

    viewport.addEventListener("scroll", updateStatus, { passive: true });
    updateStatus();
});
