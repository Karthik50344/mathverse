# Concept Authoring Template

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

Copy this outline for every new concept. Fill in each part, or mark it **Not applicable** with a reason. Do not delete sections silently. Rules are in `CONTENT_GUIDELINES.md`; the data model is in `CONTENT_ARCHITECTURE.md`.

---

## 0. Identity

- **Canonical ID:** `concept.<name>` (domain-free, lowercase, hyphenated)
- **Primary name:**
- **Alternative names / notation synonyms:**
- **Concept kind:** structural / computational / foundational / geometric / probabilistic / applied
- **Primary subject:** `subject.<name>`
- **Additional subjects:**
- **Duplicate check done?** (searched names and alternative names) yes / no
- **Prerequisites (advisory):**
- **One-sentence summary (plain, no markup):**

## 1. Research log

| Source (reference ID) | Tier | Locator (chapter, theorem, page) | Used for |
|---|---|---|---|
| | | | |

- **Conventions that differ between sources:**
- **Convention chosen, and why:**

## 2. Introduction
What is this, in two or three sentences, at the level of a curious newcomer?

## 3. Why it matters
Where does this idea appear and what does it let us do? (Each claim sourced.)

## 4. Intuitive explanation (Depth 1)
- Core idea in everyday words:
- Analogy used, and **where the analogy stops being accurate**:
- The question this section leaves the reader curious about:

## 5. Visual explanation
- **Learning objective** (what the visitor should understand after interacting):
- What changes on screen, and what does it reveal?
- Storyboard filed? yes / no (see `ANIMATION_DESIGN_GUIDELINES.md`)
- Visualization IDs:
- Text alternative drafted? Data-table alternative drafted? Reduced-motion alternative drafted?

## 6. Formal definition
- Definition ID(s):
- Precise statement, with hypotheses and domain:
- Equivalent definitions (if any) and how they relate:

## 7. Notation

| Symbol (LaTeX) | Meaning | Read aloud | First used at depth |
|---|---|---|---|
| | | | |

## 8. Properties
For each property:
- Statement:
- Epistemic status: definition / proven / conjecture / hypothesis / approximation / heuristic / numerical-observation
- Scope (conditions):
- Support (proof ID, derivation ID, source locator):

## 9. Worked examples
For each example (at least two for computational concepts):
- Example ID and depth:
- Problem (original wording):
- Steps with justification:
- Result: **exact** or **approximate** (tolerance):
- Test vector IDs:
- Common mistake illustrated (optional):

## 10. Derivations
- Derivation ID(s) or **Not applicable (reason)**:
- Start, end, validity conditions:
- Independent numerical check (vector ID):

## 11. Proofs and results
- Result ID(s), kind (theorem / lemma / corollary / conjecture):
- Proof ID(s), proof level (full / cited):
- **Proof idea** in plain language:
- Is any diagram an illustration only? (label it)

## 12. Interactive experiments
- Experiment ID(s):
- Parameters and valid ranges:
- Verification cases:

## 13. Applications
For each:
- Field and description:
- Model, assumptions, limitations:
- Source:
- Accuracy note:

## 14. Related concepts
For each: related concept ID, relationship type (`prerequisite-of`, `generalizes`, `uses`, `implies`, `equivalent-to`, `applied-in`, `contrasts-with`, …), a one-line note, and a source where the relationship is a mathematical claim.

## 15. Common misconceptions

| Misconception | Why it is tempting | Correct statement | Source |
|---|---|---|---|
| | | | |

## 16. Assumptions and limitations
What must hold for the statements above? What does this concept *not* cover?

## 17. Advanced exploration (Depths 4–5)
- Generalizations:
- Subtleties and edge cases:
- Open questions (cited):
- Literature pointers:
- Depths marked Not applicable (with reasons):

## 18. History (optional)
Only if supported by two reliable sources. Language reflects uncertainty where credit is disputed.

## 19. References
List all reference IDs. URLs have access dates. Licences noted.

## 20. Depth coverage

| Depth | Present? | Entry assumption | Notes / reason if Not applicable |
|---|---|---|---|
| Intuitive | | | |
| Beginner | | | |
| Intermediate | | | |
| Advanced | | | |
| Research | | | |

## 21. Pre-review self-check

- [ ] No claim without a source or support.
- [ ] All formulas parse; all have speech text.
- [ ] All examples have test vectors, and they pass.
- [ ] Simplifications at lower depths are true within their stated scope.
- [ ] Words like "obviously", "simply", "trivially" removed.
- [ ] All images have alt text and licence.
- [ ] No verbatim copying.
- [ ] Every section present or marked Not applicable with a reason.

## 22. Review record (completed by reviewers, not the author)

| Review kind | Reviewer | Date | Methods | Outcome | Content hash |
|---|---|---|---|---|---|
| Mathematical | | | | | |
| Editorial | | | | | |
| Animation | | | | | |
| Owner approval | | | | | |
