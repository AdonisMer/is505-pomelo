export function budgetPercent(usedMinutes, budgetHours) {
  return Math.round(100 * usedMinutes / (60 * budgetHours))
}
