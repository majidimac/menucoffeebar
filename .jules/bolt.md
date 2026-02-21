## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - RTL Animation and Intl Consolidation
**Learning:** In RTL layouts, standard slide animations must be carefully adjusted (e.g., using `translateX(100%)` for right-side slide-ins). Repeatedly calling `.toLocaleString()` inside render loops creates overhead.
**Action:** Consolidate `Intl.NumberFormat` and `Intl.DateTimeFormat` into global constants. Ensure custom animations in `index.html` account for RTL directionality to avoid visual glitches.
