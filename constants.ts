import type { FrameworkStep } from './types';

export const FRAMEWORK_STEPS: FrameworkStep[] = [
  {
    id: 1,
    letter: 'F',
    title: 'Find the Clues',
    subtitle: `The "What?"`,
    coreQuestion: "What do I have?",
    description: "This is the 'Data' and 'Define' step. Your only goal here is to collect everything you can, even if it seems useless. Don't analyze yet, just observe.",
    actions: [
      "<b>Read the hint:</b> Read the challenge title and description very carefully.",
      "<b>Look at the file:</b> What is the file name? (e.g., image.jpg, puzzle.txt). What is its size?",
      "<b>Run a basic tool:</b> If it's a file, what kind is it? (A tool like `file` on Linux). If it's a website, view the page source.",
      "<b>Write down everything:</b> Note down any weird words, numbers, or strings of text."
    ]
  },
  {
    id: 2,
    letter: 'C',
    title: 'Connect the Clues',
    subtitle: `The "So What?"`,
    coreQuestion: "What does this mean?",
    description: "This is the 'Analysis' and 'Assess' step. Now you take your list of clues from Step 1 and try to find a pattern. This is the 'thinking' part.",
    actions: [
      "<b>Look at your list of clues:</b> Do any two clues seem related?",
      `"The hint mentions 'hidden.' The file is an 'image.' Maybe there is something hidden in the image?"`,
      `"I found a weird line of text in the website source. It looks like <code>RmxhZ3t0aGlzX2lzX2Jhc2U2NH0=</code>. What is that?"`,
      "<b>Google it:</b> This is key. Google your clues. (e.g., Google 'text that ends in ==', and you will learn about Base64 encoding).",
      "<b>Form an idea:</b> Your 'connected' clues should lead to a single, simple idea. (e.g., 'My idea is that the text is Base64, and I need to decode it.')"
    ]
  },
  {
    id: 3,
    letter: 'T',
    title: 'Test Your Idea',
    subtitle: `The "Now What?"`,
    coreQuestion: "What do I do?",
    description: "This is the 'Action' and 'Output' step. You have an idea (your 'intelligence'), and now you must act on it to get the flag.",
    actions: [
      "<b>Choose one tool or action:</b> Based on your idea from Step 2, do one thing.",
      "<b>Idea:</b> 'Something is hidden in the image.' → <b>Test:</b> 'Use a steganography tool (like steghide) on it.'",
      "<b>Idea:</b> 'This text is Base64.' → <b>Test:</b> 'Use an online Base64 decoder.'",
      "<b>Look at the result:</b> Did your test give you the flag? Did it give you a new clue?",
      "If your test fails, it's not a failure! It just gave you new data. Take this new information (e.g., 'steghide asked for a password') and start the framework over again."
    ]
  }
];
