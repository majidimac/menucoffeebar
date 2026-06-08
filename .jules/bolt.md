## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-10 - Intl Formatter Reuse
**Learning:** Instantiating `Intl` formatters (like `NumberFormat` or `DateTimeFormat`) inside a render loop or frequently called functions is expensive. Reusing global instances significantly improves performance during large list renderings.
**Action:** Define `Intl` formatters as global constants outside the component tree.
