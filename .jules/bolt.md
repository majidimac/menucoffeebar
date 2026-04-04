## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-03-25 - Global Intl Formatter Optimization
**Learning:** Repeatedly calling `.toLocaleString()`, `.toLocaleTimeString()`, or `.toLocaleDateString()` inside React render cycles is significantly slower (~25-30x) than reusing global `Intl` formatter instances. This is because every `toLocale*` call implicitly instantiates a new `Intl` object.
**Action:** Define `Intl.NumberFormat` and `Intl.DateTimeFormat` as module-level constants to reuse them across renders.
