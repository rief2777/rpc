RPC Open Assessment Audit

Project: Riefcourse Proficiency Corner (RPC)
Document version: 0.1
Status: Preliminary audit — verification required
Last reviewed: 2 January 2027

1. Purpose

Identify existing English assessment resources that RPC may:

* Adopt directly.
* Adapt with appropriate permission.
* Use as technical or methodological references.
* Reject as unsuitable.

The objective is to reduce unnecessary development while maintaining appropriate licensing, assessment quality, and transparency.

This document is an initial shortlist, not a legal clearance or final validation review.

2. Preliminary resource shortlist

2.1 OpenVLT

Repository: https://github.com/englishcentral/ovlt

Category: Vocabulary assessment

Potential application:

* Vocabulary-level assessment.
* Vocabulary measurement methodology.
* Potential integration into an RPC diagnostic profile.

Initial decision: Prioritise for inspection.

Limitations and questions:

* Vocabulary knowledge does not represent all four language skills.
* Inspect the test specification and item bank separately.
* Verify the precise licence covering code, items, and scoring.
* Examine the evidence supporting its CEFR-related score interpretation.

2.2 exam.one

Repository: https://github.com/evgentrigub/exam.one

Category: Four-skill practice and examination platform

Potential application:

* Reading, Listening, Writing, and Speaking task formats.
* Mock examination workflows.
* Scoring and feedback architecture.
* Self-hosting and technical implementation.

Initial decision: Study as a platform and task-design reference.

Licensing: The repository identifies AGPL-3.0-only as the default licence for its original code, documentation, and bundled practice content, except where separate notices apply.

Limitations and questions:

* Practice performance is not equivalent to validated proficiency.
* Inspect individual exam packs and third-party dependencies.
* Assess whether its technical architecture is appropriate for RPC.
* Review network-use obligations before deploying modified AGPL software.

2.3 CEFR English Evaluation

Repository: https://github.com/msajahm/cefr-english-eval

Category: Four-skill assessment prototype

Potential application:

* Question-bank organisation.
* Reading and Listening MCQ formats.
* Writing and Speaking rubrics.
* Assessment reporting interface.

Initial decision: Inspect further; do not adopt its scoring model.

Limitations and questions:

* Its percentage-to-CEFR thresholds are not established validation evidence.
* Inspect the question bank and scoring criteria.
* Verify the repository licence and content ownership.
* Determine whether its tasks adequately represent the intended constructs.

2.4 LexTALE

Repository: https://github.com/gasparl/lextale

Official resource: https://lextale.com/

Category: Receptive vocabulary measurement

Potential application:

* Vocabulary measurement methodology.
* Lexical decision task design.
* Response-time and scoring research.

Initial decision: Research reference.

Limitations and questions:

* Designed primarily for medium-to-high proficiency learners.
* Not a four-skill assessment.
* Its original research purpose differs from RPC’s intended diagnostic use.
* Verify the licence and permissions for any reuse of items or implementation.

2.5 UniversalCEFR

Project: https://github.com/UniversalCEFR

Data directory: https://github.com/UniversalCEFR/universalcefr-data-directory

Category: CEFR-labelled language datasets

Potential application:

* Research on CEFR-labelled texts.
* Reading material analysis.
* Text difficulty and readability research.
* Future automated text-classification experiments.

Initial decision: Research reference; assess individual datasets before use.

Limitations and questions:

* Dataset licences vary.
* Some datasets are restricted to non-commercial research.
* CEFR labels do not automatically establish the suitability of a text as a test item.
* Dataset labels should not be treated as validated learner proficiency scores.

3. Resource evaluation checklist

Every candidate must be evaluated against the following criteria.

Criterion	Required investigation
Purpose	What does the resource actually measure?
Skill coverage	Reading, Listening, Writing, Speaking, Vocabulary
Target population	Age, proficiency, and learner background
Licence	Code, content, datasets, and assets
Commercial use	Is commercial deployment permitted?
Modification	Can RPC modify the resource?
Distribution	Can RPC redistribute modified materials?
Scoring	How are responses evaluated?
Validity	What evidence supports score interpretation?
Reliability	What evidence supports score consistency?
Technical requirements	Can RPC implement or host it?
Decision	Adopt, adapt, develop, reference, or reject

4. Licensing principles

RPC must distinguish between:

1. Repository source-code licences.
2. Assessment item and question-bank rights.
3. Dataset licences.
4. Audio, image, and other third-party asset rights.
5. Terms of service governing access to hosted assessments.

A public repository does not automatically grant permission to reuse every resource contained within it.

When licensing is unclear, mark the resource as unverified and do not incorporate its materials into RPC’s public or commercial product until permission is established.

5. Preliminary decisions

Resource	Current decision	Next action
OpenVLT	Prioritise inspection	Verify item rights and scoring evidence
exam.one	Study	Review architecture and licence obligations
CEFR English Evaluation	Inspect further	Review questions, scoring, and licence
LexTALE	Research reference	Examine methodology and item permissions
UniversalCEFR	Research reference	Inspect individual dataset licences

No resource is approved for direct incorporation at this stage.

6. Important exclusions

RPC should not assume that:

* Free access means open-source licensing.
* CEFR-labelled material is automatically suitable for proficiency testing.
* A four-skill interface guarantees four-skill measurement validity.
* Automated scores are equivalent to expert evaluation.
* Published assessment research automatically grants commercial reuse rights.

7. Next actions

* [ ]	Inspect OpenVLT’s source code, specification, and item rights.
* [ ]	Review exam.one’s task formats and technical architecture.
* [ ]	Inspect CEFR English Evaluation’s question bank and licence.
* [ ]	Review LexTALE’s methodology and permissions.
* [ ]	Select relevant UniversalCEFR datasets and inspect their individual terms.
* [ ]	Record evidence and final decisions for each resource.
* [ ]	Identify gaps that RPC must address through original development.

Audit outcome: No adoption or adaptation decision should be finalised until licensing, construct suitability, and supporting evidence have been reviewed.
8. OpenVLT — Repository Inspection Findings

Repository: https://github.com/englishcentral/ovlt
Default branch: main
Inspection date: 2 January 2027

Technical findings

* Built with Angular 17 and TypeScript.
* Uses EnglishCentral-specific vocabulary components.
* Contains an adaptive-quiz asset directory.
* Repository includes an MIT licence.
* README links to a separate OpenVLT specification.

Assessment findings

The 2024 CEFR-J Symposium presentation describes:

* Initial target range: A1–B2.
* Computer-adaptive vocabulary testing.
* CEFR-J item-level information.
* Difficulty-based item selection.
* Vocabulary assessment materials described as CC BY.

Outstanding verification

* [ ]	Obtain and review the complete OpenVLT specification.
* [ ]	Verify the licence attached to the actual assessment items and datasets.
* [ ]	Identify the item calibration population.
* [ ]	Investigate how first-language background affects item difficulty.
* [ ]	Examine the score conversion and CEFR referencing methodology.
* [ ]	Determine whether the adaptive algorithm and item bank can be independently implemented.
* [ ]	Investigate suitability for Indonesian learners.

Preliminary decision

Classification: Potential methodological and technical reference.

Do not adopt its CEFR score interpretation for Indonesian learners without further evidence.

Do not treat its vocabulary score as a substitute for Reading proficiency or an overall English proficiency score.
