# Build Family Portal Page

## Objective
Create a new "Family Portal" page at `/portal` based on the provided mock image.

## Files Affected
- `src/app/portal/page.tsx` (New)

## Step-by-Step Task List
- [ ] Create `src/app/portal/page.tsx`.
- [ ] Implement the Page Layout:
    - Background: Light blue (`bg-blue-50/30`) to match the theme.
    - Title: "Family Portal"
    - Subtitle: "Manage care for your loved ones"
- [ ] Build the "Linked Seniors" Card:
    - Header:
        - Title: "Linked Seniors" (Icon: User?) - Mock shows a user icon next to text? No, just text "Linked Seniors" with a small icon maybe.
        - Subtitle: "Family members you're helping care for"
        - Action: "+ Link Senior" button (top right of the card).
    - Content (Empty State):
        - Centered User icon (gray).
        - Text: "No linked seniors yet. Click 'Link Senior' to get started."
- [ ] Ensure responsive design (container with max-width).

## Potential Risks
- The mock header differs from the global header. I will use the global header for consistency across the app, as this is likely a view within the same authenticated context (or public preview).
