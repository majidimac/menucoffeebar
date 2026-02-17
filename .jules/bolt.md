## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-17 - Granular List Memoization
**Learning:** Extracting list items into memoized components and stabilizing their props with `useCallback` significantly reduces re-renders in dynamic lists (Menu, Cart, Orders). Reusing `Intl.NumberFormat` instances also provides a measurable boost in rendering speed for price-heavy UIs.
**Action:** Prioritize memoizing list item components and reusing expensive formatters when optimizing list-heavy React applications.
