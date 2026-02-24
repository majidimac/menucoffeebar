## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - Derived State and Resource Efficiency
**Learning:** React applications frequently suffer from "death by a thousand cuts" in the render loop: repeated instantiation of `Intl` formatters, redundant array iterations for derived state, and oversized assets.
**Action:** Consolidate multiple `useMemo` hooks into single-pass `reduce` operations, reuse `Intl` instances globally, and optimize external asset parameters (like image width) to match UI constraints.
