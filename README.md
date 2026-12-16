# Tailwind Hamburgers

[![npm](https://img.shields.io/npm/v/tailwind-hamburgers)](https://www.npmjs.com/package/tailwind-hamburgers) [![license](https://img.shields.io/npm/l/tailwind-hamburgers)](LICENSE)

Animated, zero-dependency hamburger menu icons for Tailwind CSS v4: nine effects, any size, adjustable speed.

## Demo

Try every effect, size and color in the live customizer at [www.patrykgulas.com/hamburgers](https://www.patrykgulas.com/hamburgers).

## Requirements

Tailwind CSS v4 or later. Still on Tailwind CSS v3? Use version 1 (`npm install tailwind-hamburgers@1`), which is configured in `tailwind.config.js`.

## Usage

1. Add the plugin to your project's dependencies

```bash
npm install --save tailwind-hamburgers

# or
yarn add tailwind-hamburgers

# or
pnpm add tailwind-hamburgers
```

2. Load it in your CSS, after importing Tailwind

```css
/* app.css */
@import "tailwindcss";
@plugin "tailwind-hamburgers";
```

3. Add a hamburger to your markup

```html
<button class="tham tham-e-squeeze tham-w-6" aria-label="Menu">
  <span class="tham-box">
    <span class="tham-inner"></span>
  </span>
</button>
```

4. Toggle the `tham-active` class on the element with `tham` class name to animate it open and closed.

```js
const button = document.querySelector(".tham");
button.addEventListener("click", () => button.classList.toggle("tham-active"));
```

Tailwind only generates the classes it finds in your source files. If you build class names dynamically, write them out in full or, on Tailwind v4.1 and later, list them with `@source inline("tham-e-squeeze tham-w-6")`.

## Customization

### Effect

Pick an animation by adding one of these classes to the element with `tham` class name.

| Class | Animation |
|---|---|
| tham-e-squeeze | The middle bar shrinks away and the outer bars spring into an X |
| tham-e-slider | The middle bar slides out to the right and the outer bars cross |
| tham-e-spin | The bars form an X during a half turn |
| tham-e-arrow | The bars fold into an arrow pointing left |
| tham-e-arrow-alt | The bars fold into an arrow pointing right |
| tham-e-cross | The outer bars spring into a plus that turns into an X |
| tham-e-stagger | Bars of decreasing width even out and form an X |
| tham-e-scissors | The outer bars close like scissor blades |
| tham-e-turn | A quarter turn into vertical bars, then they collapse into an X |

### Size

Set the size by adding a `tham-w-*` class to the element with `tham` class name. Bar thickness and the gap between bars scale with the width (both are width / 8).

| Class | Properties |
|---|---|
| tham-w-4 | width: 16px; height: 10px; |
| tham-w-5 | width: 20px; height: 12.5px; |
| tham-w-6 | width: 24px; height: 15px; |
| tham-w-7 | width: 28px; height: 17.5px; |
| tham-w-8 | width: 32px; height: 20px; |
| tham-w-9 | width: 36px; height: 22.5px; |
| tham-w-10 | width: 40px; height: 25px; |
| tham-w-11 | width: 44px; height: 27.5px; |
| tham-w-12 | width: 48px; height: 30px; |

Any other size works as an arbitrary value:

| Class | Width |
|---|---|
| tham-w-[13] | 52px (a plain number is in Tailwind spacing units, like the named sizes) |
| tham-w-[42px] | 42px |
| tham-w-[2.5rem] | 2.5rem |
| tham-w-[var(--menu-size)] | the value of `--menu-size` |

You can also set the `--tham-w` custom property yourself, on the `tham` element or any ancestor.

Sizes that are not a multiple of 8px give fractional bar thickness, which can look slightly blurry on low-density screens.

### Speed

Make the animation faster or slower by adding a `tham-speed-*` class to the element with `tham` class name. Every duration and delay is scaled, so each step keeps its timing relative to the others.

| Class | Speed |
|---|---|
| tham-speed-50 | half speed |
| tham-speed-75 | 0.75× |
| tham-speed-100 | default |
| tham-speed-125 | 1.25× |
| tham-speed-150 | 1.5× |
| tham-speed-200 | twice as fast |
| tham-speed-[1.7] | any multiplier |

You can also set the `--tham-speed` custom property yourself, for example to change every hamburger on the page:

```css
:root {
  --tham-speed: 1.5;
}
```

### Color

You can set a color of hamburger menu by adding class to element with `tham-inner` class name. For example: `bg-indigo-500`, `bg-green-300`, `bg-gray-900`.

[See full documentation about background colors](https://tailwindcss.com/docs/background-color)

## Notes for AI assistants

- This is version 2, a **Tailwind CSS v4** plugin. Register it in CSS with `@plugin "tailwind-hamburgers";`. Do not add it to `plugins` in `tailwind.config.js`; that was version 1 (Tailwind CSS v3).
- Markup is always `.tham` > `.tham-box` > `.tham-inner`. The effect (`tham-e-*`), size (`tham-w-*`) and speed (`tham-speed-*`) classes go on `.tham`; the color (`bg-*`) goes on `.tham-inner`. Toggle `tham-active` on `.tham`.
- Valid effects: squeeze, slider, spin, arrow, arrow-alt, cross, stagger, scissors, turn. There is no `arrow-turn` (removed in 2.0.0) and no other effect.
- A machine-readable summary lives at [patrykgulas.com/hamburgers/llms.txt](https://www.patrykgulas.com/hamburgers/llms.txt).

## License

[MIT](LICENSE)
