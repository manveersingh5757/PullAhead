# AI Usage and Contribution Transparency

PullAhead is developed using a human-led, AI-assisted engineering workflow.

## Human Contributions

- Identification of the real-world trucking problem.
- Product requirements informed by professional driving experience.
- User experience decisions.
- Algorithm proposals and reasoning exercises.
- Evaluation of suggested technical approaches.
- Responsibility for testing, verification and final decisions.

## Collaborative Contributions

AI assists with:

- JavaScript and software engineering education.
- Algorithm refinement.
- Identification of edge cases.
- Code review and debugging guidance.
- Architecture discussions.
- Documentation drafting.
- Competitive research.

## Planned AI-Delegated Tasks

- Data extraction and standardization.
- Duplicate detection assistance.
- Repetitive code and boilerplate generation.
- SQL import script generation.
- Documentation formatting.
- Test-case generation assistance.

## Verification Policy

AI-generated code and information must be reviewed before acceptance.

AI must not fabricate coordinates, parking availability, road accessibility or safety-related information.

The developer is responsible for understanding the application's behaviour and verifying its implementation.

## Current Status

As of November 2026, AI has assisted with education, preliminary design, code examples and documentation. Automated data processing and complete application implementation remain pending.

The purpose of AI assistance is to improve engineering productivity without replacing independent reasoning or technical understanding.

### December 16, 2026 — Selection Logic Optimization

I independently proposed retrieving two pullouts, comparing their IDs and handling null results.

During the design review, I questioned redundant null checks and the relationship between the two search results. AI suggested conditionally executing the second search based on the nearest pullout's direction.

I evaluated both nearest-first and same-side-first strategies against the application's original requirements.

The nearest-first strategy was retained because it preserves urgent stopping opportunities while providing a same-side alternative when available.

Implementation will be completed independently, with AI assisting in code review and testing guidance.

AI assisted with removing obsolete debugging code, unused imports, formatting, function organization and correcting the opposite-side warning condition. The existing selection and tracking algorithms were preserved.