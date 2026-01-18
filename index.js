setInterval(
    () => (time.innerText = new Date().toLocaleTimeString("en-US", { hour12: true })), 1000
)

function openSchedule() {
    document.getElementById("content").innerHTML =
        "<h2>Class Schedule</h2>" +
        "<button class='day-btn monday' onclick=\"show('Monday', this)\">Monday</button>" +
        "<button class='day-btn tuesday' onclick=\"show('Tuesday', this)\">Tuesday</button>" +
        "<button class='day-btn wednesday' onclick=\"show('Wednesday', this)\">Wednesday</button>" +
        "<button class='day-btn thursday' onclick=\"show('Thursday', this)\">Thursday</button>" +
        "<button class='day-btn friday' onclick=\"show('Friday', this)\">Friday</button>" +
        "<div id='schedule'>Select a day to see your schedule</div>";
}

function show(day, button) {
    let show = "";
    let color = "";

    if (day === "Monday") {
        show = `
        <table>
            <tr><th>Course Code</th><th>Course Name</th><th>Room</th><th>Time</th></tr>
            <tr><td>ITE 014</td><td>Information Management</td><td>Online</td><td>08:30 AM - 09:30 AM</td></tr>
            <tr><td>IT 012</td><td>Platform Technologies</td><td>Online</td><td>09:30 AM - 10:30 AM</td></tr>
            <tr><td>SOCSC 005</td><td>Life and Works of Rizal</td><td>Online</td><td>10:30 AM - 11:30 AM</td></tr>
            <tr><td>GEC 003</td><td>Contemporary World</td><td>Online</td><td>11:30 AM - 12:30 PM</td></tr>
            <tr><td>GEC 008</td><td>Ethics</td><td>Online</td><td>12:30 PM - 01:30 PM</td></tr>
            <tr><td>ITE 503</td><td>Current Trends in Computing</td><td>Online</td><td>01:30 PM - 02:30 PM</td></tr>
        </table>`;
        color = "#476bff";
    } else if (day === "Tuesday") {
        show = `
        <table>
            <tr><th>Course Code</th><th>Course Name</th><th>Room</th><th>Time</th></tr>
            <tr><td>ITE 012</td><td>Platform Technologies</td><td>Q-5313</td><td>07:30 AM - 10:30 AM</td></tr>
            <tr><td>CHEM 001D</td><td>Chemistry</td><td>Q-3107</td><td>10:30 AM - 01:30 PM</td></tr>
            <tr><td colspan="4">Vacant (01:30 PM - 02:30 PM)</td></tr>
            <tr><td>ITE 503</td><td>Current Trends in Computing</td><td>Q-9409</td><td>01:30 PM - 02:30 PM</td></tr>
        </table>`;
        color = "#ff157a";
    } else if (day === "Wednesday") {
        show = `
        <table>
            <tr><th>Course Code</th><th>Course Name</th><th>Room</th><th>Time</th></tr>
            <tr><td>SOCSC 005</td><td>Life and Works of Rizal</td><td>Q-5411</td><td>10:30 AM - 11:30 AM</td></tr>
            <tr><td>GEC 003</td><td>Contemporary World</td><td>Q-5411</td><td>11:30 AM - 12:30 PM</td></tr>
            <tr><td>GEC 008</td><td>Ethics</td><td>Q-5411</td><td>12:30 PM - 01:30 PM</td></tr>
            <tr><td>PE 004</td><td>Physical Activities Toward Health and Fitness 4</td><td>P.C. 1.5</td><td>01:30 PM - 03:30 PM</td></tr>
        </table>`;
        color = "orange";
    } else if (day === "Thursday") {
        show = `
        <table>
            <tr><th>Course Code</th><th>Course Name</th><th>Room</th><th>Time</th></tr>
            <tr><td>ITE 014</td><td>Information Management</td><td>Q-5203</td><td>07:30 AM - 10:30 AM</td></tr>
            <tr><td>ITE 014</td><td>Information Management</td><td>Q-5203</td><td>10:30 AM - 11:30 AM</td></tr>
            <tr><td>CHEM 001D</td><td>Chemistry</td><td>Q-5409</td><td>11:30 AM - 01:30 PM</td></tr>
        </table>`;
        color = "gold";
    } else if (day === "Friday") {
        show = `
        <table>
            <tr><th>Course Code</th><th>Course Name</th><th>Room</th><th>Time</th></tr>
            <tr><td>SOCSC 005</td><td>Life and Works of Rizal</td><td>Q-5411</td><td>10:30 AM - 11:30 AM</td></tr>
            <tr><td>GEC 003</td><td>Contemporary World</td><td>Q-5411</td><td>11:30 AM - 12:30 PM</td></tr>
            <tr><td>GEC 008</td><td>Ethics</td><td>Q-5411</td><td>12:30 PM - 01:30 PM</td></tr>
            <tr><td colspan="4">Vacant (01:30 PM - 02:30 PM)</td></tr>
            <tr><td>ITE 012</td><td>Platform Technologies</td><td>Q-5313</td><td>02:30 PM - 03:30 PM</td></tr>
        </table>`;
        color = "teal";
    }

    let scheduleDiv = document.getElementById("schedule");
    scheduleDiv.style.backgroundColor = color;
    scheduleDiv.innerHTML = show;

    let buttons = document.querySelectorAll(".day-btn");
    buttons.forEach(btn => btn.style.opacity = "1");
    button.style.opacity = "0.7";
}

var todoTasks = [];

function openTodo() {
    document.getElementById("content").innerHTML =
        `<h2>My To-Do List</h2>
        <select id="course">
            <option value="">Select Course</option>
            <option value="ITE 014">ITE 014 - Information Management</option>
            <option value="IT 012">IT 012 - Platform Technologies</option>
            <option value="SOCSC 005">SOCSC 005 - Life and Works of Rizal</option>
            <option value="GEC 003">GEC 003 - Contemporary World</option>
            <option value="GEC 008">GEC 008 - Ethics</option>
            <option value="ITE 503">ITE 503 - Current Trends in Computing</option>
            <option value="CHEM 001D">CHEM 001D - Chemistry</option>
            <option value="PE 004">PE 004 - Physical Activities</option>
        </select>
        <input type='text' id='task' placeholder='Enter task'>
        <button onclick='addTask()'>Add</button>
        <table id='todoTable'>
            <tr>
                <th>Course</th>
                <th>Task</th>
                <th>Actions</th>
            </tr>
        </table>`;

    rebuildTodoTable();
}

function addTask() {
    var course = document.getElementById("course").value;
    var task = document.getElementById("task").value.trim();

    if (!course || task === "") return;

    var taskObj = { course: course, task: task, done: false };
    todoTasks.push(taskObj);

    document.getElementById("task").value = "";
    rebuildTodoTable();
}

function rebuildTodoTable() {
    var table = document.getElementById("todoTable");

    table.innerHTML = `
        <tr>
            <th>Course</th>
            <th>Task</th>
            <th>Actions</th>
        </tr>`;

    let sortedTasks = todoTasks.slice().sort((a, b) => a.done - b.done);

    sortedTasks.forEach(taskObj => {
        var row = table.insertRow();

        var cellCourse = row.insertCell(0);
        var cellTask = row.insertCell(1);
        var cellActions = row.insertCell(2);

        cellCourse.textContent = taskObj.course;
        cellTask.textContent = taskObj.task;

        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = taskObj.done;
        checkbox.onclick = function () {
            taskObj.done = this.checked;
            rebuildTodoTable();
        };

        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function () {
            todoTasks = todoTasks.filter(t => t !== taskObj);
            rebuildTodoTable();
        };

        cellActions.appendChild(deleteBtn);
        cellActions.appendChild(checkbox);

        if (taskObj.done) {
            row.style.textDecoration = "line-through";
            row.style.opacity = "0.6";
        }
    });
}