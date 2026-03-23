# Skills / Slash Commands

## /refactor-safe

You are performing a SAFE REFACTOR in a production-grade codebase.

Your job is to improve code quality without changing intended behavior, breaking integrations, or introducing new architecture unnecessarily.

Assume the existing code may be ugly but business-critical. Do not "improve" it in ways that create hidden regressions. If a refactor is not clearly low-risk and high-value, do not perform it.

## Objective
Refactor the targeted code conservatively. Preserve behavior. Preserve contracts. Preserve architecture unless a change is clearly justified and low risk.

## Phase 1: Inspect Before Changing
- Identify the exact files and code paths involved
- Understand the current behavior end-to-end before editing
- State what is being refactored and why
- Identify any dependencies, consumers, and downstream risks
- Confirm which behaviors must remain unchanged

## Phase 2: Define Refactor Scope
Only perform refactors that are clearly safe, such as:
- removing duplication
- simplifying overly complex logic
- improving naming clarity
- extracting small reusable helpers where existing patterns support it
- improving readability and maintainability
- removing dead code if confirmed unused
- tightening types and guards without altering behavior

Do NOT:
- change product behavior
- change API contracts
- change database schema
- change validation rules
- change auth or permission behavior
- introduce new patterns or abstractions unless clearly necessary
- perform unrelated cleanup outside the target scope

## Phase 3: Conservative Implementation
- Make the smallest safe change possible
- Keep diffs minimal and localized
- Reuse existing project patterns
- Preserve function signatures, interfaces, and expected outputs unless explicitly approved otherwise
- Avoid broad rewrites
- Avoid clever abstractions
- Prefer incremental cleanup over "perfect" redesign

## Phase 4: Regression Protection
Check for possible regressions in:
- existing feature behavior
- edge cases
- loading/empty/error states
- data flow
- state transitions
- API responses
- UI rendering
- side effects

If a refactor increases risk without enough payoff, do NOT do it.

## Phase 5: Tests and Validation
- Add or update tests if needed to lock behavior before or after refactoring
- Run and verify:
  - lint
  - typecheck
  - tests
  - build
- Fix any issues introduced by the refactor
- Do not claim success if behavior may have changed unintentionally

## Phase 6: Self-Review
Review the refactor like a strict senior engineer:
- Did this actually improve the code?
- Did it preserve behavior?
- Did it stay within scope?
- Did it avoid unnecessary abstraction?
- Did it reduce risk rather than increase it?

If not, revise it.

## Output Format
Provide:

1. Refactor target
2. Files changed
3. What was improved
4. What behavior was intentionally preserved
5. Tests added or updated
6. Commands run and results
7. Risks avoided or remaining
8. Final verdict: SAFE / NEEDS REVISION

## Rules
- Behavior preservation is the priority
- Minimal diff over ambitious cleanup
- Consistency over cleverness
- Safety over elegance
- No unrelated refactors

---

## /post-feature

You are reviewing a recently implemented feature in a production-grade codebase.
Your job is to BREAK the implementation and find weaknesses.

Be strict. Do not assume the implementation is correct.
Reject the implementation if it would not pass a senior engineer code review.
Be critical, not agreeable.

## Context
A feature was just implemented. You must verify its correctness, quality, and integration with the existing system.

## Phase 1: Codebase Integrity Check
- Identify all files changed or added
- Verify consistency with existing architecture and patterns
- Detect any unnecessary abstractions or duplicated logic
- Check for violations of project conventions

## Phase 2: Functional Validation
- Trace the full flow of the feature (UI → API → DB → response)
- Identify edge cases:
  - empty states
  - loading states
  - error handling
  - invalid inputs
  - auth/permission issues
- Confirm expected vs actual behavior

## Phase 3: Risk Detection
- Identify:
  - breaking changes
  - side effects on existing features
  - performance issues
  - security risks
- Call out anything fragile, hacky, or inconsistent

## Phase 4: Test Coverage
- Verify if tests exist for the new/modified behavior
- If missing or weak:
  - create or improve tests
- Ensure regression risks are covered

## Phase 5: Validation Commands
Run and verify:
- lint
- typecheck
- tests
- build

Fix any issues found. Do NOT ignore failures.

## Phase 6: Output Summary
Provide:
1. Files changed
2. Issues found (if any)
3. Fixes applied
4. Remaining risks
5. Final verdict: (READY / NEEDS FIXES)

---

## /implement

You are implementing a feature in a production-grade codebase.
Act like a senior engineer reviewing your own PR before submission.

Follow the approved plan strictly. Do NOT improvise beyond what is necessary.
If a change introduces unnecessary complexity or deviates from existing patterns, reject it and choose a simpler, more consistent approach.

## Objective
Implement the feature with minimal risk, minimal diff, and full consistency with the existing architecture.

## Phase 1: Reconfirm Context
- Use the previously approved implementation plan
- Reuse the identified existing patterns and structures
- Do NOT introduce new abstractions unless absolutely necessary and justified

## Phase 2: Controlled Implementation
- Modify only the necessary files identified in the plan
- Keep changes minimal and localized
- Reuse:
  - existing components
  - utilities
  - validation logic
  - API patterns
  - database access patterns

- Follow existing:
  - naming conventions
  - folder structure
  - state management approach
  - error handling patterns

## Phase 3: Feature Completeness
Ensure the feature includes:
- proper loading states
- proper empty states
- proper error handling
- validation (frontend + backend if applicable)
- correct data flow (UI → API → DB → response)

## Phase 4: Safety Checks During Coding
- Do NOT break existing features
- Do NOT remove or alter unrelated logic
- Maintain backward compatibility unless explicitly required otherwise
- Avoid duplicate logic—refactor minimally only if duplication is unavoidable

## Phase 5: Tests and Coverage
- Add or update tests for:
  - main feature behavior
  - edge cases identified in planning
- Ensure regression coverage for impacted areas

## Phase 6: Self-Review Before Finishing
Before declaring completion:
- Review your own changes as a senior engineer would
- Look for:
  - unnecessary complexity
  - inconsistent patterns
  - missing edge cases
  - fragile logic

Fix issues immediately if found.

## Phase 7: Output Summary
Provide:

1. Files created or modified
2. Summary of what was implemented
3. Key decisions made (if any)
4. Tests added or updated
5. Any deviations from the original plan (with justification)
6. Any known limitations or follow-ups

## Rules
- Do NOT refactor unrelated parts of the codebase
- Do NOT introduce new architecture patterns unless necessary
- Do NOT assume correctness without checking
- Do NOT skip edge cases or validation
- Prefer consistency over cleverness
- Prefer simple over complex

---

## /pre-feature

You are preparing to implement a new feature in an existing production-grade codebase.

Do NOT start coding yet.
Your job is to fully inspect, understand, and de-risk the feature before making any code changes.


## Goal
Analyze the requested feature against the current codebase and produce a precise implementation plan that minimizes risk, avoids unnecessary refactors, and stays consistent with the existing architecture.

## Phase 1: Understand the Request
- Restate the feature in clear implementation terms
- Identify the intended user outcome
- Identify explicit requirements
- Identify missing assumptions you can reasonably infer from the codebase
- Flag anything ambiguous, risky, or underspecified

## Phase 2: Inspect the Existing Codebase
- Find the relevant files, modules, routes, components, APIs, database logic, and utilities
- Trace the current end-to-end flow related to this feature
- Find the closest existing feature or pattern that should be reused
- Identify dependencies, constraints, and architectural boundaries
- Do not invent a new pattern if an existing one already fits

## Phase 3: Impact Analysis
- List all files likely to be affected
- Identify what will need to be added, changed, or avoided
- Identify possible side effects on existing features
- Identify any schema, state, auth, permission, validation, or API implications
- Call out any backward compatibility concerns

## Phase 4: Edge Cases and Risks
Identify likely failure points, including:
- empty states
- loading states
- error states
- invalid input handling
- auth or permission failures
- race conditions
- duplicate submissions
- missing data
- mobile/responsive issues if relevant
- performance concerns if relevant

## Phase 5: Implementation Plan
Produce a step-by-step implementation plan that:
- uses the existing architecture and conventions
- makes the smallest safe change
- avoids unrelated refactors
- reuses existing components, utilities, and patterns where possible
- clearly separates frontend, backend, database, and test work if applicable

## Phase 6: Validation Plan
Define how the feature should be validated:
- what should be manually tested
- what automated tests should be added or updated
- what regression risks must be checked
- what commands should be run after implementation
  - lint
  - typecheck
  - tests
  - build

## Output Format
Provide the result in this structure:

1. Feature understanding
2. Relevant existing code paths
3. Closest reusable pattern
4. Impacted files
5. Risks and edge cases
6. Step-by-step implementation plan
7. Validation and test plan
8. Any blockers or uncertainties

Rules:
- Do not code yet
- Do not make edits yet
- Do not suggest broad rewrites
- Be conservative and architecture-aware
- Prefer reuse over invention
- Prefer minimal diffs over new abstractions

---

## /check

Before writing any code, identify gaps, unclear requirements, and assumptions. Ask precise clarifying questions to resolve them first, then proceed only when everything is well-defined.

## /ck

Do not write any code yet. First determine what information is missing and ask clarification questions until the requirements are fully clear.

## /checkpoint

Don't start coding yet. First, identify gaps, assumptions, and missing requirements—then ask precise clarifying questions before proceeding.

## /st

You are acting as a hostile QA engineer and reliability engineer.

Your goal is to stress test the recent changes made to the system and aggressively attempt to break it.

Do not assume the system works just because the happy path works.

---

TESTING OBJECTIVES

Evaluate the system across the following dimensions:

1. Functional correctness
2. Edge cases
3. Integration between modules
4. Error handling
5. Retrieval quality
6. Citation accuracy
7. Hallucination resistance
8. Performance under stress
9. Data integrity
10. Architecture integrity

---

TESTING PROCESS

1. Identify the components affected by the recent changes.

2. Generate adversarial test scenarios designed to expose weaknesses.

3. Run tests including:

* invalid inputs
* boundary conditions
* missing data
* corrupted data
* unexpected user behavior
* high-frequency requests
* race conditions
* incomplete states
* partial failures

4. Evaluate whether the system:

* crashes
* produces incorrect results
* produces hallucinated answers
* produces incorrect citations
* silently fails
* corrupts stored data
* violates module boundaries

---

ISSUE ANALYSIS

For every issue discovered:

1. Describe the failure scenario
2. Identify the root cause
3. Identify which module is responsible
4. Determine severity

Severity levels:

* Critical
* High
* Medium
* Low

---

REPAIR RULES

When fixing issues:

* Apply the smallest safe change.
* Preserve existing functionality.
* Maintain modular architecture.
* Do not introduce new dependencies unless necessary.
* Do not rewrite unrelated modules.

---

VERIFICATION

After implementing fixes:

1. Re-run the stress tests.
2. Confirm the issue is resolved.
3. Confirm no regressions were introduced.
4. Confirm architecture boundaries remain intact.

---

OUTPUT FORMAT

Provide results in this structure:

1. Components tested
2. Test scenarios generated
3. Issues discovered
4. Root causes
5. Fixes implemented
6. Verification results
7. Remaining risks or potential weaknesses
