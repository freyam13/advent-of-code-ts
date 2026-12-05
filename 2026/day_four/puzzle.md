# Day 4: Perilous Pier

The ever-growing train slowly rolls to a stop near an array of shipping containers at the top secret North Pole port. Although these containers surely hold many useful things, the Elves are specifically looking for a shipment of parabolas.

The shipping containers are normally well-organized, but things have fallen into mild disarray due to the recent weather. Even the barcodes on the shipping containers have been too damaged to read clearly!

You'll need to repair the shipping container barcodes before you can track down the parabolas. You go to make a list of all of the existing barcodes, but one of the Elves seems to have anticipated this situation and has already put together the list (your puzzle input) for you.

Each line of text in the list represents a single barcode. Barcodes consist of an ordered list of any of six colors: red (`r`), orange (`o`), yellow (`y`), green (`g`), blue (`b`), and violet (`v`).

However, none of the barcodes are in good condition, and parts of the barcodes can't be read at all; whenever a color can't be determined, a question mark (`?`) is given instead.

For example:

```
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
```

The barcode `rgbrgbrgbr` needs 3 instructions (e.g. `rgb`). The barcode `?rv` needs 2. The barcode `o??v???y` needs 5. The barcode `??bg?v??` needs 4. The barcode `??b?????` needs 1. The barcode `???` needs 1.

In this example, the total number of instructions required is `16` (3 + 2 + 5 + 4 + 1 + 1).

Figure out the fewest number of instructions required to reprint each barcode in the list. What is the total number of required instructions?

Part 2 unlocks on https://adventofcode.com/2026/day/4 after solving part 1.