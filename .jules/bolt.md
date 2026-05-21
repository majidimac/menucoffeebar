## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Intl Formatter Hoisting Benchmark
**Learning:** Reusing hoisted global 'Intl' formatters in this environment resulted in a ~6x speedup for number formatting compared to repeated 'toLocaleString' calls (~75ms vs ~556ms for 100k iterations).
**Action:** Prefer shared global Intl formatters for localized strings in render loops to minimize latency.

## 2026-02-09 - Playwright Python API Constraints
**Learning:** The Playwright Python API 'Browser.new_context()' does not support the 'dir' argument, which causes a TypeError.
**Action:** Use locale alone or verify RTL directionality through other means (CSS/layout) in automated scripts.
