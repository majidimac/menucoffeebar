## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-18 - Reusing Intl Formatters & Memoization
**Learning:** Creating `Intl.NumberFormat` and `Intl.DateTimeFormat` objects inside render loops is a major bottleneck. Consolidating identical formatters (e.g., for prices and quantities) reduces memory footprint.
**Action:** Always hoist Intl formatters to the top level and check for redundant formatter instances with the same locale and options.
