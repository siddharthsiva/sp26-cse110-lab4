# Part 1 - Variables & Scoping

## var declaration

**Question 1:** What is printed by line 9?

`3` is printed. `var` is function-scoped so `i` is still accessible after the loop ends. The loop ran 3 times so `i` is 3.

**Question 2:** What is printed by line 13?

The last discounted price from the final iteration is printed. Since `var` is function-scoped, the variable survives outside the loop and holds its last value.

**Question 3:** Why should you not use `var`?

Because `var` is function-scoped instead of block-scoped. That means a variable declared inside an `if` or `for` block leaks out into the whole function, which can cause accidental overwrites and hard-to-find bugs. `let` and `const` keep variables where they belong.

---

## let declaration

**Question 4:** What is printed by line 9?

A `ReferenceError` — `i is not defined`. `let` is block-scoped to the for loop, so `i` doesn't exist outside of it.

**Question 5:** What is printed by line 13?

Also a `ReferenceError`. Same reason — any `let` variable declared inside the loop body only lives inside that block.

---

## const declaration

**Question 6:** What is printed by line 9?

A `TypeError` is thrown and line 9 is never reached. The loop uses `const i = 0`, but `i++` tries to reassign it on the second iteration, which isn't allowed.

**Question 7:** What is printed by line 13?

Nothing — the `TypeError` from `i++` crashes the function before it ever gets to line 13.
