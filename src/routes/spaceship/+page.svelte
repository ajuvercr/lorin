<script lang="ts">
  import door from "$lib/assets/door-3.png";
  import TypewriterSequence from "$lib/components/TypewriterSequence.svelte";
  import Xor from "$lib/components/Xor.svelte";

  const story = [
    {
      tag: "p",
      content: [
        `Dammit you forgot your keys again.`,
        `No use calling the dogs.`,
        `They’d sooner fuck the door then open it.`,
      ],
    },
    {
      tag: "p",
      content: [
        `The ship’s lock hums softly,`,
        `waiting for a passphrase—`,
        `just in case of emergencies like this.`,
      ],
    },
    {
      tag: "p",
      content: [
        "Whispers from ancient explorers warn:",
        '"Never let secrets dance to the same tune twice."',
      ],
    },
    {
      tag: "p",
      content: [
        "Each message, unique —",
        "Yet something familiar lingers in the rhythm.",
      ],
    },
    {
      tag: "p",
      content: [
        "Send the right signal.",
        "One that, when veiled and unwrapped, softly whispers:",
      ],
    },
    {
      tag: "h3",
      content: ['"Yes I do."'],
    },
    {
      tag: "p",
      content: ["A puzzle in the pulse of encryption."],
    },
  ];
</script>

<div class="bg">
  <img src={door} alt="A mountain" />
</div>

<div id="text">
  <div>
    <TypewriterSequence sequence={story} />
  </div>
</div>

<div id="encrypt">
  <Xor />
</div>

<style>
  .bg {
    position: absolute;
    top: 0;
    left: 0;
  }

  #text {
    background-color: rgba(3, 3, 3, 0.4);
    position: absolute;
    bottom: 2em;
    left: 4em;
    right: 4em;
    color: white;
    padding: 2em 4em;

    font-size: larger;
  }

  #encrypt {
    position: absolute;
    top: 2em;
    right: 4em;
    padding: 2em 4em;
    font-size: larger;
  }

  :global(p) {
    font-weight: bold;
    font-size: 1.5em;
  }

  .bg {
    width: 100%;
    height: 100%;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: contain; /* or "contain" depending on your needs */
  }
</style>
