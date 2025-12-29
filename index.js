// Level XP Dashboard Logic with Animated Progress Bar + Level-Up Alert + Badges

// Ambil data dari localStorage atau start kosong
function getTotalXP() {
  const workouts = JSON.parse(localStorage.getItem("workouts")) || [];
  const skills = JSON.parse(localStorage.getItem("skills")) || [];

  const workoutXP = workouts.reduce((acc, w) => acc + (w.xp || 0), 0);
  const skillsXP = skills.reduce((acc, s) => acc + (s.xp || 0), 0);

  return workoutXP + skillsXP;
}

// Calculate level based on total XP
function calculateLevel(totalXP) {
  if (totalXP >= 301) return 4;
  if (totalXP >= 151) return 3;
  if (totalXP >= 51) return 2;
  return 1;
}

// Return min & max XP for progress bar of current level
function getLevelXPRange(level) {
  if (level === 1) return { min: 0, max: 50 };
  if (level === 2) return { min: 51, max: 150 };
  if (level === 3) return { min: 151, max: 300 };
  return { min: 301, max: 500 }; // example
}

// Return badge emoji based on total XP
function getBadge(totalXP) {
  if (totalXP >= 300) return "🥇";
  if (totalXP >= 150) return "🥈";
  if (totalXP >= 50) return "🥉";
  return "";
}

// Dapatkan previous level dari localStorage atau default 1
let prevLevel = parseInt(localStorage.getItem("prevLevel")) || 1;

// Update dashboard: total XP, level, progress bar, badge, alert
function updateDashboard() {
  const totalXP = getTotalXP();
  const level = calculateLevel(totalXP);
  const badge = getBadge(totalXP);

  // Level-Up Alert
  if (level > prevLevel) {
    alert(`🎉 Congrats! You reached Level ${level} ${badge}`);
    prevLevel = level;
    localStorage.setItem("prevLevel", prevLevel); // simpan level baru
  }

  // Update Total XP + Level + Badge
  document.getElementById("dashboardXP").innerText = `Total XP: ${totalXP} | Level: ${level} ${badge}`;

  // Progress Bar Animate
  const range = getLevelXPRange(level);
  const progressPercent = Math.min(100, ((totalXP - range.min) / (range.max - range.min)) * 100);
  const bar = document.getElementById("xpProgressBar");
  bar.style.transition = "width 0.8s ease-in-out";
  bar.style.width = `${progressPercent}%`;
}

// Initial load
updateDashboard();
