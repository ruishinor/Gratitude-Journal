# Engineering workflows

- **Resume**. Reconcile the live main revision, branches, open pull requests and check results with the checkpoint.
- **Investigate**. Trace the behavior from the normal entry point. Reproduce it with synthetic data where practical. Inspect the first failed CI step and its logs before changing code.
- **Implement**. Keep a scoped branch and a reversible change. Preserve prompts, gallery content and existing data. Keep the runtime dependency-free unless requirements change.
- **Verify**. Check the actual diff, run the affected tests and build, and record which revision the evidence covers. Intercept external requests for synthetic browser tests.
- **Merge**. Verify the candidate head and checks, merge through the pull request, and confirm the resulting `main` and its checks. Leave the Vercel deployment hold in place.

These steps adapt the relevant [engineering template workflows](https://github.com/ruishinor/engineering-template/blob/main/.agents/README.md). This repository’s instructions and the checkpoint remain canonical for this project.
