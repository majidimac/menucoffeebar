## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-10 - Single-Pass for-of Loop vs. reduce
**Learning:** While `.reduce()` is functional and clean, using a `for...of` loop inside `useMemo` for multiple derived values is more performant as it avoids creating intermediate object literals on every iteration, reducing memory pressure and Garbage Collection (GC) overhead.
**Action:** Prefer `for...of` loops over `.reduce()` when calculating multiple derived state values in a single pass within a `useMemo` hook.
