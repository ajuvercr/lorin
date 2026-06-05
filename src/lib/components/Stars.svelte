<script lang="ts">
  import { onMount } from "svelte";
  export let speed = 0;

  let canvas: HTMLCanvasElement;
  let stars: Star[] = [];
  const maxSpeed = 5;
  const minSpeed = 0;

  const width = 1920;
  const height = 1920;

  const center = {
    x: width / 2,
    y: (1.4 * height) / 5,
  };

  // function newLocation(): { x: number; y: number } {
  //   const x = Math.random() * width;
  //   const y = Math.random() * height;
  //   return { x, y };
  // }

  function newLocation(bias = false): { x: number; y: number } {
    if (bias) {
      const angle = Math.random() * 2 * Math.PI;
      const radius = Math.pow(Math.random(), 2) * 400; // 0–400, biased toward 0
      return {
        x: center.x + radius * Math.cos(angle),
        y: center.y + radius * Math.sin(angle),
      };
    } else {
      const x = Math.random() * width;
      const y = Math.random() * height;
      return { x, y };
    }
  }

  class Star {
    location: { x: number; y: number };
    radius: number;

    constructor(location: { x: number; y: number }) {
      this.location = location;
      this.radius = 2 + Math.random() * 2;
    }

    update() {
      const angle = Math.atan2(
        this.location.y - center.y,
        this.location.x - center.x,
      );

      this.location.x += speed * Math.cos(angle);
      this.location.y += speed * Math.sin(angle);

      if (
        this.location.x > width ||
        this.location.x < 0 ||
        this.location.y < 0 ||
        this.location.y > height
      ) {
        this.location = newLocation(true);
      }

      const distToCenter = Math.sqrt(
        Math.pow(this.location.x - center.x, 2) +
          Math.pow(this.location.y - center.y, 2),
      );
      this.radius = 1 + (3 * distToCenter) / width;
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.beginPath();
      ctx.moveTo(this.location.x, this.location.y);

      if (speed < 0.01) {
        ctx.arc(
          this.location.x,
          this.location.y,
          (2 * this.radius) / 3,
          0,
          2 * Math.PI,
        );
        ctx.fillStyle = "white";
        ctx.fill();
      } else {
        const weight = 80 - 70 * (speed / maxSpeed);
        const pastLocation = {
          x: (weight * this.location.x + center.x) / (weight + 1),
          y: (weight * this.location.y + center.y) / (weight + 1),
        };

        ctx.lineTo(pastLocation.x, pastLocation.y);
        ctx.strokeStyle = "white";
        ctx.lineWidth = this.radius;
        ctx.stroke();
      }
    }
  }

  let animationFrameId: number;

  function animate() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    speed = Math.max(minSpeed, Math.min(speed, maxSpeed));

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const star of stars) {
      star.update();
    }
    for (const star of stars) {
      star.draw(ctx);
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  onMount(() => {
    for (let i = 0; i < 1000; i++) {
      stars.push(new Star(newLocation()));
    }

    animate();
  });
</script>

<canvas bind:this={canvas} style="display: block;" width="1920" height="1080"
></canvas>
