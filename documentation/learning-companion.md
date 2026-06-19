# React Learning Companion — School ERP

Welcome to your React learning journal! This document acts as your mentor companion. Every time we implement new features or modify existing code, we will document the key React concepts here, grouped by date.

---

## 2026-06-11

### 1. Controlling UI with Local State (`useState`)
In our latest update to the Login screen, we introduced `showDemoCredentials` to hide and show the credential help box.

#### Code Snippet:
```javascript
const [showDemoCredentials, setShowDemoCredentials] = useState(false);
```

#### How it works:
* **`useState(false)`**: Declares a piece of state initialized to `false` (hidden).
* **`showDemoCredentials`**: The variable holding the current state (either `true` or `false`).
* **`setShowDemoCredentials`**: A function we call to change the value.
* **Why we use it**: When the state function is called (e.g., when the user clicks a button), React automatically re-runs the component and updates the screen to show or hide the content.

---

### 2. Conditional Rendering in JSX
We used logical operators to conditionally render the credentials content box only when the state is `true`.

#### Code Snippet:
```javascript
{showDemoCredentials && (
  <div className="demo-credentials-content">
    {/* Content goes here */}
  </div>
)}
```

#### How it works:
* In JavaScript, `A && B` returns `B` if `A` is true.
* In React, if `showDemoCredentials` is `true`, React renders the `<div>` block. If it is `false`, React renders nothing. This is perfect for toggle menus, accordions, and dropdown panels!

---

### 3. Layout Shells & Nested Routing
We structured our dashboard using `DashboardShell.jsx` which acts as a wrapper layout, containing the `Sidebar`, `Header`, and a main content area.

#### Code Snippet:
```javascript
<main className="app-content-area">
  <div className="content-container">
    <Outlet />
  </div>
</main>
```

#### How it works:
* **`<Outlet />`**: This is a special tag from `react-router-dom`. It acts as a placeholder. Whichever sub-route is active (like `/dashboard/classes` or `/dashboard/students`), its page component gets rendered inside the `<Outlet />` spot automatically.
* **Why is it useful?**: It prevents us from writing the sidebar and header code over and over again on every single page. The shell stays loaded, and only the inner content changes!

---

### 4. List Rendering using `map()`
In `Sidebar.jsx`, we loop through the list of navigation routes dynamically based on the user's role.

#### Code Snippet:
```javascript
{groups.map((groupObj) => (
  <div key={groupObj.group} className="sidebar-group">
    {/* Group and child rendering */}
  </div>
))}
```

#### How it works:
* We call the JavaScript `.map()` array helper method to iterate over each group of navigation items.
* For each item in the array, React expects a unique **`key` prop** (like `key={groupObj.group}`) so that it can efficiently identify which elements have changed, been added, or been removed in the DOM.

---

### 5. Dynamic Link Highlighting (`<NavLink>`)
We use React Router's `<NavLink>` to navigate and dynamically highlight the current page path.

#### Code Snippet:
```javascript
<NavLink
  to={item.to}
  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
>
  <span>{item.label}</span>
</NavLink>
```

#### How it works:
* The `to` prop specifies the URL path to navigate to.
* The `className` accepts a function that exposes the parameter `isActive` (provided by React Router). If the current URL matches `to={item.to}`, `isActive` becomes `true`, and we append the `'active'` CSS style class to highlight the link.

