import process from "node:process";

export default {
  git: {
    commitMessage: "release: v${version}",
    tagName: "v${version}",
    requireCleanWorkingDir: true,
    requireUpstream: true,
    requireBranch: "main",
    tag: true,
    commit: true,
  },
  github: {
    release: true,
  },
  npm: {
    publish: true,
    // In the Release workflow, npm authenticates through trusted publishing (OIDC) only at
    // publish time, so release-it's up-front `npm whoami`/collaborator checks would fail there.
    // Local releases keep the checks.
    skipChecks: process.env.GITHUB_ACTIONS === "true",
    // The trusted publisher on npmjs.com is stage-only (it rejects a plain `npm publish`), so the
    // workflow submits with `npm stage publish`. The version only goes live once a maintainer
    // approves it with 2FA: `npm stage approve <id>`, or the "Staged" tab on npmjs.com.
    stage: process.env.GITHUB_ACTIONS === "true",
  },
  hooks: {
    "before:init": [
      "yarn prettier . --check",
      "yarn tsc --noEmit",
      "yarn eslint .",
      "yarn test",
    ],
    "after:bump": "yarn build",
  },
};
