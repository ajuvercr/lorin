<script lang="ts">
  import { createEventDispatcher, tick } from "svelte";

  export let text = "";
  export let speed = 50;

  let chars: { char: string; id: string }[] = [];
  let index = 0;
  let delay: number = 200;

  const dispatch = createEventDispatcher<{ done: void }>();
  let getDelay = (char: string) => {
    if (char === ":") return speed * 5;
    if (char === "." || char === "?" || char === "!") return speed * 2.3;
    if (char === ",") return speed * 1.5;
    return speed;
  };

  const type = async () => {
    for (index = 0; index < text.length; index++) {
      chars = [
        ...chars,
        {
          char: text[index] === " " ? "\u00A0" : text[index],
          id: version + "-" + index,
        },
      ];
      await new Promise((res) => setTimeout(res, getDelay(text[index])));
    }

    setTimeout(() => {
      dispatch("done");
    }, delay);
  };

  let version = 0;
  $: if (text) {
    version += 1;
    run(version);
  }

  async function run(ver: number) {
    chars = [];
    await tick(); // ensures DOM is updated
    if (ver === version) {
      type();
    }
  }
</script>

<span>
  {#each chars as { char, id } (id)}
    <span class="char">{char}</span>
  {/each}
</span>

<style>
  .char {
    white-space: pre-wrap;
    font-family: monospace;
    display: inline-block;
    animation: glide-stamp 500ms ease;
  }

  @keyframes glide-stamp {
    0% {
      transform: translateY(-1em) scale(0.8, 0.8);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    50% {
      transform: translateY(0) scale(1.2, 0.8); /* squash */
      opacity: 1;
    }
    70% {
      transform: translateY(0) scale(0.95, 1.05); /* bounce back */
    }
    100% {
      transform: translateY(0) scale(1, 1); /* settle */
    }
  }
  .char + .char {
    margin-left: 0.2em;
  }
</style>
