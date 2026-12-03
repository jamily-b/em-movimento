let intro = document.querySelector(".intro");

if (intro) {
    window.addEventListener("scroll", () => {
        let pos = intro.getBoundingClientRect().top;
        let screen = window.innerHeight;

        if (pos < screen - 150) {
            intro.classList.add("show");
        }
    });
}