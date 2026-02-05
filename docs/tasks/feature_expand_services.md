# Expand Services Section

## Objective
Add more granular service cards to the "Explore Our Services" section in `src/features/marketing/components/services.tsx` as requested by the user.

## Files Affected
- `src/features/marketing/components/services.tsx`

## Step-by-Step Task List
- [ ] Import new icons from `lucide-react`: `Car`, `Utensils`, `HeartHandshake`, `Stethoscope`, `Sparkles` (or similar for Massage).
- [ ] Add the following new service objects to the `services` array:
    - **Housekeeping**: Cleaning, organizing, laundry.
    - **Massage**: Therapeutic massage, relaxation.
    - **Transportation**: Medical appointments, errands, social visits.
    - **Meal Delivery**: Fresh meals, nutrition planning.
    - **Companionship**: Social visits, reading, games.
    - **Medical**: Nursing care, medication management.
- [ ] Assign appropriate colors and tags to the new cards.
- [ ] Ensure the grid layout handles the increased number of items gracefully (wrapping).

## Potential Risks
- The grid might become uneven with 10 items (4 existing + 6 new).
- Duplication of concepts (e.g., "Home Services" vs "Housekeeping"). I will keep the existing ones unless it looks redundant, in which case I might refine the titles, but the instruction is "add more".
