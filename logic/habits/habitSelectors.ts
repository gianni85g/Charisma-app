import { loadActiveHabits, saveActiveHabits } from "./habitStorage";
import { calculateDayNumber, isHabitExpired } from "./habitUtils";

export async function getHabitLists() {
  const storedHabits = await loadActiveHabits();

  const todayPractices = [];
  const expiredPractices = [];

  // ----------------------------------------------
  // CLASSIFY EACH HABIT
  // ----------------------------------------------
  for (const habit of storedHabits) {
    const expired = isHabitExpired(habit.startDate, habit.durationDays);

    if (!expired) {
      // ⭐ ACTIVE HABIT → Daily Practices
      todayPractices.push({
        id: habit.id,
        title: habit.title,
        description: habit.description,
        startDate: habit.startDate,
        durationDays: habit.durationDays,
        completedToday: habit.completedDays.includes(
          calculateDayNumber(habit.startDate)
        ),
      });

    } else {
      // ⭐ EXPIRED HABIT → More Daily Practices
      expiredPractices.push({
        id: habit.id,
        title: habit.title,
        description: habit.description,
        day: habit.day,
      });
    }
  }

  // IMPORTANT:
  //   DO NOT remove expired habits.
  //   Save the complete habit list again.
  await saveActiveHabits(storedHabits);

  return {
    dailyPractices: todayPractices,
    moreDailyPractices: expiredPractices,
  };
}
