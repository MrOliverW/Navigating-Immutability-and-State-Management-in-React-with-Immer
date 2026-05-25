YouTube walkthrough: https://www.youtube.com/watch?v=S9WUmdWByb4
# Shopping List with Immer

App manages complex React State using the useImmer hook from the Immer library. This utility facilitates easier and more readable state updates for nested structures by allowing developers to work with a "draft" state that tracks changes and handles immutability.

## 🚀 Getting Started

### Installation

Install Immer Utilities: Because useImmer is an external library, you must install it:

```bash
npm install immer use-immer

```

### Development

To get setup and run the development server:

```bash
npm install
npm run dev

```

---

## 🛠️ Features Implemented

The `ShoppingListWithImmer` component contains the following core mechanisms:

* **`addItem`**: Dynamically pushes a new item object onto the draft state array.
* **`updateItem`**: Direct modification of deeply nested properties (e.g., `details.notes`) without verbose spreading.
* **`removeItem`**: Finds the item index and splices it directly out of the array.
* **UI Interface**: Built the UI to render the shopping list items and provide interface elements for seamless interaction.

---

## 🧠 Core Concepts & Reflection

### Is Immer part of React?

The Immer library is not part of the react library. It is an independent, 3rd party library created by Michel Westrate. It's very popular in the react ecosystem because it manages complex nested states.

### With Immer vs. Without Immer

Without Immer you have to use the JavaScript spread operator (`...`) to manually shallow-copy every single layer of state objects you want to change.

Immer introduces a temporary draft object which is a special proxy of the current state that you are allowed to mutate directly like you would a normal JavaScript object. Immer's proxy function is where the magic lies.

### Why React Requires Immutability

Without immutablility and state update functions React's virtual DOM framework would have to crawl the entire site to detect changes.

---

## 📝 Student Perspective: React vs. Traditional Web Dev

The actual process for creating a React app feels very different than the process for creating an app using the standard html structure. With the standard development a develper really can start with a blank webpage and make good progress. With a react app hundreads of lines of configuration are imported essentially requiring developers to rely on templates and build tools. As a student it's important to understand and respect the different in development.

### The Evolution of Templates

Everyone used to use by Meta called Create React App which has become outdated and slow. Now we use Vite which includes an app.jsx, main.js and index.html already wired together.
