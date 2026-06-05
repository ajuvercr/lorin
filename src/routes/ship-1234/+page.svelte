<script lang="ts">
  import Stars from "$lib/components/Stars.svelte";
  import Mountain from "$lib/components/Mountain.svelte";
  import Ship from "$lib/components/Ship.svelte";
  import Grid from "$lib/components/Grid.svelte";
  import TypewriterSequence from "$lib/components/TypewriterSequence.svelte";
  import StarSign from "$lib/components/StarSign.svelte";
  let speed = 0;

  const kernel = [
    [1, 1, 0],
    [1, 0, -1],
    [0, -2, -1],
  ];

  // const target = [
  //   [4, 0, -4],
  //   [6, 0, -6],
  //   [4, 0, -4],
  // ];

  const target = [
    [-1, -2, -6],
    [8, 9, 8],
    [6, -7, -3],
  ];

  // output [[2, 2, -8, -6, -3], [0,4,5,0,0], [4,0,0,0,-3], [5,0,0,0,0], [0, 0, 3, 1, 1]]

  let output = [
    [4, 0, -4],
    [6, 0, -6],
    [4, 0, -4],
  ];

  function convolve(input: number[][], kernel: number[][]) {
    const output = [];
    for (let i = 0; i <= input.length - 3; i++) {
      const row = [];
      for (let j = 0; j <= input[0].length - 3; j++) {
        let sum = 0;
        for (let ki = 0; ki < 3; ki++) {
          for (let kj = 0; kj < 3; kj++) {
            sum += input[i + ki][j + kj] * kernel[ki][kj];
          }
        }
        row.push(sum);
      }
      output.push(row);
    }
    return output;
  }

  function compareMatrices(a: number[][], b: number[][]) {
    return JSON.stringify(a) == JSON.stringify(b);
  }

  let grid: number[][];
  let correct = false;

  function checkOutput(input: number[][]) {
    if (!input) return;
    const computed = convolve(input, kernel);
    output = computed;

    if (!correct && compareMatrices(computed, target)) {
      correct = true;
      end();
    }
  }

  let inSpace = false;
  function sleep(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }

  let finished = false;
  async function end() {
    if (finished) return;
    finished = true;

    shipActive = true;
    sleep(2000).then(() => {
      shipActive = false;
    });

    await sleep(300);
    mountainActive = true;
    await sleep(200);

    while (speed < 10) {
      speed = speed + 0.2;
      await sleep(16);
    }

    await sleep(3000);

    while (speed > 0.2) {
      speed = speed - 0.2;
      await sleep(16);
    }
    speed = 0;

    inSpace = true;
  }

  let mountainActive = false;
  let shipActive = false;
  let lines2 = false;
  $: checkOutput(grid);
  $: console.log(JSON.stringify(output));

  // setTimeout(end, 200);

  const story = [
    {
      tag: "p",
      content: ["Almost there!", "But how do you start this bloody thing?"],
      speed: 40,
    },
    {
      tag: "p",
      content: [
        "The computer is dead...",
        "Normally it just takes a key, which I lost.",
      ],
      speed: 40,
    },
    {
      tag: "p",
      content: [
        "I guess I'll be the computer.",
        "I'll have to provide the correct input matrix to produce the expected output.",
      ],
      speed: 40,
    },
    {
      tag: "p",
      content: ["Negative numbers are shown in red."],
      speed: 30,
    },
    {
      tag: "p",
      content: ["Numbers outside of their range in blue."],
      speed: 30,
    },
  ];

  function lineEnd() {
    console.log("On end");
    setTimeout(() => {
      lines2 = true;
    }, 200);
  }
</script>

<main>
  <div style="background-color: black; width: 100%; height: 100%;">
    <Stars speed={speed} />
  </div>
  <div id="mountain" class:open={mountainActive}>
    <Mountain />
  </div>

  {#if inSpace}
    <div id="clue">
      <StarSign text="LmjoL  fsta" onEnd={lineEnd} speed={75} />
      {#if lines2}
        <section style="">
          <StarSign text="jkodjkg  fst" speed={75} />
        </section>
      {/if}
    </div>
  {/if}
  <div id="ship" class:engine={shipActive}>
    <Ship />
    <div id="rules">
      <TypewriterSequence sequence={story} />
    </div>

    <div id="kernel" class="wrap">
      <h3>Kernel</h3>
      <Grid size={3} grid={kernel} disabled={true} />
    </div>

    <div id="target" class="wrap">
      <h3>Target</h3>
      <Grid size={3} grid={target} disabled={true} />
    </div>

    <div id="input" class="wrap">
      <h3>Input</h3>
      <Grid size={5} bind:grid={grid} />
    </div>

    <div id="output" class="wrap">
      <h3>Output</h3>
      <Grid size={3} bind:grid={output} disabled={true} />
    </div>
  </div>
</main>

<style>
  main {
    position: relative;
    font-family: monospace;
    color: white;
    width: 100%;
    height: 100%;
    font-weight: bold;
    overflow: hidden;
  }
  section {
    margin-left: -15%;
  }

  #clue {
    position: absolute;
    top: 24%;
    left: 25%;
  }

  main div {
    position: absolute;
    top: 0;
    left: 0;
  }

  .wrap {
    background-color: rgba(0, 0, 0, 0.6);
  }
  #mountain {
    fill: #444;
  }

  @keyframes chained {
    0% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(10%);
    }
    100% {
      transform: translateY(100%) scale(600%);
    }
  }

  #mountain.open {
    animation: chained 3s cubic-bezier(0.55, 0.085, 0.68, 0.53) forwards;
  }
  @keyframes rumble {
    0% {
      -webkit-transform: rotate(0deg);
    }
    20% {
      -webkit-transform: translate(2px, 0px) rotate(-1deg);
    }
    40% {
      -webkit-transform: translate(1px, -1px) rotate(1deg);
    }
    60% {
      -webkit-transform: translate(-1px, -2px) rotate(0deg);
    }
    80% {
      -webkit-transform: translate(1px, 1px) rotate(1deg);
    }
    100% {
      -webkit-transform: translate(2px, -1px) rotate(-1deg);
    }
  }

  #ship.engine {
    animation: rumble 0.3s infinite linear;
  }

  #rules {
    padding: 2em 8em;
    margin: 2em 4em;
    background-color: rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    left: 0;
    right: 0;

    font-size: larger;
  }

  #kernel {
    top: 62%;
    left: 18%;
    transform: skew(20deg) translate(-50%, -50%) rotate(-20deg);
  }

  #input {
    top: 67%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  #output {
    top: 57%;
    left: 70%;
    transform: translate(-50%, -50%);
  }

  #target {
    top: 62%;
    left: 82%;
    transform: skew(-20deg) translate(-50%, -50%) rotate(20deg);
  }

  .wrap {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
  }
</style>
