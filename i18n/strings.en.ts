/*
  English UI strings — the SOURCE OF TRUTH key set. Every other language
  (strings.it/fr/es) is a Partial of these keys and falls back here for anything
  it hasn't translated yet (see hooks/useT.ts). Values may contain `{var}`
  placeholders, interpolated by useT (e.g. "Day {day} of 30").

  Migration is incremental: as hardcoded copy across screens/components is
  replaced with t("key"), add the key here first, then translate it in each
  language file. Keys are dot-namespaced by area.
*/

export const en = {
  // Common
  "common.cancel": "Cancel",
  "common.close": "Close",
  "common.later": "Later",
  "common.next": "Next",
  "common.ok": "OK",
  "common.continue": "Continue",
  "common.skip": "Skip",
  "common.done": "Done",
  "common.gotIt": "Got it",

  // Quiz runner (MultipleChoiceQuiz)
  "quiz.questionOf": "Question {current} of {total}",
  "quiz.nextQuestion": "Next Question",
  "quiz.seeResults": "See Results",
  "quiz.complete": "Quiz Complete!",
  "quiz.resultMessage": "You answered {score} out of {total} correctly.",
  "quiz.tryAgain": "Try Again",
  "quiz.backToLesson": "Back to Lesson",

  // Flashcard viewer
  "flashcard.question": "Question",
  "flashcard.answer": "Answer",
  "flashcard.tapReveal": "Tap to reveal answer",
  "flashcard.tapQuestion": "Tap to see question",

  // Tool unlock announcement
  "tool.unlocked": "NEW TOOL UNLOCKED",
  "tool.added": "Added to your Toolkit — yours to open anytime.",

  // Tool runners (breathing + grounding players)
  "tool.begin": "Begin",
  "tool.stop": "Stop",
  "tool.finish": "Finish",
  "tool.breatheIn": "Breathe in",
  "tool.breatheOut": "Breathe out",
  "tool.breathReset": "Nice — you're reset",
  "tool.breathHint": "Breathe in {in}, out {out}",
  "tool.groundReset": "Nice — you're grounded",
  "tool.groundIntro":
    "Pick a reset for when you feel anxious, tense, or overwhelmed.",

  // Toolkit screen
  "toolkit.available": "AVAILABLE",
  "toolkit.upcoming": "UPCOMING",
  "toolkit.emptyTitle": "Your toolkit is filling up",
  "toolkit.emptyText":
    "Complete lessons to unlock reusable tools. They'll collect here for you to open anytime.",
  "toolkit.unlocksDay": "Unlocks on Day {day}",
  "toolkit.lockedA11y": "{tool}, unlocks on day {day}",

  // Practice categories (filter chips on the Practice Library)
  "category.calm": "Calm",
  "category.body": "Body",
  "category.voice": "Voice",
  "category.listening": "Listening",
  "category.clarity": "Clarity",
  "category.connection": "Connection",
  "category.practice": "Practice",

  // Practice Library (TodayTasks screen)
  "tasks.collection": "YOUR COLLECTION",
  "tasks.libraryTitle": "Practice Library",
  "tasks.librarySubtitle":
    "Browse your unlocked practices and add them to your daily routine whenever you're ready.",
  "tasks.moduleLabel": "Module",
  "tasks.categoryLabel": "Category",
  "tasks.noneMatch": "No practices match these filters",
  "tasks.emptyUnlock": "Complete a lesson to unlock your first practice.",
  "tasks.tryDifferent": "Try a different module or category.",
  "tasks.clearFilters": "Clear filters",
  "tasks.addToRoutine": "Add to Routine",
  "tasks.durationQuestion": "How many days do you want to practice this?",
  "tasks.dayCountOne": "{count} day",
  "tasks.dayCountMany": "{count} days",
  "tasks.add": "Add",

  // Reminders screen
  "reminders.heading": "Daily reminders",
  "reminders.intro":
    "A gentle nudge to keep your 30-day journey on track. Reminders stay on your device — nothing leaves your phone.",
  "reminders.blocked":
    "Notifications are blocked. Enable them in your device settings to receive reminders.",
  "reminders.lessonTitle": "Daily lesson",
  "reminders.lessonSubtitle": "A nudge to start today's lesson",
  "reminders.practiceTitle": "Daily practice",
  "reminders.practiceSubtitle": "Reminder to check off your habits",
  "reminders.footnoteOn":
    "Reminders skip days you've already completed and refresh each time you open the app.",
  "reminders.footnoteOff": "Both reminders are off.",
  "reminders.time": "Time",
  "reminders.pickTime": "Pick a time",
  "reminders.set": "Set",
  "reminders.webPickerTitle": "Time picker",
  "reminders.webPickerBody":
    "The native time picker isn't available in the web preview. Open Charisma30 on your phone to change the reminder time.",
  "reminders.offTitle": "Notifications are off",
  "reminders.offBody":
    "To get reminders, allow notifications for Charisma30 in your device settings.",
  "reminders.headsUp": "Heads up",
  "reminders.headsUpBody":
    "Reminder set, but notifications only fire on your iPhone or Android device — not in the web preview.",

  // Completion celebration modal
  "completion.finalTitle": "You did it",
  "completion.finalStreak": "Your 30-day journey is complete.",
  "completion.finalIdentity": "You are now {title}",
  "completion.finalQuote":
    "You set out to stop performing charisma and start living it. The practice is yours now.",
  "completion.dayComplete": "Day {day} Complete!",
  "completion.practicesAdded": "Daily practices added.",
  "completion.youTrained": "You trained: {skill}",
  "completion.becoming": "WHO YOU ARE BECOMING",
  "completion.lift": "You felt {before} → {after} today · +{delta}",
  "completion.upNext": "UP NEXT · DAY {day}",

  // Level-up modal
  "levelUp.title": "Level Up!",
  "levelUp.subtitle": "Keep showing up — your presence is evolving.",

  // Daily-practice celebration modal
  "celebration.title": "Daily Practice Complete!",
  "celebration.points": "+10 Charisma",
  "celebration.subtitle": "You showed up today. Keep building the habit.",

  // Journey-complete card (Home, after Day 30)
  "journey.kicker": "JOURNEY COMPLETE",
  "journey.title": "All 30 days, done.",
  "journey.levelLine": "You are now Lv {level} · {title}",
  "journey.body":
    "You stopped performing charisma and started living it. The practice is yours to keep.",
  "journey.review": "Revisit your journey",

  // How it works (orientation guide)
  "howItWorks.intro":
    "Charisma is a 30-day program. A little each day builds real presence, expression, and connection. Here's how the pieces fit together.",
  "howItWorks.lesson.title": "Daily lesson",
  "howItWorks.lesson.body":
    "Each day unlocks one short lesson — about 5 minutes. It teaches the day's skill.",
  "howItWorks.practice.title": "Daily practice",
  "howItWorks.practice.body":
    "After the lesson, a small daily practice turns what you learned into a habit.",
  "howItWorks.toolkit.title": "Toolkit",
  "howItWorks.toolkit.body":
    "Some lessons unlock tools you keep. Open them anytime from the Toolkit tab.",
  "howItWorks.progress.title": "Progress",
  "howItWorks.progress.body":
    "Follow your 30-day journey and see your growth in the Progress tab.",
  "howItWorks.profile.title": "Profile",
  "howItWorks.profile.body":
    "Set your avatar and a daily reminder in Profile so practice becomes a habit.",
  "howItWorks.afterTitle": "After a lesson",
  "howItWorks.afterBody":
    "You may unlock a tool, tomorrow's lesson opens, and your streak and progress update.",
  "howItWorks.replayTour": "Replay guided tour",

  // About screen
  "about.desc":
    "Charisma is a structured 30-day journey designed to help you build presence, confidence, emotional intelligence, and communication mastery through daily lessons and exercises. It unfolds in three stages — Presence, Expression, and Connection.",
  "about.community": "Community",
  "about.legal": "Legal",
  "about.sendFeedback": "Send Feedback",
  "about.followX": "Follow on X",
  "about.shareApp": "Share App",
  "about.shareMessage":
    "Try Charisma — the 30-day training to elevate your presence and communication.",
  "about.version": "Charisma v{version}",

  // Terms of Service
  "terms.intro":
    "Welcome to Charisma. By using this application, you agree to follow the rules and guidelines described below.",
  "terms.s1.title": "1. Use of the App",
  "terms.s1.body":
    "This app is intended for personal development and educational purposes. You may not copy, resell, or distribute content without permission.",
  "terms.s2.title": "2. No Guarantees",
  "terms.s2.body":
    "While Charisma provides structured training, results vary per user. We do not guarantee specific outcomes in confidence, communication, or personal growth.",
  "terms.s3.title": "3. User Responsibility",
  "terms.s3.body":
    "You are responsible for your actions, decisions, and well-being. Always use the techniques in safe, respectful contexts.",
  "terms.s4.title": "4. Data & Privacy",
  "terms.s4.body":
    "This app stores progress data locally on your device. No personal information is shared unless explicitly stated.",
  "terms.s5.title": "5. Changes to Terms",
  "terms.s5.body":
    "These terms may be updated periodically. Your continued use of the app indicates acceptance of changes.",
  "terms.s6.title": "6. Contact",
  "terms.s6.body": "For support, contact: gianni85g@hotmail.it",

  // Privacy Policy
  "privacy.intro":
    "Your privacy is important. This policy outlines how Charisma handles your data.",
  "privacy.s1.title": "1. Data Storage",
  "privacy.s1.body":
    "All progress (completed days, name, avatar, habits, etc.) is stored locally on your device using secure storage. No data is uploaded to external servers.",
  "privacy.s2.title": "2. Personal Information",
  "privacy.s2.body":
    "The app does not collect or transmit your personal information. Any name you enter is stored only on your device.",
  "privacy.s3.title": "3. Third-Party Services",
  "privacy.s3.body":
    "Charisma does not use analytics tools, advertising frameworks, or external tracking services.",
  "privacy.s4.title": "4. Data Deletion",
  "privacy.s4.body":
    "You may reset all stored data using the “Reset Progress” option in the Profile page.",
  "privacy.s5.title": "5. Updates",
  "privacy.s5.body":
    "This privacy policy may change as the app evolves. Continued use indicates acceptance of changes.",
  "privacy.s6.title": "6. Contact",
  "privacy.s6.body": "For questions or concerns, contact: gianni85g@hotmail.it",

  // Onboarding slides
  "onboarding.slide1.title": "Your Charisma Journey",
  "onboarding.slide1.desc":
    "In 30 days, build the calm presence, clear expression, and real connection people feel.",
  "onboarding.slide2.title": "Presence, Expression, Connection",
  "onboarding.slide2.desc":
    "Move through three stages, each one building the next layer of your charisma.",
  "onboarding.slide3.title": "Five Minutes a Day",
  "onboarding.slide3.desc":
    "One short lesson and one simple practice each day — that's how the change sticks.",
  "onboarding.skip": "Skip",
  "onboarding.getStarted": "Get Started",

  // Habit selection screen
  "habitSel.title": "Build Your Daily Practice",
  "habitSel.subtitle":
    "Select habits you want to practice for the next 20 days",
  "habitSel.sectionTitle": "{module} Habits",
  "habitSel.available": "{count} available",
  "habitSel.selectedOne": "habit selected",
  "habitSel.selectedMany": "habits selected",
  "habitSel.adding": "Adding...",
  "habitSel.addButton": "Add to Daily Practice",
  "habitSel.alertSelectOne":
    "Please select at least one habit to add to your practice.",
  "habitSel.alertSuccessOne":
    "Successfully added {count} habit to your daily practice!",
  "habitSel.alertSuccessMany":
    "Successfully added {count} habits to your daily practice!",
  "habitSel.alertFailed": "Failed to add habits. Please try again.",

  // Guided Home tour (CoachMarkOverlay steps + chrome)
  "tour.lesson.title": "Today's lesson",
  "tour.lesson.message":
    "Start here each day — a short lesson, about 5 minutes.",
  "tour.practice.title": "Daily practice",
  "tour.practice.message":
    "After the lesson, use a small real-life practice to make the concept stick.",
  "tour.toolkit.title": "Your Toolkit",
  "tour.toolkit.message": "Tools you unlock stay here. Open them anytime.",
  "tour.progress.title": "Progress",
  "tour.progress.message": "Track your 30-day journey and see your growth.",
  "tour.profile.title": "Your Profile",
  "tour.profile.message":
    "Your space to personalize the app — let's take a look.",
  "tour.profileIdentity.title": "Make it yours",
  "tour.profileIdentity.message":
    "Tap your avatar to change it, and set the name you'll be greeted by.",
  "tour.language.title": "Choose your language",
  "tour.language.message":
    "Switch the app between English, Italian, and French anytime.",
  "tour.skipA11y": "Skip the tour",
  "tour.prevA11y": "Previous step",
  "tour.nextA11y": "Next step",
  "tour.finishA11y": "Finish the tour",

  // Locked lesson modal
  "locked.title": "Lesson Locked",
  "locked.unlocksTomorrow": "This lesson unlocks tomorrow.",
  "locked.completePrevious": "Please complete previous lessons first.",
  "locked.rhythm": "One lesson a day is what makes it stick.",

  // Profile — section labels
  "profile.appearance": "Appearance",
  "profile.language": "Language",
  "profile.reminders": "Reminders",
  "profile.info": "Info",
  "profile.feedback": "Feedback",
  "profile.support": "Support",
  "profile.reset": "Reset",

  // Profile — header + rows + modals
  "profile.defaultName": "Charisma Learner",
  "profile.levelTitle": "Lv {level} · {title}",
  "profile.dayOf": "Day {day} of 30",
  "profile.howTitle": "How Charisma works",
  "profile.howSubtitle": "A quick guide — replay the tour anytime",
  "profile.aboutTitle": "About the app",
  "profile.aboutSubtitle": "What this program is and how it works",
  "profile.rateTitle": "Rate Charisma APP",
  "profile.rateSubtitle": "It helps the app grow",
  "profile.supportTitle": "Buy me a coffee",
  "profile.supportSubtitle": "Support the project and keep Charisma growing",
  "profile.resetTitle": "Reset progress",
  "profile.resetSubtitle": "This cannot be undone",
  "profile.resetConfirmTitle": "Reset progress?",
  "profile.resetConfirmBody": "Your lessons and streak will be cleared.",
  "profile.resetConfirm": "Reset",
  "profile.editName": "Edit name",
  "profile.namePlaceholder": "Your name",
  "profile.save": "Save",
  "profile.chooseAvatar": "Choose an avatar",
  "profile.remLesson": "Lesson",
  "profile.remPractice": "Practice",
  "profile.remOff": "Off",

  // Appearance options
  "appearance.system": "System",
  "appearance.light": "Light",
  "appearance.dark": "Dark",

  // Language picker
  "language.title": "App language",
  "language.subtitle": "Choose your language",
  "language.modalTitle": "Language",

  // Module (training-phase) names + day-range subtitles. Colors/icons are
  // language-independent; only these labels translate.
  "module.presence.name": "Presence",
  "module.presence.subtitle": "Days 1–10",
  "module.expression.name": "Expression",
  "module.expression.subtitle": "Days 11–20",
  "module.connection.name": "Connection",
  "module.connection.subtitle": "Days 21–30",
  "module.filter.all": "All",

  // Lesson board (the lesson-taking flow)
  "lesson.day": "Day",
  "lesson.dayUpper": "DAY",
  "lesson.todaysSkill": "Today's skill:",
  "lesson.complete": "{done} of {total} complete",
  "lesson.beforeRating": "First — how calm do you feel right now?",
  "lesson.tense": "Tense",
  "lesson.calm": "Calm",
  "lesson.learnIt": "Learn it · {count} steps",
  "lesson.whyThisWorks": "Why this works",
  "lesson.tapToStart": "Tap to start",
  "lesson.doneTapReview": "Done · tap to review",
  "lesson.reinforce": "Reinforce",
  "lesson.flashcards": "Flashcards",
  "lesson.flashcardsSub": "Lock in the key ideas",
  "lesson.quickQuiz": "Quick quiz",
  "lesson.quizScore": "Score: {score}/{total}",
  "lesson.done": "Done",
  "lesson.checkYourself": "Check yourself",
  "lesson.watch": "Watch",
  "lesson.coachsVideo": "Coach's video",
  "lesson.watched": "Watched",
  "lesson.watchAndApply": "Watch and apply",
  "lesson.noFlashcards": "No flashcards for this lesson.",
  "lesson.noQuiz": "No quiz for this lesson.",
  "lesson.viewToolkit": "View Toolkit",
  "lesson.lockedMission":
    "Finish the steps, flashcards, quiz, and video to unlock today's mission.",
  "lesson.lockedTitle": "Locked Lesson",
  "lesson.lockedBody":
    "This lesson unlocks tomorrow. Please come back then to continue your journey.",
  "lesson.notFound": "Lesson not found",

  // Step sheet
  "step.counter": "Step {index} of {total}",
  "step.youDidThis": "You did this",
  "step.backToLesson": "Back to lesson",
  "step.iDidIt": "I did it",

  // Watch sheet
  "watch.intro":
    "Hand-picked for this skill. Watch on YouTube, then mark it done to finish this module.",
  "watch.noVideo": "No video for this lesson.",
  "watch.markWatched": "Mark watched",

  // Unlock / today's mission
  "unlock.mission": "Today's mission",
  "unlock.lead":
    "You've done the work. Here's how to use it for real today — claim it to add it to your day.",
  "unlock.claimed": "Claimed",
  "unlock.saving": "Saving…",
  "unlock.claimFinish": "Claim & finish",
  "unlock.setRatingHint": "Set your after-rating above to claim.",

  // Identity shift card
  "identity.label": "IDENTITY SHIFT",
  "identity.aim": "THE AIM",

  // Common counters
  "common.xOfY": "{done} of {total}",

  // Home screen
  "greeting.morning": "Good morning",
  "greeting.afternoon": "Good afternoon",
  "greeting.evening": "Good evening",
  "home.dayOf": "DAY {day} OF 30",
  "home.streakLabel": "{count} day streak",
  "home.dailyPractice": "DAILY PRACTICE",
  "home.practiceFraming":
    "Knowledge comes from the lesson — transformation comes from practice.",
  "home.emptyPractice": "Complete a lesson to unlock daily practices.",
  "home.browseLibrary": "Browse Practice Library",
  "home.openTool": "Open {tool}",
  "home.bonus.allDone": "All done — +{points} earned",
  "home.bonus.completeOne": "Complete it to earn +{points}",
  "home.bonus.oneLeft": "One left — all {total} earns +{points}",
  "home.bonus.completeAll": "Complete all {total} to earn +{points}",

  // Current-lesson hero card (Home)
  "card.points": "+{points} pts",
  "card.becoming": "YOU'RE BECOMING",
  "card.startDay": "Start Day {day}",
  "card.dayComplete": "Day {day} Complete",
  "card.reviewDay": "Review Day {day}",
  "card.upNext": "UP NEXT",
  "card.dayNumber": "Day {day}",
  "card.tomorrow": "TOMORROW — DAY {day}",
  "card.unlocksTomorrow": "Day {day} unlocks tomorrow.",

  // Navigation (tab bar + screen headers)
  "nav.home": "Home",
  "nav.toolkit": "Toolkit",
  "nav.progress": "Progress",
  "nav.profile": "Profile",
  "nav.yourProgress": "Your Progress",
  "nav.flashcardsDay": "Flashcards • Day {day}",
  "nav.quizDay": "Quiz • Day {day}",
  "nav.todaysPractice": "Today's Practice",
  "nav.selectHabits": "Select Habits",
  "nav.about": "About Charisma",
  "nav.yourToolkit": "Your Toolkit",
  "nav.howItWorks": "How it works",
  "nav.terms": "Terms of Service",
  "nav.privacy": "Privacy Policy",

  // Charisma level titles
  "level.1": "Grounded",
  "level.2": "Aware",
  "level.3": "Expressive",
  "level.4": "Magnetic",
  "level.5": "Charismatic",

  // Progress "journey" arc (ThirtyDayArc)
  "arc.header": "YOUR CHARISMA JOURNEY",
  "arc.maxLevel": "Max level",
  "arc.toNextLevel": "{points} to Lv {level}",
  "arc.complete": "Complete",
  "arc.dayOfModule": "Day {day} of {total}",
  "arc.beginsDay": "Begins day {day}",
  "arc.opensProgress": "Opens your progress",
  "arc.a11y":
    "Your charisma journey. Day {day} of 30. Level {level}, {title}. {caption}.",

  // Progress screen
  "progress.label": "PROGRESS",
  "progress.journeyTitle": "Your Charisma Journey",
  "progress.journeySubtitle": "Track your growth across the 30 days",
  "progress.dayStat": "Day",
  "progress.of30": "of 30",
  "progress.streak": "streak",
  "progress.best": "best",
  "progress.lessons": "Lessons",
  "progress.search": "Search lessons or day number",
  "progress.completed": "Completed",
  "progress.locked": "Locked",
  "progress.maxLevelReached": "Max level reached",
  "progress.ptsToNext": "{earned} / {span} pts to next level",
  "progress.toolUnlocked": "{tool} unlocked",
  "progress.unlocksTool": "Unlocks {tool}",
  "progress.noMatch": "No lessons match",
  "progress.tryDifferent": "Try a different module or clear your filters.",
} as const;

export type StringKey = keyof typeof en;

/** A full or partial table of UI strings for one language. */
export type StringTable = Partial<Record<StringKey, string>>;
