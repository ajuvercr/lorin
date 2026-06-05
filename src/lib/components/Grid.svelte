<script lang="ts">
  export let disabled = false;
  export let size = 3;
  export let grid: number[][] = Array.from({ length: size }, () =>
    Array(size).fill(0),
  );
  let inputs: HTMLInputElement[] = Array(size * size).fill(undefined);

  let negatives = grid.flat().map((x) => x < 0);

  $: negatives = grid.flat().map((x, i) => (x != 0 ? x < 0 : negatives[i]));

  function handleInput(event: Event, index: number) {
    const target = event.target as HTMLInputElement;
    const value = target.value;

    const column = index % size;
    const row = Math.floor(index / size);

    if (value && !value.includes("-") && index < size * size - 1) {
      inputs[index + 1]?.focus();
    }
    target.value = grid[row][column] + "";
  }

  function handleKeydown(event: KeyboardEvent, index: number) {
    const column = index % size;
    const row = Math.floor(index / size);

    if (event.key === "Backspace") {
      if (index > 0) {
        inputs[index].value = "0";
        grid[row][column] = 0;
        negatives[index] = false;
        inputs[index - 1]?.focus();
      }
      return;
    }
    if (event.key === "ArrowLeft") {
      if (index > 0) {
        inputs[index - 1]?.focus();
      }
      return;
    }

    if (event.key === "ArrowRight") {
      if (index + 1 < size * size) {
        inputs[index + 1]?.focus();
      }
      return;
    }

    if (event.key === "ArrowUp") {
      if (index - size >= 0) {
        inputs[index - size]?.focus();
      }
      return;
    }

    if (event.key === "ArrowDown") {
      if (index + size < size * size) {
        inputs[index + size]?.focus();
      }
      return;
    }

    if (event.key === "-") {
      negatives[index] = !negatives[index];
      grid[row][column] = -1 * grid[row][column];
      inputs[index].value = Math.abs(grid[row][column]) + "";
      return;
    }

    const value = event.key;

    if (!/^[0-9]?$/.test(value)) {
      inputs[index].value = Math.abs(grid[row][column]) + "";
      return;
    }

    if (negatives[index]) {
      grid[row][column] = -1 * parseInt(value);
    } else {
      grid[row][column] = parseInt(value);
    }

    inputs[index].value = Math.abs(grid[row][column]) + "";
  }
</script>

<div class="grid" style={`grid-template-columns: repeat(${size}, 2.5rem);`}>
  {#each inputs as _val, i}
    <input
      type="text"
      value={Math.abs(grid[Math.floor(i / size)][i % size])}
      bind:this={inputs[i]}
      on:keydown={(e) => handleKeydown(e, i)}
      on:input={(e) => handleInput(e, i)}
      disabled={disabled}
      class:negative={negatives[i]}
      class:high={Math.abs(grid[Math.floor(i / size)][i % size]) >= 10}
    />
  {/each}
</div>

<style>
  .grid {
    display: inline-grid;
    grid-gap: 0.5rem;
    padding: 1em;
  }

  .negative {
    color: red;
  }

  input {
    width: 2.5rem;
    height: 2.5rem;
    text-align: center;
    font-size: 1.5rem;
    font-family: monospace;
    color: white;
    background-color: #333;
  }
  input:focus {
    background-color: #555;
    border-color: inherit;
  }
  .high {
    background-color: #78a5b2;
  }
</style>
