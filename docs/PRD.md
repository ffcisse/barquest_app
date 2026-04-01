# Product Requirements Document

## Product Name

BarQuest

## Problem

Calisthenics athletes often piece together training plans from scattered videos, notes apps, and memory. That makes progression unclear and progress hard to feel.

## User

- Beginner to intermediate calisthenics athletes
- Home, gym, or park trainees
- Users motivated by visible progression and gamified consistency

## Job To Be Done

When I am training for a calisthenics skill, I want a clear path, a place to log my work, and a way to see progress so I stay motivated and consistent.

## MVP Success Criteria

- User can browse skills
- User can start a skill quest
- User can complete progression milestones
- User can log workouts
- User can upload a photo or video
- User can see XP, streak, and badges update

## Non-Goals

- No social network in v1
- No AI pose analysis in v1
- No coaching marketplace in v1
- No advanced analytics in v1

## Functional Requirements

### Skill System

- The app stores a list of starter skills
- Each skill has category, difficulty, progressions, equipment, tips, and drills
- Users can mark a skill active or inactive

### Progression Tracking

- Users can complete or undo milestones
- Completing milestones updates percent progress
- Completing milestones awards XP

### Workout Logging

- Users can create a workout entry
- Each workout links to a skill
- Workout entries display in recent training history

### Progress Media

- Users can upload a photo or video
- Media attaches to a skill
- Media displays in the progress vault

### Motivation System

- XP and levels update from actions
- Streak increments from workouts
- Badges can unlock from progress

## Technical Requirements

- Runs as a static web app
- Stores state in browser `localStorage`
- No backend required for prototype use
- Responsive for desktop and mobile

## Risks

- Browser object URL uploads are prototype-only and not durable across refresh in all cases
- `localStorage` is single-device only
- This prototype is not yet production-grade for App Store deployment

## Next Build Step

Port the MVP into a native iOS app with:

- SwiftUI
- Supabase or Firebase
- Cloud storage for media
- Auth
- RevenueCat
