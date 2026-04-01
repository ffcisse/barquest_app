# Component Spec

## Design Tokens

### Colors

- `--navy`: primary structure and high-contrast text
- `--green`: progress and completion
- `--orange`: CTAs and reward states
- `--blue`: secondary energy and neutral highlights
- `--yellow`: playful accent
- `--cream`: warm background base

### Typography

- Heading font: `Baloo 2`
- Body font: `Plus Jakarta Sans`

### Radius

- Hero and large panels: 32px
- Standard cards: 24px
- Inputs and compact elements: 18px

## Core Components

### Hero Card

- Purpose: highlight current quest and fast actions
- Inputs: focus skill, XP, level, streak
- States: default

### Skill Card

- Purpose: browse and select quests
- Inputs: icon, title, category, difficulty, progress, quest state
- States: active, inactive

### Skill Detail Drawer

- Purpose: show full quest information without leaving context
- Inputs: progressions, tips, mistakes, drills, equipment, uploads
- States: open, closed

### Quest Node

- Purpose: complete or undo a milestone
- Inputs: milestone label, completed state
- States: complete, incomplete

### Workout Modal

- Purpose: capture a session with low friction
- Inputs: title, linked skill, exercises, notes
- States: open, closed, submit

### Upload Modal

- Purpose: save progress proof
- Inputs: file, skill, milestone, notes
- States: open, closed, submit

### Activity Item

- Purpose: reinforce reward loop
- Inputs: event text, metadata

### Badge Card

- Purpose: collectible identity and progression
- Inputs: badge title, badge description

## Native Build Translation

For SwiftUI later, these map cleanly to:

- `QuestHeroView`
- `SkillCardView`
- `SkillDetailSheet`
- `MilestoneRow`
- `WorkoutLogSheet`
- `ProofUploadSheet`
- `ActivityFeedView`
- `BadgeGridView`
