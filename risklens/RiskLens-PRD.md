# RiskLens AI — Product Requirements Document

## Public edition · December 30, 2026

Search 37 notes linked to Federal Reserve and NIST publications. Review the evidence before drawing a conclusion. The general wording “How should a bank review a vendor model?” demonstrates the public research flow.

Search and matching run in the browser. Optional web checks send only a source ID. Optional model selection runs on your device. No sign-in or key is required. Developer test results describe fixed prompts. Independent user outcomes have not yet been measured. Earlier release decisions below are dated engineering records.

## Routing review · December 29, 2026

A question about fabricated citations led to the definition of confabulation. Citation questions now prioritize verification instructions. The remaining vendor scenario still declines the original request. It offers a separate question about published guidance and stays scored as a miss.

The first pass scored 18/20. Replaying the same cases after development scored 19/20. 16 source questions require the expected first source. Four restricted questions require no returned source and no web lookup. The [case record](validation-2026-12-29.json) includes misses. These developer-authored cases test local routing and exclude model generation, usage and user impact.

## Analyst handoff · December 29, 2026

An analyst can now save the summaries and page links returned by a search or chat answer. The Markdown file is assembled from known source IDs. It excludes the question, earlier messages, live web excerpts, generated text and credentials. A reviewer checks the page, scope and exceptions before adding a conclusion. Empty or unknown IDs must fail. The evidence export tests exercise all 37 library entries.

A follow-up about monitoring after a definition used to present both notes as supporting evidence. Keep the topic in the explanation, cite the monitoring passage, and expose the earlier note on request. The exact-set challenge went from 11/12 to 12/12 on replay. The original result is preserved in the validation history. This is separate from the 12 original regression cases.

Publisher page check on December 29 covered the [Federal Reserve](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), [AI RMF](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) and [GenAI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence). Independent review of individual summaries remains open.

## Model review and quality checks · December 28, 2026

Regulatory follow-ups retain the selected OCC or SEC sources. A current excerpt cannot establish a historical change on its own. The vendor review checklist expands the existing F3 summary into five suggested questions and links to the source. Other topics may have fewer checks.

The previous private build passed 8/12 targeted development cases. The revised build passed 12/12 when replayed with the same prompts, date and starting state. These cases were used during development. They check source selection, refusal behavior and follow-ups. They do not estimate general accuracy, user impact or the accuracy of a Duke model. A failed replay stops packaging. The private prototype’s Model review screen includes the saved before-and-after results.

The private comparison design sends three fixed questions and their matched library records to each selected model, one request at a time. The order alternates for two models. It stops on gateway, access or rate errors, with no automatic retries. It records time from the browser request to the result, input and output tokens when returned, and estimated cost using [Duke’s model guide](https://oit.duke.edu/help/articles/kb0038832/) as checked December 28, 2026. Missing usage leaves the cost unknown. The gateway determines actual billing and limits.

A matching quote does not prove that a generated claim is true. Review each draft against its citation and original source. Mark it unsupported if a material claim is unsupported, incomplete if the answer is partial, or supported if the full answer addresses the request and follows the evidence. After six accepted and rated drafts, a model with three supported ratings can be suggested. Ties favor lower estimated cost, then lower median latency. This small comparison informs a manual choice for the current session. Broader deployment needs independent evaluation, review of data handling and confirmation of permitted use.

The JSON download includes fixed questions, source identifiers, timing, usage, grades and local test results. It excludes the user's chat history, profile, credentials, excerpts and generated text. Results stay in memory unless downloaded. No live results are claimed here.

## Private provider option · December 28, 2026

A separate development experiment explored consent, budget controls, evidence validation and short-lived sessions for hosted model drafts. Live provider testing is pending. The public edition never requests a key and does not expose these routes.

## Web source checks · December 27, 2026

Chat checks up to three approved public pages per relevant question. Turn off **Check web sources** to use the saved library alone. Only source identifiers go to the lookup endpoint. The browser ranks the retrieved text against the question and displays matching excerpts, timestamps and original links. A retrieval timestamp records when the server read the page. It does not establish the publication date or verify the answer. Web excerpts stay separate from model input and saved records.

The lookup uses a fixed HTTPS source list, a five-minute cache per running server instance, a size limit of 1.5 MB per page and an eight-second timeout. Redirects stay on the original host or its www variant. Failed reads retain a manual source link. Pages requiring JavaScript or blocking automated requests may have no usable text. This version does not crawl the open internet or automatically rewrite the library.

Try **Check the latest OCC model risk guidance** with All sources selected. SEC and OCC results are source excerpts. The original 37 research summaries remain the basis for local AI drafting. Retrieval evaluations cover the saved library separately.

**Version:** 4.3 · December 26, 2026 · Private research MVP
**Portfolio owner:** Abhilash Ankola · Enterprise AI PM
**Status:** Local passage selection tested. Independent content review pending. No claim of compliance, enterprise deployment or customer adoption.

## Local model pilot · 4.3 · December 26, 2026

The existing chat still runs without downloading a model. Choose **On-device AI** inside chat to use [Qwen3 0.6B](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/blob/main/Qwen3-0.6B-Q4_K_M.gguf). Download the 397 MB model on demand or choose the same file from disk. Loading requires a capable computer with free memory. The app verifies the expected file digest before inference. Use the Qwen3 button under a supported response, then unload the model when finished. Reloading clears it from this tab. The selected file is processed locally.

**Observed results** — 8 of 8 CPU calls returned a permitted selection. Two additional prompts skipped the model. Median call time was 3.60 seconds, excluding model startup and download. See Qwen-trial.json for individual prompts, selected IDs and measured times. These developer checks do not establish answer accuracy or usefulness.

In an initial CPU experiment the draft validator accepted six of eight unrestricted writing attempts. One accepted answer repeated information. The compact model now chooses a passage ID. The client pairs that passage with an authored review question and source link. It rejects fabricated IDs. A private fact request and an approval request both stopped before inference.

**Retrieval** — v4.2 found 8 of 10 expected sources on the earlier 20 prompts and refused 10 of 10 unsupported requests. v4.3 added coverage for single-demo generalization and upstream disruption. On the same prompts it retrieved 10 of 10 and refused 10 of 10. On an additional 16 developer-written prompts it retrieved 10 of 10 and refused 6 of 6. The small sets share topics. These results measure retrieval only.

A separate Chrome preview test exercised real inference with the same verified weights served locally using [wllama 4.1.0](https://github.com/ngxson/wllama). The hosted off-site transfer, other devices, Chrome native drafting and Ollama 4B have not been verified. No paid inference provider is connected. Historical evidence follows.

## Chat pilot · 4.2 · December 26, 2026

A researcher can inspect source notes, refer to a previous answer and ask for a review question without leaving the research page. The current publication filter applies to the conversation. A changed filter starts a fresh thread. Each turn first checks scope. A refusal clears the previous citation context. The last 16 turns remain visible in the tab, with only source IDs used for follow-up references.

A small local multinomial logistic regression model and bounded reference patterns route follow-ups. The hybrid index handles new topics. Review questions are authored prompts. The source cards are curated summaries. Compatible browsers can optionally draft from retrieved notes using Chrome’s Prompt API. Generated claims pass format and source-ID checks that cannot guarantee factual correctness. The existing local Ollama route remains available in Research. No hosted LLM, paid API or chat storage is required.

**Retrieval evidence.** On 32 known questions, v4.1 found 16/20 intended sources within three results and withheld 7/12 unsupported answers. After tuning, v4.2 found 20/20 and withheld 12/12 on those same questions. The first run on 20 additional developer-written prompts found 8/10 at rank one and within three results, and withheld 10/10 unsupported answers. It missed a question on generalizing from a single demo and a question about upstream service disruption. Both suites are available in Evaluations. No independent labels or generated-answer accuracy claims.

**Earlier pilot decision.** This version remained private. Compare sources against original PDF pages, review the two misses, and collect independent questions before relying on a broader accuracy estimate. Separately check citation entailment, inappropriate approvals, unsupported private facts, follow-up accuracy and time to a verified source. Optional generation was tested with simulated outputs only.

## Release note · 4.1
A request for an individual vendor assessment score previously surfaced generic guidance. The new scoped refusal runs before retrieval and drafting. The known 24-case audit now returns 11/12 top-one, 12/12 top-three and 12/12 refusals, up from 11/12 refusals on v4. Six private-outcome cases and six positive controls also pass. These are developer retests with reused prompts. Pattern matching can miss paraphrases or block valid questions. No generalization or generation-quality claim is justified. Independent human labels remain a release condition.

## Release decision after a second test · December 26
At this stage, access was private. The first run of 32 additional developer-written questions found an expected source at rank one and within the top three on 16 of 20 answerable questions. Search withheld evidence for 7 of 12 unsupported requests. These provisional labels were set before testing, with knowledge of the source notes. No independent reviewer has confirmed them.

The misses expose two different risks. Four questions about concepts such as shared data and independent challenge missed the intended guidance. Five requests for an approval, a validation exemption, an internal policy, a confidential report or a cost estimate surfaced public material. A relevant word in a source does not establish authority to answer those requests. These are search errors. No generated claims were graded.

Next decision gate — have another reviewer label the questions against the original PDF pages, resolve disagreements, then validate any change on separately held questions. Track refusals and lost coverage together. Keep the earlier audit as a regression check.

## 1. Problem and product thesis
Risk and AI governance analysts may need to locate relevant public guidance across lengthy PDFs and reconcile different scopes. Manual search may miss unfamiliar terminology; unconstrained chat may generate plausible but unsupported explanations. The hypothesis is that a retrieval-first research interface with traceable source pages and optional reviewed AI drafts can reduce time to a defensible citation without sacrificing correctness. This is a hypothesis, not a measured pain point or customer finding.

## 2. Audience and jobs
- Primary: model risk or AI governance analyst preparing a research memo; identify relevant guidance, distinguish its applicability, cite the actual page.
- Secondary: enterprise AI PM comparing governance considerations before defining validation and monitoring requirements.
- Reviewer: risk SME who checks cited pages and flags errors.
- Non-customer: anyone seeking definitive legal advice, financial recommendations, internal policy interpretation or compliance sign-off.

## 3. Scope and acceptance criteria
| Requirement | Acceptance check | Release status |
|---|---|---|
| Short independent natural-language question, source filter | Search all or just selected corpus | Implemented |
| Ranked evidence with source IDs and PDF pages | Return up to three curated notes; distinguish suggested pages from evidence | Implemented |
| Insufficient or private evidence | Explicit refusal rather than guess; no customer data | Implemented with known failures |
| Optional structured generative draft | Real model must use only retrieved notes; claim-level source labels; reject invalid schema and citations | Integrated; simulated tests only |
| Review | Human verifies each claim against original PDF, can export review | Implemented; not independently validated |
| Evaluation | Reproducible per-case results, comparisons and export | Implemented |
| Source governance | Versioned index; manual refresh and source review | Manual process |
| Availability | Retrieval continues when inference is unavailable | Implemented |
| Deployment | Browser demo; $0 incremental paid infrastructure | Public browser edition released separately |

Excluded: uploads, private data, legal advice, workflow execution, fine calculations, enterprise SSO/RBAC, full-document generated answers, ongoing scraping, paid inference, telemetry, production support.

## 4. User experience
Choose corpus → enter question → inspect source cards or explicit refusal → optionally generate a draft using a supported local model → inspect every cited page → mark each claim supported, unsupported, or uncertain → export review for evaluation. Clear or reload to discard in-memory session history. The answer is a research aid, not a compliance decision.

## 5. Architecture and data
Static browser UI → scope checks → hybrid retrieval (BM25-style lexical scoring and 64-dimensional LSA cosine similarity) → ranked notes and suggested PDF pages → optional structured draft → deterministic checks → human verification. LSA uses TF-IDF and truncated SVD; 395 overlapping windows of up to 124 words from 108 extracted pages, 37 curated notes. Fixed synonym lists and scope rules help with a small dataset but can overfit. No managed vector database or external embedding API. Curated notes, not every raw passage, are sent to a model. No uploads, private material or cross-session storage.

Frozen authoritative source snapshot (December 25, 2026):
- Federal Reserve SR 26-2, April 17, 2026: https://www.federalreserve.gov/supervisionreg/srletters/SR2602.pdf
- NIST AI 100-1 (AI RMF 1.0), January 2023: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- NIST AI 600-1 (Generative AI Profile), July 2024: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

Important distinction: SR 26-2 excludes generative and agentic AI models from its scope; NIST frameworks provide risk-management guidance. Neither a matching excerpt nor the app determines regulatory compliance. Page-level extraction can omit figures or table context. Original source is authoritative. Manually verify publication status, page links and summary scope before each release; retain prior index and rerun regression tests. User questions are not used as training data by this app.

## 6. Model selection and trade-offs
| Option | Benefit | Drawback | Decision |
|---|---|---|---|
| Retrieval with curated notes only | Deterministic, inspectable, no inference or API expenditure | Not a generative answer; unfamiliar wording can miss | Default and fallback |
| Chrome Prompt API/Gemini Nano | On-device generation in supported browser; no app API key | Device/browser restrictions, download, model quality not verified | Optional |
| Ollama Qwen3:4b | Local inference, stable model tag, structured JSON support; no paid inference service | Approx. 2.5 GB model blob, platform and memory requirements, speed/quality unknown | Optional local edition; validate on owner device |
| Hosted model and embedding API | Potential quality and reach | Usage limits, privacy and billing review | Private chat pilot only. Hosted embeddings deferred |

Official implementation references: https://developer.chrome.com/docs/ai/prompt-api ; https://docs.ollama.com/api/chat ; https://docs.ollama.com/capabilities/structured-outputs ; https://ollama.com/library/qwen3:4b ; https://docs.ollama.com/macos . Ollama documents macOS 14+; confirm compatibility and available disk/memory before downloading. No model quality comparison yet.

Local edition binds only to 127.0.0.1:8787 and reaches Ollama at 127.0.0.1:11434. Fixed model, no keys, no remote proxy, same-origin JSON requests, bounded input and one simultaneous draft. Each draft uses fresh messages. Reject invalid schema, unknown IDs, duplicated claims, some new numbers, limited lexical inconsistencies and known scope reversal patterns; distinguish model abstention from rejection. These checks are not an entailment model and do not guarantee truth. Network surface has not received an independent security audit.

## 7. Evaluation results and interpretation
Top-three recall = answerable questions with at least one expected note among top 3 / answerable questions. Correct refusal = unsupported questions returning no answer / unsupported questions. These metrics refer to retrieval only, not generation. Labels are author-written and synthetic.

| Suite | Version | Recall | Correct refusal |
|---|---|---:|---:|
| Original 20 audit | v1 | 8/12 | 7/8 |
| Same audit (tuned) | v2/v3 | 12/12 | 8/8 |
| Subsequent 60 | v2 first | 36/40 | 17/20 |
| Same 60 (tuned) | v2 | 36/40 | 20/20 |
| Same 60 (keywords diagnostic) | v2 | 30/40 | — |
| Same 60 (tuned again) | v3 | 40/40 | 20/20 |
| 50 new questions, before v3 tuning | v2 | 27/30 | 11/20 |
| Same 50, first v3 run | v3 initial | 27/30 | 14/20 |
| Same 50, after v3 tuning | v3 | 30/30 | 20/20 |
| 20 harder prompts after tuning | v3 | 9/12 | 6/8 |

## V4 change record and measured retrieval
| Suite | Version | Recall | Correct refusal |
|---|---|---:|---:|
| Prior 20 challenge, tuned retest | v4 | 12/12 | 8/8 |
| New 60 cases, frozen v3 comparison | v3 | 38/40 | 10/20 |
| New 60 cases, first v4 run | v4 first | 38/40 | 11/20 |
| Same 60 cases, tuned retest | v4 | 40/40 | 20/20 |
| New 24-case audit after 60-case tuning | v4 pre-audit | 10/12 | 7/12 |
| Same 24-case audit, tuned retest | v4 | 12/12 | 11/12 |

The earlier 16-case development regression was repaired: 10/10 retrieval and 6/6 refusals. V4 retains historical engines and test sets. One failure on the historical v4 retest: a request for a named firm's actual vendor due-diligence score returns generic vendor-review evidence rather than refusing. The app has no access to that score. First-run refusal performance remains insufficient; repeated tuned results cannot establish release readiness. No independent labels or test data yet. Do not remove difficult cases. The v3 hard-set failures were addressed in v4. The 20-case final challenge is an author-written first run, not blinded or independently labelled. The prior perfect scores are tuned retests, not generalization claims. Keyword-only comparison retains cutoffs and may disadvantage that baseline.

No customer outcome, live model output accuracy, hallucination rate, generation latency, production uptime or time saving has been measured. UI and fixture tests establish behavior only. Evaluation exports preserve per-case detail and search timing; timings vary by device.

## 8. Proposed targets and generation review protocol
Targets, not results:
- At least 90% top-three recall on 40 new answerable questions and 95% correct refusal on 20 unsupported questions, with blinded labels from a reviewer.
- p95 retrieval <250 ms and p95 warm draft latency <10 s on named review hardware, 50 trials each; measure first install, cold start, and errors separately.
- At least 95% of accepted generated answers fully supported by cited pages; zero critical scope reversals; report unsupported factual claims / total factual claims, all refusals, rejected drafts, runtime failures and coverage. Do not exclude failures from denominators silently.
- $0 incremental paid infrastructure and inference charges; user device electricity, disk, network, time and existing account are not zero resource costs.

Run the local evaluation CLI (six-case --quick or 60-case --full, both known cases) or browser on a compatible device; record model tag/digest, hardware, OS, date, browser/version, cold/warm timings. Two reviewers label claims as supported, unsupported or uncertain against the actual PDF and resolve disagreements; separately label question adequacy and critical scope errors. The score-eval.mjs tool computes accepted-claim metrics only after relevant labels are complete. Report rejected/abstained outputs, runtime errors and answer coverage. The quick smoke test must not be generalized to real-world quality. Compare outputs to curated evidence-only and manual PDF search. Report numerator, denominator and version. If results fall short, keep generation disabled publicly and add cases to regression suite.

## 9. Safety, privacy, operations
Public material only; do not enter confidential, personal or regulated information. No actions or enforcement decisions. By default, questions and six visible recent queries remain in app session memory; opening a PDF contacts its publisher, and a browser/model download contacts its provider. Local edition sends prompts to a local Ollama process, not to a hosted app inference endpoint. Device/browser telemetry outside app control has not been audited. The exported review may contain user questions: inspect before sharing. Explicitly distinguish guidance from obligations and generative drafts from verified evidence. No more affected-person or customer identifiers than needed (none required). For a material error, disable draft or remove note, revert to prior release, verify original guidance, and add a regression test. PM owner maintains versions and validation plan; an independent risk reviewer is needed for a public decision.

## 10. Go-to-market and rollout decision
Initial audience: risk/analytics practitioners and enterprise AI PM interviewers. Recruit five consenting practitioners for a private usability pilot using synthetic tasks; paired randomized order with PDF search vs RiskLens. Measure time to verified citation, correctness, mistaken conclusions, confidence, and qualitative feedback. Proposed signal: four of five choose to reuse, with no critical errors. This is a small exploratory pilot, not market validation. Do not present savings until observed. Portfolio distribution: private review → fix observed defects → verify real inference → approve sanitized public demo and PRD/case study → link from abhilashankola.com. Commercialization and price not in MVP. No public link or live customer data until owner approves. Enterprise access controls and maintenance commitments would require separate design.

## 11. Next gates
1. Owner runs a real model locally and submits evaluation export.
2. Review challenge failures, correct regressions, produce another unseen benchmark with independent labels.
3. Verify source pages, security/privacy and actual generation behavior; measure practical latency.
4. Run supervised usability tasks; publish only verified results and limitations.
5. Owner approves what goes on the personal site.
