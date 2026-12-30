# SeedScout — Product Requirements Document

## Public edition · December 30, 2026

Compare 15 student funding programs, save a shortlist and track next steps. The web app uses matching rules. The three-agent n8n workflow runs separately in the local kit.

Search and matching run in the browser. Optional web checks send only a source ID. Optional model selection runs on your device. No sign-in or key is required. Developer test results describe fixed prompts. Independent user outcomes have not yet been measured. Earlier release decisions below are dated engineering records.

## Routing review · December 29, 2026

A loose match for E-Team treated “graduate team” as a reference to Pioneer. Matching complete words fixed the extra result without removing legitimate E-Team searches.

The first pass scored 15/16. Replaying the same cases after development scored 16/16. Thirteen questions require exact program IDs and a required phrase. One requires no matching award. Two require a refusal with no web lookup. The [case record](validation-2026-12-29.json) includes misses. These developer-authored cases test local routing and exclude model generation, usage and user impact.

## Decision record · December 29, 2026

Keep the hosted shortlist deterministic. A founder needs to see the reason for a match, the recipient, the first unchecked requirement and a deadline in the provider’s calendar. The Plan view and CSV now carry remaining checks and timing. Undated cycles have no countdown. A last-day label is a calendar reminder and cannot confirm that a provider is accepting submissions.

### What changed after real inference

The first local n8n run timed out after 185 seconds. A smaller model context reduced work but exposed a flaw. When the reviewer deferred everything, the planner tried to invent a placeholder. Validation rejected it. The graph now stops before review or planning whenever the preceding selection is empty. A subsequent run returned valid but empty shortlists in all four cases that had candidates. The reviewer now sees the profile fit, the reason and the checks in the compact adapter.

In a final four-case pilot, 12 local model calls completed across grant, competition, program and mixed searches. Each produced one validated shortlist entry. Median webhook-to-validation time was 33.616 seconds, excluding startup. The workflow used n8n 2.50.20, node-llama-cpp 3.22.5 and Qwen3 0.6B Q4_K_M on two CPU threads. The compact experiment allows one recommendation and one planner action before the mandatory checks are restored. The last profile changed between batches. This is a development replay, not a controlled experiment. [Full trial record](workflow-trial.json).

The model selected Emergent Ventures twice and recommended an invitation-only program once. A valid ID does not establish that the founder has an invitation or meets all requirements. Independent relevance review, a larger latency sample and Ollama 4B verification remain open. Compare against the rules baseline before expanding deployment.

### Source checks

The [provider review](provider-review.json) records selected conditions and date checks across all 15 programs. The Hult prize involves equity. The Medici grant restricts team location. VentureWell publishes an applicant AI policy. Record these conditions separately from profile fit. The review does not establish open status or exhaust every condition.

## Model review and quality checks · December 28, 2026

Chat applies a stated minimum before ranking, distinguishing “over” from “at least”. It excludes prize pools, ceilings and variable amounts. The recipient and prerequisites still matter. The catalog is a dated snapshot. This filter covers listed amounts in USD and does not establish eligibility or current availability.

The previous private build passed 7/12 targeted development cases. The revised build passed 12/12 when replayed with the same prompts, date and starting state. These cases were used during development. They check source selection, refusal behavior and follow-ups. They do not estimate general accuracy, user impact or the accuracy of a Duke model. A failed replay stops packaging. The private prototype’s Model review screen includes the saved before-and-after results.

The private comparison design sends three fixed questions and their matched library records to each selected model, one request at a time. The order alternates for two models. It stops on gateway, access or rate errors, with no automatic retries. It records time from the browser request to the result, input and output tokens when returned, and estimated cost using [Duke’s model guide](https://oit.duke.edu/help/articles/kb0038832/) as checked December 28, 2026. Missing usage leaves the cost unknown. The gateway determines actual billing and limits.

A matching quote does not prove that a generated claim is true. Review each draft against its citation and original source. Mark it unsupported if a material claim is unsupported, incomplete if the answer is partial, or supported if the full answer addresses the request and follows the evidence. After six accepted and rated drafts, a model with three supported ratings can be suggested. Ties favor lower estimated cost, then lower median latency. This small comparison informs a manual choice for the current session. Broader deployment needs independent evaluation, review of data handling and confirmation of permitted use.

The JSON download includes fixed questions, source identifiers, timing, usage, grades and local test results. It excludes the user's chat history, profile, credentials, excerpts and generated text. Results stay in memory unless downloaded. No live results are claimed here.

## Private provider option · December 28, 2026

A separate development experiment explored consent, budget controls, evidence validation and short-lived sessions for hosted model drafts. Live provider testing is pending. The public edition never requests a key and does not expose these routes.

## Web source checks · December 27, 2026

Chat checks up to three approved public pages per relevant question. Turn off **Check web sources** to use the saved library alone. Only source identifiers go to the lookup endpoint. The browser ranks the retrieved text against the question and displays matching excerpts, timestamps and original links. A retrieval timestamp records when the server read the page. It does not establish the publication date or verify the answer. Web excerpts stay separate from model input and saved records.

The lookup uses a fixed HTTPS source list, a five-minute cache per running server instance, a size limit of 1.5 MB per page and an eight-second timeout. Redirects stay on the original host or its www variant. Failed reads retain a manual source link. Pages requiring JavaScript or blocking automated requests may have no usable text. This version does not crawl the open internet or automatically rewrite the library.

Try **Find new funding beyond the catalog** or **When is the Duke Startup Showcase deadline?**. A single explicit date next to a recognized deadline phrase can flag a possible difference. Multiple deadlines, time zones and dates without a year still need human review. The application plan keeps its saved dates.

**Owner:** Abhilash Ankola · Enterprise AI PM portfolio
**Version:** 3.3 · December 26, 2026 · Private research MVP<br>
**Decision:** The initial pilot paired a private funding finder with a local n8n workflow. The December 30 public demo runs the rules workflow. See the December 29 local model trial for measured results.

## Local model pilot · 3.3 · December 26, 2026

The existing chat still runs without downloading a model. Choose **On-device AI** inside chat to use [Qwen3 0.6B](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/blob/main/Qwen3-0.6B-Q4_K_M.gguf). Download the 397 MB model on demand or choose the same file from disk. Loading requires a capable computer with free memory. The app verifies the expected file digest before inference. Use the Qwen3 button under a supported response, then unload the model when finished. Reloading clears it from this tab. The selected file is processed locally.

**Observed results** — 6 of 6 CPU calls returned a permitted selection. Two additional prompts skipped the model. Median call time was 4.38 seconds, excluding model startup and download. See Qwen-trial.json for individual prompts, selected IDs and measured times. These developer checks do not establish answer accuracy or usefulness.

The compact model selects one allowed candidate ID and one verification action. The app uses the provider record to render the next step. The app withheld the model for a restricted program and a visa question. Timing and eligibility still require verification with the provider. The 15-program snapshot and the separate local n8n graph are unchanged. This trial covers chat only.

A separate Chrome preview test exercised real inference with the same verified weights served locally using [wllama 4.1.0](https://github.com/ngxson/wllama). The hosted off-site transfer, other devices, Chrome native drafting and Ollama 4B have not been verified. No paid inference provider is connected. Historical evidence follows.

## Chat pilot · 3.2 · December 26, 2026

A student can ask for funding, compare two programs, change their team in a follow-up and save a program to Plan. Chat starts from the saved profile and displays its current assumptions above the conversation. Hypothetical edits stay in the tab. Saving stores only a program reference in the existing Plan, where fit uses the saved profile. A new chat resets temporary changes. No application is sent.

A small multinomial logistic regression model classifies five intents from bundled examples. Rules extract supported fields, check provider restrictions and resolve prior selections. Dates, links and amounts come from the 15-entry snapshot. Dollar amounts in a question do not establish a match. Unknown university locations need explicit confirmation. This design trades open-ended coverage for traceable recommendations. The existing three-role n8n workflow remains separate and unchanged.

The optional Chrome model can choose a next step from a restricted set of eligible-to-review IDs and actions. The app validates the result, excludes restricted use in this model step and renders catalog language. The chat works without a hosted model account. No paid backend or shared chat storage is connected.

**Release checks.** 40 Node tests passed, including seven new chat tests. One traverses 90 profiles and four prompts for each. A preview confirmed that a two-student follow-up changes the Pioneer assessment while the Co-Lab year stays uncertain. The model-output tests use simulated replies. Real model quality, independent catalog validation, user satisfaction and application success remain unmeasured.

**Pilot decision.** Before a wider rollout, compare conversational search and manual filtering on equivalent tasks. Count wrong inclusions, missed opportunities, profile corrections, and time to a source-verified shortlist. Review every high-impact eligibility or date error before expanding access.

## Release decision · 3.1
[Duke Co-Lab](https://colab.duke.edu/grants/) lists January 6 through February 19 without specifying the year for the application window. The old matcher used an assumed 2027 date even though calendar export withheld it. Removed the assumed dates. An otherwise eligible profile now sees “Check fit” before, during and after the window. Known campus restrictions still apply. Review the provider page before acting. The graph and app must use the same catalog revision.

## 1. Problem, audience and hypothesis
Student founders may struggle to distinguish grants, competitions and accelerators; eligibility rules, team sizes, institutional recipients and prize pools vary. A curated search and bounded three-role AI workflow could reduce time spent finding relevant options and preparing a verification checklist. This is a product hypothesis, not validated demand. Primary persona: student founder, including graduate students and solo founders. Secondary persona: university entrepreneurship coach reviewing shortlists. Non-goals: funding guarantee, immigration or legal advice, application drafting/submission, private university records, autonomous funding decisions, financial transactions, venture valuation, or paid external services.

## 2. User journeys
- Discover: choose university category, degree, team size and venture stage; search the curated catalog; inspect eligibility notes, dates, award unit and official source; save or export confirmed calendar dates.
- Workflow: select funding type, run the hosted rules rehearsal or local n8n workflow, inspect scout/reviewer/planner trace, view shortlisted programs and mandatory verification actions, export JSON or save the shortlist directly to Plan. There is no automatic submission.
- Plan: track saved opportunities by verified profile fit and source deadline; set a self-reported application status, review checks, mark the date a user reviewed the official source, and export the current plan as CSV. No applications are sent. Unsaving removes the plan status; checklist notes remain available. Changing profile clears checklist and source review flags; manually reported application status stays.
- Reviewer: examine exclusions and official sources, confirm all dates, eligibility and award terms, note issues. A model decision means “review with provider”, never approval.

## 3. Requirements and acceptance
| Requirement | Test | Status |
|---|---|---|
| Catalog and profile search | Existing search, saved and deadline paths unchanged | Implemented |
| Application pipeline | Rehearsal → save shortlist → manual state and checklist → refresh and CSV export | Implemented; browser tested persistence and Node tested CSV |
| Structured intake | Only four enumerated profile fields plus funding preference; reject extra fields | Implemented |
| Enforce known constraints | Exclude missing campus/team criteria and past cycles before model calls | Implemented |
| Scout | Model chooses up to three distinct IDs from compatible catalog candidates | Implemented in n8n; model quality unverified |
| Reviewer | Review/defer each selected ID exactly once; no approval claim | Implemented in n8n; model quality unverified |
| Planner | Choose ordered action codes only for retained IDs; append all mandatory verification tasks | Implemented in n8n; model quality unverified |
| Empty result | Return no shortlist; n8n branch skips model calls if no candidates | Implemented |
| Failure | Reject malformed response / wrong model / unknown ID / disallowed action; no silent fallback | Implemented |
| Evidence | Original source, award unit, current snapshot date, fit labels, provider-defined restrictions | Implemented |
| Deployment | Private browser demo; downloadable local self-host kit and importable graph | Implemented |
| Evaluation | Reproducible tests, stage trace, explicit distinction of rehearsal and model output | Implemented |

## 4. Architecture and design choices
Existing static UI and catalog → profile and funding-preference validation → deterministic fit exclusions → n8n IF node checks for eligible-to-review candidates → three separate Qwen3:4b calls through fixed Ollama loopback HTTP endpoints, each with a fresh prompt plus structured JSON schema → deterministic validation between roles → final mandatory checklist completion → local UI bridge revalidates identifiers and trace against the client catalog → human checks provider pages. Role outputs are IDs, review/defer decisions and action codes, not unsupported new facts or arbitrary model text. If empty at initial gate, skip the model. If a model or runtime fails, withhold the entire result and show an error; user can explicitly choose the separate deterministic rehearsal. This is bounded multi-role LLM orchestration, not a general-purpose autonomous tool-using agent swarm. A single model serves all roles; reviewer is not an independent model or human. No autonomous tool calls, internet search, applications, email, or agentic side effects.

Data: 15-program static snapshot: 12 providers reviewed on December 24 (not all rechecked in v3); three added December 26 from primary provider sources: MIT Climate & Energy Prize (https://cep.mit.edu/eligibility and https://cep.mit.edu/), e-Fest (https://efest.biz/compete/rules and https://efest.biz/submit), and Melissa & Doug Entrepreneurs (https://entrepreneurship.duke.edu/melissa-doug/). The third has no verified current intake date, so no deadline supplied. Award pool is not individual winnings. Each record carries its own review date; catalogRevision 2026-12-26-v3 is checked in local workflow output separately from original baseline review date. Dates and terms may change; inferred years are never confirmed or exported as dates. Existing source catalog is authoritative for rendering, not model prose; all entries remain subject to provider confirmation. Require manual refresh of records before public release; rebuild n8n JSON whenever catalog or rules change and reject a mismatched catalog snapshot. Privacy: only enumerated profile goes to local workflow; no name, email, immigration status, financial data or venture description. n8n may retain execution logs on user device. Browser local storage holds profile, saved/checklist data and manual plan state; result export intentional. Do not expose loopback ports or n8n/AI runtime to internet.

## 5. Model selection trade-offs
| Option | Benefits | Limitations | Decision |
|---|---|---|---|
| Deterministic matching + ordered actions | Fast, transparent, no inference, widely usable | No AI reasoning or dynamic choices | Hosted rehearsal and baseline |
| Qwen3:4b via local Ollama | Same model as RiskLens; structured outputs, no hosted inference key | Additional download/storage, run time varies by Mac; model quality unknown | Local proof of concept |
| External API frontier model | Potential reasoning/quality improvement | Cost, privacy, credentials and external access | Deferred under $0 budget |
| Separate models for each role | Possible diversity and independent error modes | More storage, latency and integration complexity; not demonstrated | Deferred |

n8n Community Edition is free for self-hosting; development targets installed n8n 2.50.20 with Node 24. Sources (checked December 25, 2026): https://docs.n8n.io/hosting/installation/npm/ ; https://docs.n8n.io/hosting/community-edition-features/ ; https://docs.n8n.io/workflows/export-import/ ; https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/ ; https://docs.ollama.com/api/chat ; https://ollama.com/library/qwen3:4b . No paid API or cloud fallback. Existing subscription/device costs, disk, energy and time are not included in incremental service expenditure.

## 6. Evaluation and quantified evidence
**Measured deterministic checks:** 33 automated Node tests passed, including two added checks for unconfirmed dates and the scout input. The exhaustive rehearsal test covers all 90 supported founder profiles across five funding preferences (450 configurations) on a fixed December 25, 2026 date (updated 15-program catalog; additional v3 checks use December 26); zero shortlisted candidates were blocked by implemented campus/team/past-cycle rules, and every recommended program retained all mandatory verification actions. This proves only tested code invariants against the frozen catalog, not regulatory or real program eligibility. Additional tests reject invalid inputs, invented/duplicate/disallowed IDs, reviewer approval, planner actions and malformed model outputs. See workflow evidence and test code.

**Earlier fixture evaluation:** these checks preceded the December 29 compact-model trial. Model fixtures are synthetic and cannot measure model accuracy or latency; no user adoption or time saving measured. For the previous v2 12-program release, the real n8n 2.50.20 runtime was installed and imported the workflow successfully. With a model-response test double, four integration checks passed: manual CLI execution (three HTTP stages), local bridge→published webhook (three HTTP stages, successful result), no-candidate fellowship path (zero model calls) and invented program ID (scout rejected, subsequent stages not executed, no shortlist returned). An initial webhook attempt before n8n readiness returned HTTP 404; startup-aware retest passed. For v3.1, all four checks passed again on n8n 2.50.20 with simulated responses. The invalid ID stopped after one request. The bridge returned HTTP 503 with no shortlist. This fails safely but gives the user a generic error. The previous v3 browser preview confirmed 15 programs, three-result rehearsal, one-click shortlist transfer, manual status, source and checklist persistence across reload. The sanitized v2 evidence and v3.1 test results are downloadable from Workflow. No real inference or fixture timing is reported as model performance. Evaluation targets (not measured):
- 100% known eligibility-gate enforcement and official-source fidelity on at least 100 synthetic scenarios, plus adversarial malformed responses and unknown IDs; zero automated action outside permitted codes.
- At least 90% of top-three shortlists judged relevant by two human reviewers on 30 independently labelled test profiles; track no-shortlist, incorrect deferrals, and missing suitable candidates separately.
- At least 95% agreement that recommended next actions are feasible and correctly ordered; reviewers verify provider restrictions; zero false eligibility claims.
- p95 end-to-end local AI workflow <45 seconds on specified test hardware, measured across 30 trials; distinguish cold load, warm performance, model calls, runtime errors, and no-candidate skip; report failure rate and sample size. No paid inference costs.
- Compare model workflow against deterministic rehearsal on identical inputs blinded to mode; assess benefit before adding complexity. Measure time to a verified shortlist in a paired task against original catalog search, not merely time for AI model generation.

## 7. Guardrails and failure handling
Every award and source remains as in the reviewed catalog. Never infer availability from date alone, award pool as personal payout, or likely fit as admission. Gate only known constraints and label other requirements unconfirmed. Emergent Ventures listing explicitly restricts AI assistance to proofreading; all workflow actions remain research/checklist-only and include reading AI-use policy, no proposal text. Inputs are structured to avoid personal or sensitive data and prompt injection through free text. Invalid IDs, extra keys, unknown model identity, duplicate IDs, unsupported decisions/actions or malformed JSON fail closed. No external messages or submissions. Model ranks within candidate set only. On material error, stop local run, inspect stage trace, revise snapshot or validation, and repeat tests. No enterprise access controls or audited security assurances; private prototype only.

## 8. GTM and release criteria
Initial audience: Duke and other student founders and university entrepreneurship mentors. Recruit five consenting founders for exploratory sessions. Randomize order of catalog-only and workflow tasks; measure time to provider-confirmed shortlist, incorrect assumptions, relevance, and confidence. Target four of five willing to reuse with zero critical misrepresentations; small exploratory pilot, not market validation. Repeat the standard 4B graph on the target device, complete claim/decision review, verify current sources, resolve remaining agentic failures, compare to baseline, and approve sanitized case study before publishing or linking from abhilashankola.com. No pricing or commercial launch decision; $0 development experiment. PM owner maintains PRD, snapshot and release gates; user reviews and approves external publication.
