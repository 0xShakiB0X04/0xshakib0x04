import { useEffect, useRef } from "react";

const SYMBOLS = "01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const fontSize = 16;
    let columns = Math.floor(width / fontSize);

    const streams = Array.from({ length: columns }, () => ({
      y: Math.random() * -100,
      speed: 0.7 + Math.random() * 1.3,
    }));

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
    };

    window.addEventListener("resize", resize);

    const drawGrid = () => {
      const gridSize = 80;

      ctx.strokeStyle = "rgba(0,255,156,0.05)";
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    let animationId: number;

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(0, 0, width, height);

      drawGrid();

      ctx.font = `${fontSize}px monospace`;

      streams.forEach((stream, i) => {
        const char =
          SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

        const x = i * fontSize;
        const y = stream.y * fontSize;

        ctx.fillStyle = "#00ff9c";
        ctx.fillText(char, x, y);

        stream.y += stream.speed;

        if (y > height && Math.random() > 0.97) {
          stream.y = 0;
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
}