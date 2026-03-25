function showSection(sectionId, buttonElement) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(sectionId).classList.add('active');
    buttonElement.classList.add('active');
}
let tasks =JSON.parse(localStorage.getItem("tasks")) || [];

const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskDeadline = document.getElementById("taskDeadline");
const taskPriority = document.getElementById("taskPriority");
const taskCategory = document.getElementById("taskCategory");
const taskList = document.getElementById("taskList");
const taskDetails = document.querySelector(".task-details");
const addTaskBtn = document.querySelector("#tasks button");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    if (taskTitle.value.trim() === "") return;

    const newTask = {
        id: Date.now(),
        title: taskTitle.value,
        description: taskDescription.value,
        deadline: taskDeadline.value,
        priority: taskPriority.value,
        category: taskCategory.value
    };

    tasks.push(newTask);
localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    clearTaskForm();
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        let warning = "";
        let borderColor = "#667eea";

        if (task.deadline) {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const deadlineDate = new Date(task.deadline);
            const diffTime = deadlineDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays < 0) {
                warning = " (Overdue)";
                borderColor = "#e53e3e";
            } else if (diffDays === 0) {
                warning = " (Due Today)";
                borderColor = "#dd6b20";
            } else if (diffDays <= 3) {
                warning = " (Due Soon)";
                borderColor = "#d69e2e";
            }
        }

        li.textContent = task.title + warning;
        li.style.borderLeft = `4px solid ${borderColor}`;

        li.addEventListener("click", () => showTaskDetails(task.id));

        taskList.appendChild(li);
    });
}

function showTaskDetails(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    taskDetails.innerHTML = `
        <h3>${task.title}</h3>
        <p><strong>Description:</strong> ${task.description || "No description"}</p>
        <p><strong>Deadline:</strong> ${task.deadline || "Not set"}</p>
        <p><strong>Priority:</strong> ${task.priority}</p>
        <p><strong>Category:</strong> ${task.category}</p>
        <button onclick="deleteTask(${task.id})">Delete Task</button>
    `;
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    taskDetails.innerHTML = "<h3>Task Details</h3><p>Select a task to see details.</p>";
}

function clearTaskForm() {
    taskTitle.value = "";
    taskDescription.value = "";
    taskDeadline.value = "";
}
let incomes = JSON.parse(localStorage.getItem("incomes")) || [];
let expenses =JSON.parse(localStorage.getItem("expenses")) || [];

const incomeAmount = document.getElementById("incomeAmount");
const incomeDate = document.getElementById("incomeDate");
const incomeSource = document.getElementById("incomeSource");

const expenseAmount = document.getElementById("expenseAmount");
const expenseDate = document.getElementById("expenseDate");
const expenseCategory = document.getElementById("expenseCategory");
const expenseDescription = document.getElementById("expenseDescription");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpensesEl = document.getElementById("totalExpenses");
const currentBalanceEl = document.getElementById("currentBalance");

const monthlyIncomeEl = document.getElementById("monthlyIncome");
const monthlyExpensesEl = document.getElementById("monthlyExpenses");
const monthlyNetEl = document.getElementById("monthlyNet");

const transactionList = document.getElementById("transactionList");
const monthYearSelector = document.getElementById("monthYearSelector");

const addIncomeBtn = document.querySelector("#expenses .form-group button");
const addExpenseBtn = document.querySelectorAll("#expenses .form-group button")[1];

addIncomeBtn.addEventListener("click", addIncome);
addExpenseBtn.addEventListener("click", addExpense);
monthYearSelector.addEventListener("change", updateMonthlySummary);

function addIncome() {
    if (!incomeAmount.value || !incomeDate.value) return;

    const newIncome = {
        id: Date.now(),
        amount: parseFloat(incomeAmount.value),
        date: incomeDate.value,
        source: incomeSource.value
    };

    incomes.push(newIncome);
localStorage.setItem("incomes", JSON.stringify(incomes));
    updateSummary();
    renderTransactions();
    updateMonthlySummary();
    clearIncomeForm();
}

function addExpense() {
    if (!expenseAmount.value || !expenseDate.value) return;

    const newExpense = {
        id: Date.now(),
        amount: parseFloat(expenseAmount.value),
        date: expenseDate.value,
        category: expenseCategory.value,
        description: expenseDescription.value
    };

    expenses.push(newExpense);
localStorage.setItem("expenses", JSON.stringify(expenses));
    updateSummary();
    renderTransactions();
    updateMonthlySummary();
    clearExpenseForm();
}

function updateSummary() {
    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpenses;

    totalIncomeEl.textContent = totalIncome.toFixed(2);
    totalExpensesEl.textContent = totalExpenses.toFixed(2);
    currentBalanceEl.textContent = balance.toFixed(2);
}

function renderTransactions() {
    transactionList.innerHTML = "";

    const allTransactions = [
        ...incomes.map(i => ({ ...i, type: "income" })),
        ...expenses.map(e => ({ ...e, type: "expense" }))
    ];

    allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

    allTransactions.forEach(item => {
        const li = document.createElement("li");
        li.style.padding = "10px";
        li.style.marginBottom = "8px";
        li.style.borderRadius = "8px";
        li.style.background = "rgba(255,255,255,0.6)";

        if (item.type === "income") {
            li.innerHTML = `+ $${item.amount.toFixed(2)} | ${item.source || "Income"} | ${item.date}`;
            li.style.borderLeft = "4px solid #38a169";
        } else {
            li.innerHTML = `- $${item.amount.toFixed(2)} | ${item.category} | ${item.date}`;
            li.style.borderLeft = "4px solid #e53e3e";
        }

        transactionList.appendChild(li);
    });
}

function updateMonthlySummary() {
    const selectedMonth = monthYearSelector.value;
    if (!selectedMonth) return;

    const [year, month] = selectedMonth.split("-");

    const monthlyIncome = incomes
        .filter(i => {
            const d = new Date(i.date);
            return d.getFullYear() == year && (d.getMonth() + 1) == month;
        })
        .reduce((sum, i) => sum + i.amount, 0);

    const monthlyExpenses = expenses
        .filter(e => {
            const d = new Date(e.date);
            return d.getFullYear() == year && (d.getMonth() + 1) == month;
        })
        .reduce((sum, e) => sum + e.amount, 0);

    monthlyIncomeEl.textContent = monthlyIncome.toFixed(2);
    monthlyExpensesEl.textContent = monthlyExpenses.toFixed(2);
    monthlyNetEl.textContent = (monthlyIncome - monthlyExpenses).toFixed(2);
}

function clearIncomeForm() {
    incomeAmount.value = "";
    incomeDate.value = "";
    incomeSource.value = "";
}

function clearExpenseForm() {
    expenseAmount.value = "";
    expenseDate.value = "";
    expenseDescription.value = "";
}
let goals = JSON.parse(localStorage.getItem("goals")) || [];
let habits = JSON.parse(localStorage.getItem("habits")) || [];

const goalTitle = document.getElementById("goalTitle");
const goalDescription = document.getElementById("goalDescription");
const goalTargetDate = document.getElementById("goalTargetDate");
const goalsList = document.getElementById("goalsList");

const habitName = document.getElementById("habitName");
const habitFrequency = document.getElementById("habitFrequency");
const habitsList = document.getElementById("habitsList");

const currentStreakEl = document.getElementById("currentStreak");
const weeklyConsistencyEl = document.getElementById("weeklyConsistency");
const habitSuccessRateEl = document.getElementById("habitSuccessRate");

const addGoalBtn = document.querySelector("#goals .goals-section button");
const addHabitBtn = document.querySelector("#goals .habits-section button");

addGoalBtn.addEventListener("click", addGoal);
addHabitBtn.addEventListener("click", addHabit);

function addGoal() {
    if (!goalTitle.value.trim()) return;

    const newGoal = {
        id: Date.now(),
        title: goalTitle.value,
        description: goalDescription.value,
        targetDate: goalTargetDate.value
    };

    goals.push(newGoal);
localStorage.setItem("goals", JSON.stringify(goals));
    renderGoals();
    goalTitle.value = "";
    goalDescription.value = "";
    goalTargetDate.value = "";
}

function renderGoals() {
    goalsList.innerHTML = "";

    goals.forEach(goal => {
        const li = document.createElement("li");
        li.style.padding = "10px";
        li.style.marginBottom = "8px";
        li.style.borderLeft = "4px solid #667eea";
        li.style.background = "rgba(255,255,255,0.6)";
        li.style.borderRadius = "8px";

        li.innerHTML = `
            <strong>${goal.title}</strong><br>
            ${goal.description || ""}<br>
            Target: ${goal.targetDate || "Not set"}<br>
            <button onclick="deleteGoal(${goal.id})">Delete</button>
        `;

        goalsList.appendChild(li);
    });
}

function deleteGoal(id) {
    goals = goals.filter(g => g.id !== id);
localStorage.setItem("goals", JSON.stringify(goals));
    renderGoals();
}

function addHabit() {
    if (!habitName.value.trim()) return;

    const newHabit = {
        id: Date.now(),
        name: habitName.value,
        frequency: habitFrequency.value,
        completedDates: []
    };

    habits.push(newHabit);
localStorage.setItem("habits", JSON.stringify(habits));
    renderHabits();
    habitName.value = "";
}

function renderHabits() {
    habitsList.innerHTML = "";

    habits.forEach(habit => {
        const li = document.createElement("li");
        li.style.padding = "10px";
        li.style.marginBottom = "8px";
        li.style.borderLeft = "4px solid #38a169";
        li.style.background = "rgba(255,255,255,0.6)";
        li.style.borderRadius = "8px";

        const today = new Date().toISOString().split("T")[0];
        const completedToday = habit.completedDates.includes(today);

        li.innerHTML = `
            <strong>${habit.name}</strong> (${habit.frequency})<br>
            <button onclick="toggleHabit(${habit.id})">
                ${completedToday ? "Completed Today" : "Mark Complete"}
            </button>
        `;

        habitsList.appendChild(li);
    });

    updateHabitStats();
}

function toggleHabit(id) {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    const today = new Date().toISOString().split("T")[0];

    if (habit.completedDates.includes(today)) {
        habit.completedDates = habit.completedDates.filter(d => d !== today);
    } else {
        habit.completedDates.push(today);
    }
localStorage.setItem("habits", JSON.stringify(habits));
    renderHabits();
}

function updateHabitStats() {
    const today = new Date();
    const weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 6);

    let totalCompletions = 0;
    let weeklyCompletions = 0;

    habits.forEach(habit => {
        totalCompletions += habit.completedDates.length;

        habit.completedDates.forEach(date => {
            const d = new Date(date);
            if (d >= weekAgo && d <= today) {
                weeklyCompletions++;
            }
        });
    });

    const streak = calculateStreak();
    const weeklyConsistency = habits.length
        ? Math.round((weeklyCompletions / (habits.length * 7)) * 100)
        : 0;

    const successRate = habits.length
        ? Math.round((totalCompletions / (habits.length * 30)) * 100)
        : 0;

    currentStreakEl.textContent = streak;
    weeklyConsistencyEl.textContent = weeklyConsistency;
    habitSuccessRateEl.textContent = successRate;
}

function calculateStreak() {
    const today = new Date();
    let streak = 0;

    for (let i = 0; i < 30; i++) {
        const checkDate = new Date();
        checkDate.setDate(today.getDate() - i);
        const dateStr = checkDate.toISOString().split("T")[0];

        const allCompleted = habits.every(habit =>
            habit.completedDates.includes(dateStr)
        );

        if (allCompleted && habits.length > 0) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
}
let subjects = [];
let studySessions = JSON.parse(localStorage.getItem("studySessions")) || [];
let exams = [];
let completedTopics = [];

const subjectName = document.getElementById("subjectName");
const subjectTeacher = document.getElementById("subjectTeacher");
const subjectColor = document.getElementById("subjectColor");
const subjectsList = document.getElementById("subjectsList");

const sessionSubject = document.getElementById("sessionSubject");
const sessionDate = document.getElementById("sessionDate");
const sessionStartTime = document.getElementById("sessionStartTime");
const sessionEndTime = document.getElementById("sessionEndTime");
const sessionTopic = document.getElementById("sessionTopic");
const sessionsList = document.getElementById("sessionsList");

const todayHoursEl = document.getElementById("todayHours");
const weekHoursEl = document.getElementById("weekHours");
const monthHoursEl = document.getElementById("monthHours");

const examSubject = document.getElementById("examSubject");
const examTitle = document.getElementById("examTitle");
const examDate = document.getElementById("examDate");
const examWeight = document.getElementById("examWeight");
const examsList = document.getElementById("examsList");

const completedSubject = document.getElementById("completedSubject");
const completedTopic = document.getElementById("completedTopic");
const completedTopicsList = document.getElementById("completedTopicsList");

const productivityScoreEl = document.getElementById("productivityScore");
const productivityProgress = document.getElementById("productivityProgress");

const bestDayEl = document.getElementById("bestDay");
const avgDailyEl = document.getElementById("avgDaily");
const totalTopicsEl = document.getElementById("totalTopics");
const upcomingExamsCountEl = document.getElementById("upcomingExamsCount");

const addSubjectBtn = document.querySelector("#study .subjects-section button");
const addSessionBtn = document.querySelector("#study .schedule-section button");
const addExamBtn = document.querySelector("#study .exams-section button");
const markTopicBtn = document.querySelector("#study .topics-section button");

addSubjectBtn.addEventListener("click", addSubject);
addSessionBtn.addEventListener("click", addStudySession);
addExamBtn.addEventListener("click", addExam);
markTopicBtn.addEventListener("click", addCompletedTopic);

function addSubject() {
    if (!subjectName.value.trim()) return;

    const newSubject = {
        id: Date.now(),
        name: subjectName.value,
        teacher: subjectTeacher.value,
        color: subjectColor.value
    };

    subjects.push(newSubject);

    const li = document.createElement("li");
    li.textContent = `${newSubject.name} (${newSubject.teacher || "No teacher"})`;
    li.style.borderLeft = `4px solid ${newSubject.color}`;
    li.style.padding = "8px";
    li.style.marginBottom = "6px";
    li.style.background = "rgba(255,255,255,0.6)";
    subjectsList.appendChild(li);

    subjectName.value = "";
    subjectTeacher.value = "";
}

function addStudySession() {
    if (!sessionDate.value || !sessionStartTime.value || !sessionEndTime.value) return;

    const start = new Date(`${sessionDate.value}T${sessionStartTime.value}`);
    const end = new Date(`${sessionDate.value}T${sessionEndTime.value}`);
    const duration = (end - start) / (1000 * 60 * 60);

    const newSession = {
        id: Date.now(),
        subject: sessionSubject.value,
        date: sessionDate.value,
        topic: sessionTopic.value,
        duration: duration
    };

    studySessions.push(newSession);
localStorage.setItem("studySessions", JSON.stringify(studySessions));
    renderSessions();
    updateStudyStats();

    sessionDate.value = "";
    sessionStartTime.value = "";
    sessionEndTime.value = "";
    sessionTopic.value = "";
}

function renderSessions() {
    sessionsList.innerHTML = "";

    studySessions
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .forEach(session => {
            const li = document.createElement("li");
            li.style.padding = "8px";
            li.style.marginBottom = "6px";
            li.style.background = "rgba(255,255,255,0.6)";
            li.style.borderLeft = "4px solid #667eea";

            li.textContent = `${session.date} | ${session.subject} | ${session.topic} | ${session.duration.toFixed(1)}h`;
            sessionsList.appendChild(li);
        });
}

function updateStudyStats() {
    const today = new Date();
    const todayStr = today.toISOString().split("T")[0];

    const weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 6);

    let todayHours = 0;
    let weekHours = 0;
    let monthHours = 0;

    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    studySessions.forEach(session => {
        const sessionDateObj = new Date(session.date);

        if (session.date === todayStr) {
            todayHours += session.duration;
        }

        if (sessionDateObj >= weekAgo && sessionDateObj <= today) {
            weekHours += session.duration;
        }

        if (
            sessionDateObj.getMonth() === currentMonth &&
            sessionDateObj.getFullYear() === currentYear
        ) {
            monthHours += session.duration;
        }
    });

    todayHoursEl.textContent = todayHours.toFixed(1);
    weekHoursEl.textContent = weekHours.toFixed(1);
    monthHoursEl.textContent = monthHours.toFixed(1);

    updatePerformanceStats(weekHours);
}

function addExam() {
    if (!examTitle.value || !examDate.value) return;

    const newExam = {
        id: Date.now(),
        subject: examSubject.value,
        title: examTitle.value,
        date: examDate.value,
        weight: examWeight.value
    };

    exams.push(newExam);
    renderExams();

    examTitle.value = "";
    examDate.value = "";
    examWeight.value = "";
}

function renderExams() {
    examsList.innerHTML = "";

    const today = new Date();

    exams.forEach(exam => {
        const examDateObj = new Date(exam.date);
        const diffDays = Math.ceil((examDateObj - today) / (1000 * 60 * 60 * 24));

        const li = document.createElement("li");
        li.style.padding = "8px";
        li.style.marginBottom = "6px";
        li.style.background = "rgba(255,255,255,0.6)";
        li.style.borderLeft = "4px solid #e53e3e";

        li.textContent = `${exam.subject} - ${exam.title} | ${diffDays} days left`;
        examsList.appendChild(li);
    });

    upcomingExamsCountEl.textContent = exams.length;
}

function addCompletedTopic() {
    if (!completedTopic.value.trim()) return;

    const newTopic = {
        subject: completedSubject.value,
        topic: completedTopic.value
    };

    completedTopics.push(newTopic);
    renderCompletedTopics();
    updatePerformanceStats();

    completedTopic.value = "";
}

function renderCompletedTopics() {
    completedTopicsList.innerHTML = "";

    completedTopics.forEach(topic => {
        const li = document.createElement("li");
        li.style.padding = "6px";
        li.style.marginBottom = "4px";
        li.style.background = "rgba(255,255,255,0.6)";
        li.textContent = `${topic.subject} - ${topic.topic}`;
        completedTopicsList.appendChild(li);
    });

    totalTopicsEl.textContent = completedTopics.length;
}

function updatePerformanceStats(weekHours = 0) {
    const score = Math.min(100, Math.round(weekHours * 10 + completedTopics.length * 2));

    productivityScoreEl.textContent = score;
    productivityProgress.style.width = score + "%";
    productivityProgress.textContent = score + "%";

    avgDailyEl.textContent = (weekHours / 7).toFixed(1);
    bestDayEl.textContent = weekHours > 0 ? "Active Week" : "-";
}
const taskCompletionRateEl = document.getElementById("taskCompletionRate");
const completedTasksEl = document.getElementById("completedTasks");
const totalTasksEl = document.getElementById("totalTasks");

const habitConsistencyEl = document.getElementById("habitConsistency");
const habitStreakEl = document.getElementById("habitStreak");

const monthlySpendingEl = document.getElementById("monthlySpending");
const budgetRemainingEl = document.getElementById("budgetRemaining");

const productivityPercentageEl = document.getElementById("productivityPercentage");
const vsLastWeekEl = document.getElementById("vsLastWeek");

const thisWeekTasksEl = document.getElementById("thisWeekTasks");
const lastWeekTasksEl = document.getElementById("lastWeekTasks");
const thisWeekHabitsEl = document.getElementById("thisWeekHabits");
const lastWeekHabitsEl = document.getElementById("lastWeekHabits");
const thisWeekStudyEl = document.getElementById("thisWeekStudy");
const lastWeekStudyEl = document.getElementById("lastWeekStudy");
const thisWeekSpendingEl = document.getElementById("thisWeekSpending");
const lastWeekSpendingEl = document.getElementById("lastWeekSpending");

const insightsList = document.getElementById("insightsList");
const autoSummaryEl = document.getElementById("autoSummary");

function updateAnalytics() {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll(".task-item.completed").length;

    totalTasksEl.textContent = totalTasks;
    completedTasksEl.textContent = completedTasks;

    taskCompletionRateEl.textContent = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100) + "%"
        : "0%";

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const weeklyConsistency = habits.length
        ? Math.round(
              habits.reduce((sum, h) => sum + (h.completedDates.some(d => new Date(d) >= weekAgo) ? 1 : 0), 0) /
              habits.length * 100
          )
        : 0;
    const currentStreak = calculateStreak();

    habitConsistencyEl.textContent = weeklyConsistency + "%";
    habitStreakEl.textContent = currentStreak;

    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();

    const monthlyExpensesValue = expenses
        .filter(e => new Date(e.date).getMonth() + 1 === month && new Date(e.date).getFullYear() === year)
        .reduce((sum, e) => sum + e.amount, 0);

    monthlySpendingEl.textContent = "$" + monthlyExpensesValue.toFixed(2);

    const monthlyBudget = 1000;
    budgetRemainingEl.textContent = "$" + (monthlyBudget - monthlyExpensesValue).toFixed(2);

    const productivity = Math.min(100, parseInt(productivityScoreEl.textContent) || 0);
    productivityPercentageEl.textContent = productivity + "%";
    vsLastWeekEl.textContent = "0%";

    const thisWeekTasks = Array.from(taskList.children).filter(task => {
        const date = new Date(task.getAttribute("data-deadline"));
        return date >= weekAgo;
    }).length;

    thisWeekTasksEl.textContent = thisWeekTasks;
    lastWeekTasksEl.textContent = "0";

    const thisWeekHabits = habits.filter(h => h.completedDates.some(d => new Date(d) >= weekAgo)).length;
    thisWeekHabitsEl.textContent = thisWeekHabits;
    lastWeekHabitsEl.textContent = "0";

    const thisWeekStudy = studySessions
        .filter(s => new Date(s.date) >= weekAgo)
        .reduce((sum, s) => sum + s.duration, 0);
    thisWeekStudyEl.textContent = thisWeekStudy.toFixed(1);
    lastWeekStudyEl.textContent = "0";

    const thisWeekSpending = expenses
        .filter(e => new Date(e.date) >= weekAgo)
        .reduce((sum, e) => sum + e.amount, 0);
    thisWeekSpendingEl.textContent = "$" + thisWeekSpending.toFixed(2);
    lastWeekSpendingEl.textContent = "$0";

    insightsList.innerHTML = "";
    if (productivity > 80) {
        const li = document.createElement("li");
        li.textContent = "Great productivity this week! Keep up the momentum.";
        insightsList.appendChild(li);
    }
    if (weeklyConsistency < 50) {
        const li = document.createElement("li");
        li.textContent = "Your habit consistency is below 50%. Focus on daily routines.";
        insightsList.appendChild(li);
    }

    autoSummaryEl.innerHTML = `
        <p>You have completed ${completedTasks}/${totalTasks} tasks (${taskCompletionRateEl.textContent}). 
        This week you completed ${thisWeekHabits} habits and studied ${thisWeekStudy.toFixed(1)} hours.</p>
        <p>Monthly spending is $${monthlyExpensesValue.toFixed(2)}, remaining budget $${(monthlyBudget - monthlyExpensesValue).toFixed(2)}.</p>
        <p>Productivity score: ${productivityPercentageEl.textContent}.</p>
    `;
}

let notes = JSON.parse(localStorage.getItem("notes")) || [];
if (!Array.isArray(notes)) {
    notes = [];
}

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteColor = document.getElementById("noteColor");
const pinNote = document.getElementById("pinNote");
const setReminder = document.getElementById("setReminder");
const reminderTime = document.getElementById("reminderTime");

const pinnedNotesEl = document.getElementById("pinnedNotes");
const allNotesEl = document.getElementById("allNotes");
const searchNotesEl = document.getElementById("searchNotes");
const remindersListEl = document.getElementById("remindersList");

const addNoteBtn = document.querySelector("#notes .notes-section button");
addNoteBtn.addEventListener("click", addNote);
searchNotesEl.addEventListener("input", renderNotes);

function addNote() {
    if (!noteTitle.value.trim() && !noteContent.value.trim()) return;

    const newNote = {
        id: Date.now(),
        title: noteTitle.value,
        content: noteContent.value,
        color: noteColor.value,
        pinned: pinNote.checked,
        reminder: setReminder.checked ? reminderTime.value : null
    };

    notes.push(newNote);
    localStorage.setItem("notes", JSON.stringify(notes));

    renderNotes();

    noteTitle.value = "";
    noteContent.value = "";
    noteColor.value = "#ffffff";
    pinNote.checked = false;
    setReminder.checked = false;
    reminderTime.value = "";
}

function renderNotes() {
    const query = searchNotesEl.value.toLowerCase();

    pinnedNotesEl.innerHTML = "";
    allNotesEl.innerHTML = "";
    remindersListEl.innerHTML = "";

    notes
        .filter(note => note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query))
        .forEach(note => {
            const noteDiv = document.createElement("div");
            noteDiv.className = "note-item";
            noteDiv.style.background = note.color;
            noteDiv.style.padding = "10px";
            noteDiv.style.borderRadius = "8px";
            noteDiv.style.marginBottom = "6px";

            noteDiv.innerHTML = `
                <strong>${note.title}</strong>
                <p>${note.content}</p>
                ${note.reminder ? `<small>Reminder: ${note.reminder}</small>` : ""}
                <br>
                <button onclick="deleteNote(${note.id})">Delete</button>
            `;

            if (note.pinned) {
                pinnedNotesEl.appendChild(noteDiv);
            } else {
                allNotesEl.appendChild(noteDiv);
            }

            if (note.reminder) {
                const reminderDiv = document.createElement("div");
                reminderDiv.textContent = `${note.title} - ${note.reminder}`;
                remindersListEl.appendChild(reminderDiv);
            }
        });
}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
}
function enterApp() {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
}

renderTasks();
renderTransactions();
renderGoals();
renderHabits();
renderSessions();
renderNotes();
updateSummary();
updateStudyStats();
updateAnalytics();