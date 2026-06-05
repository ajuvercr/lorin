<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import Typewriter from "./Typewriter.svelte";
  export let sequence: {
    tag: string;
    content: string[];
    speed?: number;
    end?: number;
  }[] = []; // [{ tag: 'h1', content: ['Hello', 'Again'] }, ...]

  const dispatch = createEventDispatcher<{ done: void }>();

  let currentGroup = 0;
  let currentLines: number[] = [];

  $: currentLines = sequence.map(() => 0);
  let playing = true;

  function sleep(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }

  const next = async () => {
    const current = sequence[currentGroup];
    if (currentLines[currentGroup] + 1 < current.content.length) {
      await sleep(1.2 * (current.speed || 50));
      currentLines[currentGroup] += 1;
    } else if (currentGroup + 1 < sequence.length) {
      if (current.end) {
        await sleep(current.end);
      }
      currentGroup += 1;
    } else {
      playing = false;
      dispatch("done"); // Also fire an event (for parent logic)
    }
  };
</script>

{#each sequence.slice(0, currentGroup + 1) as { tag, content, speed }, i (i)}
  <svelte:element this={tag}>
    <Typewriter text={content[currentLines[i]]} on:done={next} speed={speed} />
  </svelte:element>
{/each}
