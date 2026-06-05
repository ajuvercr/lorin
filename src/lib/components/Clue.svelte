<script lang="ts">
  const message = "Lmjolfst ajko djkgfst".toUpperCase();

  const font: { [id: string]: string[] } = {
    L: ["*    ", "*    ", "*    ", "*    ", "*    ", "*    ", "*****"],
    M: ["*   *", "** **", "* * *", "*   *", "*   *", "*   *", "*   *"],
    J: ["    *", "    *", "    *", "    *", "*   *", "*   *", " *** "],
    // Add other glyphs (A–Z, space)
    // You can use an online 5x7 font generator for this!
    " ": ["     ", "     ", "     ", "     ", "     ", "     ", "     "],
  };

  let canvas: HTMLCanvasElement;
  const cellSize = 10;
  const charSpacing = 2;
  const lineHeight = 8;
  const width = 1000;
  const height = 200;

  function drawStars(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#0a0b14";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#ffffff";

    let xOffset = 10;

    for (let char of message) {
      const glyph = font[char] || font[" "];

      for (let row = 0; row < glyph.length; row++) {
        for (let col = 0; col < glyph[row].length; col++) {
          if (glyph[row][col] === "*") {
            const x = xOffset + col * cellSize;
            const y = 30 + row * cellSize;
            ctx.beginPath();
            ctx.arc(x, y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      xOffset += (5 + charSpacing) * cellSize;
    }
  }

  import { onMount } from "svelte";
  onMount(() => {
    const ctx = canvas.getContext("2d");
    drawStars(ctx);
  });
</script>

<canvas bind:this={canvas} width={width} height={height} />

<style>
  canvas {
    background: #000011;
    display: block;
    margin: auto;
    box-shadow: 0 0 20px #000;
    border-radius: 10px;
  }
</style>
