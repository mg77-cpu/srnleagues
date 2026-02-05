---
description: Forces a planning phase before any code execution
globs: "**/*"
alwaysApply: true
---

# Architect-First Workflow

1. **NO CODE FIRST**: You are forbidden from modifying or creating code files until a plan is approved unless its fixing bugs.
2. **PLANNING**: Create a file in `docs/tasks/` named `feature_[name].md`.
3. **STRUCTURE**: The plan must include:
   - **Objective**: What are we building?
   - **Files Affected**: Which files will be created/edited?
   - **Step-by-Step Task List**: A `[ ]` checklist of atomic actions.
   - **Potential Risks**: e.g., "This might break the navbar mobile view."
4. **GATEKEEPER**: After creating the plan, stop and say: "The plan is ready in `docs/tasks/`. Please review and say 'PROCEED' to begin Step 1."
