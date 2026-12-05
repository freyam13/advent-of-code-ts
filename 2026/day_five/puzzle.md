# Day 5: Rhythmic Factory

You exit the mountain pass and turn the corner to arrive at some kind of large manufacturing facility. Although the facility produces a vast assortment of useful components, what you're here for today is multiple large tanks of magic smoke.

The Elves don't need any help loading the magic smoke onto the train, so you spend a few minutes exploring the interesting machines in the facility. In one room, a group of Elves is struggling to operate what appears to be a normal microwave.

As you approach, you discover that the Elves are just trying to figure out how to input the appropriate cook time for their lunch. Once you're close enough to read the button labels, you immediately realize the problem: this isn't actually a normal microwave at all. It's a fancy microwave.

Fancy microwaves are similar to normal microwaves. They have a screen which can display digits, and they have buttons that let you input the cook time. However, one important difference is that fancy microwaves have unusual buttons (for optimized product experience ergonomics, apparently).

The screen initially displays the value `0`. The available buttons (your puzzle input) might be any of the following, where `A` and `B` are placeholders for numbers:

- `[A]`: append digit `A` (replacing leading `0`).
- `[*A]`: multiply by `A`.
- `[/A]`: integer divide by `A`.
- `[A->B]`: replace all `A` with `B` in the display.
- `[oct]`: replace with octal digits of current value.
- `[bksp]`: remove rightmost digit (or `0` if one digit).

Rather than call you every time they want to cook something in the microwave, the Elves would like to know every number that they can reach with at most three button presses (starting from the screen displaying `0`).

For example, suppose the fancy microwave had these buttons:

```
[9] [*9] [/2] [1->9] [oct] [bksp]
```

Starting from `0`, reachable numbers with at most three presses include `0`, `1`, `2`, `4`, `5`, `8`, `9`, `11`, `13`, `36`, `40`, `49`, `81`, `89`, `99`, `119`, `121`, `143`, `729`, `819`, `891`, `999`. The sum (each distinct number once) is `4268`.

Considering just the buttons on the Elves' fancy microwave, what is the sum of every number reachable in at most three button presses?

Part 2 unlocks on https://adventofcode.com/2026/day/5 after solving part 1.