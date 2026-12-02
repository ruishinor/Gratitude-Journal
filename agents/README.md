# Engineering workflows
- Resume: reconcile refs, PRs, checks and checkpoint.
- Investigate: trace implementation and reproduce where practical.
- Implement: small reversible changes; preserve contracts.
- Verify: inspect diff, test affected flows with synthetic data and record limitations.
- Ship: verify head, required checks and merge result. No Vercel deployment.

On recurring failures retrieve the first failed step and logs before another patch.
