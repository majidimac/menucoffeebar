## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Hoisted Intl Formatters
**Learning:** Instantiating `Intl.NumberFormat` and `Intl.DateTimeFormat` repeatedly (e.g., via `toLocaleString`) inside render loops or lists is expensive. In this environment, a benchmark showed a ~5.4x speedup (85ms vs 460ms for 100k iterations) when using hoisted global formatters.
**Action:** Always hoist `Intl` formatters to the global scope or memoize them if they depend on dynamic locales/options. match existing behavior exactly by checking default locale outputs.
