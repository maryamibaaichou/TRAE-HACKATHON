# Content and workshop integration — 28 November 2026

The final release integrates the supplied `timebridge-content` pack and Maryam's workshop commit `53b3eaf7f726610a6e368ca0469f4ececf57e418`. The existing AI engine, provider contracts, memory and shared types remain in place. No dependencies were added.

## What is accessible

- Six bilingual scenario openers in persona profiles and Connect; the scripted engine follows all scenario steps using request history, with next-step chips. Unrelated turns and resets do not advance a script.
- Eighteen supplied humorous interactions, plus a specific Ada/A-Jin comparison of looms and stored-program computers. Matching accepts either input language and returns the selected UI language. Short Latin keywords cannot match inside unrelated words.
- Twelve new social posts with cross-century comments, ahead of the existing eighteen distinct posts. Post ids are unique. Existing overlapping fact cards use the reviewed content while retaining compatible legacy ids.
- Ten expandable discoveries with a question, a practical classroom activity and their supporting fact cards.
- The supplied registry actually contains **71** entries, rather than the advertised 60. Cards expose text/object evidence, modern research or debated tradition, bibliographic references and supplied links. Source-language book titles remain in their original language.
- Six voice prompts strengthen character habits without requiring fabricated memories, statistics or quotations.
- Maryam's four choice workshops produce an artefact without requiring typing. Ada has an 18 × 12 lozenge target; A-Jin has a cloud/cinnabar commission. Existing mobile loom containment is preserved. Choices and optional drafts survive persona and screen navigation. Optional critique validates its response and has a ten-second deadline.

Maryam's commit was applied selectively because her branch predates final integration fixes; no older shell, chat or AI implementation replaced the release. The obsolete typing-first TextStudio is removed; optional writing remains in the new workshop.

## Historical review

Text evidence means that a text reports something, not that the episode is independently confirmed. Dialogue and reconstructed workshop scenes remain fictional. This review corrected high-risk claims and compared selected references online; it is **not an independent authentication of every reference or every linked page** in the author's registry.

- Confucius's alleged height is a later tradition, not a measured fact. The dried-meat reading of *shuxiu* is explicitly disputed, including in the money discovery and group dialogue.
- Unequal numbers of surviving Du Fu/Li Bai poems cannot measure friendship. Requests for saplings do not prove all gifts were delivered. Du Fu was not literally unread or first discovered by Yuan Zhen.
- The metre's original meridian definition is distinguished from its modern definition; the Lyceum is a school, not the name of a Greek teacher.
- The Civil Code's equality had substantial limits, particularly for married women. The Louisiana transaction transferred French claims without Indigenous consent.
- A Han loom is not a stored-program computer. Comparison is not proof of direct transmission. Punched cards and instructions held in computer memory are distinguished. The canut uprisings are not reduced to opposition to machines.
- Lovelace's Bernoulli table is a proposed computation for an unbuilt engine. Authorship and the label “first programmer” are qualified. Unsupported page references and the Sci-Hub link were removed from the relevant entries.
- Talas/papermaking and satin/Zayton accounts are labelled as debated, rather than turning a memorable origin story into certainty. The travel workshop explicitly offers an imagined route rather than a replay of Ibn Battuta's chronology.

Selected checkable references used in review:

- [Lovelace's Notes A–G, primary text](https://en.wikisource.org/wiki/Scientific_Memoirs/3/Sketch_of_the_Analytical_Engine_invented_by_Charles_Babbage,_Esq./Notes_by_the_Translator).
- [Oxford History of Science Museum: the unbuilt Analytical Engine](https://hsm.ox.ac.uk/node/2750441).
- [China National Silk Museum: reconstruction of the Laoguanshan loom models](https://www.chinasilkmuseum.com/ngcxg/info_11.aspx?itemid=28182).
- [U.S. National Archives: Louisiana treaty and financial conventions](https://www.archives.gov/milestone-documents/louisiana-purchase-treaty).
- [U.S. Census Bureau: the 1890 tabulating system](https://www.census.gov/programs-surveys/decennial-census/decade/1890/about-1890.html).
- [BIPM: history of the metre](https://www.bipm.org/en/history-si/metre).
- [Etymonline: competing satin etymologies](https://www.etymonline.com/word/satin).

## Verification

The author's reported 54/54 result was not adopted as a local test result. The supplied test file runs as nine Vitest tests here.

The combined working release passed **120 Vitest tests plus 10 Node tests: 130 total**, including the concurrently supplied P0 request-lifecycle suite. Typecheck, lint and `git diff --check` pass. The production build passes with `npm run build -- --webpack`. Standard Turbopack compilation was blocked by this execution environment's local-port restriction; the build script and dependencies were not changed to conceal that restriction.

Real in-app-browser checks, without mocked model requests:

- New posts, ten discoveries, source links and evidence labels display in Chinese and English.
- Confucius, Napoleon, Du Fu and Ibn Battuta workshops complete. Du Fu yields four lines labelled as pastiche. A completed Confucius workshop and optional draft survive a switch to another persona.
- Ada's target and A-Jin's commission both reach their success states. Ada/A-Jin share the existing cloth controls.
- A new Confucius opener returned a live English reply and a curated source card. A group request failed live speaker-format validation and rendered the explicitly labelled scripted fallback with separate speaker bubbles. Live availability is not guaranteed; no fallback was counted as a live success.
- Discover and Connect show no horizontal page overflow at 390 × 844 and 1440 × 900. The updated weaving screen also has no page overflow at 390 × 844. No browser console errors were observed.

A final browser retest confirmed that the focused Ada/A-Jin fallback answers the exact loom/computer question with three correctly attributed bubbles and the relevant curated reference. Optional writing also completed with a labelled demo critique, three criteria and an enabled submit button afterwards. Neither scripted result was counted as live inference.

The final focused fallback regression covers Ada/A-Jin speaker attribution, the distinction between external cards and instructions in memory, and the existing fictional-persona guard. The group prompt also removes the shared direct-message prohibition on speaker prefixes, which contradicted the group contract. All six scenario paths are exercised in both languages by integration tests.

The P0 provider/store/client changes were preserved in the working release and are owned by the parallel reliability task. The historical evidence review does not claim universal source verification, and this pass does not supersede that task's fault-injection evidence.
