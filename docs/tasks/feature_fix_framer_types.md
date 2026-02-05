# Fix Framer Motion TypeScript Error

## Objective
Fix the TypeScript type mismatch error in `src/features/marketing/components/features.tsx`. The error occurs because the `ease` property in the transition object is inferred as `string` instead of the specific `Easing` type expected by Framer Motion, and the variants object lacks explicit typing.

## Files Affected
- `src/features/marketing/components/features.tsx`

## Step-by-Step Task List
- [ ] Import `Variants` type from `framer-motion`.
- [ ] Explicitly type `container` and `item` objects as `Variants`.
- [ ] Verify that `ease: "easeOut"` is correctly typed (TS should accept it with explicit `Variants` type, or we can use `as const`).

## Potential Risks
- Minimal risk. This is a type-safety fix and should not affect runtime behavior if the values were already valid strings for Framer Motion.
