const welcome = document.getElementById("welcome");
const birthday = document.getElementById("birthday");
const gallery = document.getElementById("gallery");
const letter = document.getElementById("letter");

const openBtn = document.getElementById("openBtn");
const galleryBtn = document.getElementById("galleryBtn");
const letterBtn = document.getElementById("letterBtn");

const letterPaper = document.getElementById("letterPaper");
const petalsBox = document.getElementById("petals");

const book = document.getElementById("book");
const bookCover = document.getElementById("bookCover");
const bookPage = document.getElementById("bookPage");

const intro = document.getElementById("intro");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Opening intro animation ---------- */

let introDone = false;

function endIntro() {
    if (introDone) return;
    introDone = true;

    document.body.classList.add("ready");         // starts the welcome build-in
    document.body.classList.remove("intro-lock"); // lets the page scroll again

    if (!intro) return;

    intro.classList.add("leave");
    setTimeout(() => intro.remove(), reduceMotion ? 0 : 1000);

    // Sparkle burst as the intro fades away
    if (!reduceMotion && typeof confetti === "function") {
        confetti({
            particleCount: 80,
            spread: 100,
            origin: { y: 0.55 },
            colors: ["#f4a6b8", "#cdb8f0", "#f8dfa6", "#ffffff"]
        });
    }
}

if (!intro) {
    endIntro();
} else {
    // Only continues when the person taps / presses Enter or Space
    intro.addEventListener("click", endIntro);
    document.addEventListener("keydown", (e) => {
        if (!introDone && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            endIntro();
        }
    });
}
/* ---------- Screen switching ---------- */

function showScreen(screen) {
    [welcome, birthday, gallery, letter].forEach((s) => s.classList.add("hidden"));
    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });
}

/* ---------- Book (opening cover) ---------- */

function closeBook() {
    book.classList.remove("open");
    bookPage.inert = true;
    bookCover.tabIndex = 0;
    bookCover.removeAttribute("aria-hidden");
}

function openBook() {
    if (book.classList.contains("open")) return;

    book.classList.add("open");
    bookPage.inert = false;
    bookCover.tabIndex = -1;
    bookCover.setAttribute("aria-hidden", "true");

    // Confetti once the cover is mostly open
    setTimeout(celebrate, reduceMotion ? 0 : 700);
}

bookCover.addEventListener("click", openBook);

bookCover.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openBook();
    }
});

openBtn.addEventListener("click", () => {
    closeBook();            // always start with a closed book
    showScreen(birthday);
});

galleryBtn.addEventListener("click", () => {
    showScreen(gallery);
});

letterBtn.addEventListener("click", () => {
    showScreen(letter);
    typeLetter();
});

/* ---------- Back / replay buttons ---------- */

document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
        finishLetter(); // stop the typewriter if it is still running
        showScreen(document.getElementById(btn.dataset.goto));
    });
});

/* ---------- Confetti ---------- */

function celebrate() {
    if (reduceMotion || typeof confetti !== "function") return;

    const colors = ["#f4a6b8", "#cdb8f0", "#f8dfa6", "#ffffff"];

    confetti({ particleCount: 110, spread: 80, origin: { y: 0.65 }, colors });

    setTimeout(() => {
        confetti({ particleCount: 50, angle: 60,  spread: 60, origin: { x: 0 }, colors });
        confetti({ particleCount: 50, angle: 120, spread: 60, origin: { x: 1 }, colors });
    }, 350);
}

/* ---------- Floating petals ---------- */

function createPetals(count = 16) {
    if (reduceMotion) return;

    const shapes = ["🌸", "✿", "♡", "✧"];

    for (let i = 0; i < count; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.textContent = shapes[Math.floor(Math.random() * shapes.length)];

        petal.style.left = Math.random() * 100 + "%";
        petal.style.fontSize = 12 + Math.random() * 14 + "px";
        petal.style.animationDuration = 12 + Math.random() * 12 + "s";
        petal.style.animationDelay = -Math.random() * 20 + "s";
        petal.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
        petal.style.color = ["#f4a6b8", "#cdb8f0", "#f8dfa6"][i % 3];

        petalsBox.appendChild(petal);
    }
    /* ---------- Flying balloons ---------- */

const balloonColors = [
    ["#ffc2d1", "#f4a6b8"],
    ["#e8dcff", "#cdb8f0"],
    ["#fff3cf", "#f8dfa6"],
    ["#ffd0e8", "#e79bd0"],
    ["#cfe8ff", "#a8d2f5"]
];

function createBalloons(box, count) {
    if (!box || reduceMotion) return;

    for (let i = 0; i < count; i++) {
        const b = document.createElement("span");
        const [c1, c2] = balloonColors[i % balloonColors.length];

        b.className = "balloon";
        b.style.left = Math.random() * 94 + "%";
        b.style.setProperty("--w", 44 + Math.random() * 40 + "px");
        b.style.setProperty("--c1", c1);
        b.style.setProperty("--c2", c2);
        b.style.setProperty("--dur", 14 + Math.random() * 14 + "s");
        b.style.setProperty("--delay", -Math.random() * 26 + "s");
        b.style.setProperty("--sway", (Math.random() * 70 + 30) + "px");

        box.appendChild(b);
    }
}

createBalloons(document.getElementById("balloons"), 12);
createBalloons(document.getElementById("introBalloons"), 10);
}

createPetals();

/* ---------- Tap hearts anywhere ---------- */

document.addEventListener("pointerdown", (e) => {
    if (reduceMotion) return;
    if (e.target.closest("#lightbox")) return;

    const symbols = ["♡", "✨", "🌸", "💖", "✧"];

    for (let i = 0; i < 5; i++) {
        const el = document.createElement("span");
        el.className = "tap-heart";
        el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        el.style.left = e.clientX + "px";
        el.style.top = e.clientY + "px";
        el.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
        el.style.setProperty("--dy", (-30 - Math.random() * 90) + "px");
        el.style.color = ["#f4a6b8", "#cdb8f0", "#e9bf63"][i % 3];
        el.addEventListener("animationend", () => el.remove());
        document.body.appendChild(el);
    }
});

/* ---------- Tap the cake to make a wish ---------- */

const cake = document.getElementById("cake");
const wishText = document.getElementById("wish");

const wishes = [
    "Wish #1: may all your plans work out 🌟",
    "Wish #2: more laughs, less stress 😂",
    "Wish #3: keep thriving 🌟",
    "Wish #4: sleep. lots of it. 😴",
    "Okay, last one: keep being you 🫶"
];

let wishIndex = 0;

cake.addEventListener("click", () => {
    wishText.textContent = wishes[wishIndex % wishes.length];
    wishIndex++;
    wishText.classList.remove("swap");
    void wishText.offsetWidth;
    wishText.classList.add("swap");
    if (!reduceMotion && typeof confetti === "function") {
        const r = cake.getBoundingClientRect();
        confetti({
            particleCount: 70,
            spread: 70,
            startVelocity: 35,
            origin: {
                x: (r.left + r.width / 2) / window.innerWidth,
                y: (r.top + r.height / 2) / window.innerHeight
            },
            colors: ["#f4a6b8", "#cdb8f0", "#f8dfa6", "#ffffff"]
        });
    }

    cake.classList.remove("pop");
    void cake.offsetWidth; // restart the animation
    cake.classList.add("pop");
});


/* ---------- Typewriter letter ---------- */

const letterParagraphs = Array.from(letterPaper.querySelectorAll("p"));

// Keep the original HTML of each paragraph (some contain <br>)
const letterOriginals = letterParagraphs.map((p) => p.innerHTML);

let typingToken = 0;
const letterHint = document.getElementById("letterHint");

function finishLetter() {
    typingToken++; // cancels any running typing loop

    letterParagraphs.forEach((p, i) => {
        p.innerHTML = letterOriginals[i];
        p.classList.remove("typing");
    });

    letterPaper.style.minHeight = "";

    if (letterHint) {
        letterHint.classList.add("done");
    }
}

async function typeLetter() {
    if (reduceMotion) {
        finishLetter();
        return;
    }

    const token = ++typingToken;

    if (letterHint) {
        letterHint.classList.remove("done");
    }

    // Reserve the paper's full height first
    letterParagraphs.forEach((p, i) => {
        p.innerHTML = letterOriginals[i];
    });

    letterPaper.style.minHeight = letterPaper.offsetHeight + "px";

    letterParagraphs.forEach((p) => {
        p.innerHTML = "";
        p.classList.remove("typing");
    });

    // Split into whole characters (emoji stay in one piece) and <br> tags
    const pieceLists = letterOriginals.map(
        (html) => html.replace(/\s+/g, " ").match(/<br\s*\/?>|[\s\S]/gu) || []
    );

    // Whole letter takes about 25 seconds
    const total = pieceLists.reduce((sum, list) => sum + list.length, 0);
    const delay = Math.min(45, Math.max(16, 24000 / total));

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    let count = 0;

    for (let i = 0; i < letterParagraphs.length; i++) {
        const p = letterParagraphs[i];
        let shown = "";

        p.classList.add("typing");

        for (const piece of pieceLists[i]) {
            if (token !== typingToken) return;

            shown += piece;
            p.innerHTML = shown;

            // Keep the line being typed in view
            if (++count % 6 === 0) {
                const bottom = p.getBoundingClientRect().bottom;

                if (bottom > window.innerHeight - 40) {
                    window.scrollBy({
                        top: bottom - window.innerHeight + 90
                    });
                }
            }

            // Natural pauses at punctuation
            const last = piece.slice(-1);
            let pause = delay;

            if (piece.startsWith("<br")) {
                pause = 350;
            } else if (",—".includes(last)) {
                pause = delay * 5;
            } else if (".!?".includes(last)) {
                pause = delay * 9;
            }

            await wait(pause);
        }

        p.classList.remove("typing");
        await wait(500);
    }

    // Typing finished
    letterPaper.style.minHeight = "";

    if (letterHint) {
        letterHint.classList.add("done");
    }

    // Confetti celebration
    if (typeof confetti === "function") {
        confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.75 },
            colors: ["#f4a6b8", "#cdb8f0", "#f8dfa6", "#ffffff"]
        });
    }
}

// Tap the letter to skip the typing and show everything
letterPaper.addEventListener("click", finishLetter);


/* ---------- Missing photo fallback ---------- */

document.querySelectorAll(".photo-card img").forEach((img) => {
    img.addEventListener("error", () => img.classList.add("missing"));
});

/* ---------- Photo lightbox ---------- */

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

const photoCards = Array.from(document.querySelectorAll(".photo-card"));
let lbIndex = 0;
let lastFocused = null;

function renderLightbox() {
    const img = photoCards[lbIndex].querySelector("img");
    const cap = photoCards[lbIndex].querySelector("figcaption");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.textContent : "";

    // restart the swap animation
    lbImg.classList.remove("swap");
    void lbImg.offsetWidth;
    lbImg.classList.add("swap");
        // keep the slider in sync with the viewer
    if (typeof goToSlide === "function") goToSlide(lbIndex);
}

function openLightbox(i) {
    lastFocused = document.activeElement;
    lbIndex = i;
    renderLightbox();
    lightbox.classList.remove("hidden");
    lbClose.focus();
}

function closeLightbox() {
    lightbox.classList.add("hidden");
    if (lastFocused) lastFocused.focus();
}

function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + photoCards.length) % photoCards.length;
    renderLightbox();
}

photoCards.forEach((card, i) => {
    card.style.setProperty("--i", i);
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.addEventListener("click", () => openLightbox(i));
    card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(i);
        }
    });
});
lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => stepLightbox(-1));
lbNext.addEventListener("click", () => stepLightbox(1));

// Click the dark background to close
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Keyboard: Esc to close, arrows to browse
document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
});

// Swipe left/right on phones
let touchStartX = 0;

lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) stepLightbox(dx > 0 ? -1 : 1);
}, { passive: true });

/* ---------- Memories slider ---------- */

const carTrack = document.getElementById("carTrack");
const carSlides = Array.from(carTrack.children);
const carViewport = document.getElementById("carViewport");
const carPrev = document.getElementById("carPrev");
const carNext = document.getElementById("carNext");
const carDots = document.getElementById("carDots");
const carCount = document.getElementById("carCount");

let carIndex = 0;

// Build the dots
carSlides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "car-dot";
    dot.setAttribute("aria-label", "Go to photo " + (i + 1));
    dot.addEventListener("click", () => goToSlide(i));
    carDots.appendChild(dot);
});

function goToSlide(i) {
    carIndex = (i + carSlides.length) % carSlides.length; // loops around

    carTrack.style.transform = "translateX(" + (-carIndex * 100) + "%)";

    carSlides.forEach((slide, n) => {
        slide.classList.toggle("active", n === carIndex);
        slide.inert = n !== carIndex; // off-screen photos can't be tabbed to
    });

    Array.from(carDots.children).forEach((dot, n) => {
        dot.classList.toggle("active", n === carIndex);
    });

    carCount.textContent = (carIndex + 1) + " / " + carSlides.length;
}

carPrev.addEventListener("click", () => goToSlide(carIndex - 1));
carNext.addEventListener("click", () => goToSlide(carIndex + 1));

// Arrow keys (only while the gallery is showing and the viewer is closed)
document.addEventListener("keydown", (e) => {
    if (gallery.classList.contains("hidden")) return;
    if (!lightbox.classList.contains("hidden")) return;
    if (e.key === "ArrowLeft") goToSlide(carIndex - 1);
    if (e.key === "ArrowRight") goToSlide(carIndex + 1);
});

// Swipe on phones
let carTouchX = 0;

carViewport.addEventListener("touchstart", (e) => {
    carTouchX = e.changedTouches[0].clientX;
}, { passive: true });

carViewport.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - carTouchX;
    if (Math.abs(dx) > 50) goToSlide(carIndex + (dx > 0 ? -1 : 1));
}, { passive: true });

goToSlide(0);

/* ---------- Button ripple ---------- */

document.querySelectorAll(".btn, .btn-back").forEach((btn) => {
    btn.addEventListener("pointerdown", (e) => {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = e.clientX - rect.left + "px";
        ripple.style.top = e.clientY - rect.top + "px";
        ripple.addEventListener("animationend", () => ripple.remove());
        btn.appendChild(ripple);
    });
});