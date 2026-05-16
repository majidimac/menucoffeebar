## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - Intl Formatter Re-instantiation
**Learning:** Repeatedly calling `toLocaleString`, `toLocaleDateString`, or `toLocaleTimeString` is computationally expensive because it instantiates a new `Intl` object on every call. Benchmarks showed that reusing a hoisted global `Intl` formatter is ~3.6x faster than repeated native calls.
**Action:** Hoist `Intl` formatters into global constants at the module level for performance-sensitive localization.

## 2026-02-12 - Strict Dependency Management (Persona Constraint)
**Learning:** Under the "Bolt" persona, adding devDependencies (e.g., Playwright) to `package.json` for verification purposes is a blocking constraint violation if not explicitly requested, even if it facilitates "Verify" steps.
**Action:** Use existing environment tools for verification or perform temporary installations that do not persist in the committed `package.json`.
