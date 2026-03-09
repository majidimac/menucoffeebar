## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-10 - Intl Formatter Reuse
**Learning:** Instantiating `Intl.NumberFormat` and `Intl.DateTimeFormat` inside render loops or frequently called functions (like `toLocaleString`) is computationally expensive (~8.5x slower than reusing a shared instance).
**Action:** Define `Intl` formatters as module-level constants to avoid repeated instantiation overhead in localized applications.
