# PullAhead — Engineering Decision Journal

**Developer:** Manveer Singh  
**Project initiated:** November 2026

## 1. Problem Identification

The project originates from practical experience as a professional truck driver travelling through Northern Ontario.

The developer identified the need for a simple way to discover upcoming roadside pullouts without manually searching through a navigation application.

The intended experience is to open the application, immediately identify the next suitable rest area and initiate navigation with minimal interaction.

## 2. Human-Led Product Decisions

| Decision | Developer's reasoning |
|---|---|
| Focus on upcoming rest areas | Locations behind the truck are generally irrelevant to the immediate journey. |
| Prevent repeated announcements | Frequent GPS updates should not cause repeated voice notifications. |
| Reset announcement eligibility after passing | Drivers may return along the same highway or make a U-turn. |
| Combine distance history and direction | Multiple signals can improve passing detection compared with a single distance reading. |
| Track one upcoming rest area | Avoid overwhelming the driver with multiple announcements. |
| Provide one-tap skipping | Drivers should be able to reject an unsuitable stop and discover the next one. |
| Separate display from announcements | A distant rest area can remain visible without triggering a premature voice announcement. |
| Provide visual navigation | Distance information alone may be insufficient to locate a rest-area entrance. |
| Complement existing navigation applications | PullAhead should solve a focused problem rather than replace comprehensive truck navigation software. |
| Prioritize immediate discovery | A nationwide map requiring manual interaction may be inconvenient when a driver urgently needs a break. |
| Combine multiple data sources | Personal observations and Ontario 511 data may provide complementary coverage. |
| Delegate repetitive data preparation to AI | Preserve development time for engineering, architecture, testing and learning. |

## 3. Algorithm Development

The following concepts were explored collaboratively during development sessions:

- Compass angle normalization.
- Shortest angular difference.
- Direction classification.
- Configurable announcement distance.
- Input validation.
- Filtering and sorting rest-area collections.
- Historical minimum-distance tracking.
- Announcement state management.
- Immutable object and array updates.
- Defensive handling of missing data.

These algorithms remain preliminary until implemented and tested.

## 4. Learning and Demonstrated Understanding

The developer has independently completed reasoning exercises involving:

- Array filtering and sorting.
- Boolean expressions and short-circuit evaluation.
- Object references and shallow copying.
- Selective immutable updates.
- Object destructuring.
- Reusable function parameters.
- Identification of hardcoded values.
- Separation of validation from business logic.

Areas requiring further practice include independent code implementation, JavaScript syntax accuracy, function composition, architecture, automated testing and database engineering.

## 5. Mistakes and Engineering Lessons

### Exact-zero distance

An initial proposal relied on distance reaching zero. Discussion identified that GPS inaccuracies could prevent this condition from occurring.

Lesson: Real-world sensor information requires tolerance and uncertainty handling.

### Direction-only detection

Direction and distance changes can incorrectly indicate that a rest area has been passed when a truck turns onto another road.

Lesson: Combine historical observations with road connectivity and route information.

### Array index versus identity

Updating a rest area using its array position can modify the wrong object after sorting.

Lesson: Use stable identifiers instead of changing array positions.

### Inconsistent return types

Returning an error string from a Boolean decision function can trigger unintended behaviour because non-empty strings are truthy.

Lesson: Maintain predictable function contracts.

## 6. Open Engineering Questions

- Reliable detection of upcoming rest areas on curved highways.
- Verification of tractor-trailer accessibility.
- Accurate entrance coordinates.
- Data licensing and attribution.
- Handling GPS inaccuracies and missing readings.
- Offline availability.
- Navigation handoff to truck-compatible routing applications.
- Reliable state reset after passing or skipping.
- Comparison with existing trucking applications.

## 7. Journal Maintenance

Future entries should record:

- Date and engineering problem.
- Developer's initial reasoning.
- Alternatives considered.
- AI contributions.
- Final decision and trade-offs.
- Implementation reference.
- Testing evidence.
- Remaining limitations.

This journal documents actual development discussions and demonstrated learning. Proposed features are not represented as completed software.