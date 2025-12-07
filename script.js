// Menu toggle and interactions
document.addEventListener('DOMContentLoaded', function () {
  // menu toggle
  document.querySelectorAll('.menu-btn, .menu-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      if (nav) nav.classList.toggle('open');
    });
  });

  // hide loading after small delay
  const ld = document.getElementById('loading');
  if (ld) setTimeout(() => ld.style.display = 'none', 600);

  // back to top and header change on scroll
  const back = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) back.style.display = 'block'; else back.style.display = 'none';
    const h = document.querySelector('.header');
    if (h) { if (window.scrollY > 20) h.classList.add('scrolled'); else h.classList.remove('scrolled'); }
  });
  if (back) back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // scroll reveal
  const reveal = () => document.querySelectorAll('.reveal').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight - 80) el.classList.add('show');
  });
  window.addEventListener('scroll', reveal); reveal();

  // hero subtle parallax motion
  const heroImg = document.querySelector('.hero .hero-img');
  if (heroImg) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX - window.innerWidth / 2) / 140;
      const y = (e.clientY - window.innerHeight / 2) / 220;
      heroImg.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
    });
  }

  /* slider simple for each .slider
  document.querySelectorAll('.slider').forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const slides = slider.querySelectorAll('.slide');
    let idx = 0;
    const next = () => { idx = (idx + 1) % slides.length; track.style.transform = `translateX(-${idx * 100}%)`; };
    const prev = () => { idx = (idx - 1 + slides.length) % slides.length; track.style.transform = `translateX(-${idx * 100}%)`; };
    slider.querySelectorAll('.slider-next').forEach(b => b.addEventListener('click', next));
    slider.querySelectorAll('.slider-prev').forEach(b => b.addEventListener('click', prev));
    setInterval(next, 4500);
  });*/

  // lightbox
  const lightbox = document.getElementById('lightbox');
  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      const src = this.getAttribute('data-src') || this.href;
      lightbox.querySelector('img').src = src;
      lightbox.classList.add('show');
    });
  });
  if (lightbox) lightbox.addEventListener('click', () => lightbox.classList.remove('show'));

  // modal recipe open/close
  document.querySelectorAll('[data-recipe]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-recipe');
      const modal = document.getElementById(id);
      if (modal) modal.classList.add('show');
    });
  });
  document.querySelectorAll('.modal .close').forEach(btn => btn.addEventListener('click', function () {
    this.closest('.modal').classList.remove('show');
  }));

  // lazy load attr
  document.querySelectorAll('img').forEach(img => { if (!img.loading) img.loading = 'lazy'; });
});
// footer.js
document.addEventListener('DOMContentLoaded', () => {
  fetch('footer.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('footer-placeholder').innerHTML = data;
    })
    .catch(err => console.error('Lỗi load footer:', err));
});

// slider simple for each .slider
document.querySelectorAll('.slider').forEach(slider => {
  const track = slider.querySelector('.slider-track');
  const slides = slider.querySelectorAll('.slide');
  const total = slides.length;

  const btnPrev = slider.querySelector('.slider-prev');
  const btnNext = slider.querySelector('.slider-next');

  let idx = 0;

  const update = () => {
    track.style.transform = `translateX(-${idx * 100}%)`;
    // luôn hiển thị nút đúng
    btnPrev.style.display = idx === 0 ? 'none' : 'block';
    btnNext.style.display = idx === total - 1 ? 'none' : 'block';
  };

  const next = () => {
    if (idx < total - 1) {
      idx++;
      update();
    }
  };

  const prev = () => {
    if (idx > 0) {
      idx--;
      update();
    }
  };

  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);

  // Auto slide: dừng khi tới cuối
  let autoSlide = setInterval(() => {
    if (idx < total - 1) next();
  }, 4500);

  // Reset interval khi bấm tay
  [btnNext, btnPrev].forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(autoSlide);
      autoSlide = setInterval(() => { if (idx < total - 1) next(); }, 4500);
    });
  });

  update(); // lần đầu
});
