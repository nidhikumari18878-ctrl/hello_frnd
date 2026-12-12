
const container = document.getElementById("particles");
const balls = [];

const patterns = {
    H: ["10001", "10001", "11111", "10001", "10001"],
    E: ["11111", "10000", "11110", "10000", "11111"],
    L: ["10000", "10000", "10000", "10000", "11111"],
    O: ["01110", "10001", "10001", "10001", "01110"],
    B: ["11110", "10001", "11110", "10001", "11110"],
    U: ["10001", "10001", "10001", "10001", "01110"],
    D: ["11110", "10001", "10001", "10001", "11110"],
    Y: ["10001", "01010", "00100", "00100", "00100"]
};

const text = "HELLO BUDDY";

const colors = [
    "#ff1493",
    "#00ffff",
    "#ffff00",
    "#ff4500",
    "#adff2f"
];

// Ball spacing
const cell = Math.min(16, (window.innerWidth - 40) / 62);
const ballSize = cell * 0.75;

// Calculate total width
const totalWidth = 62 * cell;
const totalHeight = 5 * cell;

const offsetX = (window.innerWidth - totalWidth) / 2;
const offsetY = (window.innerHeight - totalHeight) / 2;

let currentX = 0;

[...text].forEach((char, index) => {

    // Extra space between HELLO and BUDDY
    if (char === " ") {
        currentX += 3;
        return;
    }

    const letter = patterns[char];

    letter.forEach((row, y) => {

        [...row].forEach((pixel, x) => {

            if (pixel === "1") {

                const ball = document.createElement("div");
                ball.className = "ball";

                // Random starting position
                const startX =
                    (Math.random() - 0.5) * window.innerWidth * 2;

                const startY =
                    (Math.random() - 0.5) * window.innerHeight * 2;

                // Final letter position
                const endX =
                    offsetX + (currentX + x) * cell -
                    window.innerWidth / 2;

                const endY =
                    offsetY + y * cell -
                    window.innerHeight / 2;

                ball.style.width = ballSize + "px";
                ball.style.height = ballSize + "px";

                ball.style.setProperty("--startX", startX + "px");
                ball.style.setProperty("--startY", startY + "px");
                ball.style.setProperty("--endX", endX + "px");
                ball.style.setProperty("--endY", endY + "px");

                const color =
                    colors[Math.floor(Math.random() * colors.length)];

                ball.style.background = color;
                ball.style.color = color;

                ball.style.animationDelay =
                    Math.random() * 1.5 + "s";

                container.appendChild(ball);
                balls.push(ball);
            }
        });
    });

    // Space between letters
    currentX += 6;
});
// 5 seconds baad heart formation

// HELLO BUDDY complete hone ke baad
setTimeout(() => {

    // Heart ka size
    const scale = Math.min(
        window.innerWidth / 40,
        window.innerHeight / 35
    );

    balls.forEach((ball, index) => {

        // Heart equation
        const t = (index / balls.length) * Math.PI * 2;

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        // Current ball position ko save karo
        const currentPosition =
            getComputedStyle(ball).transform;

        // Purani animation stop karo
        ball.style.animation = "none";

        // Current position maintain karo
        ball.style.transition = "none";
        ball.style.transform = currentPosition;

        // Browser ko position update karne do
        ball.offsetWidth;

        // Ab smoothly heart ki taraf move karo
        ball.style.transition = "transform 3s ease-in-out";

        requestAnimationFrame(() => {

            ball.style.transform =
                `translate(${x * scale}px, ${-y * scale}px)`;

        });

    });

}, 5500);
