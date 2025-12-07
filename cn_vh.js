let index = 0;

const slides = document.querySelectorAll(".slide");

function updateSlider() {
    slides.forEach((slide, i) => {
        const offset = i - index;

        if (offset === 0) {
            slide.style.transform = "translateX(0) scale(1) rotateY(0deg)";
            slide.style.opacity = "1";
            slide.style.zIndex = "10";
        }
        else if (offset === -1) {
            slide.style.transform = "translateX(-220px) scale(0.8) rotateY(25deg)";
            slide.style.opacity = "0.6";
            slide.style.zIndex = "8";
        }
        else if (offset === 1) {
            slide.style.transform = "translateX(220px) scale(0.8) rotateY(-25deg)";
            slide.style.opacity = "0.6";
            slide.style.zIndex = "8";
        }
        else {
            slide.style.opacity = "0";
            slide.style.zIndex = "1";
        }
    });
}

document.querySelector(".next").onclick = () => {
    index = (index + 1) % slides.length;
    updateSlider();
};

document.querySelector(".prev").onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    updateSlider();
};

updateSlider();
