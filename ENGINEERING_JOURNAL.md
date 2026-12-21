# PullAhead — Engineering Decision Journal

**Developer:** Manveer Singh  
**Project initiated:** November 2026  
**Last updated:** December 2, 2026

## 1. Problem Identification

The project originates from practical experience as a professional truck driver travelling through Northern Ontario.

The developer identified the need for a simple way to discover upcoming roadside pullouts without manually searching through navigation applications.

The intended experience is to open the application, immediately identify the next suitable stopping location and initiate navigation with minimal driver interaction.

## 2. Human-Led Product Decisions

| Decision | Developer's reasoning |
|---|---|
| Focus on upcoming rest areas | Locations behind the truck are generally irrelevant to the immediate journey. |
| Prevent repeated announcements | Frequent GPS updates should not cause repeated voice notifications. |
| Reset announcement eligibility | Drivers may return along the same highway or make a U-turn. |
| Combine distance history and direction | Multiple signals can improve passing detection. |
| Track one active rest area | Avoid overwhelming the driver with multiple announcements. |
| Provide one-tap skipping | Drivers should be able to reject a stop and discover the next one. |
| Separate display from announcements | A distant rest area can remain visible without triggering a premature announcement. |
| Provide visual navigation | Distance information alone may be insufficient to locate an entrance. |
| Complement existing navigation applications | Solve a focused problem rather than replace comprehensive truck navigation software. |
| Prioritize immediate discovery | Nationwide maps requiring manual interaction may be inconvenient when a driver urgently needs to stop. |
| Combine multiple data sources | Official datasets and driver observations may provide complementary coverage. |
| Delegate repetitive data preparation to AI | Preserve development time for engineering, architecture, testing and learning. |
| Support opposite-side pullouts | Suitable stopping locations should not be excluded solely because they are across the highway. |
| Display a same-side alternative | Drivers should know the nearest available stop and the nearest same-side option. |
| Develop before expanding coverage | Validate the prototype with a small dataset before investing in additional data collection. |

## 3. Algorithm Development

| Component | Implementation status |
|---|---|
| Compass angle normalization | Implemented and tested |
| Shortest angular difference | Implemented; final test execution to be confirmed |
| Direction classification | Designed |
| Configurable announcement distance | Designed |
| Input validation | Designed |
| Rest-area filtering and selection | Designed |
| Historical minimum-distance tracking | Proposed |
| Announcement state management | Designed |
| Immutable object and array updates | Practiced |
| Geographic distance calculations | Pending |
| Geographic bearing calculations | Pending |
| Same-side and opposite-side selection | Designed |
| Live GPS integration | Pending |

Proposed functionality is not represented as completed software.

## 4. Learning and Demonstrated Understanding

The developer has independently completed reasoning and implementation exercises involving:

- Array filtering, mapping and reduction.
- Boolean expressions and short-circuit evaluation.
- Object references and shallow copying.
- Selective immutable updates.
- Object destructuring.
- Reusable function parameters.
- Identification of hardcoded values.
- Separation of validation from business logic.
- JavaScript modules and imports.
- Automated unit testing.
- Test-driven development.
- API integration and JSON processing.
- Environment variables and credential protection.
- Unique value extraction using JavaScript Sets.

Areas requiring further practice include independent implementation, syntax accuracy, asynchronous programming, function composition, geographic computing, architecture and comprehensive testing.

## 5. Mistakes and Engineering Lessons

### Exact-zero distance

An initial proposal relied on distance reaching zero. Discussion identified that GPS inaccuracies could prevent this condition from occurring.

**Lesson:** Real-world sensor information requires tolerance and uncertainty handling.

### Direction-only detection

Direction and distance changes can incorrectly indicate that a rest area has been passed when a truck turns onto another road.

**Lesson:** Combine historical observations with road connectivity and route information.

### Array index versus identity

Updating a rest area using its array position can modify the wrong object after sorting.

**Lesson:** Use stable identifiers instead of changing array positions.

### Inconsistent return types

Returning an error string from a Boolean decision function can trigger unintended behaviour because non-empty strings are truthy.

**Lesson:** Maintain predictable function contracts.

### Incomplete test coverage

An independently developed angular difference algorithm passed the original test scenarios despite incorrectly handling certain reverse-direction inputs.

An additional test exposed the limitation, and the developer corrected the algorithm.

**Lesson:** Passing all existing tests does not guarantee correctness. Test coverage must include boundary conditions and alternative scenarios.

### Inappropriate use of AI

An AI-generated iPhone shortcut used a cloud language model to calculate sequential filenames. The model returned natural-language text instead of a number.

The implementation was replaced with deterministic mathematical and text-processing actions.

**Lesson:** Use conventional programming for predictable operations and AI where interpretation or reasoning provides meaningful value.

## 6. Development Milestones

### November 2026 — Project Foundation

Established the PullAhead repository, initial architecture, engineering documentation and AI usage policy.

Designed the preliminary alert engine, angle calculations, direction classification, rest-area selection and announcement state management.

The initial implementation strategy prioritizes a lightweight application with minimal driver interaction.

### December 2, 2026 — Algorithm Development and Testing

Introduced Node.js built-in unit testing and practiced the Red–Green–Refactor development cycle.

The developer independently proposed a shorter angular difference algorithm by normalizing the subtraction of two angles rather than normalizing both angles separately.

An additional test exposed an incorrect clockwise-only calculation. The developer corrected the implementation using Math.min() to select the shortest angular path.

AI assisted with test-case design, code review and explanations.

VS Code Auto Save and Node.js watch mode were introduced to reduce repetitive development operations.

### December 2, 2026 — Data Acquisition and Workflow Automation

**Problem:** Ontario 511 returned 121 truck rest-area records across Ontario. The developer identified potential coverage limitations for smaller roadside pullouts using professional trucking experience.

**Investigation:** Explored Ontario 511, shared Google Maps lists, Google Takeout and OpenStreetMap. Comprehensive automated data extraction was not established.

**Decision:** Collect an initial dataset manually using driver-confirmed truck-suitable locations.

**Automation:** Developed an iPhone shortcut to capture, sequentially name and store screenshots in iCloud. Replaced unreliable AI-based filename generation with deterministic mathematical operations.

**AI contribution:** Research, API integration guidance, shortcut debugging, screenshot interpretation, coordinate extraction, direction classification and JSON generation.

**Product decision:** Display the nearest upcoming accessible pullout and the nearest same-side alternative, with safety warnings for opposite-side access.

**Result:** Collected 25 locations and established a repeatable data collection workflow.

**Next step:** Pause data collection and develop the prototype before expanding geographical coverage.

**Limitations:** Data reuse permissions, legal access, seasonal availability and remaining direction classifications require verification.

## 7. Data Collection Checkpoint

**Target corridor:** Highway 11, North Bay to Nipigon, Ontario.

| Property | Value |
|---|---|
| Locations collected | 25 |
| Roadside pullouts | 23 |
| Large rest areas | 1 |
| Truck stops | 1 |
| First ID | H11-001 |
| Last ID | H11-025 |
| Next ID | H11-026 |
| Starting coordinates | 46.6086491, -79.6535309 |
| Last collected coordinates | 48.9038974, -80.9209381 |
| Collection status | Paused for prototype development |

### Collection conventions

- TW: Toronto towards Winnipeg.
- WT: Winnipeg towards Toronto.
- Direction indicates the preferred same-side approach.
- Submitted locations are driver-confirmed as truck-suitable.
- Opposite-side accessibility is assumed from the developer's reported experience unless explicitly excluded.
- Current legal restrictions and operating conditions require independent verification.

### Screenshot storage

iCloud Drive/PullAhead/Highway11/Screenshots

Screenshots are automatically assigned sequential filenames such as H11-001.png using an iPhone shortcut.

The image identifier corresponds to its database record.

Google Maps imagery is retained for internal reference pending resolution of applicable usage permissions.

## 8. Open Engineering Questions

- Reliable detection of upcoming rest areas on curved highways.
- Verification of tractor-trailer accessibility and legal stopping conditions.
- Accurate entrance coordinates.
- Data licensing and attribution.
- Handling GPS inaccuracies and missing readings.
- Offline availability.
- Navigation handoff to truck-compatible routing applications.
- Reliable state reset after passing or skipping.
- Safe presentation of opposite-side access information.
- Comparison with existing trucking applications.

## 9. Next Development Objectives

- Import and validate the initial JSON dataset.
- Calculate geographic distances and bearings.
- Simulate truck movement using sample GPS coordinates.
- Identify upcoming stopping locations.
- Implement same-side and opposite-side selection.
- Complete and test the alert engine.
- Develop a minimal mobile interface.
- Integrate live GPS and voice notifications.
- Validate the prototype before expanding the dataset.

## 10. Journal Maintenance

Future entries should focus on significant engineering decisions rather than routine implementation steps.

Each milestone should briefly document:

- Engineering problem.
- Alternatives considered.
- Developer's reasoning and final decision.
- AI contributions.
- Implementation and testing evidence.
- Remaining limitations.

Routine code changes should primarily be recorded through Git commits.

Milestone entries should generally remain within 150–250 words unless additional architectural detail is necessary.

This journal documents actual development decisions, demonstrated learning and AI-assisted engineering. Proposed features are not represented as completed software.
## December 16, 2026 — Conditional Search Optimization

### Initial approach

Retrieve the nearest overall pullout and the nearest same-side pullout independently. Compare their IDs using a dedicated boolean function to prevent duplicate results.

### Problem identified

While reviewing null-handling scenarios, I recognized that the comparison function could return false both when the pullouts were identical and when no pullouts existed. This required separate existence checks in the calling logic.

### Revised approach

- Retrieve the nearest overall pullout first.
- Stop if no eligible pullout exists.
- Compare its direction with the truck's direction.
- Perform a second search only when the nearest pullout is on the opposite side.
- Display the same-side alternative only if it exists.

### Engineering benefits

- Eliminates unnecessary searches.
- Removes the need for a dedicated ID comparison function.
- Simplifies conditional logic.
- Preserves the original product requirements.

The time complexity remains O(n) with respect to the pullout count when skip-history lookup cost is held constant. However, the revised approach reduces unnecessary array traversals.

### Status

Design agreed upon. Implementation and testing pending.