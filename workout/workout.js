// Level XP Workout Tracker - Full JS

// Ambil data dari localStorage atau start kosong
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

// XP per workout
const XP_PER_WORKOUT = 10;

// Add workout function
function addWorkout() {
  const date = document.getElementById("date").value;
  const type = document.getElementById("type").value;
  const duration = document.getElementById("duration").value;

  if (!date || !type || !duration) {
    alert("Please fill in all fields 😤");
    return;
  }

  const workout = {
    date,
    type,
    duration,
    xp: XP_PER_WORKOUT
  };

  workouts.push(workout);
  localStorage.setItem("workouts", JSON.stringify(workouts));

  document.getElementById("type").value = "";
  document.getElementById("duration").value = "";

  renderWorkouts();
  updateTotalXP();
}

// Render workouts + delete button
function renderWorkouts() {
  const list = document.getElementById("workoutList");
  list.innerHTML = "";

  workouts.forEach((w, index) => {
    const div = document.createElement("div");
    div.className = "btn";
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.alignItems = "center";
    div.style.marginBottom = "10px" ; 

    const text = document.createElement("span");
    text.innerText = `${w.date} — ${w.type} (${w.duration} min)`;

    const del = document.createElement("button");
    del.innerText = "❌";
    del.style.background = "transparent";
    del.style.border = "none";
    del.style.cursor = "pointer";
    del.style.fontSize = "1rem";

    del.onclick = () => deleteWorkout(index);

    div.appendChild(text);
    div.appendChild(del);
    list.appendChild(div);
  });
}

// Delete workout
function deleteWorkout(index) {
  workouts.splice(index, 1);
  localStorage.setItem("workouts", JSON.stringify(workouts));
  renderWorkouts();
  updateTotalXP();
}

// Update total XP
function updateTotalXP() {
  const total = workouts.reduce((acc, w) => acc + w.xp, 0);
  document.getElementById("totalXP").innerText = `Total XP: ${total}`;
}

// Initial render when page loads
renderWorkouts();
updateTotalXP();
