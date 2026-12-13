/* =========================================================
   A Tale of Two Cities
   Slider controls and municipal-policy tabs
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Image sliders: arrows, dots, swipe and optional autoplay.
  document.querySelectorAll(".slider").forEach((slider) => {
    const track = slider.querySelector(".track");
    const dots = slider.querySelector(".dots");
    if (!track || !dots) return;

    const slides = Array.from(track.children);
    const slideCount = slides.length;
    let activeIndex = 0;
    let touchStartX = null;
    let autoplayTimer = null;

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
      dot.addEventListener("click", () => goToSlide(index));
      dots.appendChild(dot);
    });

    function updateDots() {
      Array.from(dots.children).forEach((dot, index) => {
        dot.classList.toggle("on", index === activeIndex);
        dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
      });
    }

    function stopAutoplay() {
      if (autoplayTimer) window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function startAutoplay() {
      stopAutoplay();
      const delay = Number(slider.dataset.auto || 0);
      if (delay > 0 && slideCount > 1) {
        autoplayTimer = window.setInterval(() => {
          goToSlide(activeIndex + 1, false);
        }, delay);
      }
    }

    function goToSlide(index, restartTimer = true) {
      activeIndex = (index + slideCount) % slideCount;
      track.style.transform = `translateX(-${activeIndex * 100}%)`;
      updateDots();
      if (restartTimer) startAutoplay();
    }

    slider.querySelector(".prev")?.addEventListener("click", () => goToSlide(activeIndex - 1));
    slider.querySelector(".next")?.addEventListener("click", () => goToSlide(activeIndex + 1));

    slider.addEventListener("pointerdown", (event) => {
      touchStartX = event.clientX;
    });

    slider.addEventListener("pointerup", (event) => {
      if (touchStartX === null) return;
      const delta = event.clientX - touchStartX;
      if (Math.abs(delta) > 50) goToSlide(activeIndex + (delta < 0 ? 1 : -1));
      touchStartX = null;
    });

    slider.addEventListener("pointercancel", () => { touchStartX = null; });
    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);

    goToSlide(0);
  });

  // Municipal policy tabs.
  const tabButtons = Array.from(document.querySelectorAll(".tabs button"));
  const policyPanes = Array.from(document.querySelectorAll(".pane"));

  tabButtons.forEach((button) => {
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", button.classList.contains("on") ? "true" : "false");

    button.addEventListener("click", () => {
      const targetId = button.dataset.t;

      tabButtons.forEach((tab) => {
        const selected = tab === button;
        tab.classList.toggle("on", selected);
        tab.setAttribute("aria-selected", selected ? "true" : "false");
      });

      policyPanes.forEach((pane) => {
        const selected = pane.id === targetId;
        pane.classList.toggle("on", selected);
        pane.hidden = !selected;
      });
    });
  });

  // Keep the inactive policy panel out of the accessibility tree.
  policyPanes.forEach((pane) => {
    pane.hidden = !pane.classList.contains("on");
  });
});
