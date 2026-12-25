/* SPDX-License-Identifier: MIT */
// Entity schemas (CONTENT_ARCHITECTURE.md sections 3 to 6 and 9).
// Not yet covered: visualization spec internals, completeness profiles (V-08), cross-file references.
import * as z from "zod/v4";
import { licenseSchema, reviewSchema, thirdPartySchema } from "./schemas.ts";

const text = z.string().trim().min(1);
const texts = z.array(text);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const file = z.string().regex(/^[\w./-]+\.md$/);

const NAME = "[a-z0-9]+(-[a-z0-9]+)*";
const TYPES = [
  "domain",
  "subject",
  "concept",
  "definition",
  "axiom",
  "result",
  "proof",
  "derivation",
  "example",
  "application",
  "visualization",
  "relationship",
  "reference",
] as const;
const anyId = z.string().regex(new RegExp(`^(${TYPES.join("|")})\\.${NAME}$`));
const id = (type: (typeof TYPES)[number]) => z.string().regex(new RegExp(`^${type}\\.${NAME}$`));

const sourceRef = z.strictObject({ referenceId: id("reference"), locator: text });
const sourceRefs = z.array(sourceRef).min(1);
const formula = z.strictObject({
  id: text.optional(),
  latex: text,
  speech: text,
  expression: text.optional(),
  variables: z
    .array(z.strictObject({ name: text, meaning: text, domain: text, unit: text.optional() }))
    .optional(),
  vectorIds: texts.optional(),
});
const numeric = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("exact"), value: text }),
  z.strictObject({ kind: z.literal("approximate"), value: text, tolerance: text }),
]);
const claim = z
  .strictObject({
    text,
    formula: formula.optional(),
    epistemicStatus: z.enum([
      "definition",
      "axiom",
      "proven",
      "conjecture",
      "hypothesis",
      "approximation",
      "heuristic",
      "numerical-observation",
    ]),
    scope: text.optional(),
    errorBehaviour: text.optional(),
    sourceRefs: z.array(sourceRef).optional(),
    supportedBy: text.optional(),
  })
  .superRefine((c, ctx) => {
    if (c.epistemicStatus === "proven" && !c.supportedBy && !c.sourceRefs?.length)
      ctx.addIssue({ code: "custom", message: "V-13: a proven claim needs supportedBy or sourceRefs" });
    if (c.epistemicStatus === "approximation" && !c.errorBehaviour)
      ctx.addIssue({ code: "custom", message: "V-13: an approximation must state its error behaviour" });
  });

const provenance = z.strictObject({
  authors: z.array(z.strictObject({ name: text, role: text })).min(1),
  sources: z.array(z.strictObject({ referenceId: id("reference"), usedFor: text })),
  reviews: z.array(reviewSchema),
  notes: text.optional(),
  changeLog: z.array(z.strictObject({ revision: z.int().positive(), date, summary: text })),
  aiAssistance: z.strictObject({ used: z.boolean(), description: text.optional(), scope: text.optional() }),
  humanContribution: text.optional(),
  originalSourceMaterial: texts.optional(),
  thirdPartyMaterials: z.array(thirdPartySchema),
});

const base = {
  fixture: z.literal(true).optional(), // synthetic test record, never content
  id: anyId,
  schemaVersion: z.int().positive(),
  lang: text,
  revision: z.int().positive(),
  status: z.enum([
    "researching",
    "draft",
    "mathematically-verified",
    "editorially-reviewed",
    "animation-verified",
    "published",
    "needs-revision",
  ]),
  provenance,
  license: licenseSchema,
  supersededBy: anyId.optional(),
  publicationApproval: z.strictObject({
    status: z.enum(["not-requested", "pending", "approved", "withdrawn"]),
    approvedBy: text.optional(),
    date: date.optional(),
    approvedHash: text.optional(),
  }),
};
const slugged = {
  slug: z.string().regex(new RegExp(`^${NAME}$`)),
  previousSlugs: texts.optional(),
  summary: text,
};
const named = {
  ...slugged,
  names: z.strictObject({ primary: text, alternatives: texts, notationSynonyms: texts }),
};

/** A concept section is either present or explicitly marked not applicable, never silently missing. */
const section = <T extends z.ZodType>(s: T) =>
  z.union([s, z.strictObject({ notApplicable: z.literal(true), reason: text })]);
const depth = section(z.strictObject({ file, status: base.status }));

const step = z.strictObject({
  stepId: text,
  claim: z.strictObject({ text, formula: formula.optional() }),
  justifications: z
    .array(
      z.strictObject({
        kind: z.enum(["definition", "axiom", "result", "previous-step", "computation", "hypothesis"]),
        ref: text,
      }),
    )
    .min(1),
});
const ids = (type: (typeof TYPES)[number]) => z.array(id(type));
const concepts = ids("concept").min(1);

export const entitySchema = z.discriminatedUnion("type", [
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("domain"),
    subjectIds: ids("subject"),
    order: z.int().optional(),
    overviewMarkdown: file.optional(),
  }),
  z.strictObject({ ...base, ...named, type: z.literal("subject"), domainIds: ids("domain").min(1) }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("concept"),
    conceptKind: z.enum([
      "structural",
      "computational",
      "foundational",
      "geometric",
      "probabilistic",
      "applied",
    ]),
    classification: z.strictObject({ primary: id("subject"), additional: ids("subject").optional() }),
    depths: z.strictObject({
      intuitive: depth,
      beginner: depth,
      intermediate: depth,
      advanced: depth,
      research: depth,
    }),
    why: section(file),
    definitionIds: section(ids("definition")),
    notation: section(
      z.array(
        z.strictObject({
          symbol: text,
          meaning: text,
          readAloud: text,
          firstUseDepth: text,
          conflictsWith: text.optional(),
        }),
      ),
    ),
    properties: section(z.array(claim)),
    exampleIds: section(ids("example")),
    derivationIds: section(ids("derivation")),
    resultIds: ids("result").optional(),
    visualizationIds: section(ids("visualization")),
    applicationIds: section(ids("application")),
    misconceptions: section(z.array(z.strictObject({ misconception: text, correction: text, refs: texts }))),
    assumptions: section(texts),
    advanced: section(file),
    discovery: z
      .strictObject({
        question: text,
        visualizationId: id("visualization"),
        revealDepth: text,
        editorialWeight: z.number(),
      })
      .optional(),
    referenceIds: ids("reference").min(1),
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("definition"),
    term: text,
    statement: text,
    formulas: z.array(formula).optional(),
    conceptIds: concepts,
    dependsOn: z.array(anyId),
    variantOf: id("definition").optional(),
    sourceRefs,
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("axiom"),
    statement: text,
    framework: text,
    notes: text.optional(),
    sourceRefs,
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("result"),
    kind: z.enum(["theorem", "lemma", "corollary", "conjecture"]),
    hypotheses: z.array(claim),
    conclusion: claim,
    plainLanguage: text,
    epistemicStatus: z.enum(["proven", "conjecture"]),
    proofIds: ids("proof"),
    proofLevel: z.enum(["full", "cited"]).optional(),
    dependsOn: z.array(anyId),
    history: text.optional(),
    openStatus: text.optional(),
    sourceRefs,
  }),
  z.strictObject({
    ...base,
    ...slugged,
    type: z.literal("proof"),
    resultId: id("result"),
    method: z.enum([
      "direct",
      "contradiction",
      "contrapositive",
      "induction",
      "construction",
      "case-analysis",
      "other",
    ]),
    proofIdea: text,
    steps: z.array(step).min(1),
    assumptions: texts,
    visualAids: z
      .array(
        z.strictObject({
          visualizationId: id("visualization"),
          role: z.enum(["illustration", "argument-component"]),
        }),
      )
      .optional(),
    sourceRefs,
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("derivation"),
    startFormula: formula,
    resultFormula: formula,
    steps: z.array(step).min(1),
    assumptions: texts,
    validity: texts,
    sourceRefs,
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("example"),
    conceptIds: concepts,
    depth: z.enum(["intuitive", "beginner", "intermediate", "advanced", "research"]),
    problem: text,
    solution: z.array(z.strictObject({ formula, justification: text })).min(1),
    result: z.array(numeric).min(1),
    vectorIds: texts.min(1),
    commonErrors: texts.optional(),
    variantOf: id("example").optional(),
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("application"),
    conceptIds: concepts,
    field: text,
    description: text,
    model: text,
    assumptions: texts.min(1),
    limitations: texts.min(1),
    accuracyNote: text,
    sourceRefs,
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("visualization"),
    conceptIds: concepts,
    learningObjective: text,
    level: z.enum(["essential", "interactive", "immersive"]),
    renderType: z.enum(["svg", "canvas", "three"]),
    spec: z.record(z.string(), z.unknown()),
    textAlternative: text,
    vectorIds: texts,
  }),
  z.strictObject({
    ...base,
    type: z.literal("relationship"),
    from: anyId,
    to: anyId,
    relationType: z.enum([
      "prerequisite-of",
      "generalizes",
      "specializes",
      "special-case-of",
      "uses",
      "implies",
      "equivalent-to",
      "applied-in",
      "illustrates",
      "proves",
      "motivated-by",
      "contrasts-with",
      "distinct-from",
      "related",
    ]),
    note: text.optional(),
    sourceRefs: z.array(sourceRef).optional(),
  }),
  z.strictObject({
    ...base,
    ...named,
    type: z.literal("reference"),
    kind: z.enum([
      "textbook",
      "journal-article",
      "lecture-notes",
      "reference-work",
      "website",
      "historical-source",
      "dataset",
    ]),
    authors: texts.min(1),
    title: text,
    year: z.int().optional(),
    edition: text.optional(),
    publisher: text.optional(),
    venue: text.optional(),
    identifier: text,
    accessed: date.optional(),
    reliabilityTier: z.enum(["A", "B", "C"]),
    licenseNotes: text,
  }),
]);

export type Entity = z.infer<typeof entitySchema>;

/** Schema check plus the rules that need the whole entity. Returns messages; empty means valid. */
export function checkEntity(raw: unknown): string[] {
  const parsed = entitySchema.safeParse(raw);
  if (!parsed.success) return parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`);
  const e = parsed.data;
  const out: string[] = [];
  if (!e.id.startsWith(`${e.type}.`)) out.push("V-02: the id prefix must match the type");
  if (e.type === "relationship") {
    if (e.from === e.to) out.push("V-05: a relationship cannot point to itself");
    if (e.relationType === "related" && !e.note) out.push("V-05: 'related' needs a note");
    if (["implies", "equivalent-to"].includes(e.relationType) && !e.sourceRefs?.length)
      out.push("V-05: this relationship needs sourceRefs");
  }
  if (e.type === "result" && e.kind === "conjecture" && (e.proofIds.length || e.epistemicStatus === "proven"))
    out.push("A conjecture cannot be proven or have proofs");
  if (e.type === "result" && e.epistemicStatus === "proven" && !e.proofIds.length)
    out.push("A proven result needs a proof");
  if (e.type === "reference" && /^https?:/i.test(e.identifier) && !e.accessed)
    out.push("V-14: a URL reference needs an accessed date");
  if (e.type === "proof" || e.type === "derivation") {
    const earlier = new Set<string>();
    for (const s of e.steps) {
      for (const j of s.justifications)
        if (j.kind === "previous-step" && !earlier.has(j.ref))
          out.push(`V-12: step ${s.stepId} must refer to an earlier step`);
      earlier.add(s.stepId);
    }
  }
  return out;
}
