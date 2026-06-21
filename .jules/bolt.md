## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.
## 2026-06-21 - Optimized Localized Formatting & List Keys
**Learning:** Repeatedly calling `toLocaleString` or instantiating `Intl` formatters in render loops or frequently updated components (like the Cart or Admin Dashboard) is significantly slower than using a hoisted, global formatter. In this app, hoisting provided a ~7x speedup for number formatting. Additionally, using array indices as React keys in lists that can be reordered or filtered (like orders) leads to unnecessary DOM mutations.
**Action:** Always hoist `Intl` formatters outside of React components and use stable `id`s for list keys.
