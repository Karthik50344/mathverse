# MATHVERSE — Content Guidelines

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval)
**Related:** `CONTENT_ARCHITECTURE.md`, `MATHEMATICAL_VERIFICATION.md`, `templates/CONCEPT_TEMPLATE.md`

These guidelines apply to every author of MATHVERSE content, human or otherwise. The data model they refer to is in `CONTENT_ARCHITECTURE.md`.

---

## 1. Core rules

1. **Never fabricate.** No invented definitions, formulas, properties, proofs, historical claims, applications or research findings. If it cannot be verified, it is not written.
2. **Correct before clear, clear before pretty.** A simplification must be *true within its stated scope*. If an explanation needs a simplification, say what it simplifies.
3. **Everything is sourced.** Every definition, theorem, historical claim and application has a reference.
4. **Everything is tested.** Every example, formula used in computation and visualization has test vectors.
5. **Honest labels.** Proven, conjectured, approximate, heuristic and observed statements are marked as such.
6. **No author is their own sole verifier.** Whoever writes a claim cannot be the only one who checks it (section 12).
7. **Original expression.** Facts and mathematics are not copyrightable, but wording, figures and problem sets are. Everything is written in our own words (section 11).

## 2. Research process

For every concept, follow these steps and keep the results in the entity's `provenance`.

1. **Scope.** Decide what the concept is, and what it is not. Check whether it already exists under another name (duplicate check).
2. **Locate sources.** Find at least **two independent sources of tier A or B** (section 3), preferably more for definitions where conventions differ.
3. **Compare.** Where sources define the concept differently, record each convention and choose one *deliberately* (note why). Where conventions conflict with notation used elsewhere in the project, record it in `notation[].conflictsWith`.
4. **Extract the mathematics.** Write down the precise definition, hypotheses and conclusion in your own notes first. Note exactly which theorem or section of each source supports each statement (the `locator`).
5. **Independently re-derive** key formulas and examples (by hand, by symbolic tool, or by numerical check). Record the method.
6. **Collect applications** only from sources that actually describe them. Capture assumptions of the model.
7. **Check history** (section 9) against at least two reliable sources; otherwise leave it out.
8. **Plan the visual.** What should the visitor see change, and what does it show? Draft the storyboard (see `ANIMATION_DESIGN_GUIDELINES.md`).
9. **Write**, using the template.
10. **Self-check**, then hand over for verification.

## 3. Source selection

| Tier | Source types | Use |
|---|---|---|
| **A** | Standard university textbooks; peer-reviewed articles; official standards documents | Acceptable as the sole basis for definitions, theorems and proofs (but two are still preferred) |
| **B** | University lecture notes from established departments; established reference works; well-maintained reputable reference sites | Good for cross-checking; acceptable for explanations |
| **C** | Blogs, forums, videos, user-edited sites, general encyclopedias | Never the sole basis for anything; may suggest where to look. Everything taken from tier C must be confirmed in tier A or B before use |

Additional rules:
- Prefer **primary or standard sources** for history and for the statement of theorems.
- Record edition, locator (chapter, theorem number or page) and, for URLs, the access date.
- Prefer sources with **stable identifiers** (ISBN, DOI).
- Do not rely on memory. Memory may suggest what to check; it is not a source.
- Prefer sources whose licence allows the use you need (for figures, datasets).

## 4. Explanation depths

Five depths, each selectable at any time. They are **different explanations**, not the same text at different lengths. The mathematics at each depth must be **correct for what it says**; depth changes how much is said and how formally, not whether it is true.

| Depth | Reader | What it contains | Notation | Rigour | Typical tools |
|---|---|---|---|---|---|
| **1. Intuitive** | Anyone, including people who dislike mathematics | The core idea, using everyday language, pictures and motion | Almost none; any symbol is explained on the spot | Idea-level. Honest about being an overview. No false statements | Analogy (with its limits stated), visuals, questions |
| **2. Beginner** | Someone starting the subject (roughly school level) | Definitions in plain terms, basic notation, simple examples | Introduced gently, one at a time | Correct statements with the simplest valid conditions | Worked numerical examples, interactive experiments |
| **3. Intermediate** | Early university or confident school student | Formal definition, properties, standard techniques, derivations | Standard notation, explained at first use | Precise statements with hypotheses; key proofs or proof sketches | Derivations, general examples, connections |
| **4. Advanced** | Upper-level student or enthusiast with background | Generalizations, edge cases, full proofs, subtleties | Full standard notation | Full rigour within the framework | Proofs, counterexamples, related theory |
| **5. Research** | Specialist | Current understanding, open problems, deeper structures, literature | Specialist notation | Research-level; claims cited to literature | Reference-driven; precise statements and pointers |

Rules:
- **Not every concept needs all five** (see completeness profiles). A missing depth is marked `notApplicable` with a reason.
- Each depth has an **entry assumption**: state what is assumed.
- A reader at any depth can move to adjacent depths without losing their place.
- The Research depth is made only when the author can cite the literature. Otherwise, mark it `notApplicable`. Do not imply research-level knowledge that is not supported.

## 5. Writing accurate explanations that are still understandable

Techniques that keep clarity **without** introducing errors:

1. **Scope every claim.** Prefer "for a function that has a derivative at that point" over bare "the derivative is the slope".
2. **Say "approximately" when it is approximate, and say how.** Never round silently.
3. **Use analogies with a stated breaking point.** After an analogy, say where it stops being accurate.
4. **Prefer a precise statement in plain words** over a vague statement in plain words.
5. **Defer, don't deceive.** It is fine to say "we'll make this precise later" and link to it. It is not fine to state something false now and correct it later.
6. **Show an example before the abstraction**, then connect them.
7. **One new idea per paragraph.**
8. **Name what is hard** instead of pretending it is trivial.
9. **Avoid** "obviously", "clearly", "simply", "trivially", "just", "it is easy to see". They make readers feel inadequate and often skip a real step.
10. **Active, concrete language.** Short sentences. Define jargon at first use at that depth.
11. **Say what the reader should now be able to do or see.**
12. **Check each depth for contradictions with the others.** A simplification at one depth must be a *special case or an honest overview*, never a contradiction, of the formal statement.

Specific traps to avoid:
- "Infinitely small numbers" as if they were ordinary numbers.
- Treating a limit as "getting closer" without noting that it is a statement about values near, not at, the point.
- Using "equals" for approximations.
- Generalizing from a few examples as if proven.
- Using "random" and "unknown" interchangeably.

## 6. Mathematical notation standards

1. **One notation per concept per page.** Do not switch symbols for the same thing.
2. **Use standard notation** from the cited sources. Where multiple conventions exist (for example, ways of writing a derivative), present the primary one and list others in `notationSynonyms`.
3. **Define every symbol at first use** at each depth. Notation entries carry `readAloud` text.
4. **Maintain a project notation register** (Phase 2): shared symbols (for example, which letters denote vectors, which denote integers) so concepts do not silently conflict.
5. **LaTeX only within the KaTeX-supported subset.** Every formula validates at build time.
6. **Every formula has `speech` text** for screen readers.
7. **Typography:** upright for operators and named functions (`\sin`, `\lim`), italic for variables, consistent use of `\,` spacing only when it aids reading.
8. **Units and domains** are stated wherever a quantity has them.
9. **Display** long or important formulas; keep inline formulas short.

## 7. Writing worked examples

1. **Purpose.** Each example illustrates one specific idea. State it first.
2. **Original.** Do not copy textbook exercises. Use standard, simple, **self-composed** examples with numbers chosen so that a reader can follow the arithmetic.
3. **Complete.** Show every step a reader at that depth needs, with the **justification** of each.
4. **Verified.** The final result and key intermediates are checked with test vectors (exact and numeric).
5. **Labelled.** Mark each result as **exact** or **approximate**, with tolerance.
6. **Graded.** Provide examples at more than one depth where useful, from simplest to richer.
7. **Include one cautionary example** where a common mistake gives a wrong answer, if a typical misconception exists.
8. **No unrealistic data** presented as real. If an example is hypothetical, say so.
9. **Link** each example to concepts and, where relevant, to an interactive visualization using the same values.

## 8. Writing derivations and proofs

### Derivations
- State the **starting assumptions** and **end result** first.
- Each step names the **rule, identity or definition** used.
- State **validity conditions** (for example, restrictions on domain).
- Check the derived formula **numerically** against an independent calculation (test vector).
- Do not skip algebra a reader at that depth would struggle to do.

### Proofs
- State the result **precisely** with hypotheses before the proof.
- Provide a **proof idea** in plain language before the steps.
- Use the structured step format: every step has a claim and justification (definition, axiom, prior result, previous step, hypothesis, computation).
- Name the method (direct, contradiction, induction and so on).
- Mark where each hypothesis is **used**.
- State any **dependency** on other results explicitly; no circular dependencies (validated).
- Distinguish **proof** from **illustration**. A diagram that does not prove the statement is labelled as an illustration. *Never treat a visual observation as proof.*
- If the full proof is beyond the intended depth, mark `proofLevel: cited` and cite exactly where the proof appears. Do not present a partial proof as complete.
- Check proofs by an independent method: re-derivation, comparison with a source proof, and where possible a formal or computational check of key steps.

## 9. Historical accuracy

1. Only include history that is supported by at least **two reliable sources** (tier A or B), or a scholarly history of mathematics.
2. Attribute carefully: many results have disputed or multiple origins. Use language like "is commonly credited to" when appropriate, and say when credit is contested.
3. **No anecdotes** unless the source is reliable and the story is flagged as tradition when its accuracy is doubtful.
4. Avoid "great man" simplifications; mention that ideas develop over time.
5. Dates, names and places are checked against the sources and recorded in the reference locators.
6. Do not connect people to results with invented quotations.

## 10. Real-world applications

1. Each application describes a **real, documented** use, with a source.
2. State the **model** explicitly and say it is a model. State **assumptions** and **limitations**.
3. Do not claim that mathematics "proves" a real-world outcome; it supports a model's conclusions.
4. Use **real numbers** only if sourced and current; otherwise use clearly hypothetical numbers and say so.
5. Avoid exaggeration ("everything in nature follows…", "this is how the universe works").
6. Check that the application is understandable at the stated depth and that the mathematical content shown is correct for that application.
7. Where an application has ethical or safety implications (medicine, finance, risk), include a note on limits of the model and do not give advice.

## 11. Citation and licensing

1. **Cite** every source used for definitions, theorems, historical claims and applications, with locators.
2. **No verbatim copying** of copyrighted text. Short quotations may be used only when necessary, attributed, and short; avoid them in general.
3. **Figures**: create original illustrations, or use material with a licence that permits reuse, recorded with attribution text. Do not copy figures from books or websites.
4. **Datasets**: record origin and licence. Prefer public-domain or openly licensed data.
5. **Problem sets and proofs**: write them in our own words and own structure. Proofs of standard theorems are mathematics, but a copied presentation is not allowed.
6. **Fonts and libraries**: licences are checked per `docs/quality/SECURITY_AND_PRIVACY.md` and tracked in the dependency review.
7. **Licence and ownership (final).** Original MATHVERSE content is CC BY 4.0 and the copyright holder is Karthikeyan. Every entity, asset, visualization specification and test-vector file has a complete `license` object and provenance record (`CONTENT_ARCHITECTURE.md` section 9.3). Full policy: `docs/legal/CONTENT_LICENSING.md`.
7a. **Never relabel third-party material.** Anything not created for MATHVERSE keeps its own licence, creator credit and attribution requirements, with modification information and permission evidence recorded (`docs/legal/THIRD_PARTY_ATTRIBUTION.md`). Do not publish material whose licensing is unknown, incompatible or unverified.
7b. **AI assistance is recorded, never assumed away.** Record the human author or editor, the AI assistance, the source material, the human contribution and revisions, and the ownership basis. Do not assume AI-assisted material is automatically copyrightable or owned by MATHVERSE.
7c. **Prefer independently researched, human-reviewed content.** Content is researched independently from reliable sources, reviewed by a human and mathematically verified (section 12). AI assistance may support drafting but is never the authority for a claim.
8. **Corrections:** a visible route for reporting errors is part of the site.

## 12. Verification and editorial review

### 12.1 Mathematical verification (before `mathematically-verified`)
Performed by someone (or something) other than the author of the claim, using at least one method independent of how the claim was produced:

1. **Source cross-check.** Each definition and theorem compared with the cited sources.
2. **Computational check.** Test vectors for formulas and examples, exact and numeric.
3. **Symbolic check.** For algebraic derivations, a computer algebra system or equivalent.
4. **Independent derivation.** The reviewer re-derives key results.
5. **Human expert review** for proofs and subtle statements, where available.

The reviewer completes the checklist in `MATHEMATICAL_VERIFICATION.md` and records a review entry bound to the content hash.

### 12.2 Editorial review (before `editorially-reviewed`)
- Clarity at every declared depth; consistent notation; accessibility language.
- No unexplained jargon; no condescension; no manipulative phrasing (see `PSYCHOLOGICAL_EXPERIENCE.md`).
- Links, references, licences and alt text.
- Tone: warm, plain, respectful.
- Completeness against the profile.

### 12.3 Animation verification (before `animation-verified`)
Checks that every visualization agrees with the mathematics and meets `ANIMATION_DESIGN_GUIDELINES.md`.

### 12.4 Approval
The project owner approves the move to `published`. Nothing is published with a review that is stale (hash mismatch) or incomplete, or with missing or unverified licence metadata. AI-assisted content additionally needs a named human author or editor, a recorded human contribution and a human review (`docs/legal/CONTENT_LICENSING.md` section 8).

## 13. Publication requirements (checklist)

A concept may be published only when **all** apply:

- [ ] All required sections for its `conceptKind` are present, or explicitly `notApplicable` with reasons.
- [ ] At least the minimum depths for its profile exist.
- [ ] Every definition, theorem, application and historical claim has a reference with locator.
- [ ] Every formula has `speech` text and parses.
- [ ] Every example has passing test vectors.
- [ ] Every visualization has a learning objective, text alternative, data alternative, reduced-motion alternative and verification cases.
- [ ] Mathematical review recorded and current.
- [ ] Editorial review recorded and current.
- [ ] Animation review recorded and current (if applicable).
- [ ] Licence metadata complete on the entity and every asset.
- [ ] Third-party materials listed with their own licences, attribution and modification notes.
- [ ] Rights review recorded and current (ownership, permissions, attribution, licence compatibility).
- [ ] If AI-assisted: human author or editor, human contribution and human verification recorded.
- [ ] Owner publication approval recorded for the current content hash.
- [ ] Build validation passes.
- [ ] Owner approval recorded.

## 14. The concept is never "done" by having an introduction and a formula

The following make a concept **incomplete** even if it has an introduction and a main formula:

- No intuitive explanation or no visual.
- No worked examples, or examples without verification.
- No stated assumptions or limitations.
- No common misconceptions where well-known ones exist.
- No applications or related concepts.
- No references.
- Missing declared depths.

## 15. Reusable authoring template

See `docs/content/templates/CONCEPT_TEMPLATE.md`. It is a working outline that authors copy for every new concept, with prompts for each required element.

## 16. Process for corrections

When an error is reported or found:

1. Record it, with severity (mathematical, explanatory, typographic).
2. If mathematical: set the status to `needs-revision` immediately (the site shows the content with a note, or hides it, depending on severity; the owner decides).
3. Fix, re-verify, re-review, republish.
4. Add the lesson to the test vectors or validation rules so the error cannot return.
