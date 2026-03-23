/**
 * Recommendation logic for the results page.
 * Pure function — safe to call server-side. Deterministic given the same inputs.
 */

import { PROJECTS } from "@/content/projects";
import type { Lead, Project } from "@/types";

// Maps preferred_location URL param values to project IDs.
const LOCATION_TO_PROJECT_ID: Record<string, string> = {
  cebu_city:  "mivesa-garden-residences",
  mandaue:    "casa-mira-towers-mandaue",
  north_cebu: "mirani-steps-danao",
  // "any" → no preference, use default sort
};

const MAX_RECOMMENDATIONS = 3;

/**
 * Returns an ordered list of recommended projects for the results page.
 *
 * Ordering priority:
 *   1. Projects already matched by the scoring function (budget-eligible)
 *   2. Preferred location project placed first (if specified and eligible)
 *   3. Cheapest monthly payment first (lowest barrier to entry)
 *
 * Fallback:
 *   - If recommended_project_ids is empty (shouldn't happen but defensive),
 *     falls back to isFeatured projects.
 */
export function getRecommendedProjects(lead: Lead, preferredLocation?: string): Project[] {
  // 1. Filter to budget-eligible projects identified during scoring
  const scored = PROJECTS.filter((p) => lead.recommended_project_ids.includes(p.id));

  // 2. Fallback: scoring produced no matches → use featured projects
  const base = scored.length > 0 ? scored : PROJECTS.filter((p) => p.isFeatured);

  // 3. Determine preferred project (if location param is set and recognized)
  const preferredId =
    preferredLocation && preferredLocation !== "any"
      ? LOCATION_TO_PROJECT_ID[preferredLocation]
      : undefined;

  // 4. Sort and cap
  return [...base]
    .sort((a, b) => {
      // Preferred location goes first
      if (preferredId) {
        if (a.id === preferredId) return -1;
        if (b.id === preferredId) return 1;
      }
      // Then cheapest monthly (lowest barrier → higher conversion)
      return a.monthlyFrom - b.monthlyFrom;
    })
    .slice(0, MAX_RECOMMENDATIONS);
}
