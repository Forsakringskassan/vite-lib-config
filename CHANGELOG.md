# CHANGELOG

## [7.1.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.1.2...v7.1.3) (2027-01-02)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.61.3 ([18390f1](https://github.com/Forsakringskassan/vite-lib-config/commit/18390f11971b4d4f101f2d0119d2576893673227))

## [7.1.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.1.1...v7.1.2) (2026-12-26)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.1.2 ([ef7f43f](https://github.com/Forsakringskassan/vite-lib-config/commit/ef7f43f060a9ecb6b8ff8415ca8b04a6e80dddfc))

## [7.1.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.1.0...v7.1.1) (2026-12-26)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.61.2 ([bb33a1a](https://github.com/Forsakringskassan/vite-lib-config/commit/bb33a1aaf45875188a3dd4380f6f67cf18597c87))

## [7.1.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.0.4...v7.1.0) (2026-12-21)

### Features

* **deps:** update dependency detect-indent to v8 ([4482a14](https://github.com/Forsakringskassan/vite-lib-config/commit/4482a14237a5f057a05e8339c04778056dc79613))

## [7.0.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.0.3...v7.0.4) (2026-12-20)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.61.1 ([a38c0d9](https://github.com/Forsakringskassan/vite-lib-config/commit/a38c0d9b183c93531e5ccf9bc91dc25abc601a26))

## [7.0.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.0.2...v7.0.3) (2026-12-13)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.61.0 ([fc33c14](https://github.com/Forsakringskassan/vite-lib-config/commit/fc33c14589818cb58eccb2200d7e0078cf3d3dc2))

## [7.0.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.0.1...v7.0.2) (2026-12-10)

### Bug Fixes

* find exact matches before fuzzy search ([431412f](https://github.com/Forsakringskassan/vite-lib-config/commit/431412fb7ea664e043b82561d92df6dd11b7bb63))

## [7.0.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v7.0.0...v7.0.1) (2026-12-09)

### Bug Fixes

* use relative paths for example discovery ([1c643e8](https://github.com/Forsakringskassan/vite-lib-config/commit/1c643e8e310f3b941b8761d1c7299cb937a326d6))

## [7.0.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v6.0.5...v7.0.0) (2026-12-08)

### ⚠ BREAKING CHANGES

* The package no longer ships any CommonJS builds, the `require`
export conditions have been replaced with `default`. CommonJS consumers must use
a Node.js version with `require(esm)` support (already required by
`engines.node`). The babel preset is now an ES module with a default export.
* **deps:** The minimum supported TypeScript version is 5.8.
* **deps:** Vite 5 and 6 are no longer supported, the minimum supported
version is Vite 7.

### Features

* **deps:** drop support for vite 5 and 6 ([49efe44](https://github.com/Forsakringskassan/vite-lib-config/commit/49efe449b80e57ecc2e2d58d5ee426d2dc9e08d8))
* **deps:** require @babel/core 7.25.7 or later ([e9aa0c7](https://github.com/Forsakringskassan/vite-lib-config/commit/e9aa0c7779171ec3adef3ecde7e9f151108edbdc))
* **deps:** require typescript 5.8 or later ([c2b125f](https://github.com/Forsakringskassan/vite-lib-config/commit/c2b125fff09149a0c65ecd6404de6473843c3878))
* **deps:** support nodejs 26 ([e3fbea6](https://github.com/Forsakringskassan/vite-lib-config/commit/e3fbea644144bea143e51cba0676662fba020b3e))
* ship package as esm only ([7636aa5](https://github.com/Forsakringskassan/vite-lib-config/commit/7636aa522d7d7d3d11c93dd0dd531b08a432d1eb))

## [6.0.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v6.0.4...v6.0.5) (2026-12-06)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.1.1 ([#185](https://github.com/Forsakringskassan/vite-lib-config/issues/185)) ([0c74f5c](https://github.com/Forsakringskassan/vite-lib-config/commit/0c74f5ca51d221fe784079f343bb6769bda5252b))

## [6.0.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v6.0.3...v6.0.4) (2026-12-05)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.1.0 ([ae56725](https://github.com/Forsakringskassan/vite-lib-config/commit/ae567259b45054921777e9ced9739cd28476adbf))

## [6.0.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v6.0.2...v6.0.3) (2026-12-01)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.60.2 ([2fb5584](https://github.com/Forsakringskassan/vite-lib-config/commit/2fb5584dfdaa0f27cb2593e4b9a9edf5717724fa))

## [6.0.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v6.0.1...v6.0.2) (2026-11-19)

### Bug Fixes

* scope example discovery to configured root ([978badf](https://github.com/Forsakringskassan/vite-lib-config/commit/978badf108d073cd8e521d6a0ab4fed808367096))

## [6.0.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v6.0.0...v6.0.1) (2026-11-18)

### Bug Fixes

* add runtime check for rootDir type ([8b5ec0e](https://github.com/Forsakringskassan/vite-lib-config/commit/8b5ec0ef8b6671a5d65f3d198d679cf4f1603f4e))

## [6.0.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.15.3...v6.0.0) (2026-11-17)

### ⚠ BREAKING CHANGES

* defineConfig now requires rootDir as its first argument.

Update existing Vite configs as follows:

```diff
- export default defineConfig();
+ export default defineConfig(import.meta.dirname);
```

```diff
- export default defineConfig({
+ export default defineConfig(import.meta.dirname, {
     // existing options
 });
```

### Features

* require rootDir in defineConfig ([1bb8c9a](https://github.com/Forsakringskassan/vite-lib-config/commit/1bb8c9aa817ec44148a0735771e3e87bebfbd8c2))

## [5.15.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.15.2...v5.15.3) (2026-11-16)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.11 ([0463eac](https://github.com/Forsakringskassan/vite-lib-config/commit/0463eacecf1386d95b44849aaaeb6cb2bf49e408))

## [5.15.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.15.1...v5.15.2) (2026-11-06)

### Bug Fixes

* **deps:** update dependency semver to v7.8.6 ([996857c](https://github.com/Forsakringskassan/vite-lib-config/commit/996857c1287cca4b54fde2be75b5f129dd1896a5))

## [5.15.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.15.0...v5.15.1) (2026-11-03)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.60.1 ([45781de](https://github.com/Forsakringskassan/vite-lib-config/commit/45781ded472158bb90fbb1bfefc85d4503479eb1))

## [5.15.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.14.1...v5.15.0) (2026-11-02)

### Features

* **deps:** replace `glob` with native glob from `node:fs` ([9707cd7](https://github.com/Forsakringskassan/vite-lib-config/commit/9707cd7c8a24f9ce507866f764db8773591daff5))

## [5.14.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.14.0...v5.14.1) (2026-10-30)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.60.0 ([500155d](https://github.com/Forsakringskassan/vite-lib-config/commit/500155daad5f18c2502b1b77307317bb1498c17e))

## [5.14.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.6...v5.14.0) (2026-10-29)

### Features

* add `--mocks` option to `fk-build-vue-lib` ([e895241](https://github.com/Forsakringskassan/vite-lib-config/commit/e8952413c35d5d99680b697db7053991815675e2))

## [5.13.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.5...v5.13.6) (2026-10-29)

### Bug Fixes

* minor fallback styling ([7f08880](https://github.com/Forsakringskassan/vite-lib-config/commit/7f088807aca9f9628007e2bb5188c280ef432760))

## [5.13.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.4...v5.13.5) (2026-10-29)

### Bug Fixes

* force /vue-fallback entrypoint to be prebundled ([811f85e](https://github.com/Forsakringskassan/vite-lib-config/commit/811f85e0cf986a35a59be0c14421916f42fa5cb3))

### Reverts

* Revert "fix: add optimizeDeps to vitest.config" ([5cfed0f](https://github.com/Forsakringskassan/vite-lib-config/commit/5cfed0f84d2c239b089fe01b754b62ac75af6f00))

## [5.13.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.3...v5.13.4) (2026-10-23)

### Bug Fixes

* add optimizeDeps to vitest.config ([f3ef6cf](https://github.com/Forsakringskassan/vite-lib-config/commit/f3ef6cfec1f1e9de576043a3737728fe118bb921))

## [5.13.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.2...v5.13.3) (2026-10-14)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.10 ([fa2c247](https://github.com/Forsakringskassan/vite-lib-config/commit/fa2c2471497afa143eb1ce641182c3d2a317eb78))

## [5.13.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.1...v5.13.2) (2026-10-10)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.59.4 ([53c5f39](https://github.com/Forsakringskassan/vite-lib-config/commit/53c5f3927750b0e368c0868c229c81e4a046394f))

## [5.13.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.13.0...v5.13.1) (2026-10-09)

### Bug Fixes

* fallback header should use application name ([5ffe1f3](https://github.com/Forsakringskassan/vite-lib-config/commit/5ffe1f3c49f1deccab7f8bbe64fb232fe53bb544))

## [5.13.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.6...v5.13.0) (2026-10-02)

### Features

* fallback entry ([5e77b3d](https://github.com/Forsakringskassan/vite-lib-config/commit/5e77b3d6e786696ab0a7ebb4341070551ccf4d98))

## [5.12.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.5...v5.12.6) (2026-10-02)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.59.3 ([9c3bd6f](https://github.com/Forsakringskassan/vite-lib-config/commit/9c3bd6fdaec73f76380fc01528a28686d1b2dbd7))

## [5.12.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.4...v5.12.5) (2026-09-26)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.59.2 ([28a1023](https://github.com/Forsakringskassan/vite-lib-config/commit/28a10235a35f8da6f0b75ca95fcf2a006d252e32))

## [5.12.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.3...v5.12.4) (2026-09-18)

### Bug Fixes

* use `style.css` as a fixed and determinstic filename for css output ([1f4550f](https://github.com/Forsakringskassan/vite-lib-config/commit/1f4550f71d7fdaea5b5956dff361e65b948f092e))

## [5.12.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.2...v5.12.3) (2026-09-18)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.9 ([#160](https://github.com/Forsakringskassan/vite-lib-config/issues/160)) ([943d366](https://github.com/Forsakringskassan/vite-lib-config/commit/943d3669c971c121f6399d3d747e95c0bca6bac9))

## [5.12.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.1...v5.12.2) (2026-09-18)

### Bug Fixes

* cypress prevent reload ([e4602fd](https://github.com/Forsakringskassan/vite-lib-config/commit/e4602fde99115710ba98a093b5a6e011c3763742))

## [5.12.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.12.0...v5.12.1) (2026-09-15)

### Bug Fixes

* **tsconfig:** fix build error when cypress pageobject references selector objects ([c9f5557](https://github.com/Forsakringskassan/vite-lib-config/commit/c9f55574017a7a536c3adb98ef33d68bd4e12430))

## [5.12.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.11.1...v5.12.0) (2026-09-15)

### Features

* allow using mts as extension ([08c72a4](https://github.com/Forsakringskassan/vite-lib-config/commit/08c72a4e99f8b43c440f69bd8138e5d8a10c01a5))
* enable `allowImportingTsExtension` to support running ts with typestripping in esm ([d898b8d](https://github.com/Forsakringskassan/vite-lib-config/commit/d898b8d3dfd166f0398b20ead8b4f4f5ad9eac4c))
* support selector objects outside of `src/selectors` folder ([ce1e51e](https://github.com/Forsakringskassan/vite-lib-config/commit/ce1e51ec24ac27cd61b598c844d893f260f4b12a))

## [5.11.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.11.0...v5.11.1) (2026-09-12)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.59.1 ([842881a](https://github.com/Forsakringskassan/vite-lib-config/commit/842881a82a19cdf02b96b07ef6035a84d3fcc2ed))

## [5.11.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.10.2...v5.11.0) (2026-09-10)

### Features

* **deps:** support @forsakringskassan/apimock-express v4 ([dd62a29](https://github.com/Forsakringskassan/vite-lib-config/commit/dd62a29fe9c89e0ff4f9f8704c8a98bb422b2cf1))

## [5.10.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.10.1...v5.10.2) (2026-09-02)

### Bug Fixes

* disable custom entrypoint when running inside vitest ([621d509](https://github.com/Forsakringskassan/vite-lib-config/commit/621d50977b32ef99b09beaa80a0978f4f1b68ac5))

## [5.10.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.10.0...v5.10.1) (2026-08-26)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.59.0 ([9a4dd5c](https://github.com/Forsakringskassan/vite-lib-config/commit/9a4dd5cbe5ba3c400cdf0afc69cefc9f12dfb19c))

## [5.10.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.9.3...v5.10.0) (2026-08-24)

### Features

* integrate building cypress pageobjects and selectors objects to the main build script ([eda1dd0](https://github.com/Forsakringskassan/vite-lib-config/commit/eda1dd0b9e479c5da95e5a9e125783bc1bf717e5))

## [5.9.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.9.2...v5.9.3) (2026-08-23)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.13 ([f7e90bc](https://github.com/Forsakringskassan/vite-lib-config/commit/f7e90bca3edb73d957ce68328ef29a84ae79d56f))

## [5.9.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.9.1...v5.9.2) (2026-08-22)

### Bug Fixes

* any cypress/tsconfig.json path must be a relative path ([0d161f2](https://github.com/Forsakringskassan/vite-lib-config/commit/0d161f2f43e8ed25eff6f78aa1f14b2a1ce6177d))

## [5.9.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.9.0...v5.9.1) (2026-08-22)

### Bug Fixes

* default cypress/tsconfig.json must be a relative path ([df192d2](https://github.com/Forsakringskassan/vite-lib-config/commit/df192d2ec0565ecfea520de7952a6ab5f80c82c9))
* remove vitest.setup.ts ([60a7182](https://github.com/Forsakringskassan/vite-lib-config/commit/60a7182cd29030a2bb7d6a17080d3d2e310bd71c))

## [5.9.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.8.0...v5.9.0) (2026-08-21)

### Features

* write `vite.config.mts` configuration file ([3f1cc87](https://github.com/Forsakringskassan/vite-lib-config/commit/3f1cc87b273d233eaabdf97f946c3b74db827f17))

### Bug Fixes

* disable tsconfig aliases for cypress/selectors when disabled ([1b7299b](https://github.com/Forsakringskassan/vite-lib-config/commit/1b7299b1d8a998348bfe95677b2733b8b6e2b7b1))
* remove incorrectly named `api-extractor.json` ([3601fc7](https://github.com/Forsakringskassan/vite-lib-config/commit/3601fc7f6e0b181dd764356eafa76687e9d3859c))

## [5.8.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.7.1...v5.8.0) (2026-08-21)

### Features

* set `resolve.alias.vue` by default ([a56fabc](https://github.com/Forsakringskassan/vite-lib-config/commit/a56fabc3ef3aa58355df2987df4261c7b692be2a))
* set package itself by default ([0b7ba1c](https://github.com/Forsakringskassan/vite-lib-config/commit/0b7ba1c3f6a8c4c0fb8b26a50ff28a307711e5b6))

## [5.7.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.7.0...v5.7.1) (2026-08-21)

### Bug Fixes

* disable custom entrypoint when running inside cypress ([12d5124](https://github.com/Forsakringskassan/vite-lib-config/commit/12d51247f75f8508887a021237a456591eb816c8))

## [5.7.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.6.1...v5.7.0) (2026-08-18)

### Features

* include api-extractor base config ([cb77b56](https://github.com/Forsakringskassan/vite-lib-config/commit/cb77b563a3b870e3cca0bfe52e9a7ed1658aa480))

## [5.6.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.6.0...v5.6.1) (2026-08-11)

### Bug Fixes

* add `Content-Type` header to index response ([90c392f](https://github.com/Forsakringskassan/vite-lib-config/commit/90c392fd6b25bacdbe9c3f45065d9ac0a13190c1))

## [5.6.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.5.0...v5.6.0) (2026-08-09)

### Features

* slightly stricter tsconfig ([c7643e4](https://github.com/Forsakringskassan/vite-lib-config/commit/c7643e428da43d2ebaf95e76e9fee6d405c69260))

## [5.5.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.4.3...v5.5.0) (2026-08-09)

### Features

* optionally clean dist folder ([da68173](https://github.com/Forsakringskassan/vite-lib-config/commit/da6817373e019cbed916de1a6a9bfb8d5999bd49))

## [5.4.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.4.2...v5.4.3) (2026-07-31)

### Bug Fixes

* build cypress pageobjects when selectors arent present ([7385f5a](https://github.com/Forsakringskassan/vite-lib-config/commit/7385f5ac63a1ff7d82f234e9be3d35d6a3ea21cd))

## [5.4.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.4.1...v5.4.2) (2026-07-31)

### Bug Fixes

* add workaround for `cy.mount()` "types of parameters props are incompatable" ([b089499](https://github.com/Forsakringskassan/vite-lib-config/commit/b0894990db81fefa9954533edc1e9b2970eb01bd))
* call `build:mock` if present ([8ecfe92](https://github.com/Forsakringskassan/vite-lib-config/commit/8ecfe92a3bf41f8912a68477674f2a68e7cc6122))
* preserve trailing newline when writing `package.json` ([640140f](https://github.com/Forsakringskassan/vite-lib-config/commit/640140f29bacc1cdb96ed793cbc0ae0318bd5945))

## [5.4.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.4.0...v5.4.1) (2026-07-25)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.12 ([a85ac5f](https://github.com/Forsakringskassan/vite-lib-config/commit/a85ac5f71f2d30d1964556658e86cd2bfadde4fc))

## [5.4.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.3.2...v5.4.0) (2026-07-24)

### Features

* handle css static assets when running api-extractor ([a57f359](https://github.com/Forsakringskassan/vite-lib-config/commit/a57f359185888efff0115abdfaca47dda98e7c40))

## [5.3.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.3.1...v5.3.2) (2026-07-20)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.11 ([47eb8a5](https://github.com/Forsakringskassan/vite-lib-config/commit/47eb8a527d111ab5fa423a34fbdef1e1b3bab07f))

## [5.3.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.3.0...v5.3.1) (2026-07-19)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.10 ([92db23a](https://github.com/Forsakringskassan/vite-lib-config/commit/92db23aaa66914024fb1da92cdb4c55045c0217a))

## [5.3.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.2.1...v5.3.0) (2026-07-18)

### Features

* `fk-write-config` updates build scripts in `package.json` ([d32df03](https://github.com/Forsakringskassan/vite-lib-config/commit/d32df03b77aab1038e2abc72f1a4ab0304f9fa6e))

## [5.2.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.2.0...v5.2.1) (2026-07-17)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.8 ([ecbfae8](https://github.com/Forsakringskassan/vite-lib-config/commit/ecbfae83abd6c00aa3288d198e730b9b57c17d4e))

## [5.2.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.8...v5.2.0) (2026-07-16)

### Features

* **deps:** support typescript v7 ([babb0b1](https://github.com/Forsakringskassan/vite-lib-config/commit/babb0b19852a3c235940738f9f8e0726dd5301ed))

## [5.1.8](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.7...v5.1.8) (2026-06-25)

### Bug Fixes

* skip writing config when package doesn't use this lib ([ccf863a](https://github.com/Forsakringskassan/vite-lib-config/commit/ccf863a73a8f88419228e133184ccbfd66d93dd9))

## [5.1.7](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.6...v5.1.7) (2026-06-25)

### Bug Fixes

* filter entrypoints to only allow examples ([066c542](https://github.com/Forsakringskassan/vite-lib-config/commit/066c5424f9022b63b9fef71b663b50019935b5a3))

## [5.1.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.5...v5.1.6) (2026-06-22)

### Bug Fixes

* **deps:** update dependency semver to v7.8.5 ([0db39df](https://github.com/Forsakringskassan/vite-lib-config/commit/0db39df44d95c3212a8215bbc4dd225533fef048))

## [5.1.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.4...v5.1.5) (2026-06-16)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.9 ([4d87f9b](https://github.com/Forsakringskassan/vite-lib-config/commit/4d87f9bf11495f054f5edb5f91aa4588b98537b2))

## [5.1.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.3...v5.1.4) (2026-06-13)

### Bug Fixes

* **deps:** update dependency semver to v7.8.4 ([8dad785](https://github.com/Forsakringskassan/vite-lib-config/commit/8dad7857ebd0e89e86853e8ca75c703fbdfe7ba5))

## [5.1.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.2...v5.1.3) (2026-06-13)

### Bug Fixes

* **deps:** update dependency esbuild to v0.28.1 [security] ([3e746d4](https://github.com/Forsakringskassan/vite-lib-config/commit/3e746d4b267a22de58331df03e48054fe7c0417a))

## [5.1.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.1...v5.1.2) (2026-06-12)

### Bug Fixes

* **deps:** update dependency semver to v7.8.3 ([fa6ea9b](https://github.com/Forsakringskassan/vite-lib-config/commit/fa6ea9b524f6d7e372129ccbc4f5ae1cf0367a57))

## [5.1.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.1.0...v5.1.1) (2026-06-12)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.8 ([af5d7f4](https://github.com/Forsakringskassan/vite-lib-config/commit/af5d7f495b1bea7cfc23f82b72230432fb87abad))

## [5.1.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.0.2...v5.1.0) (2026-06-11)

### Features

* no entrypoint for mode test (refs SFKUI-6500) ([fd8de57](https://github.com/Forsakringskassan/vite-lib-config/commit/fd8de57c9e2a459d0e85ca4efbff89565fad7069))

## [5.0.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.0.1...v5.0.2) (2026-06-07)

### Bug Fixes

* **deps:** update dependency semver to v7.8.2 ([899084d](https://github.com/Forsakringskassan/vite-lib-config/commit/899084dacf7027f6dd1e5c6fb49f7dacd9dd4681))

## [5.0.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v5.0.0...v5.0.1) (2026-05-25)

### Bug Fixes

* **deps:** update dependency semver to v7.8.1 ([59c54b9](https://github.com/Forsakringskassan/vite-lib-config/commit/59c54b93f4599745f3b00a492879d96a7bdc3929))

## [5.0.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.9.1...v5.0.0) (2026-05-22)

### ⚠ BREAKING CHANGES

* **deps:** Needs Node 22 or higher to run

### Features

* **deps:** drop Node 20 support ([c14edd3](https://github.com/Forsakringskassan/vite-lib-config/commit/c14edd31c406f0cd8539456a7058c08e7cca7895))

## [4.9.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.9.0...v4.9.1) (2026-05-22)

### Bug Fixes

* support inline mocks for apimock-express ([ead7498](https://github.com/Forsakringskassan/vite-lib-config/commit/ead74987782659fa39162bd01fa2ec930a134b14))

## [4.9.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.8.2...v4.9.0) (2026-05-19)

### Features

* **deps:** support @forsakringskassan/apimock-express v3 ([09b9ddd](https://github.com/Forsakringskassan/vite-lib-config/commit/09b9dddbd9138c6176c9573b17f831e6de7ddc3e))

## [4.8.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.8.1...v4.8.2) (2026-05-19)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.7 ([8661ede](https://github.com/Forsakringskassan/vite-lib-config/commit/8661ede0590581f95bea81b38fa156ffeb6e46ad))

## [4.8.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.8.0...v4.8.1) (2026-05-12)

### Bug Fixes

* **deps:** update dependency semver to v7.8.0 ([e4fb1a4](https://github.com/Forsakringskassan/vite-lib-config/commit/e4fb1a4f3150b0ae2a5cb987c22f337f24401a05))

## [4.8.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.7.2...v4.8.0) (2026-05-09)

### Features

* add `fk-write-config` cli utility to write configuration to repo ([9aee920](https://github.com/Forsakringskassan/vite-lib-config/commit/9aee920f8589f806d03e235592a79dafc83132a8))
* add shared tsconfig files ([c1fa8c7](https://github.com/Forsakringskassan/vite-lib-config/commit/c1fa8c7307641bc3715891fd7a8135aba40f8b6a))

### Bug Fixes

* log when skipping selector or pageobjects build ([ea2b4ac](https://github.com/Forsakringskassan/vite-lib-config/commit/ea2b4ac896dd6469cb6ecfd761e46fd1ebdbc27a))

## [4.7.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.7.1...v4.7.2) (2026-05-05)

### Bug Fixes

* stop after showing usage when using `--help` ([00bb392](https://github.com/Forsakringskassan/vite-lib-config/commit/00bb392e0e9349058858375c59b7b1ab963a0ff8))

## [4.7.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.7.0...v4.7.1) (2026-05-05)

### Bug Fixes

* handle external dependencies when building selectors ([1de0e62](https://github.com/Forsakringskassan/vite-lib-config/commit/1de0e62e587021adc8ef414eeb9cb99aa110ef06))

## [4.7.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.9...v4.7.0) (2026-04-28)

### Features

* new bin `fk-build-selectors` to build selectors and pageobjects ([09a221f](https://github.com/Forsakringskassan/vite-lib-config/commit/09a221f6bc753e8602507d4a6e01c7975880e0db))

## [4.6.9](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.8...v4.6.9) (2026-04-24)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.7 ([1c8cdcf](https://github.com/Forsakringskassan/vite-lib-config/commit/1c8cdcfb53c8dded28eb6db36554e19b26a176a4))

## [4.6.8](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.7...v4.6.8) (2026-04-23)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.6 ([b60255f](https://github.com/Forsakringskassan/vite-lib-config/commit/b60255f3111f485320eb439daff05982c81b55a2))

## [4.6.7](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.6...v4.6.7) (2026-04-21)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.5 ([c5a65a5](https://github.com/Forsakringskassan/vite-lib-config/commit/c5a65a5f1d921f4f88e10c390e11e160200458bb))

## [4.6.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.5...v4.6.6) (2026-04-20)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.3 ([34339ec](https://github.com/Forsakringskassan/vite-lib-config/commit/34339eceda7bb5b9f4ab758cad4c4d9bbec9a72f))

## [4.6.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.4...v4.6.5) (2026-04-20)

### Bug Fixes

* fix issue with rolldown runtime begin corrupted by babel ([b479146](https://github.com/Forsakringskassan/vite-lib-config/commit/b47914671cb042e72f4dc57403dfdaae63efd5ce))

## [4.6.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.3...v4.6.4) (2026-04-17)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.6 ([5925f21](https://github.com/Forsakringskassan/vite-lib-config/commit/5925f2142e7e31460d277494438889ceec89ecf6))

## [4.6.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.2...v4.6.3) (2026-04-12)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.58.2 ([3d04233](https://github.com/Forsakringskassan/vite-lib-config/commit/3d0423324a36501904cc24105a4ab3f3549bd638))

## [4.6.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.1...v4.6.2) (2026-04-06)

### Bug Fixes

* **deps:** update dependency vite to v8.0.5 [security] ([0cd75e2](https://github.com/Forsakringskassan/vite-lib-config/commit/0cd75e2ae22125f37ced842237037851bbbeff5d))

## [4.6.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.6.0...v4.6.1) (2026-04-03)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.57.8 ([9a8d66c](https://github.com/Forsakringskassan/vite-lib-config/commit/9a8d66cf2c81396da9ef9b09146bee39950e179b))

## [4.6.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.5.0...v4.6.0) (2026-03-30)

### Features

* **deps:** support typescript v6 ([7a7c071](https://github.com/Forsakringskassan/vite-lib-config/commit/7a7c071f169fac5eada0b7d6fed9dc74212fe07c))

## [4.5.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.4.0...v4.5.0) (2026-03-30)

### Features

* inject `/* #__PURE__ */` annotation on `defineComponent()` calls ([64fec9c](https://github.com/Forsakringskassan/vite-lib-config/commit/64fec9c29c8c0e41af35523d43340980e104c8a9)), closes [#__PURE__](https://github.com/Forsakringskassan/vite-lib-config/issues/__PURE__)

## [4.4.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.7...v4.4.0) (2026-03-19)

### Features

* **deps:** support vite v8 ([5db491e](https://github.com/Forsakringskassan/vite-lib-config/commit/5db491e6fa0d06f906f6d451e6b152b6a342b898))

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.57.7 ([eed06cd](https://github.com/Forsakringskassan/vite-lib-config/commit/eed06cd2b7b4915044f89767298b8247398a209c))
* **deps:** update dependency @vitejs/plugin-vue to v6.0.5 ([9623769](https://github.com/Forsakringskassan/vite-lib-config/commit/962376977c0ed5f3e0cfea50d358021689e0a259))

## [4.3.7](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.6...v4.3.7) (2026-03-06)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.57.5 ([02c88f0](https://github.com/Forsakringskassan/vite-lib-config/commit/02c88f0751e8d312087fc37e8d0550ee00747c2d))
* **deps:** update dependency @microsoft/api-extractor to v7.57.6 ([2e1e8c8](https://github.com/Forsakringskassan/vite-lib-config/commit/2e1e8c87f9ffe80e6806f45e410141513eb3f33b))
* **deps:** update dependency dedent to v1.7.2 ([edd3099](https://github.com/Forsakringskassan/vite-lib-config/commit/edd3099022de1bc61e344a6344e201ac8acfff4e))

## [4.3.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.5...v4.3.6) (2026-02-27)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.57.1 ([2ab5a24](https://github.com/Forsakringskassan/vite-lib-config/commit/2ab5a24940bc1a8c220c371c3c884ef7d25f5bc0))
* **deps:** update dependency @microsoft/api-extractor to v7.57.2 ([edd5d3a](https://github.com/Forsakringskassan/vite-lib-config/commit/edd5d3a394fcda582cea33df5dcb521544ff5442))
* **deps:** update dependency @microsoft/api-extractor to v7.57.3 ([93c0d63](https://github.com/Forsakringskassan/vite-lib-config/commit/93c0d63dadcd2a168d838a90d74488b5e0db33e3))
* **deps:** update dependency glob to v13.0.5 ([b6ab398](https://github.com/Forsakringskassan/vite-lib-config/commit/b6ab39835b7a75c084906a765361fd1c1ba6610c))
* **deps:** update dependency glob to v13.0.6 ([426f308](https://github.com/Forsakringskassan/vite-lib-config/commit/426f308f2e79baef68cf64411bfbe9c11f7298c3))

## [4.3.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.4...v4.3.5) (2026-02-20)

### Bug Fixes

* **deps:** update dependency glob to v13.0.2 ([c1a9d8f](https://github.com/Forsakringskassan/vite-lib-config/commit/c1a9d8fc0d1934af877dd3fe72a804cadda5a044))
* **deps:** update dependency glob to v13.0.3 ([322f5c9](https://github.com/Forsakringskassan/vite-lib-config/commit/322f5c92d6dcdc3fa1f44a71d178aced9d15fec1))

## [4.3.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.3...v4.3.4) (2026-02-13)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.56.1 ([f125671](https://github.com/Forsakringskassan/vite-lib-config/commit/f1256716d85127b49ccc25a69c6ea770e5e1f5a0))
* **deps:** update dependency @microsoft/api-extractor to v7.56.2 ([0234e9e](https://github.com/Forsakringskassan/vite-lib-config/commit/0234e9e1d5c10e616b1c362ec137d21239d47e09))
* **deps:** update dependency @microsoft/api-extractor to v7.56.3 ([0439c2f](https://github.com/Forsakringskassan/vite-lib-config/commit/0439c2f73f2e563fd9b349054c987846be2d99c1))
* **deps:** update dependency glob to v13.0.1 ([0f7fceb](https://github.com/Forsakringskassan/vite-lib-config/commit/0f7fceba333e4876c3ec5f5fc8699b78db82c408))
* **deps:** update dependency semver to v7.7.4 ([d3e8b8a](https://github.com/Forsakringskassan/vite-lib-config/commit/d3e8b8aadd9e1bd9a8647712acf1faf9668424e6))

## [4.3.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.2...v4.3.3) (2026-02-06)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.55.5 ([e55dab8](https://github.com/Forsakringskassan/vite-lib-config/commit/e55dab8fc14460c9ca995b3de5978cf4e0d62430))
* **deps:** update dependency @microsoft/api-extractor to v7.56.0 ([5887538](https://github.com/Forsakringskassan/vite-lib-config/commit/588753859bbe8839e6a4fb39c9132e32a07f91bf))
* **deps:** update dependency @vitejs/plugin-vue to v6.0.4 ([75ceafa](https://github.com/Forsakringskassan/vite-lib-config/commit/75ceafaf3651d98722c4a83bf98449751bde6098))

## [4.3.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.1...v4.3.2) (2025-12-26)

### Bug Fixes

* **deps:** update dependency dedent to v1.7.1 ([c1b9e76](https://github.com/Forsakringskassan/vite-lib-config/commit/c1b9e76943a8f1a339d956b41d879ceca098231e))

## [4.3.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.3.0...v4.3.1) (2025-12-19)

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v6.0.3 ([e0ce1ab](https://github.com/Forsakringskassan/vite-lib-config/commit/e0ce1ab337f372c1e56640d1c6172f20259ceeb3))

## [4.3.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.2.4...v4.3.0) (2025-12-12)

### Features

* **deps:** update dependency glob to v12 ([1dc88c6](https://github.com/Forsakringskassan/vite-lib-config/commit/1dc88c6e7cf56e19d502bc48727f63a5fa487548))
* **deps:** update dependency glob to v13 ([5d59ba3](https://github.com/Forsakringskassan/vite-lib-config/commit/5d59ba30e65fb5e3d9e262c4f96a278fcbc160f6))

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.55.0 ([b2afd23](https://github.com/Forsakringskassan/vite-lib-config/commit/b2afd23efe429a51092380b0e60df9a1e427c0d2))
* **deps:** update dependency @microsoft/api-extractor to v7.55.1 ([98892a0](https://github.com/Forsakringskassan/vite-lib-config/commit/98892a0ca319c225fd7b35ed510cf17351e66f58))
* **deps:** update dependency @microsoft/api-extractor to v7.55.2 ([004f1d0](https://github.com/Forsakringskassan/vite-lib-config/commit/004f1d04d6146023937346470876aaa2e36294f0))
* **deps:** update dependency @vitejs/plugin-vue to v6.0.2 ([8745a16](https://github.com/Forsakringskassan/vite-lib-config/commit/8745a161812fe20a6c0cf57c52d7edcc4966ca48))

## [4.2.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.2.3...v4.2.4) (2025-11-14)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.54.0 ([10008e6](https://github.com/Forsakringskassan/vite-lib-config/commit/10008e6453276af05f7da41d221cf700edb04ff5))

## [4.2.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.2.2...v4.2.3) (2025-10-31)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.53.2 ([a591999](https://github.com/Forsakringskassan/vite-lib-config/commit/a591999606c5b3ac760ab5927dd648767fdd1067))
* **deps:** update dependency @microsoft/api-extractor to v7.53.3 ([6c54e3d](https://github.com/Forsakringskassan/vite-lib-config/commit/6c54e3de2c6e4fecf8cc04a9ccd4d6953f77a491))

## [4.2.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.2.1...v4.2.2) (2025-10-17)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.53.1 ([c303810](https://github.com/Forsakringskassan/vite-lib-config/commit/c303810ac97311360b49ebdc2fc084a5b223ec0f))
* **deps:** update dependency semver to v7.7.3 ([9879e43](https://github.com/Forsakringskassan/vite-lib-config/commit/9879e43fe4bb93cc7ffa73932a743478517d1a1f))

## [4.2.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.2.0...v4.2.1) (2025-10-10)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.15 ([48b416e](https://github.com/Forsakringskassan/vite-lib-config/commit/48b416e119f102202c97d6072d6748d76209d413))
* **deps:** update dependency @microsoft/api-extractor to v7.53.0 ([c3cfec9](https://github.com/Forsakringskassan/vite-lib-config/commit/c3cfec9ecefde509de4d912cea143ab8c1014f06))

## [4.2.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.1.5...v4.2.0) (2025-09-26)

### Features

* **deps:** update dependency find-up to v8 ([f9e00fb](https://github.com/Forsakringskassan/vite-lib-config/commit/f9e00fb7be834387f54506ab6e1940c3077e15d9))

## [4.1.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.1.4...v4.1.5) (2025-09-19)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.12 ([254a6ab](https://github.com/Forsakringskassan/vite-lib-config/commit/254a6ab1a3ed4beb4a26e67d29d4c2c84feb70a0))
* **deps:** update dependency @microsoft/api-extractor to v7.52.13 ([aab35c7](https://github.com/Forsakringskassan/vite-lib-config/commit/aab35c78dce7d7074388dc72537d454174766283))

## [4.1.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.1.3...v4.1.4) (2025-09-12)

### Bug Fixes

* **deps:** update dependency dedent to v1.7.0 ([98a6944](https://github.com/Forsakringskassan/vite-lib-config/commit/98a694432f7d6c4524d09c976f0f161be36dfe38))

## [4.1.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.1.2...v4.1.3) (2025-08-29)

### Bug Fixes

* **deps:** update dependency @leeoniya/ufuzzy to v1.0.19 ([1aaa279](https://github.com/Forsakringskassan/vite-lib-config/commit/1aaa279543d194a2de7a08bed12c04727e82da0e))
* **deps:** update dependency @microsoft/api-extractor to v7.52.11 ([b3201d9](https://github.com/Forsakringskassan/vite-lib-config/commit/b3201d9faac034fcd8fc493bf2d7eb7894ad3d51))
* **deps:** update dependency @vue/babel-preset-app to v5.0.9 ([d5e40ad](https://github.com/Forsakringskassan/vite-lib-config/commit/d5e40ad7d03108f29c70346a1f27daf66126d6a4))

## [4.1.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.1.1...v4.1.2) (2025-08-08)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.10 ([a0afbc7](https://github.com/Forsakringskassan/vite-lib-config/commit/a0afbc75bdfc28450128aec48c781115af3acc50))

## [4.1.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.1.0...v4.1.1) (2025-08-01)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.9 ([7a37a2d](https://github.com/Forsakringskassan/vite-lib-config/commit/7a37a2db2afa3fc9893b171422b19f2b06664448))
* **deps:** update dependency @vitejs/plugin-vue to v6.0.1 ([513d0d3](https://github.com/Forsakringskassan/vite-lib-config/commit/513d0d39c8e0046c3b0ccee26936fdf153a0469f))

## [4.1.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.0.3...v4.1.0) (2025-06-30)

### Features

* **api-extractor:** add --patch-declare-var-vls to workaround vue-tsc generated types ([e5771dc](https://github.com/Forsakringskassan/vite-lib-config/commit/e5771dc1dc6bef7f3feb18997e78d905b3c4c2f2))
* **deps:** support vite v7 ([08dffc8](https://github.com/Forsakringskassan/vite-lib-config/commit/08dffc8adb3fcee665c81eb6a1bdbad5cc9d7235))
* **deps:** update dependency @vitejs/plugin-vue to v6 ([be61dc3](https://github.com/Forsakringskassan/vite-lib-config/commit/be61dc3516bfcaa7c34f6f1c9000f15f468c3c43))

## [4.0.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.0.2...v4.0.3) (2025-06-20)

### Bug Fixes

* **deps:** update dependency glob to v11.0.3 ([1444e04](https://github.com/Forsakringskassan/vite-lib-config/commit/1444e047191f0789ecde43e98068a2b5e6923e8e))

## [4.0.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.0.1...v4.0.2) (2025-06-12)

### Bug Fixes

* define dynamic fileName in dist folder (refs SB-4982) ([40214f4](https://github.com/Forsakringskassan/vite-lib-config/commit/40214f4f2425e17848a02366f7a52d3c05e26bc3))

## [4.0.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v4.0.0...v4.0.1) (2025-05-23)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.8 ([0293563](https://github.com/Forsakringskassan/vite-lib-config/commit/0293563597c409577ba5fec63ab687908a7bd641))
* **deps:** update dependency semver to v7.7.2 ([827644c](https://github.com/Forsakringskassan/vite-lib-config/commit/827644ccf7cdb1e2b637a447492dcfe0c66877f5))

## [4.0.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.6...v4.0.0) (2025-05-15)

### ⚠ BREAKING CHANGES

* **deps:** nodejs v20 or later required

### Features

* **deps:** require nodejs v20 or later ([48a4dfe](https://github.com/Forsakringskassan/vite-lib-config/commit/48a4dfe8d579ef5e417209c24fc8aacff0f12156))
* **deps:** update dependency glob to v11 ([7c1e29d](https://github.com/Forsakringskassan/vite-lib-config/commit/7c1e29dc32243fd9a8cd3864b741662fdeb1dec5))

### Bug Fixes

* **deps:** update dependency @vitejs/plugin-vue to v5.2.4 ([daaccc6](https://github.com/Forsakringskassan/vite-lib-config/commit/daaccc649b70996ee3f318c00c09eb9c908bbee8))

## [3.6.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.5...v3.6.6) (2025-05-09)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.6 ([b87fe21](https://github.com/Forsakringskassan/vite-lib-config/commit/b87fe21ec34bfc03d17b7c59a150d88f8f18c00d))
* **deps:** update dependency @microsoft/api-extractor to v7.52.7 ([1c697c1](https://github.com/Forsakringskassan/vite-lib-config/commit/1c697c14c9399f819461c484fde21418d06ac0a2))
* **deps:** update dependency dedent to v1.6.0 ([cb1e814](https://github.com/Forsakringskassan/vite-lib-config/commit/cb1e814528bc6fc828ea271a75c6d2db4c32a33c))

## [3.6.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.4...v3.6.5) (2025-05-02)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.5 ([b410ff8](https://github.com/Forsakringskassan/vite-lib-config/commit/b410ff86e1c9c4e8329bd1e6c0d54e7665f690ff))

## [3.6.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.3...v3.6.4) (2025-04-25)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.4 ([55923d7](https://github.com/Forsakringskassan/vite-lib-config/commit/55923d73d4405595994988144aacc11116b9cd58))

## [3.6.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.2...v3.6.3) (2025-04-18)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.3 ([385d8e1](https://github.com/Forsakringskassan/vite-lib-config/commit/385d8e1502ea0b633835bfdac2bf476b40cf09b2))

## [3.6.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.1...v3.6.2) (2025-04-04)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.2 ([113b328](https://github.com/Forsakringskassan/vite-lib-config/commit/113b3281ec1827245fee39bbce6fdf54458323ca))

## [3.6.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.6.0...v3.6.1) (2025-03-21)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.52.1 ([3bc2d8b](https://github.com/Forsakringskassan/vite-lib-config/commit/3bc2d8b8af097cf080943b117e609266736c26fd))
* **deps:** update dependency @vitejs/plugin-vue to v5.2.2 ([2f9e644](https://github.com/Forsakringskassan/vite-lib-config/commit/2f9e6444c6a4fc947a7d372e160ec944cc97be65))
* **deps:** update dependency @vitejs/plugin-vue to v5.2.3 ([f80f747](https://github.com/Forsakringskassan/vite-lib-config/commit/f80f74769f483c3eb54cd62829bbeab923321069))

## [3.6.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.5.0...v3.6.0) (2025-03-13)

### Features

* **api-extractor:** handle `declare global` augmentations ([afd3401](https://github.com/Forsakringskassan/vite-lib-config/commit/afd3401340f1f3a286ba202975dc7cce685502e5))

## [3.5.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.4.4...v3.5.0) (2025-03-06)

### Features

* allow user to specify dev entrypoint using CLI ([33fa4e4](https://github.com/Forsakringskassan/vite-lib-config/commit/33fa4e4b66cd6b7dcbf6ee291c31ba973ace6038))

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.51.0 ([d24bee9](https://github.com/Forsakringskassan/vite-lib-config/commit/d24bee954be7de9d25e50292f8c2dc2d8feb335c))
* **deps:** update dependency @microsoft/api-extractor to v7.51.1 ([#45](https://github.com/Forsakringskassan/vite-lib-config/issues/45)) ([196b1e5](https://github.com/Forsakringskassan/vite-lib-config/commit/196b1e53e6c4da4d13476fe483b384db1aa715e5))

## [3.4.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.4.3...v3.4.4) (2025-02-28)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.50.1 ([7a18d13](https://github.com/Forsakringskassan/vite-lib-config/commit/7a18d13abd9665da0ea101607212c8496ffe768b))

## [3.4.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.4.2...v3.4.3) (2025-02-17)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.50.0 ([7fc001a](https://github.com/Forsakringskassan/vite-lib-config/commit/7fc001a19333f790d7bcb998b9b62f8e18f806c2))
* in dev mode rebuilding internal package is not detected (fixes SFKUI-6500) ([f600cfa](https://github.com/Forsakringskassan/vite-lib-config/commit/f600cfaf314e3556a02e7f97be0bf00a58b3c44f))

## [3.4.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.4.1...v3.4.2) (2025-02-14)

### Bug Fixes

* **deps:** update dependency semver to v7.7.1 ([73c58c8](https://github.com/Forsakringskassan/vite-lib-config/commit/73c58c8bea5ffd4eb1b1d749e9d4ad7d146ab7d6))

## [3.4.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.4.0...v3.4.1) (2025-02-07)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.49.2 ([#42](https://github.com/Forsakringskassan/vite-lib-config/issues/42)) ([42f1344](https://github.com/Forsakringskassan/vite-lib-config/commit/42f13447e26e3db76bd3c5c02ad99dd1990cfbb3))
* **deps:** update dependency semver to v7.7.0 ([293009d](https://github.com/Forsakringskassan/vite-lib-config/commit/293009dcafeb9142b232f8d59c6163fc43266c2b))

## [3.4.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.3.0...v3.4.0) (2025-01-28)

### Features

* export default plugins list ([373a97d](https://github.com/Forsakringskassan/vite-lib-config/commit/373a97de86cc2fb089cb270c95b04ef841c12b19))

### Bug Fixes

* do not throw inside lookupFile ([010edbf](https://github.com/Forsakringskassan/vite-lib-config/commit/010edbfb4c344b220082dfceb4d9785173a7dc94))

## [3.3.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.2.1...v3.3.0) (2025-01-27)

### Features

* allow js and mjs files ([072537f](https://github.com/Forsakringskassan/vite-lib-config/commit/072537f4ce66506c03ee82affeb69f6db760fc90))

## [3.2.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.2.0...v3.2.1) (2025-01-17)

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.49.0 ([bfcc377](https://github.com/Forsakringskassan/vite-lib-config/commit/bfcc377ac24d9c1c2e2cba42053b509623c3a2e0))
* **deps:** update dependency @microsoft/api-extractor to v7.49.1 ([b352eec](https://github.com/Forsakringskassan/vite-lib-config/commit/b352eec156b3339f42ca8be87d020b8d48985a97))

## [3.2.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.1.0...v3.2.0) (2025-01-10)

### Features

* support custom elements with `ce-` prefix ([1a1b776](https://github.com/Forsakringskassan/vite-lib-config/commit/1a1b77649290d7df26d9077ce92527701f9bf088))

## [3.1.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v3.0.0...v3.1.0) (2024-12-20)

### Features

* **deps:** update dependency is-ci to v4 ([92f5a47](https://github.com/Forsakringskassan/vite-lib-config/commit/92f5a4790d06efc6498b77b0055ed45b15e45d49))

### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.48.1 ([e83aa19](https://github.com/Forsakringskassan/vite-lib-config/commit/e83aa19b9e62ad7e7987d90808b560ad3bcff5c2))

## [3.0.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.3.0...v3.0.0) (2024-12-06)


### ⚠ BREAKING CHANGES

* **deps:** require Vite v5 or later

### Features

* **deps:** require vite v5 or later ([6f06eda](https://github.com/Forsakringskassan/vite-lib-config/commit/6f06eda410f0c050aac9cdd1c54abc2c63e513a3))
* **deps:** support vite v6 ([0ddf630](https://github.com/Forsakringskassan/vite-lib-config/commit/0ddf630bbaadb49f2f4de0b38daeb912c5e16980))
* **deps:** update dependency @vitejs/plugin-vue to v5 ([a566bce](https://github.com/Forsakringskassan/vite-lib-config/commit/a566bcee997f7aecf2ca5827be1ec253739fe879))


### Bug Fixes

* fix esm support for vite configuration ([4a2d171](https://github.com/Forsakringskassan/vite-lib-config/commit/4a2d171a55239f1090c78dfcf2f11001587e39f0))

## [2.3.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.2.1...v2.3.0) (2024-12-06)


### Features

* **deps:** support @forsakringskassan/apimock-express v2 ([f408354](https://github.com/Forsakringskassan/vite-lib-config/commit/f4083546facc63de759680c4f96c8aeb19536ff9))

## [2.2.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.2.0...v2.2.1) (2024-11-27)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.12 ([b5b338e](https://github.com/Forsakringskassan/vite-lib-config/commit/b5b338e7a8e03b24fd776faacac3b69d7cdaff74))
* **deps:** update dependency @microsoft/api-extractor to v7.48.0 ([7b3d5d1](https://github.com/Forsakringskassan/vite-lib-config/commit/7b3d5d10f52dd59e48905187ecb2047e4aac000d))
* should not apply babel in devmode ([dc0fb32](https://github.com/Forsakringskassan/vite-lib-config/commit/dc0fb325a515e936a80042788787ddae90453448))

## [2.2.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.1.0...v2.2.0) (2024-11-04)


### Features

* bundle core-js directly in generated bundle ([3914ee5](https://github.com/Forsakringskassan/vite-lib-config/commit/3914ee58378a48d4b197b6a9e82ea2f24948f3c3))

## [2.1.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.0.3...v2.1.0) (2024-11-04)


### Features

* support marking packages as bundled ([a8d59c2](https://github.com/Forsakringskassan/vite-lib-config/commit/a8d59c2562326196a20a32d835a4c886b74a9517))


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.10 ([c33efa0](https://github.com/Forsakringskassan/vite-lib-config/commit/c33efa02974979cda738b767f511927d02855e7c))
* **deps:** update dependency @microsoft/api-extractor to v7.47.11 ([b6abd96](https://github.com/Forsakringskassan/vite-lib-config/commit/b6abd96b5d800768b895c7e42359b4dd722d5c98))
* **deps:** update dependency picocolors to v1.1.1 ([b6bf24f](https://github.com/Forsakringskassan/vite-lib-config/commit/b6bf24f39df70160b3df7f078b71b7d6f64c4450))
* remove resolve.alias mapping ([551a9ed](https://github.com/Forsakringskassan/vite-lib-config/commit/551a9ede7357de5d5e43dc49172fada64043c926)), closes [#2](https://github.com/Forsakringskassan/vite-lib-config/issues/2)

## [2.0.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.0.2...v2.0.3) (2024-09-20)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.8 ([8960abd](https://github.com/Forsakringskassan/vite-lib-config/commit/8960abde905df67fd9b7bc8825793b86172265dd))
* **deps:** update dependency @microsoft/api-extractor to v7.47.9 ([59b93cd](https://github.com/Forsakringskassan/vite-lib-config/commit/59b93cdd0954744e3742a691372c3f73d23367ce))

## [2.0.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.0.1...v2.0.2) (2024-09-13)


### Bug Fixes

* **deps:** update dependency picocolors to v1.1.0 ([e29f71f](https://github.com/Forsakringskassan/vite-lib-config/commit/e29f71f50ee618bc837fd3b7edbc3ee7c6d30d28))

## [2.0.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v2.0.0...v2.0.1) (2024-08-30)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.7 ([422f97e](https://github.com/Forsakringskassan/vite-lib-config/commit/422f97e098ce7893c0c379bac48d22213653c294))

## [2.0.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.8.1...v2.0.0) (2024-08-23)


### ⚠ BREAKING CHANGES

* **deps:** Vue 2 is no longer supported, update to Vue 3
* The folder output structure and filenames has changed.

* `lib/index.cjs.js` has been moved to `dist/cjs/index.cjs.js`
* `lib/index.es.js` has been moved to `dist/esm/index.esm.js`

Previous structure:

```
lib
├── index.cjs.js
├── index.es.js
└── types
    ├── index.d.ts
    └── tsdoc-metadata.json
```

New structure:

```
dist
├── cjs
│   └── index.cjs.js
├── esm
│   └── index.esm.js
└── types
    └─ index.d.ts
```

To adapt to these changes references in your `package.json` must be updated:

```diff
 "exports": {
   ".": {
-    "require": "./lib/index.cjs.js",
-    "import": "./lib/index.es.js"
+    "require": "./dist/cjs/index.cjs.js",
+    "import": "./dist/esm/index.esm.js"
   },
 },
-"main": "./lib/index.cjs.js",
-"module": "./lib/index.es.js"
+"main": "./dist/cjs/index.cjs.js",
+"module": "./dist/esm/index.esm.js"
```

### Features

* always clean output folder before build ([7bc0d60](https://github.com/Forsakringskassan/vite-lib-config/commit/7bc0d6034e587aa4d57e44c18a72a2838218aec9))
* change output folder structure ([813af11](https://github.com/Forsakringskassan/vite-lib-config/commit/813af110d3657fd8043fc90f8f7fbb6ce95f19db))
* **deps:** drop support for Vue 2 ([24ede1f](https://github.com/Forsakringskassan/vite-lib-config/commit/24ede1f45974722bf9eb62263407279a4184b74c))
* generate package.json with type for hybrid packages ([7e8e568](https://github.com/Forsakringskassan/vite-lib-config/commit/7e8e568120c7057583b8788902d4489edb6e54df))

## [1.8.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.8.0...v1.8.1) (2024-08-23)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.6 ([4c89427](https://github.com/Forsakringskassan/vite-lib-config/commit/4c89427920399d136013b8732fa5c7e63cc6cbb1))

## [1.8.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.13...v1.8.0) (2024-08-09)


### Features

* **deps:** require node 18 or later ([ae04a79](https://github.com/Forsakringskassan/vite-lib-config/commit/ae04a79da62bfee4b66427830cce1b954ff8b464))
* **deps:** support vite v5 ([f1e32a4](https://github.com/Forsakringskassan/vite-lib-config/commit/f1e32a4c8877442f77c8150e69610325bf52844d))
* **deps:** update dependency find-up to v7 ([5507e3f](https://github.com/Forsakringskassan/vite-lib-config/commit/5507e3f55202c02b94f5ff42663fd68e911ac270))
* use ESM for CLI binary ([1a9d81f](https://github.com/Forsakringskassan/vite-lib-config/commit/1a9d81ffda4dd7100fafed286ec145b469d312d6))


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.5 ([c5f8ea4](https://github.com/Forsakringskassan/vite-lib-config/commit/c5f8ea4ba9fd83ab4b8130ace3807c7757c870b0))

## [1.7.13](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.12...v1.7.13) (2024-08-02)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.3 ([949f040](https://github.com/Forsakringskassan/vite-lib-config/commit/949f0400902512eea16f841a595bc982db73a2f3))
* **deps:** update dependency @microsoft/api-extractor to v7.47.4 ([d39360a](https://github.com/Forsakringskassan/vite-lib-config/commit/d39360a85404277f8f7ddf0757859bba8252542a))

## [1.7.12](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.11...v1.7.12) (2024-07-26)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.1 ([310c462](https://github.com/Forsakringskassan/vite-lib-config/commit/310c46249975ecb62777951f757bc2fdf0f595b3))
* **deps:** update dependency @microsoft/api-extractor to v7.47.2 ([48afd1f](https://github.com/Forsakringskassan/vite-lib-config/commit/48afd1f79d734b64b60d7bd75650fcea8f8af714))
* **deps:** update dependency semver to v7.6.3 ([2909fba](https://github.com/Forsakringskassan/vite-lib-config/commit/2909fba7f4d31d6cba48dd7c596e6101e9d075e1))

## [1.7.11](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.10...v1.7.11) (2024-07-19)


### Bug Fixes

* **deps:** update dependency glob to v10.4.5 ([bf7323e](https://github.com/Forsakringskassan/vite-lib-config/commit/bf7323e72e591f01eac6888eee254749dec6042d))

## [1.7.10](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.9...v1.7.10) (2024-06-28)


### Bug Fixes

* **deps:** update dependency glob to v10.4.2 ([7f8a8bd](https://github.com/Forsakringskassan/vite-lib-config/commit/7f8a8bde3135d313e67ffd778375c674583dcb59))

## [1.7.9](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.8...v1.7.9) (2024-06-14)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.47.0 ([828618a](https://github.com/Forsakringskassan/vite-lib-config/commit/828618aeeacd012ec005360167b7005293779004))

## [1.7.8](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.7...v1.7.8) (2024-06-07)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.45.0 ([d632400](https://github.com/Forsakringskassan/vite-lib-config/commit/d632400c07730276581d33dc6d1aa073ca612e0f))
* **deps:** update dependency @microsoft/api-extractor to v7.45.1 ([1c14051](https://github.com/Forsakringskassan/vite-lib-config/commit/1c14051c1e6f096d2267a826b819fe6fda95f03f))
* **deps:** update dependency @microsoft/api-extractor to v7.46.1 ([e0df2b3](https://github.com/Forsakringskassan/vite-lib-config/commit/e0df2b32117cf67e216a08e3d87b277e60cd40a7))
* **deps:** update dependency @microsoft/api-extractor to v7.46.2 ([333e6a2](https://github.com/Forsakringskassan/vite-lib-config/commit/333e6a224f1341642c04cd197e0ab9005f2797f9))

## [1.7.7](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.6...v1.7.7) (2024-05-31)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.43.8 ([70484fb](https://github.com/Forsakringskassan/vite-lib-config/commit/70484fb561b1070383cb15cb172585ee7a830b95))
* **deps:** update dependency @microsoft/api-extractor to v7.44.0 ([4dd255d](https://github.com/Forsakringskassan/vite-lib-config/commit/4dd255de73872be868e747585ca52a6ca01bf9e5))
* **deps:** update dependency @microsoft/api-extractor to v7.44.1 ([572fc53](https://github.com/Forsakringskassan/vite-lib-config/commit/572fc530516d2dd5019a49cf86f631b6e25c5d27))
* **deps:** update dependency glob to v10.3.16 ([dc2de6c](https://github.com/Forsakringskassan/vite-lib-config/commit/dc2de6c7adeae56c89fb55f2c9c35877a8bb51f4))
* **deps:** update dependency glob to v10.4.1 ([fe5954f](https://github.com/Forsakringskassan/vite-lib-config/commit/fe5954fbc59f146dcc60e3bd6f782790a8b4de80))

## [1.7.6](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.5...v1.7.6) (2024-05-24)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.43.5 ([5edf93e](https://github.com/Forsakringskassan/vite-lib-config/commit/5edf93ea4695351277627ef0720592d7f014e6aa))
* **deps:** update dependency @microsoft/api-extractor to v7.43.6 ([61e9a6f](https://github.com/Forsakringskassan/vite-lib-config/commit/61e9a6fb925642308355988935bc19883eaf0345))
* **deps:** update dependency @microsoft/api-extractor to v7.43.7 ([16655e9](https://github.com/Forsakringskassan/vite-lib-config/commit/16655e90ff359844b3522f24ae49669bb378e7b3))
* **deps:** update dependency picocolors to v1.0.1 ([b403800](https://github.com/Forsakringskassan/vite-lib-config/commit/b403800936323e9b8cec64360455902e74c53569))

## [1.7.5](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.4...v1.7.5) (2024-05-17)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.43.3 ([fa44850](https://github.com/Forsakringskassan/vite-lib-config/commit/fa4485013822cc2e80e91ee180434c185fb04f75))
* **deps:** update dependency @microsoft/api-extractor to v7.43.4 ([b99742b](https://github.com/Forsakringskassan/vite-lib-config/commit/b99742b27efd587e3c89392e437983235d25a99a))
* **deps:** update dependency glob to v10.3.14 ([5240a12](https://github.com/Forsakringskassan/vite-lib-config/commit/5240a1207cf51b92e79ad1257807f79596dbdc51))
* **deps:** update dependency glob to v10.3.15 ([296d08c](https://github.com/Forsakringskassan/vite-lib-config/commit/296d08c4e1cc5da9ce954c2754682c8c2f23c4e9))
* **deps:** update dependency semver to v7.6.1 ([afda59e](https://github.com/Forsakringskassan/vite-lib-config/commit/afda59e842488c164860f736f69c0056b86b6dea))
* **deps:** update dependency semver to v7.6.2 ([d3e2138](https://github.com/Forsakringskassan/vite-lib-config/commit/d3e21381fe4b736f2d3f3c92a5ccf2a2aafdc15c))

## [1.7.4](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.3...v1.7.4) (2024-05-10)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.43.2 ([703f018](https://github.com/Forsakringskassan/vite-lib-config/commit/703f018a4139dbc0189eb1b09a9e2ac2ac9745e5))

## [1.7.3](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.2...v1.7.3) (2024-04-19)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.43.1 ([6af6b26](https://github.com/Forsakringskassan/vite-lib-config/commit/6af6b263abb4aca1f8b952cb992627d747286025))
* **deps:** update dependency dedent to v1.5.3 ([b1aa21c](https://github.com/Forsakringskassan/vite-lib-config/commit/b1aa21cdf04fe8e81c894749f1539c2c4f35085a))

## [1.7.2](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.1...v1.7.2) (2024-04-12)


### Bug Fixes

* **deps:** update dependency glob to v10.3.12 ([5f9e3a9](https://github.com/Forsakringskassan/vite-lib-config/commit/5f9e3a9b6b4fa33a24274a2966aca27498d1e8cf))

## [1.7.1](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.7.0...v1.7.1) (2024-04-05)


### Bug Fixes

* **deps:** update dependency @microsoft/api-extractor to v7.43.0 ([85db2ea](https://github.com/Forsakringskassan/vite-lib-config/commit/85db2eabf6e74460066ef7dca365e64143742126))

## [1.7.0](https://github.com/Forsakringskassan/vite-lib-config/compare/v1.6.0...v1.7.0) (2024-03-11)


### Features

* initial public version ([a18d8bf](https://github.com/Forsakringskassan/vite-lib-config/commit/a18d8bfb03e2a1296fee2a8e023176d459fb114e))
