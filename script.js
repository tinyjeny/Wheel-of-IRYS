const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinButton = document.getElementById("spinButton");
const spinSound = document.getElementById("spinSound");
const result = document.getElementById("result");
const usernameInput = document.getElementById("username");

const tasks = [
  "Write a short thread about IRYS.",
  "Make a meme about Irys",
  "Give shoutout to top 5 Irys community as per your wish",
  "Tag Quang 10 times in discord / X",
  "Post an art with Sprite",
  "Engage with 10 Irys community post",
  "Create a short video about IRYS.",
  "Read two docs about Irys",
  "Tag Josh and ask him Wen TGE",
  "Make Xaitoshi smile at any cost."
];

const colors = ["mediumturquoise", "darkturquoise"];
const arc = Math.PI * 2 / tasks.length;
let startAngle = 0;

// Draw the wheel with full task text
function drawWheel() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < tasks.length; i++) {
    const angle = startAngle + i * arc;

    // Draw wedge
    ctx.fillStyle = colors[i % 2];
    ctx.beginPath();
    ctx.moveTo(250, 250);
    ctx.arc(250, 250, 250, angle, angle + arc);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw full task text
    ctx.save();
    ctx.translate(250, 250);
    ctx.rotate(angle + arc / 2);
    ctx.textAlign = "center";
    ctx.fillStyle = "#000";
    ctx.font = "bold 11px Arial";

    const radius = 140; // slightly farther from center
    const words = tasks[i].split(" ");
    let lines = [];
    let line = "";

    words.forEach(word => {
      const testLine = line + word + " ";
      if (ctx.measureText(testLine).width > radius) {
        lines.push(line.trim());
        line = word + " ";
      } else {
        line = testLine;
      }
    });
    lines.push(line.trim());

    const lineHeight = 13;
    const startY = -(lines.length - 1) * lineHeight / 2;
    lines.forEach((txt, idx) => {
      ctx.fillText(txt, radius, startY + idx * lineHeight);
    });

    ctx.restore();
  }

  drawArrow(); // draw arrow on top
}

// Draw arrow at the top center like Dobby
function drawArrow() {
  ctx.save();
  
  const arrowX = canvas.width / 2;
  const arrowY = 20; // distance from top
  ctx.translate(arrowX, arrowY);

  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.moveTo(0, 30);      // tip of arrow
  ctx.lineTo(-15, 0);   // left wing
  ctx.lineTo(15, 0);    // right wing
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

drawWheel();

// Spin logic
function spinWheel() {
  const spinTimeTotal = Math.random() * 3000 + 4000;
  let spinTime = 0;
  const spinAngleStart = Math.random() * 20 + 20;

  spinSound.currentTime = 0;
  spinSound.play();

  function rotateWheel() {
    spinTime += 30;
    if (spinTime >= spinTimeTotal) {
      spinSound.pause();
      const normalizedAngle = startAngle % (2 * Math.PI);
      const degrees = normalizedAngle * 180 / Math.PI + 90;
      const arcDegrees = 360 / tasks.length;
      let index = Math.floor((tasks.length - (degrees % 360) / arcDegrees) % tasks.length);

      const name = usernameInput.value.trim() || "Player";
      result.textContent = `${name}, ${tasks[index]}`;
      return;
    }

    const t = spinTime / spinTimeTotal;
    const easeOut = 1 - Math.pow(1 - t, 3);
    const spinAngle = spinAngleStart * (1 - easeOut);

    startAngle += (spinAngle * Math.PI / 180);
    drawWheel();
    requestAnimationFrame(rotateWheel);
  }

  rotateWheel();
}

spinButton.addEventListener("click", spinWheel);
