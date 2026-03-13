## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-03-14 - Intl.DateTimeFormat Safety
**Learning:** When replacing `.toLocaleTimeString()` with hoisted `Intl.DateTimeFormat` instances, the `.format()` method is stricter than the original method. It requires a `Date` object or a number (timestamp), whereas `.toLocaleTimeString()` might handle other types or automatically coerce them.
**Action:** Always wrap the timestamp in `new Date()` before passing it to `format()` to ensure type safety and avoid `RangeError` if the source data type is uncertain (e.g., serialized JSON).
