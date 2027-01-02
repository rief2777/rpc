RPC Assessment Roadmap

Project: Riefcourse Proficiency Corner (RPC)
Document version: 0.1
Status: Working draft

1. Purpose

Develop a practical, evidence-informed English proficiency assessment system for Indonesian secondary students and adult learners.

The long-term objective is to assess Reading, Listening, Writing, and Speaking, then provide learners with an interpretable skill profile and actionable learning recommendations.

RPC will prioritise accessibility, transparency, and defensible assessment practices over premature claims of accuracy.

2. Product distinction

RPC will maintain two separate components.

A. RPC Diagnostic Assessment

A structured assessment intended to estimate learners’ English proficiency across four skills.

* Reports individual skill profiles.
* Uses CEFR descriptors as a reference framework.
* Provides learning recommendations.
* Reports uncertainty and limitations.
* Does not claim official CEFR certification.

B. RPC Practice Library

A collection of learning and practice materials.

* Reading and listening exercises.
* Grammar and vocabulary practice.
* Speaking and writing activities.
* Test-preparation materials.
* Interactive learning tools.

Practice scores, XP, badges, and game progression must not be presented as validated proficiency measurements.

3. Development principles

RPC follows four resource-development decisions:

1. Adopt: Use an existing assessment or resource when its purpose, evidence, and licence are appropriate.
2. Adapt: Modify existing resources only when licensing and permissions allow it. Document all modifications.
3. Develop: Create original materials when existing resources do not adequately address the assessment requirements.
4. Validate: Gather evidence that the resulting assessment measures what it claims to measure.

Before developing new assessment materials, conduct an open assessment audit.

A publicly accessible resource is not automatically open-source or legally reusable. Repository licences, assessment content, datasets, audio, and third-party assets must be checked separately.

4. Development phases

Phase 1 — Open Assessment Audit

* [ ]	Identify relevant open-source English assessments.
* [ ]	Review four-skill assessment resources.
* [ ]	Inspect vocabulary and reading measurement tools.
* [ ]	Verify repository and content licences.
* [ ]	Identify available scoring methods.
* [ ]	Review published validity and reliability evidence.
* [ ]	Record adopt, adapt, develop, or reject decisions.

Deliverable: OPEN_ASSESSMENT_AUDIT.md

Phase 2 — Assessment Blueprint

* [ ]	Define target populations.
* [ ]	Define the intended use of each skill score.
* [ ]	Map tasks to relevant CEFR descriptors.
* [ ]	Establish task types and content coverage.
* [ ]	Define scoring criteria.
* [ ]	Identify gaps that require original materials.

Deliverable: SPECIFICATION.md

Phase 3 — Initial Fixed-Form Prototype

Start with a manageable fixed-form assessment rather than computer-adaptive testing.

* [ ]	Implement Reading assessment.
* [ ]	Implement Listening assessment.
* [ ]	Develop Writing tasks and rating criteria.
* [ ]	Develop Speaking tasks and rating criteria.
* [ ]	Separate answer keys and marking data from public frontend code.
* [ ]	Create a preliminary reporting format.

Phase 4 — Pilot and Evaluation

* [ ]	Conduct expert review.
* [ ]	Test task instructions and usability.
* [ ]	Conduct learner response-process interviews.
* [ ]	Collect pilot responses.
* [ ]	Analyse item performance.
* [ ]	Examine rater consistency for productive skills.
* [ ]	Review score interpretation and reporting limitations.

A small pilot may establish feasibility and identify usability problems. It does not automatically establish reliable CEFR measurement or sufficient data for IRT calibration.

Phase 5 — Validation and Refinement

* [ ]	Collect additional learner data.
* [ ]	Investigate reliability and validity evidence.
* [ ]	Review alignment with external proficiency measures.
* [ ]	Establish defensible score interpretations.
* [ ]	Investigate appropriate CEFR referencing and standard-setting procedures.
* [ ]	Document limitations and uncertainty.

Do not introduce arbitrary percentage-to-CEFR conversion thresholds.

Phase 6 — Future Computer-Adaptive Testing

CAT is a later research and development objective, not an initial requirement.

* [ ]	Identify suitable objective-scored items.
* [ ]	Collect an adequately sized calibration dataset.
* [ ]	Evaluate appropriate IRT models.
* [ ]	Examine item fit and parameter stability.
* [ ]	Develop item-selection and stopping rules.
* [ ]	Test adaptive performance against fixed-form results.

Reading and Listening may be more practical starting points than Writing and Speaking because their responses can be objectively scored more consistently.

5. Assessment guardrails

RPC must maintain the following distinctions:

* Learning progress is not necessarily proficiency.
* A high practice score is not automatically a valid diagnostic score.
* CEFR descriptor alignment is not equivalent to CEFR validation.
* An open-source platform does not guarantee reusable assessment content.
* A pilot sample is not automatically sufficient for psychometric calibration.
* Automated scoring must not be treated as reliable without supporting evidence.

6. Documentation structure

docs/
└── assessment/
    ├── ROADMAP.md
    ├── OPEN_ASSESSMENT_AUDIT.md
    └── SPECIFICATION.md

These documents should be version-controlled and updated as project decisions change.

7. Immediate priority

The next task is the Open Assessment Audit.

RPC should first determine what already exists, what can legally be reused, what has credible evidence behind it, and what genuine gaps remain.

Only then should we decide which assessment components need to be built from scratch.