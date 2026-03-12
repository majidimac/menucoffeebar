## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-10 - Consolidate Data Formatting and Cart Calculations
**Learning:** Re-initializing `Intl` formatter objects on every render is expensive. Moving them to module-level constants and reusing them significantly improves performance. Additionally, combining multiple derived state calculations into a single `useMemo` block with a single-pass loop reduces overhead.
**Action:** Hoist `Intl` formatters and consolidate array-based derived state calculations where possible.
