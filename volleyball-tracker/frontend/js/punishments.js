const PUNISHMENT_LEVELS = {
  1:  { label: "Dive",                  icon: "🏐", color: "#22c55e" },
  2:  { label: "Duck Walk",             icon: "🦆", color: "#84cc16" },
  3:  { label: "Sit-Up (20x)",         icon: "💪", color: "#a3e635" },
  4:  { label: "Push-Up (20x)",        icon: "🔥", color: "#facc15" },
  5:  { label: "Squat (20x)",          icon: "🏋️", color: "#fb923c" },
  6:  { label: "Burpee (10x)",         icon: "⚡", color: "#f97316" },
  7:  { label: "1 Round Ground",       icon: "🏃", color: "#ef4444" },
  8:  { label: "1.5 Round Ground",     icon: "🏃", color: "#dc2626" },
  9:  { label: "2 Rounds Ground",      icon: "🏃", color: "#b91c1c" },
  10: { label: "2 Rounds + Dive",      icon: "😰", color: "#991b1b" },
  11: { label: "3 Rounds Ground",      icon: "😓", color: "#7f1d1d" },
  12: { label: "3 Rounds + Duck Walk", icon: "😬", color: "#6b21a8" },
  13: { label: "3 Rounds + Sit-Up",   icon: "😤", color: "#7c3aed" },
  14: { label: "4 Rounds Ground",      icon: "😩", color: "#4f46e5" },
  15: { label: "4 Rounds + Push-Up",  icon: "😵", color: "#2563eb" },
  16: { label: "5 Rounds Ground",      icon: "😭", color: "#1d4ed8" },
  17: { label: "5 Rounds + Squat",    icon: "🥵", color: "#1e40af" },
  18: { label: "6 Rounds Ground",      icon: "💀", color: "#1e3a8a" },
  19: { label: "6 Rounds + Burpee",   icon: "☠️", color: "#0c4a6e" },
  20: { label: "7 Rounds Ground",      icon: "🆘", color: "#164e63" },
  21: { label: "7 Rounds + Dive",      icon: "😱", color: "#134e4a" },
  22: { label: "8 Rounds Ground",      icon: "🔴", color: "#14532d" },
  23: { label: "8 Rounds + Duck Walk", icon: "🟠", color: "#365314" },
  24: { label: "9 Rounds Ground",      icon: "🟡", color: "#713f12" },
  25: { label: "9 Rounds + Sit-Up",   icon: "💥", color: "#7c2d12" },
  26: { label: "10 Rounds Ground",     icon: "🔥🔥", color: "#881337" },
  27: { label: "10 Rounds + Push-Up", icon: "💀💀", color: "#4c0519" },
  28: { label: "Full Day Training",    icon: "⚠️", color: "#3f0071" },
  29: { label: "Full Day + Rounds",   icon: "🚨", color: "#2e0057" },
  30: { label: "ULTIMATE PUNISHMENT", icon: "👑", color: "#1a0036" },
  31: { label: "LEGENDARY PUNISHMENT",icon: "🏆", color: "#0d001a" },
};

function getPunishment(leaveDays) {
  if (leaveDays <= 0) return null;
  const key = Math.min(leaveDays, 31);
  return { days: leaveDays, ...PUNISHMENT_LEVELS[key] };
}
