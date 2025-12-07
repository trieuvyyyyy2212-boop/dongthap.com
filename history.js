document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline li');
    const cards = document.querySelectorAll('.history-card');

    // Hiển thị card đầu tiên
    cards.forEach((card, i) => {
        card.style.display = i === 0 ? 'block' : 'none';

        const btn = card.querySelector('.flip-btn');
        const btnBack = card.querySelector('.flip-back-btn');

        if (btn) btn.onclick = e => {
            e.stopPropagation();
            card.classList.add('flip');
        };

        if (btnBack) btnBack.onclick = e => {
            e.stopPropagation();
            card.classList.remove('flip');
        };
    });

    function updateTimelineOpacity() {
        const activeIndex = [...timelineItems]
            .findIndex(item => item.classList.contains('active'));

        timelineItems.forEach((item, i) => {
            const diff = Math.abs(i - activeIndex);

            item.style.transition = "all .3s";

            if (diff === 0) {
                item.style.opacity = 1;
                item.style.transform = "scale(1)";
                item.style.borderBottom = "2px solid #1f4e44";
            } else if (diff === 1) {
                item.style.opacity = .55;
                item.style.transform = "scale(.96)";
                item.style.borderBottom = "2px solid transparent";
            } else {
                item.style.opacity = .25;
                item.style.transform = "scale(.92)";
                item.style.borderBottom = "2px solid transparent";
            }
        });
    }

    // Click timeline
    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            timelineItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const slide = item.dataset.slide;

            cards.forEach(c => {
                c.style.display = c.dataset.slide === slide ? 'block' : 'none';
                c.classList.remove('flip');
            });

            updateTimelineOpacity();
        });
    });

    updateTimelineOpacity();
});
