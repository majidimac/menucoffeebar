## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - Intl Formatter Hoisting
**Learning:** `Intl.NumberFormat` and `Intl.DateTimeFormat` instantiation is a high-overhead operation. Repeatedly calling `.toLocaleString()` or creating new formatters inside the render loop—especially for large lists like those in the Admin Dashboard or Cart—causes measurable performance degradation.
**Action:** Hoist `Intl` formatters to global constants or use a memoization pattern to ensure they are instantiated once and reused throughout the application lifecycle.
