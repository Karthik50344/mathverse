# MATHVERSE — Initial Content Roadmap

> **Classification:** Internal planning document. Copyright © 2026 Karthikeyan. All rights reserved. Not licensed under CC BY 4.0 unless a separate licence is expressly stated (see `docs/legal/CONTENT_LICENSING.md` section 11).

**Phase:** 0
**Status:** Approved by the owner on 2026-12-22 (Phase 0 approval). Planning choices were made on the owner's delegation and are recorded in `docs/DECISIONS.md` (CR-01 to CR-05).
**Related:** `PRODUCT_REQUIREMENTS.md`, `CONTENT_ARCHITECTURE.md`, `CONTENT_GUIDELINES.md`, `MATHEMATICAL_VERIFICATION.md`, `DEVELOPMENT_ROADMAP.md`

> **This is a planning document, not a claim that content exists.** No concept below has been researched, written, verified or published. Candidate applications are **prompts for research**, not statements of fact; each must be sourced before it appears anywhere.

---

## 1. Purpose and principles

The master specification asks for approximately **60 to 100 fully reviewed concepts** in the initial content release, across number systems, arithmetic, algebra, geometry, trigonometry, calculus, linear algebra, probability, statistics, discrete mathematics, complex numbers and mathematical foundations.

Principles (decision CR-01):

1. **Quality gates decide what ships, not the count.** The 60 to 100 range is a target, and the plan lists 100 candidates so that review capacity, not the list, is the constraint.
2. **One exceptional experience first.** Derivatives is the benchmark (Wave 0).
3. **Follow dependencies, but never enforce them.** Waves roughly follow prerequisite order for production; visitors are never forced through a path.
4. **Broad before deep.** Every domain is represented early enough to make the platform feel like a universe, not a calculus course.
5. **Honest depth.** The Research depth is planned only where literature can be cited. **No concept in this plan has a Research depth in the initial release.**
6. **Visual by default.** Every concept has a planned visualization, at the lowest sufficient level (`ANIMATION_DESIGN_GUIDELINES.md`).
7. **Risk-aware.** Concepts that are easy to explain wrongly (conditional probability, statistics interpretation, limits, deep theorems) are flagged High review complexity and get extra verification.

## 2. How to read the tables

| Column | Meaning |
|---|---|
| **Concept** | Canonical ID (`concept.<name>`, domain-free) and display name. "also" lists additional classifications (one concept, many classifications, never duplicated) |
| **Prerequisites** | **Advisory** prerequisites only (shown to visitors, never enforced). IDs omit the `concept.` prefix. A prerequisite link is displayed only once its target is published (rule V-18) |
| **Importance** | Core (central to understanding the domain), Important (valuable, not central) |
| **Depths** | Planned explanation depths: I Intuitive, B Beginner, M Intermediate, A Advanced. (R Research is not planned for any initial concept.) Final depth coverage follows each concept's completeness profile |
| **Visualization idea** | Planned level (L1 Essential, L2 Interactive) and what it would show. Not a spec |
| **Candidate applications** | Areas to research and source. Not claims |
| **Related** | Planned relationship targets (types decided during authoring) |
| **Review** | Review complexity: Low (definitions, direct computation), Medium (multi-step derivations, careful scoping), High (subtle statements, interpretation risk, proofs that may be cited) |
| **Wave** | Production wave (section 4) |

## 3. Summary

| Domain | Concepts | Core | Important |
|---|---|---|---|
| Mathematical foundations | 6 | 5 | 1 |
| Number systems | 6 | 4 | 2 |
| Arithmetic | 5 | 4 | 1 |
| Algebra | 13 | 7 | 6 |
| Geometry | 11 | 8 | 3 |
| Trigonometry | 7 | 4 | 3 |
| Calculus | 13 | 6 | 7 |
| Linear algebra | 8 | 7 | 1 |
| Probability | 10 | 6 | 4 |
| Statistics | 6 | 3 | 3 |
| Discrete mathematics | 11 | 5 | 6 |
| Complex numbers | 4 | 2 | 2 |
| **Total** | **100** | **61** | **39** |

**Review complexity:** Low 35, Medium 55, High 10.  
**Multi-classified concepts:** 50 of 100 appear under more than one domain, stored once.  
**Planned visualizations:** 85 at Level 2 and 15 at Level 1. None is planned at Level 3 for the initial release; immersive experiences belong to Phase 7.

## 4. Waves

A wave is a production batch. Waves follow the prerequisite order for **authoring convenience**; they are not a learning path. Cumulative counts show when the 60 to 100 target is reached.

| Wave | Purpose | Concepts | Cumulative | Roadmap phase |
|---|---|---|---|---|
| 0 | The first complete experience: derivatives as the benchmark | 1 | 1 | 4 |
| 1 | The calculus gateway and the foundations it leans on | 17 | 18 | 4 and 5 |
| 2 | Core breadth across all domains | 23 | 41 | 5 and 6 |
| 3 | Remaining core and important concepts, with deeper linear algebra and probability | 27 | 68 | 6 |
| 4 | Remaining important concepts, advanced results, complex numbers and capstones | 32 | 100 | 6 and 7 |

- The **60-concept lower bound is reached during Wave 3** (cumulative 68). Waves 0 to 2 (41 concepts) are a coherent first release if review capacity is limited.
- If capacity is lower than planned, the release is smaller, and this is reported honestly (`DEVELOPMENT_ROADMAP.md`, Phase 6).
- Wave 0 is `concept.derivative`. Its advisory prerequisites (limits, functions, coordinate geometry) are in Wave 1, so **its prerequisite links stay hidden until those concepts are published** (rule V-18).

**Wave 0** (1): The derivative

**Wave 1** (17): Sets and set operations, Propositional logic, Quantifiers (for all, there exists), Functions, Natural numbers and integers, Rational numbers, Real numbers and the number line, Fractions, Exponents and roots, Order of operations, Variables and expressions, Linear equations, Coordinate geometry (lines, distance, midpoint), Limits, Continuity, Differentiation rules, Tangent lines and linear approximation

**Wave 2** (23): Mathematical induction, Proof by contradiction, Irrational numbers, Prime numbers, Ratios and proportions, Percentages, Systems of linear equations, Polynomials, Factoring, Quadratic equations, Exponential functions, Points, lines and angles, Triangles, Pythagorean theorem, Circles, Area and perimeter, The definite integral and Riemann sums, Vectors, Sample spaces and events, Probability rules, Mean, median and mode, Distributions and histograms, Counting principles

**Wave 3** (27): Place value and number bases, Inequalities, Logarithms, Sequences and series (arithmetic and geometric), Function transformations, Inverse functions, Absolute value, Similarity and congruence, The number pi, Polygons, Volume and surface area, Geometric transformations and symmetry, Angles and radians, Right-triangle trigonometry, The unit circle, Trigonometric functions and their graphs, Optimization, Fundamental theorem of calculus, Matrices and matrix multiplication, Linear transformations, Conditional probability, Independence, Bayes' theorem, Random variables and expectation, Variance and standard deviation, Permutations and combinations, Divisibility, gcd and lcm

**Wave 4** (32): Trigonometric identities, Laws of sines and cosines, Inverse trigonometric functions, The mean value theorem, Antiderivatives and integration techniques, Infinite series and convergence, Taylor series, Euler's number e, Dot product and projection, Determinants, Gaussian elimination, Inverse matrices, Eigenvalues and eigenvectors, Binomial distribution, Normal distribution, Law of large numbers, Central limit theorem, Correlation, Sampling and bias, Linear regression (least squares), Binomial theorem and Pascal's triangle, Pigeonhole principle, Graphs (vertices and edges), Recurrence relations and the Fibonacci sequence, The Euclidean algorithm, Modular arithmetic, Fundamental theorem of arithmetic, There are infinitely many primes, Complex numbers and the complex plane, Complex arithmetic, Polar form and de Moivre's theorem, Euler's formula

## 5. Concept tables

### Mathematical foundations (6)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.sets` Sets and set operations<br>also: probability, discrete | — | Core | I B M | L1 Venn diagrams with live membership | databases and queries; events in probability (to be researched and sourced) | `logic`, `functions`, `sample-spaces-and-events` | Low | 1 |
| `concept.logic` Propositional logic<br>also: discrete | — | Core | I B M A | L2 truth-table explorer | computing; careful reasoning (to be sourced) | `quantifiers`, `proof-by-contradiction`, `sets` | Low | 1 |
| `concept.quantifiers` Quantifiers (for all, there exists)<br>also: calculus | `logic` | Important | B M A | L1 negating quantified statements step by step | precise definitions in analysis (limits) | `limits`, `logic` | Medium | 1 |
| `concept.functions` Functions<br>also: algebra, calculus | `sets` | Core | I B M | L2 function machine linked to its graph | modelling relationships between quantities (to be sourced) | `inverse-functions`, `limits`, `function-transformations` | Low | 1 |
| `concept.mathematical-induction` Mathematical induction<br>also: discrete | `logic`, `natural-numbers-and-integers` | Core | B M A | L1 stepwise domino argument | correctness of algorithms (to be sourced) | `recurrence-relations-and-fibonacci`, `sequences-and-series` | Medium | 2 |
| `concept.proof-by-contradiction` Proof by contradiction | `logic` | Core | B M | L1 stepwise worked proof | used throughout number theory | `irrational-numbers`, `infinitude-of-primes` | Medium | 2 |

### Number systems (6)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.natural-numbers-and-integers` Natural numbers and integers<br>also: arithmetic | — | Core | I B | L1 number line operations | counting and measurement | `rational-numbers`, `place-value-and-bases`, `prime-numbers` | Low | 1 |
| `concept.rational-numbers` Rational numbers<br>also: arithmetic | `natural-numbers-and-integers`, `fractions` | Core | I B M | L1 subdividing the number line | ratios and measurement | `real-numbers`, `irrational-numbers` | Low | 1 |
| `concept.real-numbers` Real numbers and the number line<br>also: calculus | `rational-numbers` | Core | I B M A | L2 zooming a number line, decimal expansions (exact vs approximate) | measurement and modelling (to be sourced) | `irrational-numbers`, `limits`, `absolute-value` | Medium | 1 |
| `concept.irrational-numbers` Irrational numbers | `rational-numbers`, `proof-by-contradiction` | Important | I B M | L1 stepwise proof that the square root of 2 is irrational | geometry of the square (diagonal) | `real-numbers`, `proof-by-contradiction`, `pythagorean-theorem` | Medium | 2 |
| `concept.prime-numbers` Prime numbers<br>also: discrete | `natural-numbers-and-integers` | Core | I B M | L2 interactive sieve of Eratosthenes | cryptography (to be researched and sourced) | `infinitude-of-primes`, `fundamental-theorem-of-arithmetic`, `divisibility-gcd-lcm` | Low | 2 |
| `concept.place-value-and-bases` Place value and number bases<br>also: arithmetic | `natural-numbers-and-integers` | Important | I B M | L2 base converter | how computers store numbers (to be sourced) | `natural-numbers-and-integers`, `modular-arithmetic` | Low | 3 |

### Arithmetic (5)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.fractions` Fractions | `natural-numbers-and-integers` | Core | I B | L2 area models | everyday measurement and sharing | `rational-numbers`, `ratios-and-proportions` | Low | 1 |
| `concept.ratios-and-proportions` Ratios and proportions | `fractions` | Core | B | L2 scaling a shape or a recipe | scale drawings and maps (to be sourced) | `percentages`, `similarity-and-congruence` | Low | 2 |
| `concept.percentages` Percentages | `fractions`, `ratios-and-proportions` | Core | B | L2 percent bar models | interpreting data (careful wording about change) | `ratios-and-proportions`, `measures-of-center` | Low | 2 |
| `concept.exponents-and-roots` Exponents and roots<br>also: algebra | `natural-numbers-and-integers`, `fractions` | Core | B M | L2 power growth explorer | scientific notation (to be sourced) | `exponential-functions`, `logarithms` | Low | 1 |
| `concept.order-of-operations` Order of operations | `natural-numbers-and-integers` | Important | B | L1 expression tree reveal | reading formulas | `variables-and-expressions` | Low | 1 |

### Algebra (13)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.variables-and-expressions` Variables and expressions | `order-of-operations` | Core | I B | L1 balance and substitution | formulas in science (to be sourced) | `linear-equations`, `polynomials` | Low | 1 |
| `concept.linear-equations` Linear equations | `variables-and-expressions` | Core | I B M | L2 balance scale linked to a line | rates and simple models | `coordinate-geometry`, `systems-of-linear-equations` | Low | 1 |
| `concept.systems-of-linear-equations` Systems of linear equations<br>also: linear algebra | `linear-equations` | Core | B M | L2 intersecting lines with live solution | modelling with several constraints | `gaussian-elimination`, `linear-equations` | Low | 2 |
| `concept.inequalities` Inequalities | `linear-equations` | Important | B M | L2 shaded regions on the number line and plane | constraints and ranges | `linear-equations`, `absolute-value` | Low | 3 |
| `concept.polynomials` Polynomials | `variables-and-expressions` | Core | B M | L2 polynomial graph with coefficient sliders | curve fitting (to be sourced) | `factoring`, `quadratic-equations`, `taylor-series` | Low | 2 |
| `concept.factoring` Factoring | `polynomials` | Important | B M | L1 area-model factoring | solving equations | `quadratic-equations`, `polynomials` | Low | 2 |
| `concept.quadratic-equations` Quadratic equations | `polynomials`, `factoring` | Core | B M | L2 parabola and its roots; discriminant slider | projectile and area models (to be sourced) | `complex-numbers-and-the-complex-plane` | Medium | 2 |
| `concept.exponential-functions` Exponential functions<br>also: calculus | `exponents-and-roots`, `functions` | Core | I B M | L2 growth and decay rate slider | population and compound growth models (to be sourced) | `logarithms`, `eulers-number-e` | Medium | 2 |
| `concept.logarithms` Logarithms | `exponential-functions` | Core | B M A | L2 logarithmic scale explorer | scales that span many orders of magnitude (to be sourced) | `exponential-functions`, `eulers-number-e` | Medium | 3 |
| `concept.sequences-and-series` Sequences and series (arithmetic and geometric)<br>also: discrete, calculus | `variables-and-expressions`, `functions` | Important | B M | L2 terms and partial sums | savings and repeated change models (to be sourced) | `infinite-series-and-convergence`, `mathematical-induction` | Medium | 3 |
| `concept.function-transformations` Function transformations | `functions` | Important | B M | L2 shift and scale sliders | signal shape models (to be sourced) | `functions`, `trigonometric-functions-and-graphs` | Low | 3 |
| `concept.inverse-functions` Inverse functions | `functions` | Important | B M | L2 reflection across the line y = x | undoing operations | `functions`, `logarithms`, `inverse-trigonometric-functions` | Medium | 3 |
| `concept.absolute-value` Absolute value<br>also: real numbers | `real-numbers` | Important | B M | L2 distance on the number line | distance and error measurement | `inequalities`, `limits` | Low | 3 |

### Geometry (11)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.points-lines-and-angles` Points, lines and angles | — | Core | I B | L1 constructions | everyday spatial description | `triangles`, `polygons` | Low | 2 |
| `concept.triangles` Triangles<br>also: trigonometry | `points-lines-and-angles` | Core | B M | L2 angle-sum explorer | structures and surveying (to be sourced) | `similarity-and-congruence`, `pythagorean-theorem`, `right-triangle-trigonometry` | Low | 2 |
| `concept.similarity-and-congruence` Similarity and congruence | `triangles`, `ratios-and-proportions` | Core | B M | L2 dragging triangles to compare | scale models and maps | `ratios-and-proportions`, `right-triangle-trigonometry` | Medium | 3 |
| `concept.pythagorean-theorem` Pythagorean theorem | `triangles`, `area-and-perimeter` | Core | I B M | L2 rearrangement proofs | distance and construction (to be sourced) | `coordinate-geometry`, `irrational-numbers` | Medium | 2 |
| `concept.circles` Circles | `points-lines-and-angles` | Core | I B M | L2 circumference versus diameter | wheels and orbits (to be sourced) | `pi`, `angles-and-radians` | Medium | 2 |
| `concept.pi` The number pi<br>also: number systems | `circles` | Core | I B M A | L2 polygons approximating a circle (exact vs approximate) | measurement of circles | `circles`, `real-numbers`, `infinite-series-and-convergence` | Medium | 3 |
| `concept.polygons` Polygons | `triangles` | Important | B M | L2 interior angle sum | tilings and design | `triangles`, `geometric-transformations-and-symmetry` | Low | 3 |
| `concept.area-and-perimeter` Area and perimeter | `points-lines-and-angles` | Core | B | L2 decomposition and rearrangement | land and material estimates | `pythagorean-theorem`, `definite-integral-and-riemann-sums` | Low | 2 |
| `concept.volume-and-surface-area` Volume and surface area | `area-and-perimeter` | Important | B M | L2 solids with dimension sliders | packaging and capacity (to be sourced) | `area-and-perimeter` | Medium | 3 |
| `concept.coordinate-geometry` Coordinate geometry (lines, distance, midpoint)<br>also: algebra, calculus | `linear-equations`, `real-numbers` | Core | B M | L2 draggable points with live distance and slope | maps and graphics | `pythagorean-theorem`, `vectors`, `derivative` | Low | 1 |
| `concept.geometric-transformations-and-symmetry` Geometric transformations and symmetry<br>also: linear algebra | `coordinate-geometry` | Important | I B M | L2 reflect, rotate, translate, scale | pattern and design | `linear-transformations`, `polygons` | Medium | 3 |

### Trigonometry (7)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.angles-and-radians` Angles and radians<br>also: geometry | `circles`, `pi` | Core | B M | L2 arc length and radian measure | rotation measurement | `unit-circle`, `trigonometric-functions-and-graphs` | Low | 3 |
| `concept.right-triangle-trigonometry` Right-triangle trigonometry<br>also: geometry | `triangles`, `similarity-and-congruence` | Core | I B | L2 ratio explorer | indirect measurement (to be sourced) | `unit-circle`, `laws-of-sines-and-cosines` | Low | 3 |
| `concept.unit-circle` The unit circle | `angles-and-radians`, `right-triangle-trigonometry`, `coordinate-geometry` | Core | I B M | L2 point on a circle linked to sine and cosine | periodic motion models (to be sourced) | `trigonometric-functions-and-graphs`, `polar-form-and-de-moivre` | Medium | 3 |
| `concept.trigonometric-functions-and-graphs` Trigonometric functions and their graphs<br>also: calculus | `unit-circle`, `functions` | Core | B M | L2 unwrapping the circle into a graph | waves and cycles (to be sourced) | `function-transformations`, `trigonometric-identities` | Medium | 3 |
| `concept.trigonometric-identities` Trigonometric identities | `unit-circle`, `pythagorean-theorem` | Important | M A | L2 identity checker at exact and numeric values | simplifying expressions | `trigonometric-functions-and-graphs`, `eulers-formula` | Medium | 4 |
| `concept.laws-of-sines-and-cosines` Laws of sines and cosines<br>also: geometry | `right-triangle-trigonometry`, `trigonometric-identities` | Important | M | L2 triangle solver with ambiguous-case warning | surveying and navigation (to be sourced) | `right-triangle-trigonometry`, `dot-product-and-projection` | Medium | 4 |
| `concept.inverse-trigonometric-functions` Inverse trigonometric functions | `trigonometric-functions-and-graphs`, `inverse-functions` | Important | M | L2 restricted domains | finding angles from ratios | `inverse-functions` | Medium | 4 |

### Calculus (13)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.limits` Limits | `functions`, `real-numbers`, `quantifiers` | Core | I B M A | L2 approaching a value, with a table of exact and approximate values | foundation of calculus | `continuity`, `derivative`, `definite-integral-and-riemann-sums` | High | 1 |
| `concept.continuity` Continuity | `limits` | Core | I B M A | L2 continuity and removable, jump and infinite discontinuities | foundation of calculus | `derivative`, `mean-value-theorem` | Medium | 1 |
| `concept.derivative` The derivative | `limits`, `functions`, `coordinate-geometry` | Core | I B M A | L2 secant to tangent (benchmark experience) | rates of change in many fields (to be researched and sourced) | `differentiation-rules`, `tangent-lines-and-linear-approximation`, `optimization` | Medium | 0 |
| `concept.differentiation-rules` Differentiation rules | `derivative` | Core | B M | L2 rule explorer with numeric checks | computing rates efficiently | `derivative`, `optimization` | Medium | 1 |
| `concept.tangent-lines-and-linear-approximation` Tangent lines and linear approximation | `derivative` | Important | B M | L2 zooming in and approximation error | estimation (to be sourced) | `derivative`, `taylor-series` | Medium | 1 |
| `concept.optimization` Optimization | `derivative`, `differentiation-rules` | Important | B M | L2 maximize an area under a constraint | design and cost problems (to be sourced) | `derivative` | Medium | 3 |
| `concept.mean-value-theorem` The mean value theorem | `continuity`, `derivative` | Important | M A | L2 parallel tangent finder | links average and instantaneous rates | `derivative`, `definite-integral-and-riemann-sums` | High | 4 |
| `concept.definite-integral-and-riemann-sums` The definite integral and Riemann sums<br>also: geometry | `limits`, `area-and-perimeter` | Core | I B M A | L2 rectangles with a count slider (exact vs approximate) | accumulation and area (to be sourced) | `fundamental-theorem-of-calculus`, `area-and-perimeter` | Medium | 2 |
| `concept.fundamental-theorem-of-calculus` Fundamental theorem of calculus | `derivative`, `definite-integral-and-riemann-sums` | Core | B M A | L2 accumulation function and its derivative | links rates and totals | `derivative`, `antiderivatives-and-integration-techniques` | High | 3 |
| `concept.antiderivatives-and-integration-techniques` Antiderivatives and integration techniques | `fundamental-theorem-of-calculus`, `differentiation-rules` | Important | M | L1 step-by-step technique walkthroughs | computing areas and totals | `fundamental-theorem-of-calculus` | Medium | 4 |
| `concept.infinite-series-and-convergence` Infinite series and convergence | `sequences-and-series`, `limits` | Important | M A | L2 partial sums plot | approximation of constants and functions | `taylor-series`, `pi` | High | 4 |
| `concept.taylor-series` Taylor series | `infinite-series-and-convergence`, `derivative`, `polynomials` | Important | M A | L2 polynomial approximations growing in degree | approximating functions in computation (to be sourced) | `tangent-lines-and-linear-approximation`, `eulers-formula` | High | 4 |
| `concept.eulers-number-e` Euler's number e<br>also: algebra | `exponential-functions`, `limits` | Important | B M | L2 compound growth approaching a limit | continuous growth models (to be sourced) | `exponential-functions`, `logarithms`, `taylor-series` | Medium | 4 |

### Linear algebra (8)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.vectors` Vectors<br>also: geometry | `coordinate-geometry` | Core | I B M | L2 draggable arrows with components | forces and displacement (to be sourced) | `dot-product-and-projection`, `matrices-and-matrix-multiplication` | Low | 2 |
| `concept.dot-product-and-projection` Dot product and projection<br>also: geometry | `vectors`, `right-triangle-trigonometry` | Core | B M | L2 projection of one vector on another | work and similarity measures (to be sourced) | `vectors`, `laws-of-sines-and-cosines` | Medium | 4 |
| `concept.matrices-and-matrix-multiplication` Matrices and matrix multiplication | `vectors` | Core | B M | L2 multiplication step viewer | data tables and transformations | `linear-transformations`, `determinants` | Low | 3 |
| `concept.linear-transformations` Linear transformations<br>also: geometry | `matrices-and-matrix-multiplication`, `functions` | Core | I B M A | L2 grid deformation by a matrix | computer graphics (to be sourced) | `determinants`, `eigenvalues-and-eigenvectors`, `geometric-transformations-and-symmetry` | Medium | 3 |
| `concept.determinants` Determinants | `matrices-and-matrix-multiplication`, `linear-transformations` | Core | B M A | L2 area scaling factor | solvability and area change | `inverse-matrices`, `eigenvalues-and-eigenvectors` | Medium | 4 |
| `concept.gaussian-elimination` Gaussian elimination<br>also: algebra | `systems-of-linear-equations`, `matrices-and-matrix-multiplication` | Core | B M | L2 row-operation stepper with exact fractions | solving linear systems | `inverse-matrices`, `systems-of-linear-equations` | Medium | 4 |
| `concept.inverse-matrices` Inverse matrices | `determinants`, `gaussian-elimination` | Important | M | L2 inverse as an undo transformation | undoing a transformation | `determinants` | Medium | 4 |
| `concept.eigenvalues-and-eigenvectors` Eigenvalues and eigenvectors | `linear-transformations`, `determinants`, `polynomials` | Core | I B M A | L2 directions left unchanged by a transformation | vibration and stability models (to be sourced) | `determinants`, `linear-transformations` | High | 4 |

### Probability (10)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.sample-spaces-and-events` Sample spaces and events<br>also: discrete | `sets` | Core | I B | L2 dice and coin experiments (seeded) | games of chance | `probability-rules`, `counting-principles` | Low | 2 |
| `concept.probability-rules` Probability rules | `sample-spaces-and-events`, `fractions` | Core | B M | L2 Venn areas | risk and chance (to be sourced) | `conditional-probability` | Low | 2 |
| `concept.conditional-probability` Conditional probability | `probability-rules` | Core | I B M | L2 area diagrams and natural frequencies | interpreting test results (to be sourced) | `bayes-theorem`, `independence` | Medium | 3 |
| `concept.independence` Independence | `conditional-probability` | Core | B M | L2 independence checker | repeated trials | `conditional-probability`, `binomial-distribution` | Medium | 3 |
| `concept.bayes-theorem` Bayes' theorem<br>also: statistics | `conditional-probability` | Core | I B M | L2 natural-frequency tree | medical testing (to be sourced; exact numbers verified) | `conditional-probability` | High | 3 |
| `concept.random-variables-and-expectation` Random variables and expectation<br>also: statistics | `probability-rules` | Core | B M | L2 distribution with expected-value marker | averages of random outcomes | `binomial-distribution`, `law-of-large-numbers` | Medium | 3 |
| `concept.binomial-distribution` Binomial distribution | `random-variables-and-expectation`, `permutations-and-combinations`, `independence` | Important | B M | L2 successes versus trials and probability | repeated yes/no trials | `normal-distribution` | Medium | 4 |
| `concept.normal-distribution` Normal distribution<br>also: statistics | `random-variables-and-expectation`, `definite-integral-and-riemann-sums` | Important | B M A | L2 mean and spread sliders | measurement error models (to be sourced) | `central-limit-theorem`, `variance-and-standard-deviation` | Medium | 4 |
| `concept.law-of-large-numbers` Law of large numbers<br>also: statistics | `random-variables-and-expectation` | Important | I B M | L2 running averages (seeded simulation) | why averages stabilize | `central-limit-theorem` | High | 4 |
| `concept.central-limit-theorem` Central limit theorem<br>also: statistics | `normal-distribution`, `law-of-large-numbers` | Important | I B M A | L2 distribution of sums and averages (seeded simulation); proof cited | basis of many statistical methods (to be sourced) | `normal-distribution` | High | 4 |

### Statistics (6)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.measures-of-center` Mean, median and mode | `fractions` | Core | I B | L2 dot plot with movable data | summarizing data | `variance-and-standard-deviation`, `distributions-and-histograms` | Low | 2 |
| `concept.variance-and-standard-deviation` Variance and standard deviation<br>also: probability | `measures-of-center` | Core | B M | L2 spread explorer; population versus sample | measuring variability | `normal-distribution`, `correlation` | Medium | 3 |
| `concept.distributions-and-histograms` Distributions and histograms<br>also: probability | `measures-of-center` | Core | I B | L2 histogram with adjustable bins | describing data shape | `normal-distribution` | Low | 2 |
| `concept.correlation` Correlation | `variance-and-standard-deviation` | Important | B M | L2 scatter plot with live coefficient; correlation is not causation | finding relationships in data | `linear-regression` | Medium | 4 |
| `concept.sampling-and-bias` Sampling and bias<br>also: probability | `distributions-and-histograms`, `sample-spaces-and-events` | Important | I B M | L2 sampling simulation (seeded) | surveys and polls (to be sourced) | `law-of-large-numbers` | Medium | 4 |
| `concept.linear-regression` Linear regression (least squares)<br>also: linear algebra, calculus | `correlation`, `derivative` | Important | M A | L2 fitted line with residuals | trend fitting (to be sourced) | `correlation` | Medium | 4 |

### Discrete mathematics (11)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.counting-principles` Counting principles<br>also: probability | `natural-numbers-and-integers` | Core | I B | L2 tree diagrams | arrangements and codes | `permutations-and-combinations`, `sample-spaces-and-events` | Low | 2 |
| `concept.permutations-and-combinations` Permutations and combinations<br>also: probability | `counting-principles` | Core | B M | L2 selection explorer | scheduling and selection problems | `binomial-theorem-and-pascals-triangle`, `binomial-distribution` | Medium | 3 |
| `concept.binomial-theorem-and-pascals-triangle` Binomial theorem and Pascal's triangle<br>also: algebra | `permutations-and-combinations`, `polynomials` | Important | B M | L2 triangle with row expansion | algebraic expansion | `permutations-and-combinations` | Medium | 4 |
| `concept.pigeonhole-principle` Pigeonhole principle | `sets`, `counting-principles` | Important | I B M | L1 interactive assignments | existence arguments | `counting-principles` | Medium | 4 |
| `concept.graphs-basic` Graphs (vertices and edges) | `sets` | Important | I B M | L2 interactive graph editor | networks and routes (to be sourced) | `pigeonhole-principle` | Medium | 4 |
| `concept.recurrence-relations-and-fibonacci` Recurrence relations and the Fibonacci sequence<br>also: patterns | `sequences-and-series`, `mathematical-induction` | Important | B M A | L2 term generator and ratio of consecutive terms | growth models; careful, sourced claims only | `mathematical-induction`, `sequences-and-series` | Medium | 4 |
| `concept.divisibility-gcd-lcm` Divisibility, gcd and lcm<br>also: number systems | `natural-numbers-and-integers`, `prime-numbers` | Core | B M | L2 factor and common-divisor explorer | simplifying fractions and scheduling | `euclidean-algorithm`, `modular-arithmetic` | Low | 3 |
| `concept.euclidean-algorithm` The Euclidean algorithm | `divisibility-gcd-lcm` | Core | B M A | L2 repeated-division visual with exact steps | computing greatest common divisors | `modular-arithmetic` | Medium | 4 |
| `concept.modular-arithmetic` Modular arithmetic<br>also: number systems | `divisibility-gcd-lcm` | Core | I B M | L2 clock arithmetic | cryptography and checksums (to be sourced) | `euclidean-algorithm`, `place-value-and-bases` | Medium | 4 |
| `concept.fundamental-theorem-of-arithmetic` Fundamental theorem of arithmetic<br>also: number systems | `prime-numbers`, `mathematical-induction` | Important | M A | L1 factor trees | unique factorization | `prime-numbers`, `infinitude-of-primes` | Medium | 4 |
| `concept.infinitude-of-primes` There are infinitely many primes<br>also: number systems | `prime-numbers`, `proof-by-contradiction` | Important | B M | L1 stepwise Euclid argument | classic existence proof | `prime-numbers`, `proof-by-contradiction` | Medium | 4 |

### Complex numbers (4)

| Concept | Prerequisites (advisory) | Importance | Depths | Visualization idea | Candidate applications (to research and source) | Related | Review | Wave |
|---|---|---|---|---|---|---|---|---|
| `concept.complex-numbers-and-the-complex-plane` Complex numbers and the complex plane<br>also: algebra | `real-numbers`, `quadratic-equations` | Core | I B M | L2 plane with draggable points | electrical and signal models (to be sourced) | `complex-arithmetic`, `polar-form-and-de-moivre` | Medium | 4 |
| `concept.complex-arithmetic` Complex arithmetic | `complex-numbers-and-the-complex-plane` | Core | B M | L2 addition and multiplication as geometry | combining rotations and scalings | `polar-form-and-de-moivre` | Medium | 4 |
| `concept.polar-form-and-de-moivre` Polar form and de Moivre's theorem<br>also: trigonometry | `complex-arithmetic`, `unit-circle` | Important | M A | L2 rotation and scaling explorer | rotations in the plane | `eulers-formula` | Medium | 4 |
| `concept.eulers-formula` Euler's formula<br>also: calculus | `polar-form-and-de-moivre`, `taylor-series` | Important | M A | L2 point on the unit circle as the angle grows | links exponentials and trigonometry | `trigonometric-identities`, `taylor-series` | High | 4 |

## 6. High review complexity concepts

These get extra verification: independent derivation, source cross-check against two tier A or B sources, human expert review of statements and any cited proof, and, where probability or statistics are involved, review of how a lay reader could misinterpret the text.

| Concept | Why it is High |
|---|---|
| `concept.limits` | Precise definition and the gap between intuition and the formal statement |
| `concept.mean-value-theorem` | Proof relies on supporting results and careful hypotheses |
| `concept.fundamental-theorem-of-calculus` | Two linked statements and a subtle proof; hypotheses must be exact |
| `concept.infinite-series-and-convergence` | Many tests with distinct conditions; easy to misstate |
| `concept.taylor-series` | Convergence versus approximation; remainder terms |
| `concept.eigenvalues-and-eigenvectors` | Several equivalent viewpoints; conditions for diagonalization |
| `concept.bayes-theorem` | High risk of misinterpretation in applications; numbers must be exact and sourced |
| `concept.law-of-large-numbers` | Several versions with different assumptions; confusion with the gambler's fallacy |
| `concept.central-limit-theorem` | Proof is advanced and may be cited; conditions must be stated exactly |
| `concept.eulers-formula` | Depends on series or an alternative definition; must state which is used |

## 7. Deferred candidates (not part of the initial release)

Valuable, but deferred because of review complexity, dependency depth or the need for a later module. They are tracked so the plan is honest about what is *not* included.

| Candidate | Domain | Reason deferred |
|---|---|---|
| Cardinality and countability | Foundations | Subtle; high review complexity; enrichment |
| Conic sections | Geometry | Needs a 3D cone-slicing experience (Level 3) |
| Partial derivatives and the gradient | Calculus | Multivariable; 3D experience |
| Introduction to differential equations | Calculus | Depends on integration techniques and slope-field tooling |
| Confidence intervals | Statistics | High interpretation risk; needs the full probability chain |
| Hypothesis testing | Statistics | High interpretation risk; commonly misunderstood |
| Roots of unity | Complex numbers | Enrichment; after polar form |
| Fundamental theorem of algebra | Complex numbers | Proof is advanced and would be cited |

## 8. Conventions that must be decided deliberately

These choices differ between sources. Each is decided once and recorded in the notation register (`CONTENT_GUIDELINES.md` section 6) before related concepts are written.

| Topic | Question |
|---|---|
| Natural numbers | Whether 0 is included |
| Fibonacci sequence | Starting indices and values |
| Logarithms | Notation for natural and base-10 logarithms |
| Pi | Which definition the site treats as primary (the circle ratio), and how others are connected |
| Variance and standard deviation | Population versus sample, naming and notation |
| Angles | Radians as the primary measure, degrees as a conversion |
| Vectors and matrices | Typography and indexing |
| Probability | Notation for conditional probability and events |
| Intervals and inequalities | Interval notation conventions |
| Function notation | Treatment of domain, codomain and the distinction between the function f and the value f(x) |
| Gcd with zero | Convention for gcd involving 0 |

## 9. Production process for each concept

Each concept follows the full pipeline in `CONTENT_GUIDELINES.md`: research with at least two tier A or B sources, authoring from the concept template, test vectors for every example, a storyboard for its visualization, mathematical verification, editorial review, animation verification where applicable, rights review, and owner approval (the gates in `LEGAL_OPERATIONAL_RISK_REGISTER.md` apply to publication).

Per-concept completeness is defined by its concept kind (`CONTENT_ARCHITECTURE.md` section 5.3.2). **A concept is not counted toward the 60 to 100 target until it is published.**

## 10. Risks

| Risk | Mitigation |
|---|---|
| Review capacity lower than planned | Waves are gated; smaller honest release; High-complexity concepts scheduled with extra time |
| Quality diluted to hit a number | The count is a target, never a gate |
| Mathematical or pedagogical error | Verification process, vectors, independent review, correction procedure |
| Third-party licensing complexity (figures, history) | Original figures from the project's own models; history only with two reliable sources |
| Convention conflicts between concepts | Notation register decided before writing |
| Prerequisite links to unpublished concepts | Rule V-18 hides them until published |
| Interpretation risk in probability and statistics | High review complexity flag; plain-language misconception sections |
| Scope creep toward advanced topics | Deferred list (section 7) |

## 11. Open points

| # | Item |
|---|---|
| 1 | Review capacity (who reviews, how many per period): not estimated |
| 2 | Exact subjects within each domain (defined in Phase 2) |
| 3 | The notation register and convention decisions (section 8) |
| 4 | Final wave membership, revisited at the end of each wave |
