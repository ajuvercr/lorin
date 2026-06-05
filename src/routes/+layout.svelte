<script lang="ts">
  import { onMount } from "svelte";
  import "../app.css";

  let { children } = $props();

  let innerWidth = $state(0);
  let innerHeight = $state(0);
  onMount(() => {
    innerWidth = window.innerWidth;
    innerHeight = window.innerHeight;
  });
  $effect(() => {
    console.log({ innerHeight, innerWidth });
  });
</script>

<svelte:window bind:innerWidth={innerWidth} bind:innerHeight={innerHeight} />

<div class="viewport">
  <div
    class="canvas"
    style="transform: scale({innerWidth / 1920}, {innerHeight / 1080});"
  >
    {@render children()}
  </div>
</div>

<style>
  .viewport {
    width: 100vw;
    height: 100vh;
    position: relative;
  }

  .canvas {
    width: 1920px;
    height: 1080px;
    transform-origin: top left;
    position: absolute;
    top: 0;
    left: 0;
  }
</style>
