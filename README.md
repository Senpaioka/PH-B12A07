# React + Vite + Tailwind + DaisyUI
## Using react 'useState()' and state lifting concept

Preview Link = https://ticketing-system-react.netlify.app/

============================================================
Questions and Answers:
============================================================

1. What is JSX, and why is it used?
ans: JSX is a syntax extension for JavaScript that allows developers to write HTML-like code inside JavaScript.

2. What is the difference between State and Props?
ans: Props are inputs to a component. They are passed from parent to child. in the other hand, 
state represents data that is managed inside a component.

3. What is the useState hook, and how does it work?
ans: useState is hook that lets you add state (i.e., data that changes over time) to functional components.

4. How can you share state between components in React?
ans: In React, state belongs to a component by default, but sometimes multiple components need access to the same data.
to solve this problem, the most common strategy is to lifting the state to make it available for all the child component.

5. How is event handling done in React?
ans: Event handling in React uses camelCase syntax, passes a function instead of a string, and works with SyntheticEvent for consistency across browsers.