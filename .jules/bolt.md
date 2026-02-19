## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Formatting and Method Modernization
**Learning:** Repeatedly creating `Intl.NumberFormat` instances in render loops or frequently called utility functions introduces significant memory and processing overhead. Additionally, using deprecated methods like `String.prototype.substr()` can lead to future compatibility issues and linting errors.
**Action:** Hoist formatting instances to global constants for reuse. Use `slice()` instead of `substr()` for all string manipulation tasks.
