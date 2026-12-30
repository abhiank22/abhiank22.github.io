# SeedScout v3.3 — run the local three-role workflow

## Public edition · December 30, 2026

Compare 15 student funding programs, save a shortlist and track next steps. The web app uses matching rules. The three-agent n8n workflow runs separately in the local kit.

Search and matching run in the browser. Optional web checks send only a source ID. Optional model selection runs on your device. No sign-in or key is required. Developer test results describe fixed prompts. Independent user outcomes have not yet been measured. Earlier release decisions below are dated engineering records.

## Local model trial · December 29, 2026

The kit includes workflow/compact-guide.md for the tested one-program Qwen3 0.6B experiment. The standard download targets Ollama 4B and needs its own verification. The graph stops before review if no candidate is selected and before planning if the reviewer defers all selections. See workflow-trial.json for observed failures and retests.

## Verify the public version

Open the web app, try a suggested question, and compare the answer with its linked original. Check the saved results on the documentation page for the expected sources and known misses. The public edition excludes private provider tests.

## Web source checks · December 27, 2026

Chat checks up to three approved public pages per relevant question. Turn off **Check web sources** to use the saved library alone. Only source identifiers go to the lookup endpoint. The browser ranks the retrieved text against the question and displays matching excerpts, timestamps and original links. A retrieval timestamp records when the server read the page. It does not establish the publication date or verify the answer. Web excerpts stay separate from model input and saved records.

The lookup uses a fixed HTTPS source list, a five-minute cache per running server instance, a size limit of 1.5 MB per page and an eight-second timeout. Redirects stay on the original host or its www variant. Failed reads retain a manual source link. Pages requiring JavaScript or blocking automated requests may have no usable text. This version does not crawl the open internet or automatically rewrite the library.

Try **Find new funding beyond the catalog** or **When is the Duke Startup Showcase deadline?**. A single explicit date next to a recognized deadline phrase can flag a possible difference. Multiple deadlines, time zones and dates without a year still need human review. The application plan keeps its saved dates.


The customer interface uses **Shortlist → Find matches** for profile-based ranking. Open `project.html` directly for the local kit and evaluation evidence. The three-agent option remains in the local edition.

## Local model pilot · 3.3 · December 26, 2026

The existing chat still runs without downloading a model. Choose **On-device AI** inside chat to use [Qwen3 0.6B](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/blob/main/Qwen3-0.6B-Q4_K_M.gguf). Download the 397 MB model on demand or choose the same file from disk. Loading requires a capable computer with free memory. The app verifies the expected file digest before inference. Use the Qwen3 button under a supported response, then unload the model when finished. Reloading clears it from this tab. The selected file is processed locally.

**Observed results** — 6 of 6 CPU calls returned a permitted selection. Two additional prompts skipped the model. Median call time was 4.38 seconds, excluding model startup and download. See Qwen-trial.json for individual prompts, selected IDs and measured times. These developer checks do not establish answer accuracy or usefulness.

The compact model selects one allowed candidate ID and one verification action. The app uses the provider record to render the next step. The app withheld the model for a restricted program and a visa question. Timing and eligibility still require verification with the provider. The 15-program snapshot and the separate local n8n graph are unchanged. This trial covers chat only.

A separate Chrome preview test exercised real inference with the same verified weights served locally using [wllama 4.1.0](https://github.com/ngxson/wllama). The hosted off-site transfer, other devices, Chrome native drafting and Ollama 4B have not been verified. No paid inference provider is connected. Historical evidence follows.


## Try Ask Scout in the web app

Choose Ask Scout and compare Co-Lab and Pioneer. Ask “What if we are two students?” The assessment should change for Pioneer, with the award still paid to the institution. Verify the date warning for Co-Lab. Save only if desired, then start a new chat. The permanent profile should be unchanged. On a supported browser, try the optional AI next-step button and check the result against the provider. The model may need downloading. The workflow below is a separate test.

The public site is a deterministic rehearsal and funding finder. To run real model calls, use the local kit with n8n Community Edition and Ollama. No paid service or API key is needed. Do not expose the local servers to the internet. Follow the official docs: https://docs.n8n.io/hosting/installation/npm/ and https://docs.n8n.io/workflows/export-import/ .

## 1. Set up
- Download and extract `seedscout-agent-kit.zip`. In Terminal, type `cd `, drag the extracted seedscout-agent-kit folder into Terminal and press Return.
- Use Node.js 24 (https://nodejs.org/) and open Ollama (https://ollama.com/download/mac). If RiskLens's local model was already downloaded, reuse it; otherwise run `ollama pull qwen3:4b`.
- Start the local n8n version used for the v3.1 integration checks. Those checks used simulated model replies. The npm install may take time and disk space. From Terminal:
```
N8N_LISTEN_ADDRESS=127.0.0.1 N8N_HOST=127.0.0.1 N8N_PORT=5678 N8N_DIAGNOSTICS_ENABLED=false N8N_VERSION_NOTIFICATIONS_ENABLED=false N8N_TEMPLATES_ENABLED=false npx --yes n8n@2.50.20
```
Open http://127.0.0.1:5678 and complete local owner setup if prompted. Do not sign up for n8n Cloud or buy a license. No browser extension or account integration required.

## 2. Import workflow
In the n8n editor create a workflow, open the workflow menu and choose Import from File. Select `web/SeedScout-n8n-workflow.json` in the extracted folder. Inspect the three HTTP Request model nodes and validators. Save. Run the **Manual test** trigger first; it uses a sample Duke graduate solo founder/idea-stage profile. The final node should show review-required or no-shortlist, with three stage traces. Model errors halt the workflow; check which node failed. Publish/activate the local workflow only when ready to test the local UI.

## 3. Run with your chosen profile
Open another Terminal in the kit folder. Run `node local-server.mjs` and go to http://127.0.0.1:8790 . Choose Shortlist, edit the profile, choose a funding preference and click **Run local AI agents**. If n8n is not published, unreachable or the model is missing, the UI reports an error rather than using a simulated answer. The hosted rehearsal is separate. Try three scenarios:
- Default Duke graduate solo founder, idea stage: no two-person-required program in shortlist.
- Other US university, two students, prototype, Grant: Duke-only programs excluded from recommendation.
- Fellowship: if no current candidate, model is skipped and no shortlist returned.

Use Save shortlist to plan to track verification and manually set application status. Export CSV provides a portable plan. Use Export results, inspect the JSON for only synthetic profile fields, and inspect the result locally. Human verify source links, eligibility, action relevance and no unsupported facts. Note model/tag, device, end-to-end latency (measure clock), cold/warm state, failure reason, and which decisions were useful. Do not count a successful output as correct without a review. Stop both local servers with Ctrl+C when done. n8n may store local execution logs; inspect/delete them using n8n if desired.

## 4. Reproduce deterministic tests
`node --test` runs the tests in the local kit. `node workflow/build.mjs` regenerates n8n JSON from code and catalog after edits. The hosted evaluation covers deterministic checks and local n8n tests with simulated replies on v3.1 and v2. Real model quality remains unmeasured. If an older SeedScout workflow uses the same path, deactivate it before activating the v3.1 import; stale snapshots are rejected. Model fixture duration is fabricated by the test double and deliberately excluded from product metrics.
