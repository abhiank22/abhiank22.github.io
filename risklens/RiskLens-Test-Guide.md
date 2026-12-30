# RiskLens v4.3 — real-model validation on your Mac

## Public edition · December 30, 2026

Search 37 notes linked to Federal Reserve and NIST publications. Review the evidence before drawing a conclusion. The general wording “How should a bank review a vendor model?” demonstrates the public research flow.

Search and matching run in the browser. Optional web checks send only a source ID. Optional model selection runs on your device. No sign-in or key is required. Developer test results describe fixed prompts. Independent user outcomes have not yet been measured. Earlier release decisions below are dated engineering records.

## Verify the public version

Open the web app, try a suggested question, and compare the answer with its linked original. Check the saved results on the documentation page for the expected sources and known misses. The public edition excludes private provider tests.

## Web source checks · December 27, 2026

Chat checks up to three approved public pages per relevant question. Turn off **Check web sources** to use the saved library alone. Only source identifiers go to the lookup endpoint. The browser ranks the retrieved text against the question and displays matching excerpts, timestamps and original links. A retrieval timestamp records when the server read the page. It does not establish the publication date or verify the answer. Web excerpts stay separate from model input and saved records.

The lookup uses a fixed HTTPS source list, a five-minute cache per running server instance, a size limit of 1.5 MB per page and an eight-second timeout. Redirects stay on the original host or its www variant. Failed reads retain a manual source link. Pages requiring JavaScript or blocking automated requests may have no usable text. This version does not crawl the open internet or automatically rewrite the library.

Try **Check the latest OCC model risk guidance** with All sources selected. SEC and OCC results are source excerpts. The original 37 research summaries remain the basis for local AI drafting. Retrieval evaluations cover the saved library separately.


Research and Sources are the main views. Open `#brief`, `#eval` or `#architecture` directly for portfolio materials. Continue in chat carries the search question and source filter into a new conversation.

## Local model pilot · 4.3 · December 26, 2026

The existing chat still runs without downloading a model. Choose **On-device AI** inside chat to use [Qwen3 0.6B](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/blob/main/Qwen3-0.6B-Q4_K_M.gguf). Download the 397 MB model on demand or choose the same file from disk. Loading requires a capable computer with free memory. The app verifies the expected file digest before inference. Use the Qwen3 button under a supported response, then unload the model when finished. Reloading clears it from this tab. The selected file is processed locally.

**Observed results** — 8 of 8 CPU calls returned a permitted selection. Two additional prompts skipped the model. Median call time was 3.60 seconds, excluding model startup and download. See Qwen-trial.json for individual prompts, selected IDs and measured times. These developer checks do not establish answer accuracy or usefulness.

In an initial CPU experiment the draft validator accepted six of eight unrestricted writing attempts. One accepted answer repeated information. The compact model now chooses a passage ID. The client pairs that passage with an authored review question and source link. It rejects fabricated IDs. A private fact request and an approval request both stopped before inference.

**Retrieval** — v4.2 found 8 of 10 expected sources on the earlier 20 prompts and refused 10 of 10 unsupported requests. v4.3 added coverage for single-demo generalization and upstream disruption. On the same prompts it retrieved 10 of 10 and refused 10 of 10. On an additional 16 developer-written prompts it retrieved 10 of 10 and refused 6 of 6. The small sets share topics. These results measure retrieval only.

A separate Chrome preview test exercised real inference with the same verified weights served locally using [wllama 4.1.0](https://github.com/ngxson/wllama). The hosted off-site transfer, other devices, Chrome native drafting and Ollama 4B have not been verified. No paid inference provider is connected. Historical evidence follows.


## Try Chat in the web app

Choose Chat and ask how a bank should review a vendor model. Ask for a review question, check the linked PDF and then request release approval. A refusal should remove the prior topic. Open Evaluations to compare new questions with the known retest. If Chrome offers on-device drafting, check every sentence against the original page. The optional Ollama tests below are separate.
The hosted research app runs without a model. This guide tests an actual on-device generative model without paid inference or connecting private data.

## One-time setup
1. Download `risklens-local-kit.zip` from the Product Brief page and unzip it.
2. Install Node.js if absent (Node 24 was used for development): https://nodejs.org/
3. Install Ollama from its official Mac download: https://ollama.com/download/mac (platform requirements: https://docs.ollama.com/macos). Open it. In Terminal run:
   ```
   ollama pull qwen3:4b
   ```
   The listed model blob is approximately 2.5 GB; runtime storage and memory requirements are additional. Model page: https://ollama.com/library/qwen3:4b . Avoid downloading on a metered connection.

## Quick validation (six synthetic questions)
Open Terminal. Type `cd ` (including the space), drag the extracted **risklens-local** folder into Terminal and press Return. Then run:
```
node local-eval.mjs --quick
```
Three answerable questions, three unsupported requests. The script checks Ollama, captures generated or withheld responses, and writes `risklens-generation-<timestamp>.json` in that folder. Runtime errors and refusals remain visible. Send this JSON file to the portfolio review chat after checking it contains only the synthetic questions.

If the quick run works, run `node local-eval.mjs --full` for 60 cases. The full suite may take considerably longer; the actual speed depends on your Mac. These are known development cases, not an unseen test. A later independent reviewer will label new cases.

## Try the interactive local app
From the same folder run:
```
node local-server.mjs
```
Open http://127.0.0.1:8787 in your browser. Ask "Does SR 26-2 cover generative AI?" and select "Draft with local Qwen3." Check the linked original PDF, then optionally export a claim review. Stop the server with Control+C.

## Scoring protocol (reviewer)
For generated claims, compare each against its cited original PDF; edit the exported JSON review values to `supported`, `unsupported` or `uncertain`. Set each generated row's `reviewerOutcome` to `adequate`, `inadequate` or `uncertain` (did the answer actually address the question?), and `criticalScope` to `none` or `critical` (critical scope reversal or equivalent high-risk factual error). Keep raw results intact, distinguish reviewer amendments, and do not silently drop canceled/error cases. Score:
```
node score-eval.mjs reviewed-report.json
```
No claim-quality metric is released until the respective human labels are complete. Report answer coverage, model abstentions, schema/content rejections, retrieval refusals, runtime errors and unsupported-request drafts separately. The tool calculates accepted-draft claim support and uncertainty; neither metric covers rejected drafts. Decode timing excludes prompt/load duration; end-to-end measures model availability checks and calls. Do not claim a quick smoke test represents production latency. No actual inference ran in the development environment.

Common issues: if the model is not installed, repeat the pull command; if the service is not reachable, open Ollama; if Node is missing, install it from the official source. If your Mac cannot run the model, keep evidence-only mode and report the device limitation. Do not enter internal company information.
