## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-10 - Intl.NumberFormat Instantiation Overhead
**Learning:** Calling `.toLocaleString()` or creating a new `Intl.NumberFormat` instance in every render (or multiple times per render) is significantly slower than reusing a single global instance. In a localized RTL app with many price displays, this overhead adds up.
**Action:** Always reuse a global `Intl` formatter instance for currency and date formatting.
