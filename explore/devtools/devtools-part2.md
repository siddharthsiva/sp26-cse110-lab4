# DevTools - Debugging

**What was the bug?**

The main bug is type corecion. In Javascript, the + operator will either add number, or it will concatenate the two numbers, which means stick them next to each other. Based on the current code, it keeps concatenating the numbers instead of adding it, because Javascript is recognizing document.getElementById("num1").value as a string. So adding 10 + 20, is adding "10" + "20" which is 1020 instead of 30

**How would you fix it?**

To fix it, we need to wrap values in Number() to convert "string" to number. Pretty much we need to explicity tell Javascript to treat the values as numbers so it will add them

Screenshots are in the `expand/screenshots/` directory:
- `result-calculateSum.png` — breakpoint at `result` initialization in `calculateSum()`
- `result-dataType.png` — watch expressions for `num1`, `num2`, and `typeof result`
- `fix.png` — screenshot of the applied fix
