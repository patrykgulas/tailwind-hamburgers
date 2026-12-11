---
"tailwind-hamburgers": major
---

Redesign every effect with original animations and add four new ones.

**Requires Tailwind CSS v4.** Load the plugin from your CSS with `@plugin "tailwind-hamburgers";` instead of the `plugins` array in `tailwind.config.js`. `tailwindcss >=4.0.0` is now a peer dependency. Projects on Tailwind CSS v3 should stay on version 1.

- `squeeze`, `slider`, `spin`, `arrow` and `arrow-alt` keep their class names but animate differently. The middle bar now retracts instead of the top bar fading out.
- `arrow-alt` now points right.
- `arrow-turn` is removed.
- New effects: `cross`, `stagger`, `scissors` and `turn`.
- `tham-w` accepts arbitrary values: `tham-w-[13]` (spacing units), `tham-w-[42px]`, `tham-w-[2.5rem]` and so on. Size classes now only set the `--tham-w` custom property and every dimension is derived from it, so each extra size (for example `md:tham-w-10`) adds one declaration instead of the whole size block.
- New `tham-speed-*` classes (`tham-speed-50` to `tham-speed-200`, or `tham-speed-[1.7]`) and a `--tham-speed` custom property control animation speed.
- `.tham-inner` now uses `box-sizing: border-box` and `background-clip: content-box`.
- Fixed: the bar `border-radius` was emitted without a unit. Bars now have fully round ends at every size.

Version 1 was a port of Jonathan Suh's Hamburgers (https://jonsuh.com/hamburgers). The effects in this release were written from scratch.
