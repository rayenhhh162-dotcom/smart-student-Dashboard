// ===== Login =====
function login() {
  let user = document.getElementById("username").value;
  if (!user) return alert("Enter username");
  localStorage.setItem("studentName", user);
  document.getElementById("loginDiv").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("welcome").textContent = `Welcome, ${user}!`;

  renderTasks();
  renderEvents();
}

// Logout
function logout() {
  localStorage.removeItem("studentName");
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginDiv").style.display = "block";
}

// ===== To-Do Tasks =====
function addTask() {
  let input = document.getElementById("taskInput").value;
  if (!input) return;
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks.push({ text: input, date: new Date().toLocaleString() });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  document.getElementById("taskInput").value = "";
}

function renderTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  let ul = document.getElementById("taskList");
  ul.innerHTML = "";
  tasks.forEach((task, i) => {
    let li = document.createElement("li");
    li.textContent = `${task.text} (added on ${task.date})`;

    let del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => deleteTask(i);

    li.appendChild(del);
    ul.appendChild(li);
  });
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// ===== Calendar / Schedule =====
function addEvent() {
  let date = document.getElementById("dateInput").value;
  let event = document.getElementById("eventInput").value;
  if (!date || !event) return;

  let events = JSON.parse(localStorage.getItem("events") || "[]");
  events.push({ date, event });
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();

  document.getElementById("dateInput").value = "";
  document.getElementById("eventInput").value = "";
}

function renderEvents() {
  let events = JSON.parse(localStorage.getItem("events") || "[]");
  events.sort((a, b) => new Date(a.date) - new Date(b.date));
  let ul = document.getElementById("eventList");
  ul.innerHTML = "";
  events.forEach((ev, i) => {
    let li = document.createElement("li");
    li.textContent = `${ev.date}: ${ev.event}`;

    let del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => deleteEvent(i);

    li.appendChild(del);
    ul.appendChild(li);
  });
}

function deleteEvent(index) {
  let events = JSON.parse(localStorage.getItem("events") || "[]");
  events.splice(index, 1);
  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
}

// ===== Weather API =====
function getWeather() {
  let city = document.getElementById("cityInput").value;
  if (!city) return;
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=1af7f34a50fa77ca0d0617e17bab799a&units=metric`)
    .then(res => res.json())
    .then(data => {
      let weatherDiv = document.getElementById("weatherResult");
      weatherDiv.innerHTML = `${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`;
      let img = document.createElement("img");
      img.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
      weatherDiv.appendChild(img);
    })
    .catch(() => alert("City not found"));
}
function addSchedule() {
  let day = document.getElementById("dayInput").value;
  let subject = document.getElementById("subjectInput").value;
  let time = document.getElementById("timeInput").value;

  if (!day || !subject || !time) return alert("Please fill all fields");

  let calendar = JSON.parse(localStorage.getItem("calendar") || "[]");
  calendar.push({ day, subject, time });
  localStorage.setItem("calendar", JSON.stringify(calendar));

  renderCalendar();
  document.getElementById("dayInput").value = "";
  document.getElementById("subjectInput").value = "";
  document.getElementById("timeInput").value = "";
}

function renderCalendar() {
  let calendar = JSON.parse(localStorage.getItem("calendar") || "[]");
  let table = document.getElementById("calendar");
  table.innerHTML = `
    <tr>
      <th>Day</th>
      <th>Subject</th>
      <th>Time</th>
    </tr>
  `;
  calendar.forEach(item => {
    let row = table.insertRow();
    row.insertCell(0).textContent = item.day;
    row.insertCell(1).textContent = item.subject;
    row.insertCell(2).textContent = item.time;
  });
}

// load calendar on page load
window.onload = function() {
  renderTasks();   // from step 2
  renderCalendar();
};