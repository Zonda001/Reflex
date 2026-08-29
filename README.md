# NVIDIA Reflex & DLSS — an interactive demo

Two settings that gamers argue about in numbers nobody feels. This puts both on toggles so
you can feel the difference instead of reading it.

React · lucide-react

## What it shows

- **Reflex on/off** — the cursor follows your mouse through a simulated input-lag path
  (~12 ms vs ~85 ms), with a visible trail so the delay is something you can watch
- **DLSS on/off** — simulated frame rate (~120 vs ~60) and resolution
- **An aim test** — targets spawn, you click them, and it measures your reaction time and
  score under whichever settings are on

The point is the comparison: turn Reflex off, take the aim test, turn it on, take it again.

## Running it

```bash
npm install
npm start
```

Everything is simulated in the browser — no GPU, driver or NVIDIA hardware needed.
