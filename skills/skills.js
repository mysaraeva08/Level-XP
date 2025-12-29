// Level XP Skills Tracker - Full JS

// Ambil data dari localStorage atau start kosong
let skills = JSON.parse(localStorage.getItem("skills")) || [];

// Add skill function
function addSkill() {
  const name = document.getElementById("skillName").value;
  const xp = parseInt(document.getElementById("skillXP").value);

  if (!name || !xp) {
    alert("Please fill in all fields 😤");
    return;
  }

  const skill = { name, xp };
  skills.push(skill);
  localStorage.setItem("skills", JSON.stringify(skills));

  document.getElementById("skillName").value = "";
  document.getElementById("skillXP").value = "";

  renderSkills();
  updateTotalSkillsXP();
}

// Render skills + delete
function renderSkills() {
  const list = document.getElementById("skillsList");
  list.innerHTML = "";

  skills.forEach((s, index) => {
    const div = document.createElement("div");
    div.className = "btn";
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.alignItems = "center";
    div.style.marginBottom = "10px" ; 

    const text = document.createElement("span");
    text.innerText = `${s.name} — ${s.xp} XP`;

    const del = document.createElement("button");
    del.innerText = "❌";
    del.style.background = "transparent";
    del.style.border = "none";
    del.style.cursor = "pointer";
    del.style.fontSize = "1rem";
    del.onclick = () => deleteSkill(index);

    div.appendChild(text);
    div.appendChild(del);
    list.appendChild(div);
  });
}

// Delete skill
function deleteSkill(index) {
  skills.splice(index, 1);
  localStorage.setItem("skills", JSON.stringify(skills));
  renderSkills();
  updateTotalSkillsXP();
}

// Update total skills XP
function updateTotalSkillsXP() {
  const total = skills.reduce((acc, s) => acc + s.xp, 0);
  document.getElementById("totalSkillsXP").innerText = `Total Skills XP: ${total}`;
}

// Initial render
renderSkills();
updateTotalSkillsXP();
