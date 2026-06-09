export const CATEGORIES = {
  Fitness:  { color: '#f97316', emoji: '💪' },
  Learning: { color: '#3b82f6', emoji: '📚' },
  Career:   { color: '#8b5cf6', emoji: '💼' },
  Health:   { color: '#22c55e', emoji: '🫀' },
  Finance:  { color: '#eab308', emoji: '💰' },
  Creative: { color: '#ec4899', emoji: '🎨' },
  Personal: { color: '#64748b', emoji: '⭐' },
}

export const CATEGORY_NAMES = Object.keys(CATEGORIES)

export const ACHIEVEMENT_META = {
  first_step:  { emoji: '🌱' },
  quarter_way: { emoji: '🔥' },
  halfway:     { emoji: '⚡' },
  consistent:  { emoji: '🎯' },
  conqueror:   { emoji: '🏆' },
}

export function getMilestones(target, current) {
  return [0.25, 0.5, 0.75, 1.0].map(pct => ({
    value:   Math.round(target * pct),
    reached: current >= Math.round(target * pct),
  }))
}

export function pct(current, target) {
  return target > 0 ? Math.min(Math.round((current / target) * 100), 100) : 0
}
