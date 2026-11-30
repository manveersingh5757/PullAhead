# PullAhead — Proposed System Architecture

## Design Objective

Develop a focused, location-aware application that helps truck drivers discover and navigate to upcoming rest areas with minimal interaction.

## Proposed Components

### Frontend

React and TypeScript application providing:

- Current location information.
- Upcoming rest-area display.
- Navigation and skip controls.
- Announcement preferences.
- Location permission handling.

### Decision Engine

Independent application logic responsible for:

- Angle normalization.
- Direction classification.
- Distance validation.
- Rest-area filtering and prioritization.
- Announcement eligibility.
- Tracking and skip state.

### Backend

Node.js and Express REST API providing:

- Rest-area information.
- Geographic queries.
- Data updates and retrieval.

### Database

PostgreSQL with PostGIS is proposed for storing and querying geographic information.

Permanent rest-area records should remain separate from temporary journey state.

### Data Sources

- Ontario 511 truck rest-area information.
- Independently recorded driver observations.
- Verified supplemental location information.

Source licensing, provenance and accuracy must be reviewed before publication.

### Navigation

The initial MVP is proposed to launch external navigation rather than implement a complete embedded navigation engine.

Truck-routing compatibility and entrance accessibility remain important unresolved requirements.

## Proposed Data Flow

GPS input → Rest-area retrieval → Decision engine → Prioritized upcoming rest area → User interface → Optional external navigation.

## Design Principles

- Separation of concerns.
- Reusable application logic.
- Predictable function contracts.
- Defensive input validation.
- Immutable state updates where appropriate.
- Minimal driver interaction.
- Automated testing.
- Transparent AI assistance.

## Current Limitations

The preliminary algorithms use distance and compass direction. These signals alone cannot reliably establish road connectivity, legal truck routes or actual rest-area accessibility.

Production use requires additional routing information, verification and testing.

## Status

Proposed architecture. Implementation and technical validation are pending.