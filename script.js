const element = document.querySelector(".element");

if (element) {
  const canHover = window.matchMedia("(hover: hover)");
  const allowsMotion = window.matchMedia(
    "(prefers-reduced-motion: no-preference)"
  );

  function playWobble() {
    if (!canHover.matches || !allowsMotion.matches) {
      return;
    }

    // إزالة الصنف وإعادته لإعادة تشغيل الحركة عند كل تفاعل.
    element.classList.remove("is-wobbling");
    void element.offsetWidth;
    element.classList.add("is-wobbling");
  }

  element.addEventListener("pointerenter", playWobble);
  element.addEventListener("focus", playWobble);

  element.addEventListener("animationend", (event) => {
    if (event.animationName === "hover-wobble") {
      element.classList.remove("is-wobbling");
    }
  });
}
