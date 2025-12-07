// Hiệu ứng fade-in khi cuộn
const faders = document.querySelectorAll('.fade-in');
const options = { threshold: 0.2 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, options);

faders.forEach(fader => appearOnScroll.observe(fader));

document.querySelectorAll(".mini-slider").forEach(slider => {
    const track = slider.querySelector(".mini-track");
    const slides = slider.querySelectorAll(".mini-slide");
    const prev = slider.querySelector(".mini-prev");
    const next = slider.querySelector(".mini-next");

    let index = 0;

    function update() {
        track.style.transform = `translateX(-${index * 100}%)`;
        slides.forEach(s => s.classList.remove("active"));
        slides[index].classList.add("active");
    }

    next.addEventListener("click", () => {
        index = (index + 1) % slides.length;
        update();
    });

    prev.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        update();
    });

    setInterval(() => {
        index = (index + 1) % slides.length;
        update();
    }, 3500);

    update();
});

