## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - RTL Sidebar Alignment
**Learning:** In RTL (fa-IR), `justify-start` aligns elements to the right, which is the correct "start" position. Using `justify-end` aligns to the left, which can be counter-intuitive for right-side sidebars.
**Action:** Use `justify-start` to align sidebars to the right in RTL layouts and ensure borders (`border-l` for right-side separators) match the visual side.
