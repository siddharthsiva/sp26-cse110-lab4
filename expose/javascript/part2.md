# Part 2 - A Little More of a Challenge

---

## Variables & Scoping — discountPrices()

Called as: `discountPrices([100, 200, 300], 0.5)`

### Version 1 — `var`

**Question 1:** What will happen at line 12 and why?

`3` is printed. `var i` is function-scoped so it's still accessible after the loop. The loop ran over 3 elements so `i` ended at 3.

**Question 2:** What will happen at line 13 and why?

`150` is printed. `var discountedPrice` is function-scoped so it holds the value from the last iteration: `300 * 0.5 = 150`.

**Question 3:** What will happen at line 14 and why?

`150` is printed. Same idea — `var finalPrice` persists after the loop and its last value was `150`.

**Question 4:** What will the function return?

`[50, 100, 150]`. All three prices get discounted by 50% and pushed into the result array.

---

### Version 2 — `let`

**Question 5:** What will happen at line 12 and why?

ReferenceError: `i is not defined`. `let` is block-scoped to the for loop so `i` doesn't exist outside it.

**Question 6:** What will happen at line 13 and why?

ReferenceError: `discountedPrice is not defined`. Same reason as it was declared with `let` inside the loop block.

**Question 7:** What will happen at line 14 and why?

`150` is printed. `finalPrice` is declared with `let` at the top of the function (line 4), not inside the loop, so it's still accessible here. After the last iteration, `Math.round(300 * 0.5 * 100) / 100 = 150`.

**Question 8:** What will the function return?

`[50, 100, 150]`. All the `console.log` lines are commented out in this version, so there are no errors. The function runs through all three prices, discounts each by 50%, and returns the result array.

---

### Version 3 — `const`

**Question 9:** What will happen at line 11 and why?

A `ReferenceError` — `i is not defined`. The loop uses `for (let i = 0; ...)`, so `i` is block-scoped to the for loop. Once the loop ends, `i` no longer exists.

**Question 10:** What will happen at line 12 and why?

`3` is printed. `length` is declared as `const length = prices.length` at the function level, not inside the loop, so it's perfectly accessible here. The input array has 3 elements.

**Question 11:** What will the function return?

`[50, 100, 150]`. The function works fine. `const discounted` and `const length` are at function scope, and `const discountedPrice` inside the loop is a fresh constant on each iteration. Calling `push()` on a `const` array is allowed — you're mutating the array, not reassigning the variable.

---

## Data Types — Student Object Notation

**a.** Accessing `name`:
```js
student.name
```

**b.** Accessing `Grad Year`:
```js
student['Grad Year']
```

**c.** Calling `greeting`:
```js
student.greeting()
```

**d.** Accessing `name` inside `Favorite Teacher`:
```js
student['Favorite Teacher'].name
```

**e.** Accessing index 0 of `courseLoad`:
```js
student.courseLoad[0]
```

---

## Basic Operators & Type Conversion

### Arithmetic

**`'3' + 2`** → `'32'`  
One operand is a string so `+` does string concatenation instead of addition.

**`'3' - 2`** → `1`  
`-` always does math, so `'3'` gets converted to a number: `3 - 2 = 1`.

**`3 + null`** → `3`  
`null` converts to `0`, so `3 + 0 = 3`.

**`'3' + null`** → `'3null'`  
`null` converts to the string `'null'` and gets concatenated.

**`true + 3`** → `4`  
`true` converts to `1`, so `1 + 3 = 4`.

**`false + null`** → `0`  
Both convert to `0`: `0 + 0 = 0`.

**`'3' + undefined`** → `'3undefined'`  
`undefined` converts to the string `'undefined'` and gets concatenated.

**`'3' - undefined`** → `NaN`  
`undefined` converts to `NaN` for math, and anything minus `NaN` is `NaN`.

---

### Comparison

**`'2' > 1`** → `true`  
`'2'` converts to `2` for the comparison: `2 > 1`.

**`'2' < '12'`** → `false`  
Both are strings so JS compares them character by character. `'2'` comes after `'1'` alphabetically, so it's not less than `'12'`.

**`2 == '2'`** → `true`  
`==` converts types before comparing, so `'2'` becomes `2`.

**`2 === '2'`** → `false`  
`===` doesn't convert types. A number and a string are never strictly equal.

**`true == 2`** → `false`  
`true` converts to `1`, and `1 == 2` is false.

**`true === Boolean(2)`** → `true`  
`Boolean(2)` is `true`, so `true === true`.

---

**Question 15:** Explain the difference between `==` and `===`.

`==` checks if two values are equal after converting them to the same type. `===` checks if they're equal without any type conversion — both the value and the type have to match. It's usually better to use `===` so you don't get surprised by unexpected type coercions.

---

## Loops

**Question 16:** See `part2-question16.js`

---

## Functions — Callbacks

**Question 17:** If `modifyArray([1, 2, 3], doSomething)` is called, what is the result?

The result is `[2, 4, 6]`. The function loops over each element and passes it to `doSomething`, which multiplies it by 2. So 1 → 2, 2 → 4, 3 → 6.

---

## setInterval / setTimeout

**Question 18:** See `part2-question18.js`

**Question 19:** What is the output of the code?

```
1
4
3
2
```

`1` and `4` print immediately since they run synchronously. The two `setTimeout` callbacks are pushed to the event queue and run after all synchronous code finishes. The 0ms one (`3`) fires first, then the 2000ms one (`2`) fires last.
- `console.log(4)` runs synchronously next, printing `4`.
- After all synchronous code finishes, the event loop picks up `console.log(3)` (0ms delay, queued first among the remaining), printing `3`.
- Finally, `console.log(2)` fires after ~2000ms, printing `2`.
