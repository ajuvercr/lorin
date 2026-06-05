<script lang="ts">
  export let text = "LmjoLfst ajko djkgfst";
  export let lines = true;

  export let speed = 150;

  export let onEnd = () => {};

  type LetterPaths = {
    [letter: string]: { x: number; y: number }[][];
  };

  type Coord = { x: number; y: number };
  type Stroke = { start?: Coord; end: Coord; offset: number }[];
  type Letter = { strokes: Stroke[]; char: string };

  /**
   * Each letter maps to multiple paths.
   * Each path is an array of points {x,y} normalized [0..1].
   * This allows letters with multiple disconnected strokes.
   */
  const charPathsMap: LetterPaths = {
    L: [
      [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0.5, y: 1 },
      ],
    ],
    m: [
      [
        { x: 0, y: 1 },
        { x: 0, y: 0.5 },
        { x: 0.25, y: 0.75 },
        { x: 0.5, y: 0.5 },
        { x: 0.75, y: 0.75 },
        { x: 1, y: 0.5 },
        { x: 1, y: 1 },
      ],
    ],
    j: [
      [
        { x: 0.7, y: 0 },
        { x: 0.7, y: 0.75 },
      ],
      [
        { x: 0.7, y: 1 },
        { x: 0.45, y: 1 },
        { x: 0.2, y: 0.75 },
      ],
    ],
    o: [
      [
        { x: 0.5, y: 0 },
        { x: 1, y: 0.5 },
        { x: 0.5, y: 1 },
        { x: 0, y: 0.5 },
        { x: 0.5, y: 0 },
      ],
    ],
    l: [
      [
        { x: 0.5, y: 0 },
        { x: 0.5, y: 1 },
      ],
    ],
    f: [
      [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
      ],
      [
        { x: 0, y: 0 },
        { x: 0.75, y: 0 },
      ],
      [
        { x: 0, y: 0.5 },
        { x: 0.5, y: 0.5 },
      ],
    ],
    s: [
      [
        { x: 0.5, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0.5 },
        { x: 0.5, y: 0.5 },
      ],
      [
        { x: 0.5, y: 0.5 },
        { x: 0.5, y: 1 },
        { x: 0, y: 1 },
      ],
    ],
    t: [
      [
        { x: 0, y: 0.1 },
        { x: 1, y: 0.1 },
      ],
      [
        { x: 0.5, y: 0.05 },
        { x: 0.5, y: 1 },
      ],
    ],
    a: [
      [
        { x: 0, y: 1 },
        { x: 0.25, y: 0 },
        { x: 0.75, y: 0 },
        { x: 1, y: 1 },
      ],
      [
        { x: 0.2, y: 0.5 },
        { x: 0.8, y: 0.5 },
      ],
    ],
    k: [
      [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
      ],
      [
        { x: 0, y: 0.5 },
        { x: 0.5, y: 0 },
      ],
      [
        { x: 0, y: 0.5 },
        { x: 0.5, y: 1 },
      ],
    ],
    d: [
      [
        { x: 0, y: 0 },
        { x: 0, y: 1 },
        { x: 0.6, y: 0.75 },
        { x: 0.6, y: 0.25 },
        { x: 0, y: 0 },
      ],
    ],
    g: [
      // Outer circular arc (counterclockwise)
      [
        { x: 0.75, y: 0.1 },
        { x: 0.25, y: 0.05 },
        { x: 0, y: 0.25 },
        { x: 0, y: 0.75 },
        { x: 0.25, y: 1 },
        { x: 0.75, y: 1 },
        { x: 1, y: 0.75 },
        { x: 1, y: 0.6 },
      ],
      // Inner horizontal bar (G bar)
      [
        { x: 0.6, y: 0.6 },
        { x: 1, y: 0.6 },
      ],
    ],
    // fallback single line
    default: [
      [
        { x: 0, y: 0 },
        { x: 1, y: 1 },
      ],
    ],
  };

  function getPaths(char: string) {
    return charPathsMap[char] || charPathsMap.default;
  }

  let offset = 0;
  function letterToPath(letter: string): Letter {
    const strokes: Stroke[] = [];

    for (let path of getPaths(letter)) {
      const stroke: Stroke = [];
      let start: Coord | undefined = undefined;
      for (let thing of path) {
        let end = Object.assign({}, thing);
        stroke.push({
          end,
          start,
          offset,
        });
        offset += 1;
        start = end;
      }

      strokes.push(stroke);
    }

    return { strokes, char: letter };
  }

  let letters = [...text].map(letterToPath);
  setTimeout(onEnd, offset * speed);

  const charSize = 60;
  const padding = 15;
</script>

<svg
  width={text.length * (charSize + padding) + charSize}
  height={charSize + 70}
  aria-label="Star sign constellation drawing"
>
  {#each letters as letter, i}
    {#if letter.char !== " "}
      <g
        transform={`translate(${i * (charSize + padding) + padding / 2}, ${padding / 2})`}
      >
        {#each letter.strokes as path}
          {#each path as point}
            <circle
              cx={point.end.x * charSize}
              cy={point.end.y * charSize}
              r="3"
              style={`animation-delay: 
                ${Math.max(point.offset - 7, 0) * speed}ms, ${(Math.random() * 4).toFixed(2)}s
               `}
            />
            {#if lines && point.start}
              <line
                x1={point.start.x * charSize}
                y1={point.start.y * charSize}
                x2={point.end.x * charSize}
                y2={point.end.y * charSize}
                style={`animation-delay: ${point.offset * speed}ms, ${Math.random() * 2000}ms`}
              />
            {/if}
          {/each}
        {/each}
      </g>
    {/if}
  {/each}
</svg>

<style>
  svg {
    /* background-color: #0a0a23; */
    padding: 2em;
    display: block;
  }
  circle {
    fill: transparent;
    stroke: transparent;
    stroke-width: 0.5;
    r: 4;
    opacity: 0;

    animation-name: starAppear, starShimmer;
    animation-duration: 0.5s, 3s;
    animation-fill-mode: both;
    animation-timing-function: ease-out, ease-in-out;
    animation-iteration-count: 1, infinite;
  }
  line {
    stroke: white;
    stroke-width: 1.5;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;

    animation-name: drawLine, lineShimmer;
    animation-duration: 0.5s, 3s;
    animation-fill-mode: both;
    animation-timing-function: ease-out, ease-in-out;
    animation-iteration-count: 1, infinite;
  }

  @keyframes drawLine {
    from {
      stroke-dashoffset: 100;
      opacity: 0.2;
    }
    to {
      stroke-dashoffset: 0;
      opacity: 0.6;
    }
  }

  @keyframes starAppear {
    0% {
      opacity: 0;
      filter: drop-shadow(0 0 0px white);
    }
    100% {
      fill: white;
      stroke: #dbeaff;
      opacity: 1;
      filter: drop-shadow(0 0 4px #ffffff) drop-shadow(0 0 8px #ffffff)
        brightness(1.3);
    }
  }

  @keyframes starShimmer {
    0%,
    100% {
      opacity: 1;
      filter: drop-shadow(0 0 6px white) drop-shadow(0 0 12px white);
    }
    50% {
      opacity: 0.4;
      filter: drop-shadow(0 0 2px white);
    }
  }

  @keyframes lineShimmer {
    0%,
    100% {
      opacity: 0.7;
      filter: drop-shadow(0 0 6px white) drop-shadow(0 0 12px white);
    }
    50% {
      opacity: 0.4;
      filter: drop-shadow(0 0 2px white);
    }
  }
</style>
