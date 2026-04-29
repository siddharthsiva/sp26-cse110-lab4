# Part 1 - Variables & Scoping

## var declaration

**Question 1:** What is printed by line 9?

`values added:  20` is printed. Since `add` is `true`, the if block runs. `result` gets set to `10 + 10 = 20`, and line 9 logs it.

**Question 2:** What is printed by line 13?

`final result:  20` is printed. Because `var` is function-scoped, `result` is still accessible outside the if block and still holds the value 20.

**Question 3:** Why should you not use `var`?

Because `var` is function-scoped rather than block-scoped. A variable declared with `var` inside an `if` or `for` block leaks out into the whole function, which can cause accidental overwrites and hard-to-track bugs. `let` and `const` keep variables scoped to the block they belong to, which is much safer.

---

## let declaration

**Question 4:** What is printed by line 9?

`values added:  20` is printed. Line 9 is still inside the if block where `let result` was declared, so it's accessible there. The output is the same as the `var` version.

**Question 5:** What is printed by line 13?

A `ReferenceError` is thrown — `result is not defined`. Since `let` is block-scoped, `result` only exists inside the if block. Line 13 is outside that block, so JavaScript can't find it.

---

## const declaration

**Question 6:** What is printed by line 9?

Line 9 is never reached. The line `result = num1 + num2` tries to reassign `const result`, which throws a `TypeError: Assignment to constant variable`. Execution stops right there.

**Question 7:** What is printed by line 13?

Also never reached. The `TypeError` from trying to reassign `const result` crashes the function before it gets anywhere close to line 13.
