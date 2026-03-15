import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const JEANS_COUNT = 300;
const GRAVITY = 0.45;
const BOUNCE = 0.28;

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function createJean(id, containerWidth) {
  const size = randomBetween(52, 90);
  return {
    id,
    x: randomBetween(size / 2, containerWidth - size / 2),
    y: randomBetween(-600, -60),
    vy: randomBetween(1, 3),
    rotation: randomBetween(-30, 30),
    rotationSpeed: randomBetween(-1.5, 1.5),
    size,
    settled: false,
    opacity: randomBetween(0.7, 1),
  };
}

export default function Hero() {
  const canvasRef = useRef(null);
  const jeans = useRef([]);
  const animFrameRef = useRef(null);
  const [allSettled, setAllSettled] = useState(false);
  const [titleVisible, setTitleVisible] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setTitleVisible(true);
    const img = new Image();
    img.src = process.env.PUBLIC_URL + '/jeans.png';
    imgRef.current = img;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Stagger jean spawning
    let spawned = 0;
    const spawnInterval = setInterval(() => {
      if (spawned >= JEANS_COUNT) {
        clearInterval(spawnInterval);
        return;
      }
      jeans.current.push(createJean(spawned, canvas.width));
      spawned++;
    }, 120);

    // Floor stack tracking: each x column has a stack height
    const floorHeights = {};
    const FLOOR = canvas.height - 10;

    const getFloorAt = (x, size) => {
      const bucket = Math.round(x / 30) * 30;
      return floorHeights[bucket] || FLOOR;
    };

    const setFloorAt = (x, size, jeanHeight) => {
      const bucket = Math.round(x / 30) * 30;
      const current = floorHeights[bucket] || FLOOR;
      floorHeights[bucket] = Math.min(current, current - jeanHeight * 0.45);
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let settledCount = 0;
      jeans.current.forEach((j) => {
        if (j.settled) {
          settledCount++;
          return;
        }

        j.vy += GRAVITY;
        j.y += j.vy;
        j.rotation += j.rotationSpeed;

        const floor = getFloorAt(j.x, j.size);
        const bottom = j.y + j.size * 0.6;

        if (bottom >= floor) {
          j.y = floor - j.size * 0.6;
          j.vy *= -BOUNCE;
          j.rotationSpeed *= 0.6;

          if (Math.abs(j.vy) < 0.8) {
            j.settled = true;
            j.vy = 0;
            j.rotationSpeed = 0;
            setFloorAt(j.x, j.size, j.size);
          }
        }

        if (!img.complete) return;

        ctx.save();
        ctx.globalAlpha = j.opacity;
        ctx.translate(j.x, j.y);
        ctx.rotate((j.rotation * Math.PI) / 180);
        ctx.drawImage(img, -j.size / 2, -j.size / 2, j.size, j.size);
        ctx.restore();
      });

      // Draw settled jeans
      jeans.current.forEach((j) => {
        if (!j.settled || !img.complete) return;
        ctx.save();
        ctx.globalAlpha = j.opacity;
        ctx.translate(j.x, j.y);
        ctx.rotate((j.rotation * Math.PI) / 180);
        ctx.drawImage(img, -j.size / 2, -j.size / 2, j.size, j.size);
        ctx.restore();
      });

      if (settledCount === JEANS_COUNT && JEANS_COUNT > 0) {
        setAllSettled(true);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    img.onload = () => {
      animFrameRef.current = requestAnimationFrame(animate);
    };

    if (img.complete) {
      animFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      clearInterval(spawnInterval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className={`hero-content ${titleVisible ? 'visible' : ''}`}>
        <p className="hero-eyebrow">An Inditex Supply Chain Analysis</p>
        <h1 className="hero-title">
          Who makes your<br />
          <span className="hero-title-accent">$10 jeans?</span>
        </h1>
      </div>
      <div className={`hero-scroll-prompt ${allSettled ? 'visible' : ''}`}>
        <span>scroll to find out</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
