# Expand - Free Response

## Question 1

**Asynchronous nature:** Code doesn't always run in the order you wrote it, which can be really confusing. You have to constantly think about timing — like if you try to use data from a server before it's actually loaded, you'll get bugs that are hard to track down. Callbacks and promises help but they add a lot of complexity.

**Loose typing:** JavaScript will silently convert types without telling you, which causes unexpected behavior. Something like `'5' + 3` giving `'53'` instead of `8` can lead to bugs that are hard to notice. You can never be totally sure what type a variable is unless you check it yourself.

**The web platform:** JavaScript has to work across different browsers which all behave slightly differently. Things that work in Chrome might not work the same in Safari. You also have security restrictions and API differences between the browser and Node.js that make things harder to manage.

---

## Question 2

I think they made it loosely typed because it was meant to be simple and beginner-friendly. When JavaScript came out in 1995, they wanted designers and non-programmers to be able to use it without needing to understand type systems. Loose typing makes it easier to just write something and have it work.

Async features were added because browsers can't just freeze while waiting for something like a network request. If JavaScript blocked while fetching data, the whole page would hang. So they made it event-driven so the page stays responsive and callbacks run when the data is ready.

---

## Question 3

A compiled language (like C or Java) gets translated into machine code before you run it. This catches a lot of errors early and usually runs faster. An interpreted language runs the code line by line at runtime without that separate build step.

JavaScript is interpreted (though modern engines like V8 do some JIT compilation behind the scenes to speed things up).

Benefits: you can run code immediately without compiling, it's easy to test and experiment, and it works anywhere with a JS runtime.

Drawbacks: runtime errors that a compiler would catch upfront, and performance can be slower for heavy computation.

---

## Question 4

I think he focuses on vanilla JS so we actually understand what's happening. Frameworks like React are just JavaScript under the hood — if you don't know the basics you won't understand why things break or how to fix them. Learning the fundamentals first means you can work with any framework later and you're not just copy-pasting code you don't understand.

The downside of not learning a framework is that in most real jobs you'll use one. Not knowing React or Vue could hold you back in the job market, and you'd also be writing a lot of boilerplate code that frameworks handle for you automatically.

---

## Question 5

This lab is directly relevant to our project. We'll be writing JavaScript for our frontend, so understanding scoping, type coercion, and callbacks will help us avoid bugs. For example, any time we read user input it comes in as a string, so knowing how type conversion works matters a lot.

The pipeline section is probably the most important for the project — we'll need to set up automated tests so that broken code doesn't get merged into the main branch. The `setInterval` and callback stuff will also come up if we build any interactive or time-based features.
