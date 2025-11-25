# Charisma30 – Project Specification

## 1. Project Overview
**Goal:**  
Create a 30-day charisma training mobile app that helps users improve confidence, presence, and communication through daily lessons, exercises, and progress tracking.

**Vision:**  
To make charisma a habit — not a mystery.

**Platforms:**  
iOS + Android (using React Native / Expo)

**Design style:**  
Minimal, light mode, calm and motivating tone.

---

## 2. Core Features
| Feature | Description |
|----------|--------------|
| 30-Day Program | Structured daily lessons with theory and exercises. |
| Lesson Content | Text (and possibly audio/video) lessons for each day. |
| Exercises | Actionable daily challenges and reflection input. |
| Progress Tracking | Shows user completion, streaks, and motivation. |
| Onboarding | Welcomes user, sets motivation, collects goals. |
| Profile | User info, preferences, and reminder settings. |
| Completion Flow | Celebrates daily progress with positive reinforcement. |

*(Optional Future Features: Flashcards, Habit Tracker, AI Coach)*

---

## 3. User Flow Summary
```
Onboarding → Home → Lesson → Exercise → Completion → Progress → Profile
```
- **Onboarding:** 3-slide intro + personalization  
- **Home:** Shows daily lesson, progress bar, streak  
- **Lesson:** Content screen + “Continue to Exercise”  
- **Exercise:** Action screen + reflection/journal  
- **Completion:** Celebration modal + streak update  
- **Progress:** Overview of all days completed  
- **Profile:** Settings + restart + theme toggle  

---

## 4. Data Model (Draft)
```ts
// Lesson
{
  id: number;
  title: string;
  description: string;
  content: string;
  exercises: string[];
  day: number;
}

// User Progress
{
  userId: string;
  completedDays: number[];
  streakCount: number;
  lastCompleted: Date | null;
}
```
*(Future tables: flashcards, habits, journal entries)*

---

## 5. UI Components
| Screen | Key UI Elements |
|--------|------------------|
| Onboarding | Slides, skip/start button |
| Home | Progress bar, “Start Lesson”, streak counter |
| Lesson | Scrollable text, “Next” button |
| Exercise | Input box / checkbox, “Mark as Done” |
| Completion | Animation / emoji, motivational quote |
| Progress | Calendar / bar chart of days done |
| Profile | Settings list, reminders, reset |

---

## 6. Design Guidelines
- **Colors:** White background, gray/indigo accents  
- **Typography:** Sans-serif (friendly, legible)  
- **Tone:** Calm, encouraging, empowering  
- **Layout:** Vertical scrolling, big tap targets, minimal distractions  

---

## 7. Technical Stack
- **Framework:** React Native (Expo)  
- **UI:** NativeWind or Tailwind RN  
- **Backend:** Supabase (auth + database)  
- **Animations:** Framer Motion / Reanimated  
- **Notifications:** Expo Notifications API  

---

## 8. Milestones (MVP Roadmap)
| Phase | Goal | Deliverables |
|--------|------|--------------|
| Phase 1 | Structure | Onboarding, Home, Lesson, Progress |
| Phase 2 | Content | Add 30 lessons & exercises |
| Phase 3 | UX Polish | Completion flow, streaks |
| Phase 4 | Optional Add-ons | Flashcards, habit tracker, AI coach |

---

## 9. App Identity
**Tone:** Supportive mentor — “You’ve got this.”  
**Emotion:** Calm confidence.  
**Voice:** Friendly, encouraging, direct.  
**Logo idea:** Simple sunburst or speech bubble icon.
