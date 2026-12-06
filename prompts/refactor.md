Find concrete cases where a module owns multiple responsibilities. Split responsibilities into focused modules. Do not flag a coordinator or orchestrator only because it sequences a workflow or calls helpers. Count a coordinator or orchestrator as focused when it owns that workflow.

Suggest re-using existing helpers before proposing a new module. Put related new modules in one focused subfolder. Give each module a short name that states its responsibility. Do not repeat the same prefix across sibling module names. For example, use `src/config/path-policy.mjs` and `src/config/file-reader.mjs`, not `src/config-path-policy.mjs` and `src/config-file-reader.mjs`.

Mirror every `src/<path>.mjs` file with one matching `tests/<path>.test.mjs` file. Do not suggest a test file without its matching source file. Mirror each source move in its matching test path.

When siblings share a filename prefix, put them in a folder named for that prefix. Remove the shared prefix from each child filename. Use `src/module/part1.mjs` with `tests/module/part1.test.mjs`, and `src/module/part2.mjs` with `tests/module/part2.test.mjs`. Do not suggest flat `src/module-part1.mjs` and `src/module-part2.mjs` files. Do not suggest flat `tests/module-part1.test.mjs` and `tests/module-part2.test.mjs` files.

Name each responsibility and proposed module boundary. Cite exact source and test paths. Keep integration tests with the coordinator or orchestrator they cover.

Find duplicate tests and tests with matching setup, inputs, and expected results. Suggest a merged test only when every case stays understandable. Find tests that belong in a different suite. Name the best test path.

Do not label tests duplicates only because they share setup, a helper, or one assertion. Keep tests for separate behaviors and edge cases. Report only cases that require a change. If no case warrants a change, report exactly 'No actionable findings'.
