## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2025-03-18 - Optimized Localization with Intl Formatters
**Learning:** Reusing `Intl.NumberFormat` and `Intl.DateTimeFormat` instances as global constants is ~8.5x faster than calling `.toLocaleString()` repeatedly, as it avoids the overhead of internal object creation and locale resolution on every call.
**Action:** Use global static `Intl` formatters for all repeated localization needs.
