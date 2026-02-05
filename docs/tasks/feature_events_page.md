# Build Events Page

## Objective
Create a new "Community Events" page at `/events` based on the provided mock image.

## Files Affected
- `src/app/events/page.tsx` (New)
- `src/components/ui/input.tsx` (New - if missing)
- `src/components/ui/label.tsx` (New - if missing)
- `src/components/ui/card.tsx` (New - if missing, helpful for the search box)

## Step-by-Step Task List
- [ ] Check for existing UI components (`Input`, `Label`, `Card`). Create them if missing (using standard shadcn/ui patterns).
- [ ] Create `src/app/events/page.tsx`.
- [ ] Implement the Header override or ensure the main layout header works. The mock shows a specific "Back to Home" link. I might need to hide the default header or create a custom layout for this page if it differs significantly, but standard practice is usually to keep the main header. However, the mock shows a simplified header. I will check `src/app/layout.tsx` again. If `Header` is in `layout.tsx`, it will show on all pages. I might need to make the `Header` adaptive or just add the "Back to Home" button to the existing header if it detects it's not on home, OR just accept the global header.
    - *Correction*: The mock shows a specific header "Snr Leagues" (Left) and "Back to Home" (Right). The global header has nav links. I should probably use the global header but maybe it's fine.
    - Actually, the user asked to use the mock as reference. The mock header is minimal.
    - I will stick to the global header for consistency unless instructed otherwise, but I will add a "Back to Home" button if I can, or just let the global navigation handle it.
    - Wait, the mock specifically shows "Back to Home". I will create the page content first.
- [ ] Build the "Community Events" Hero section with the "Find Events Near You" search card.
- [ ] Build the "No upcoming events" empty state with the Calendar icon.
- [ ] Style using Tailwind CSS to match the clean, "Vercel-style" aesthetic.

## Potential Risks
- The global `Header` in `layout.tsx` might conflict with the specific header in the mock. I will stick to the global header for now to maintain site consistency, but I'll focus on the page content matching the mock.
