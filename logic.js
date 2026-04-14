gsap.registerPlugin(ScrollTrigger);

// 1. CLEAR MATRIX (Alpha + Digits)
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const charset = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*'.split('');
const fontSize = 18;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < drops.length; i++) {
        ctx.fillStyle = Math.random() > 0.96 ? '#fff' : '#003b00';
        if(Math.random() > 0.9) ctx.fillStyle = '#00ff41';
        
        const text = charset[Math.floor(Math.random() * charset.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawMatrix, 35);

// 2. TEXT SPLITTING (Corrected Implementation)
document.querySelectorAll(".jump-text").forEach(el => {
    const words = el.innerText.split(" ");
    el.innerHTML = ""; // Clear existing
    words.forEach(w => {
        const span = document.createElement("span");
        span.className = "word";
        span.innerText = w + " ";
        el.appendChild(span);
    });
});

// 3. JUMP & REVERSE ANIMATION
const boxes = document.querySelectorAll(".anim-box");

boxes.forEach((box) => {
    const type = box.getAttribute("data-anim");
    const words = box.querySelectorAll(".word");
    
    let boxStart = {};
    if(type === "pop") boxStart = { scale: 0, opacity: 0 };
    if(type === "fall") boxStart = { y: -500, opacity: 0 };
    if(type === "slide-left") boxStart = { x: -800, opacity: 0 };
    if(type === "slide-right") boxStart = { x: 800, opacity: 0 };
    if(type === "zoom") boxStart = { scale: 3, opacity: 0, filter: "blur(20px)" };

    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: box,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play reverse play reverse",
        }
    });

    // Animate Box First
    tl.fromTo(box, 
        { ...boxStart, visibility: "visible" }, 
        { x: 0, y: 0, scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power2.out" }
    );

    // Animate Words (from random out-of-screen positions)
    tl.fromTo(words, 
        {
            opacity: 0,
            x: () => (Math.random() - 0.5) * window.innerWidth * 1.2,
            y: () => (Math.random() - 0.5) * window.innerHeight * 1.2,
            rotation: () => Math.random() * 360,
        },
        {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: 0,
            duration: 0.8,
            stagger: 0.02,
            ease: "back.out(1.5)"
        }, "-=0.3"
    );
});

// 4. AGENT FLOATING
const speech = document.getElementById("speech-text");
gsap.to("#assistant", {
    scrollTrigger: { trigger: "#wrapper", start: "top top", end: "bottom bottom", scrub: 1.5 },
    x: "20vw", y: "15vh",
    onUpdate: function() {
        const p = this.progress();
        if(p < 0.25) speech.innerText = "System: Decoding Identity...";
        else if(p < 0.75) speech.innerText = "System: Syncing Capabilities...";
        else speech.innerText = "System: Profile Secured.";
    }
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});