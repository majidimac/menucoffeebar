## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Bundled Optimizations vs. Small Improvements
**Learning:** Bundling multiple related optimizations (memoization, stable references, consolidated calculations) improves performance but can be perceived as violating the "one small improvement" constraint if they significantly expand the patch size.
**Action:** Aim for a single, most impactful optimization per task, or group only very tightly related changes to keep reviews focused.
