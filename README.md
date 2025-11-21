# React Exercise List 3: Props & Data Flow

Exercises to practice passing data from parent to child components, reusing components, and lifting state up in React.

---

## 1. Personalized Greeting (Passing Strings)
- **Objective:** Pass simple props (strings) and reuse components.
- **Tasks:**
  - Render three `Greeting` components in `App`.
  - Pass a `name` prop to each (`"Ana"`, `"Beto"`, `"Carla"`).
  - Display `"Hello, {name}!"` in each child.
- **Challenge:** Add an `emoji` prop next to the greeting.

---

## 2. Profile Card (Multiple Data Types)
- **Objective:** Pass strings, numbers, and booleans as props.
- **Tasks:**
  - Render multiple `Profile` components in `App`.
  - Pass `name`, `age`, `isOnline`, and `imageUrl`.
  - Display the image, name, and age.
  - Conditionally show `"Online"` (green) or `"Offline"` (red) based on `isOnline`.
- **Challenge:** Apply a grayscale filter if `isOnline` is `false`.

---

## 3. Product List (Passing Arrays)
- **Objective:** Pass an array as a prop and render it with `.map()`.
- **Tasks:**
  - Define an array of products in `App` (`id`, `name`, `price`).
  - Pass the array to `ProductList`.
  - Use `.map()` to render a `Product` component for each item.
  - `Product` shows the name and price.
- **Key Concept:** Use `key={id}` for each element.

---

## 4. Reusable Button (Lifting State Up)
- **Objective:** Allow a child component to modify the parent's state via props.
- **Tasks:**
  - `ParentCounter` uses `useState` for `count`.
  - Display `<h1>Counter: {count}</h1>`.
  - Create `increment` function in parent.
  - Render `IncrementButton` and pass `increment` as a prop.
  - Child calls the function on click (no state in child).
- **Challenge:** Add a `ResetButton` to set `count` to 0.

---

## 5. Generic Container (`props.children`)
- **Objective:** Create reusable wrapper components using `props.children`.
- **Tasks:**
  - Create a `Card` component with border and padding.
  - Accept a `title` prop and display it in `<h2>`.
  - Render `props.children` below the title.
  - Use the component like:

```jsx
<Card title="Welcome">
  <p>This is the content of the first card.</p>
  <button>Click here</button>
</Card>

<Card title="Farewell">
  <img src="..." alt="Goodbye" />
</Card>
