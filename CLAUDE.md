# Remotion Video Creation Guidelines

## Workflow
- Animations are created with simple prompts. Use detailed but concise prompts when using the Remotion skill (`/remotion-best-practices`).
- Before starting a new animation, inspect good example prompts relevant to the current objective from https://www.remotion.dev/prompts to guide prompt quality and structure.

## Project Structure
- Each animation lives in its own subdirectory under the root project folder.
- The root folder should NOT contain any animations directly.
- This keeps context clean so Claude doesn't repeat mistakes across animations.

## Animation Preferences
- **Fewer scenes, tighter narrative.** Don't pad with filler scenes (industry quotes, "what's next" roadmaps, architecture overviews). Focus on showing the product doing its thing.
- **Merge related concepts into single scenes** rather than giving each its own scene. If two ideas share a visual context (e.g. dependency evaluation → implementation loop), combine them with a crossfade.
- **Animations must be logically accurate to the underlying process.** If a score only updates when tests run, the animation should only move the progress bar during the "Validate" step — not continuously. Mirror the real workflow.
- **Sequential processes should animate sequentially.** If items are processed one at a time, show them completing one by one — not all at once.
- **End with a minimal CTA.** A logo with glow + a single URL is enough. Don't add star prompts, extra taglines, or fade-outs.
- **Use precise, descriptive language over catchy but vague copy.** Prefer "An AI agent that removes complex dependencies by reimplementing only what you need" over "Remove dependencies. Keep only what you need."
