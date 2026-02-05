# Build Services Page

## Objective
Create a new "Our Services" page at `/services` based on the provided mock image.

## Files Affected
- `src/app/services/page.tsx` (New)
- `src/components/ui/badge.tsx` (New - useful for "housekeeping" tag)
- `src/components/ui/select.tsx` (New - useful for "Filter by Service Type" dropdown)

## Step-by-Step Task List
- [ ] Check for existing UI components (`Badge`, `Select`). Create them if missing (using standard shadcn/ui patterns).
- [ ] Create `src/app/services/page.tsx`.
- [ ] Implement the Page Header:
    - Title: "Our Services"
    - Subtitle: "Professional care services delivered by Snr Leagues..."
    - "Back to Home" link (top right).
- [ ] Build the "Trust Badges" section (3 cards: Fully Insured, Quality Guaranteed, Professional Staff).
- [ ] Build the "Filter by Service Type" section using a Select component.
- [ ] Build the "Services Grid" section:
    - Header: "91 Services Available" (left aligned).
    - Grid of Service Cards. Each card includes:
        - Title (e.g., "Test Housekeeping")
        - Badge (e.g., "housekeeping")
        - Price (e.g., "$60.00")
        - Description
        - "Book This Service" button (full width, blue)
        - Footer text: "Insured & Guaranteed" with a shield icon.
- [ ] Style using Tailwind CSS to match the clean, "Vercel-style" aesthetic (light blue backgrounds, white cards).

## Potential Risks
- Data for the services grid will be hardcoded mock data for now, as no backend API is connected yet.
