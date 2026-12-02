# Security review and release gates

The journal is a public static site. Writing in the open page may be sensitive. The application keeps unfinished writing in page memory. Explicit form submission crosses the Formspree boundary. Optional visits and prompt counts cross the GoatCounter boundary. The typed text may be reviewed and selected for the checked-in community gallery by a maintainer. Visitors can contact Holf Services about submissions. Protect provider access, published content, and the release process separately.

## Verified in the current source and tests

| Area | Evidence |
| --- | --- |
| Privileged access | The built site contains no admin login, credential input or authenticated provider client. Startup and local reset try to clear the retired `adminToken` browser key. |
| Drafts and submission | Tests use synthetic form bodies and check that editing alone sends nothing. The app preserves input on uncertain results and clears it only after acknowledgement. Responses never update the gallery automatically. |
| Browser preferences | The reset touches application-owned keys only, preserves the draft and reports partial failure. The export contains settings and a prompt count. |
| Provider requests | The initial page, fonts and scripts are same-origin. Analytics sends fixed labels with an affirmative choice and no referrer or credentials. When storage is writable, withdrawal updates other open tabs on the same origin. Browsers may already have delivered earlier requests. |
| Publication and headers | `dist/` contains only the runtime, fonts, font licenses and `_headers`. Automated tests check the response policy, content types and exclusion of development and archive paths. Live hosting behavior requires verification during an authorized release. |

## Historical exposure

At intake, a values-suppressed scan of 39 reachable revisions found credential-shaped bearer literals in 15 revisions, including legacy HTML and earlier root runtime files. Previous source review identified the GoatCounter API credential. The scan did not test whether a value still works and did not put values in this review or tool output. The 899 paths under the two retired directories at the pre-refactor revision include copied tooling and historical pages. No license or notice was found among those tracked paths. That inventory does not establish the rights for every historical file.

The current publication output excludes those files. The repository and historical refs remain public. Credential revocation, access to historical deployments, and rights for historical copies require separate confirmation. Keep evidence of these checks out of public issues when it would reveal credentials, private submissions, or personal information. [Release gate issue #2](https://github.com/ruishinor/Gratitude-Journal/issues/2)

## Owner actions before release

- **GoatCounter**. Revoke or confirm revocation of the exposed API credential in the account dashboard. Check token activity if available. Confirm that the correct site receives the intended page and prompt counters and that provider settings and retention match the privacy statement. Review historical deployments that may still expose earlier files.
- **Historical material**. Confirm provenance and redistribution rights for copied files. Check for private content in the older public revisions. If removal is necessary, decide on provider cleanup and any Git history changes separately after preserving authorized work.
- **Formspree**. Confirm ownership of both endpoint IDs, the destination mailbox, spam filtering, CORS and acknowledgement behavior for the production origin, access for reviewers, retention, and deletion. Check a synthetic submission only with an agreed test route or authorization. These dashboard and delivery checks are independent of the intercepted browser tests.
- **Moderation and removal**. Confirm who reads the contact mailbox and reviews notes for publication permission and identifying or sensitive details. On a removal request, locate the note with minimal information, remove any published entry through the normal repository and release workflow, and handle the Formspree record and mailbox copies under the confirmed retention policy. Confirm the privacy information and contact process with the publisher before release.
- **GitHub controls**. At intake GitHub reported `main` as unprotected and returned no active branch rules. The installation could read checks and merge validated PRs, but administrative detail endpoints returned HTTP 403. The owner can require pull requests and the `verify` check on `main` in GitHub settings and confirm how administrator exceptions work.
- **Manual accessibility**. Check a physical phone with the keyboard open, dark and light mode, form failure and modal scroll. Use VoiceOver or TalkBack and a desktop screen reader to confirm prompt, dialog, form status and focus announcements. Automated browser checks and axe leave some contrast combinations for manual review.

## Release and rollback

Keep `git.deploymentEnabled` set to `false` while the hold is in force. For a separately authorized release, record the reviewed `main` SHA and successful Actions run, then verify the approved hosting project, the built file list, live response headers, pre-consent network behavior and provider configuration. Keep the release SHA and deployment ID together.

If a release needs rollback, use an earlier reviewed deployment only if it passed the same publication and credential checks. Otherwise keep serving access on hold and prepare a tested revert through the normal pull request workflow. Any provider promotion or rollback requires separate release authorization. The existing historical deployment does not establish a safe rollback candidate.
