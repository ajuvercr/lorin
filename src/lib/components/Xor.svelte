<script lang="ts">
  import { goto } from "$app/navigation";
  import { base } from "$app/paths";
  import Typewriter from "./Typewriter.svelte";
  import TypewriterSequence from "./TypewriterSequence.svelte";

  let input = "";
  let encrypted = "";
  let error = "";
  let message = "";
  const target = "Yes I do.";

  function xorEncryptDecrypt(text: string, key: number[]) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ key[i]);
    }
    return result;
  }

  const key = [49, 46, 52, 106, 15, 97, 15, 46, 72];
  let transformedInput = "";

  // expected hKGJFAkAf
  function tryEncrypt() {
    error = "";
    if (input.length !== target.length) {
      error = `Incorrect input length (${input.length} != ${target.length}).`;

      return;
    }
    transformedInput = input.padStart(target.length, "0");
    // Encrypt the transformed input
    encrypted = xorEncryptDecrypt(transformedInput, key);

    // Check if decrypted contains the target phrase
    if (encrypted === target) {
      message = "Success!";
    } else {
      error = "Incorrect input. Try again.";
    }
  }

  const story = [
    {
      tag: "h3",
      content: ["Welcome Captain!"],
      speed: 100,
      end: 100,
    },
    {
      tag: "p",
      content: [`The lock opens.`],
    },
  ];
  function finished() {
    goto(`${base}/ship-1234`);
  }

  function enter(event: KeyboardEvent) {
    if (event.key === "Enter") {
      tryEncrypt();
    }
  }
</script>

<div class="container">
  <input
    placeholder="Whisper the ritual phrase..."
    bind:value={input}
    on:keydown={enter}
  />
  <button on:click={tryEncrypt}>Invoke</button>

  {#if error}
    <p class="error">
      <Typewriter text={error} />
    </p>
  {/if}

  {#if encrypted}
    <p><strong>Encrypted (hex):</strong></p>
    <p class="encrypted">
      {Array.from(encrypted)
        .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(" ")}
    </p>
  {/if}

  {#if encrypted}
    <p>
      <strong>Input (hex):</strong>
    </p>
    <p class="encrypted">
      {Array.from(transformedInput)
        .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
        .join(" ")}
    </p>
  {/if}

  {#if message}
    <div>
      <TypewriterSequence sequence={story} on:done={finished} />
    </div>
  {/if}
</div>

<style>
  .container {
    margin: 0;
    background: linear-gradient(180deg, #8ba6a9 0%, #e0c097 100%);
    font-family: "Fira Sans", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
    color: #4a3c31;

    width: 600px;
    margin: 3rem auto;
    padding: 2rem 2.5rem;
    background: rgba(255 255 255 / 0.85);
    border-radius: 16px;
    box-shadow:
      0 8px 16px rgba(74, 60, 49, 0.2),
      inset 0 0 12px rgba(234, 208, 161, 0.4);
  }

  input {
    width: 100%;
    padding: 0.8rem 1rem;
    font-size: 1.2rem;
    border: 2px solid #a48765;
    border-radius: 12px;
    outline: none;
    color: #4a3c31;
    font-weight: 600;
    background: #f6ebd9;
    box-shadow: inset 1px 1px 3px #cbb893;
    transition: border-color 0.3s ease;
    font-family: "Fira Mono", monospace;
  }
  input::placeholder {
    color: #a48765;
  }
  input:focus {
    border-color: #5e4a31;
    box-shadow: 0 0 10px #a48765aa;
  }

  button {
    margin-top: 1rem;
    background: #a48765;
    color: #f6ebd9;
    border: none;
    padding: 0.8rem 1.6rem;
    font-size: 1.1rem;
    font-weight: 700;
    border-radius: 12px;
    cursor: pointer;
    box-shadow: 0 5px 15px #5e4a31aa;
    transition: background-color 0.3s ease;
    font-family: "Fira Sans", sans-serif;
  }
  button:hover {
    background: #7b684b;
  }

  p {
    font-size: 1.05rem;
    margin: 1.2rem 0;
    text-shadow: 0 1px 1px rgba(255, 255, 255, 0.3);
    line-height: 1.4;
  }

  .encrypted {
    font-family: "Fira Mono", monospace;
    letter-spacing: 0.1em;
    color: #7b684b;
    user-select: text;
    background: #e0c097cc;
    padding: 0.4rem 0.6rem;
    border-radius: 6px;
    box-shadow: inset 0 0 5px #d6bfa4;
  }

  .error {
    color: #b22222;
  }
</style>
