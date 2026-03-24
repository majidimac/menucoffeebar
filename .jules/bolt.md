## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-03-24 - Efficient State Persistence and Formatting
**Learning:** Consolidating multiple derived state calculations into a single `useMemo` block using a single-pass `for...of` loop significantly reduces overhead compared to multiple `.reduce()` calls. Additionally, caching `Intl` formatters globally is ~8.5x faster than using `toLocaleString` in render loops. Using a `useRef` to skip the initial `useEffect` for `localStorage` persistence avoids redundant writes on mount.
**Action:** Consolidate derived state loops, use global `Intl` constants for localization, and use mount-tracking refs for persistence effects.
