# Changelog

## [0.10.1](https://github.com/staticaland/skills/compare/pull-requests-v0.10.0...pull-requests-v0.10.1) (2026-12-10)


### Bug Fixes

* **pull-requests:** allow a body file a script in the same command writes ([#282](https://github.com/staticaland/skills/issues/282)) ([149fc94](https://github.com/staticaland/skills/commit/149fc9419edd7f11b19a9c3240dd6f396adeeb87))

## [0.10.0](https://github.com/staticaland/skills/compare/pull-requests-v0.9.0...pull-requests-v0.10.0) (2026-11-20)


### Features

* **pull-requests:** show the What details without a collapsible ([9b4ff4f](https://github.com/staticaland/skills/commit/9b4ff4f1a967923a9a756b5f5e30738b76cd6494))

## [0.9.0](https://github.com/staticaland/skills/compare/pull-requests-v0.8.0...pull-requests-v0.9.0) (2026-11-11)


### Features

* **pull-requests:** rename the PR template's merge danger heading to Risk ([#256](https://github.com/staticaland/skills/issues/256)) ([da94d7b](https://github.com/staticaland/skills/commit/da94d7bfba7751966f7dc08ea63b38e26c103194))

## [0.8.0](https://github.com/staticaland/skills/compare/pull-requests-v0.7.0...pull-requests-v0.8.0) (2026-11-11)


### ⚠ BREAKING CHANGES

* **pull-requests:** create-pr ignores a repo's own PR template.

### Features

* **pull-requests:** add space below an opened details summary ([86137e8](https://github.com/staticaland/skills/commit/86137e8ae3276c0906399a0b7e5463fd059eff65))
* **pull-requests:** always fill the skill's own PR template ([80f24f6](https://github.com/staticaland/skills/commit/80f24f6cbec2ea39fc31c8bf9592b294b465573a))
* **pull-requests:** apply the collapsed-details layout to every PR body ([8c90eaf](https://github.com/staticaland/skills/commit/8c90eaf7cf42e3c9aedeef76ca114543e34df60e))
* **pull-requests:** ask for sparing use of bold in PR bodies ([3193cf3](https://github.com/staticaland/skills/commit/3193cf369c6481449777f0f3999fab4c1279b04a))
* **pull-requests:** ask if a PR is reversible in plain words ([f53d93c](https://github.com/staticaland/skills/commit/f53d93c5bd500af3e53e9804ab138952b393536c))
* **pull-requests:** collapse the details under each PR template heading ([cf1d8b0](https://github.com/staticaland/skills/commit/cf1d8b073dca78191228630277060d26bbe6f057))
* **pull-requests:** drop the audience section from the PR template ([ff98569](https://github.com/staticaland/skills/commit/ff9856963eb252449b05cb5a5ef2f3689d1e2da8))
* **pull-requests:** drop the one-word scope from what can break ([c46f597](https://github.com/staticaland/skills/commit/c46f5975d2df2df7a7b24b19c702661fa8d1be06))
* **pull-requests:** limit the visible part of a PR section to two sentences ([4307bb0](https://github.com/staticaland/skills/commit/4307bb07a76107d1c5221f2a188d51e001d17b5c))
* **pull-requests:** shorten the PR template headings ([055061f](https://github.com/staticaland/skills/commit/055061fea32e9b31740c169de4d928206c888599))
* **pull-requests:** show the change as a visual in the PR body ([61e447c](https://github.com/staticaland/skills/commit/61e447c7fcdd21f4a685fd61cfd36392629d0eef))
* **pull-requests:** tie the collapsed-details layout to headings ([4995aed](https://github.com/staticaland/skills/commit/4995aed836fbc78a227bff515916fa62df18943c))

## [0.7.0](https://github.com/staticaland/skills/compare/pull-requests-v0.6.1...pull-requests-v0.7.0) (2026-11-10)


### Features

* **pull-requests:** collapse the whole PR description ([#252](https://github.com/staticaland/skills/issues/252)) ([937c4dd](https://github.com/staticaland/skills/commit/937c4dd0b9694d01fa6a61224b5da2a1cc731cc2))


### Bug Fixes

* **pull-requests:** judge the notice hook's body file correctly ([#248](https://github.com/staticaland/skills/issues/248)) ([f864ab9](https://github.com/staticaland/skills/commit/f864ab9d8f1ba3472516201b26c63fb8d32afafc))

## [0.6.1](https://github.com/staticaland/skills/compare/pull-requests-v0.6.0...pull-requests-v0.6.1) (2026-10-19)


### Bug Fixes

* **pull-requests:** stop the PR template from repeating facts across sections ([#221](https://github.com/staticaland/skills/issues/221)) ([7b11030](https://github.com/staticaland/skills/commit/7b11030ba46a1e173659292848ef256bb12460eb))

## [0.6.0](https://github.com/staticaland/skills/compare/pull-requests-v0.5.0...pull-requests-v0.6.0) (2026-09-28)


### Features

* **pull-requests:** add a merge danger section to the PR template ([#206](https://github.com/staticaland/skills/issues/206)) ([58e5e8b](https://github.com/staticaland/skills/commit/58e5e8bd1b49d2a49cc8be363e5748fda2fdda32))

## [0.5.0](https://github.com/staticaland/skills/compare/pull-requests-v0.4.0...pull-requests-v0.5.0) (2026-09-17)


### Features

* **pull-requests:** add a robot emoji to the AI-assistance notice ([e23d671](https://github.com/staticaland/skills/commit/e23d671b72d98d86db3adf12bfbc3b063c5acb17))
* **pull-requests:** add the AI-assistance notice hook ([389ce6f](https://github.com/staticaland/skills/commit/389ce6f5bf3cc9861879702e7de23e160b3f3add))
* **pull-requests:** add the AI-assistance notice on create-pr submit ([ca6f06b](https://github.com/staticaland/skills/commit/ca6f06b2fb24446b92bd9cd6ddbbde9710081386))
* **pull-requests:** end the body with a bold AI assisted notice ([3adb6d1](https://github.com/staticaland/skills/commit/3adb6d1f5a5c0d3d3d77e5ccde594ea5a5d86476))


### Bug Fixes

* **pull-requests:** judge the body the notice hook actually reads ([9767261](https://github.com/staticaland/skills/commit/97672618f78aade6d1dd4b17fc1fcbade5997999))

## [0.4.0](https://github.com/staticaland/skills/compare/pull-requests-v0.3.0...pull-requests-v0.4.0) (2026-09-11)


### Features

* **pull-requests:** add a robot emoji to the AI-assistance notice ([e23d671](https://github.com/staticaland/skills/commit/e23d671b72d98d86db3adf12bfbc3b063c5acb17))
* **pull-requests:** add the AI-assistance notice hook ([389ce6f](https://github.com/staticaland/skills/commit/389ce6f5bf3cc9861879702e7de23e160b3f3add))
* **pull-requests:** add the AI-assistance notice on create-pr submit ([ca6f06b](https://github.com/staticaland/skills/commit/ca6f06b2fb24446b92bd9cd6ddbbde9710081386))
* **pull-requests:** end the body with a bold AI assisted notice ([3adb6d1](https://github.com/staticaland/skills/commit/3adb6d1f5a5c0d3d3d77e5ccde594ea5a5d86476))


### Bug Fixes

* **pull-requests:** judge the body the notice hook actually reads ([9767261](https://github.com/staticaland/skills/commit/97672618f78aade6d1dd4b17fc1fcbade5997999))

## [0.3.0](https://github.com/staticaland/skills/compare/pull-requests-v0.2.0...pull-requests-v0.3.0) (2026-09-10)


### Features

* **pull-requests:** add a robot emoji to the AI-assistance notice ([e23d671](https://github.com/staticaland/skills/commit/e23d671b72d98d86db3adf12bfbc3b063c5acb17))
* **pull-requests:** add the AI-assistance notice hook ([389ce6f](https://github.com/staticaland/skills/commit/389ce6f5bf3cc9861879702e7de23e160b3f3add))
* **pull-requests:** add the AI-assistance notice on create-pr submit ([ca6f06b](https://github.com/staticaland/skills/commit/ca6f06b2fb24446b92bd9cd6ddbbde9710081386))
* **pull-requests:** end the body with a bold AI assisted notice ([3adb6d1](https://github.com/staticaland/skills/commit/3adb6d1f5a5c0d3d3d77e5ccde594ea5a5d86476))


### Bug Fixes

* **pull-requests:** judge the body the notice hook actually reads ([9767261](https://github.com/staticaland/skills/commit/97672618f78aade6d1dd4b17fc1fcbade5997999))

## [0.2.0](https://github.com/staticaland/skills/compare/pull-requests-v0.1.0...pull-requests-v0.2.0) (2026-08-25)


### ⚠ BREAKING CHANGES

* the `writing`, `dev`, `ai`, and `other` plugins no longer exist. Reinstall from the new names in the catalog.

### Features

* **dev:** add the gh-attach skill ([#135](https://github.com/staticaland/skills/issues/135)) ([1bb5eae](https://github.com/staticaland/skills/commit/1bb5eaef776e09368e942b3e323bce182e2264f4))
* emit an Agent Plugins manifest at each plugin root ([#142](https://github.com/staticaland/skills/issues/142)) ([6c8a9e2](https://github.com/staticaland/skills/commit/6c8a9e2511eeb3461934b5458334300f10ac1443))
* split the four plugins into thirteen under plugins/ ([da1ece6](https://github.com/staticaland/skills/commit/da1ece6875448fe9bc66f461755da316901c5974))


### Bug Fixes

* **pull-requests:** tell the agent to Read the body file before Write ([#140](https://github.com/staticaland/skills/issues/140)) ([917894e](https://github.com/staticaland/skills/commit/917894edc9c58aaec586336bf4e7bb5edeea8ab5))
