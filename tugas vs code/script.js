document.addEventListener("DOMContentLoaded", () => {
    // Typing Effect
    const text = "Designer | Content Creator | Gamer 💕";
    let index = 0;
    const typingEl = document.getElementById("typing");

    function typingEffect() {
        if (index < text.length) {
            typingEl.innerHTML += text.charAt(index);
            index++;
            setTimeout(typingEffect, 100);
        }
    }

    typingEffect();

    // Scroll Animation
    const cards = document.querySelectorAll(".card");

    window.addEventListener("scroll", () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - 100;

            if (cardTop < triggerPoint) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    });
});
