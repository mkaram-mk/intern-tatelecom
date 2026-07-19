If this is a React state management exercise focused on **`useReducer` + Context**, the goal should be to guide students through the refactor without giving them the implementation. Here's a task list you can hand out.

---

# 🛒 Week 1 Practical Exercise: Refactor the Shopping Cart

## Objective

Refactor the provided shopping cart application into a scalable state management architecture using:

* `useReducer`
* `React Context`
* Reducer actions
* Immutable state updates
* Clean component communication

By the end of this exercise, **no component except the Provider should directly manage cart state with `useState`.**

---

# Getting Started

**Prerequisites:** Node.js 16+ and npm.

Install dependencies and start the dev server:

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

The starter cart lives in **`src/exercises/Week1Cart.jsx`** and is rendered by `src/App.js`. This is the file you will refactor.

Other useful commands:

* `npm test` — run tests in watch mode
* `npm run build` — create a production build

---

# Part 1 — Analyze the Existing Application

### Task 1

Study the current application and identify:

* What pieces of state exist?
* Which component owns each piece of state?
* Which functions modify state?
* Which components receive props only to pass them further?

**Deliverable**

Create a table similar to:

| State     | Current Owner   | Used By     |
| --------- | --------------- | ----------- |
| items     | ShoppingCartApp | CartSummary |
| coupon    | ShoppingCartApp | CartSummary |
| discount  | ShoppingCartApp | CartSummary |
| error     | ShoppingCartApp | CartSummary |
| isSyncing | ShoppingCartApp | CartSummary |

---

# Part 2 — Design the Reducer

### Task 2

Create a single state object that contains all application state.

Example fields:

* items
* coupon
* discount
* error
* isSyncing

---

### Task 3

Create an `initialState`.

Do **not** use multiple `useState` hooks anymore.

---

### Task 4

Design reducer actions.

Examples include:

* Add item
* Remove item
* Apply coupon
* Coupon validation started
* Coupon validation succeeded
* Coupon validation failed

Each action should have:

* type
* payload (if needed)

---

# Part 3 — Build the Reducer

### Task 5

Create the reducer function.

It should:

* return new state
* never mutate existing state
* handle every action type

Use a `switch` statement.

---

### Task 6

Replace every `setState` call with a reducer action.

Examples:

Instead of

```jsx
setItems(...)
```

dispatch an action.

---

# Part 4 — Create Context

### Task 7

Create two contexts:

* CartStateContext
* CartDispatchContext

---

### Task 8

Create a provider component that:

* initializes `useReducer`
* exposes state
* exposes dispatch

Wrap the shopping cart inside this provider.

---

# Part 5 — Remove Prop Drilling

### Task 9

Remove unnecessary props.

Components should **not** receive state or handlers through props if they can access Context directly.

Examples:

Instead of

```jsx
<ProductListCard onAdd={addItem} />
```

the component should obtain dispatch from Context.

Likewise, instead of

```jsx
<CartSummary
  items={items}
  discount={discount}
  error={error}
/>
```

the component should read those values from Context.

---

# Part 6 — Fix Existing Bugs

### Task 10

Prevent duplicate products from being added.

Choose one strategy:

* Ignore duplicates
* Increase quantity 
* Merge items

---

### Task 11

  Replace unstable list keys.
  Currently the list uses the array index.
  Use a stable unique identifier instead.

---

### Task 11b— "Remove" deletes every copy

Add a duplicate of the same product to the cart, then click **Remove** on one of them.

Notice that **all** copies disappear at once.

Figure out why (hint: look at how `removeItem` filters the list) and make **Remove** affect only a single line.

> Tip: solving Task 10 (quantities / merging) changes how this should behave — decide how removing an item interacts with quantity.

---

### Task 12

Ensure state updates remain immutable.

Never:

* push()
* splice()
* modify objects directly

Always create new arrays or objects.

---

# Part 7 — Coupon Logic

### Task 13

Move coupon validation into reducer-driven logic.

The reducer should respond to actions such as:

* validation started
* validation success
* validation failure

The asynchronous timeout should dispatch actions instead of calling multiple state setters.

---

# Part 8 — Improve Architecture

### Task 14

Organize the project into separate files.

Suggested structure:

```text
src/
│
├── context/
│   ├── CartProvider.jsx
│   ├── CartStateContext.jsx
│   └── CartDispatchContext.jsx
│
├── reducer/
│   ├── cartReducer.js
│   ├── initialState.js
│   └── actions.js
│
├── components/
│   ├── ProductListCard.jsx
│   ├── CartSummaryList.jsx
│   └── CouponInput.jsx
│
└── exercises/
    └── Week1Cart.jsx
```

---

# Part 9 — Verify Functionality

### Task 15

Confirm that the application still supports:

* Adding products
* Removing products
* Applying a valid coupon
* Rejecting an invalid coupon
* Loading state while validating
* Correct total calculation

---

# Bonus Challenges

## ⭐ Bonus 1

Add product quantities instead of duplicate products.

---

## ⭐ Bonus 2

Add these reducer actions:

* Increase quantity
* Decrease quantity

---

## ⭐ Bonus 3

Add a "Clear Cart" button.

---

## ⭐ Bonus 4

Persist the cart using `localStorage`.

---

## ⭐ Bonus 5

Display the subtotal, discount amount, and final total separately.

---

# Expected Learning Outcomes

By completing this exercise, you should be able to:

* Explain why `useReducer` is preferable for complex state.
* Design and implement reducer actions.
* Manage application state with immutable updates.
* Use `dispatch()` instead of multiple `setState()` calls.
* Eliminate prop drilling using `CartStateContext` and `CartDispatchContext`.
* Refactor a React application into a scalable, maintainable architecture.
