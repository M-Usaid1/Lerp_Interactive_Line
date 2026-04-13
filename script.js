const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let firstPoint = null;

// LERP function 
function lerp(start, end, t) {
  return start * (1 - t) + end * t;
}

canvas.addEventListener("click", function (event) {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  if (!firstPoint) {
    firstPoint = { x, y };

    // draw starting dot
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const secondPoint = { x, y };

    // animate line using lerp
    let t = 0;

    function animate() {
      if (t > 1) {
        firstPoint = null;
        return;
      }

      const currentX = lerp(firstPoint.x, secondPoint.x, t);
      const currentY = lerp(firstPoint.y, secondPoint.y, t);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // draw start point
      ctx.beginPath();
      ctx.arc(firstPoint.x, firstPoint.y, 4, 0, Math.PI * 2);
      ctx.fill();

      // draw line progressively
      ctx.beginPath();
      ctx.moveTo(firstPoint.x, firstPoint.y);
      ctx.lineTo(currentX, currentY);
      ctx.stroke();

      // draw current moving point
      ctx.beginPath();
      ctx.arc(currentX, currentY, 4, 0, Math.PI * 2);
      ctx.fill();

      t += 0.02; // speed of animation
      requestAnimationFrame(animate);
    }

    animate();
  }
});