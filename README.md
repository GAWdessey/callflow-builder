# Call Flow Builder

An n8n-style visual builder for outbound call-campaign flows. Drag nodes onto a canvas, wire them together, configure each step, and export the whole flow as JSON.

![Call Flow Builder](docs/screenshot.png)

## What it does

- **Canvas:** drag a node from the palette (or click it) to add it, connect outputs to inputs, delete with Backspace/Delete. Includes a minimap and zoom controls.
- **Nodes:** around 35 node types in six groups:
  - **Dial:** caller ID, trunk, ring timeout, retries, answering-machine detection, schedule window, rate limit
  - **Connect / Answer:** call result, AMD result, silence timeout
  - **Engage / Playback:** play audio, text-to-speech, wait, repeat, barge-in
  - **Input / DTMF:** collect keypresses, branch on a key or a spoken intent
  - **Actions / Outcome:** mark lead, transfer to agent, send WhatsApp, callback, hang up
  - **Compliance:** consent gate, suppression check, DNC check, opt-out
- **Branching:** branch nodes have labelled outputs (Answered / No Answer / Busy / Failed, match / else, pass / block…) that you wire individually, colour-coded green for good paths and red for bad ones.
- **Inspector:** select a node to edit its settings (numbers, text, dropdowns, toggles). Its summary on the canvas updates live.
- **Export / import:** copy or download the flow as JSON, or paste one back in.
- **Build with Claude (optional):** describe a flow in plain English, e.g. *"Dial, if answered play a message, press 1 marks a lead and sends a WhatsApp, otherwise hang up"*, and it generates the flow. You see a preview first and choose whether to apply it.

All node types live in one file, [`components/flow-builder/nodeSpecs.ts`](components/flow-builder/nodeSpecs.ts). The palette, the inspector and the AI generator are all built from it, so adding a node type means adding one entry there.

This is a front-end demo: flows aren't saved anywhere and nothing places real calls.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To turn on **Build with Claude**, copy `.env.example` to `.env` and add an Anthropic API key. Everything else works without it.

## Built with

Next.js, React, [React Flow](https://reactflow.dev) (`@xyflow/react`), MUI, and the Anthropic SDK.
