<script lang="ts">
  import Mountain2 from "$lib/components/Mountain2.svelte";
  import TypewriterSequence from "$lib/components/TypewriterSequence.svelte";

  const story2 = [
    {
      tag: "h1",
      content: ["Welcome, Lorin.", "Sorry.", "Welcome, Captain!"],
      speed: 100,
      end: 100,
    },
    {
      tag: "p",
      content: [
        `"The universe is full of stories," they say.`,
        `But yours starts with... one too many beers.`,
      ],
    },
    {
      tag: "p",
      content: [
        `"You’re a stranger to yourself."`,
        `And maybe a little to your own liver right now.`,
      ],
    },
    {
      tag: "p",
      content: [`Marriage is coming.`, `But first: one last mystery to solve.`],
      end: 100,
    },
    {
      tag: "p",
      content: [
        `"The answers aren’t out there,"`,
        `They’re right under your nose.`,
      ],
    },
    {
      tag: "p",
      content: [
        `To start your journey,`,
        `look in the head...`,
        `and then in the body.`,
      ],
    },
  ];
</script>

<svelte:head>
  <title>Welcome Captain</title>
  <meta name="description" content="This is a description for the page." />
  {@html "<!-- The meaning of life is in /space -->"}
</svelte:head>

<div class="bg">
  <Mountain2 />
</div>

<div id="text">
  <div>
    <TypewriterSequence sequence={story2} />
  </div>
</div>

{@html "<!-- The meaning of life is in a ship -->"}

<style>
  .bg,
  #text {
    position: absolute;
    top: 0;
    left: 0;
  }

  .bg {
    width: 100%;
    height: 100%;
  }

  #text {
    color: white;
    width: 100%;
    background-color: rgba(3, 3, 3, 0.3);
    padding: 1.2em;
    margin-top: 520px;
    transform: translateY(-50%);
  }

  #text div {
    width: 80%;
    margin: auto;
    font-size: larger;
  }

  :global(p) {
    font-weight: bold;
    font-size: 1.5em;
  }
</style>
