## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2025-01-24 - Image Payload Optimization via URL Parameters
**Learning:** External asset services like Unsplash allow specifying image dimensions directly in the URL (e.g., `w=1000`). Using dimensions significantly larger than the display area wastes bandwidth and slows down LCP.
**Action:** Always audit external image URLs and adjust width/height parameters to match the maximum necessary display size.
