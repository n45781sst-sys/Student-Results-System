class Student {
    #name;
    #sub1;
    #sub2;
    #sub3;
    #attendance;

    constructor(name, sub1, sub2, sub3, attendance) {
        this.name = name;
        this.sub1 = sub1;
        this.sub2 = sub2;
        this.sub3 = sub3;
        this.attendance = attendance;
    }

    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("يرجى إدخال اسم الطالب بشكل صحيح.");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    #validateScore(value, fieldName) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error(`حقل "${fieldName}" لا يمكن أن يكون فارغاً.`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`قيمة "${fieldName}" يجب أن تكون محصورة بين 0 و 100.`);
        }
        return num;
    }

    set sub1(value) {
        this.#sub1 = this.#validateScore(value, "المادة الأولى");
    }

    get sub1() { return this.#sub1; }

    set sub2(value) {
        this.#sub2 = this.#validateScore(value, "المادة الثانية");
    }

    get sub2() { return this.#sub2; }

    set sub3(value) {
        this.#sub3 = this.#validateScore(value, "المادة الثالثة");
    }

    get sub3() { return this.#sub3; }

    set attendance(value) {
        this.#attendance = this.#validateScore(value, "نسبة الحضور");
    }

    get attendance() { return this.#attendance; }

    getAverage() {
        return (this.#sub1 + this.#sub2 + this.#sub3) / 3;
    }

}
const studentsList = [];
const nameInput = document.getElementById("studentName");
const sub1Input = document.getElementById("subject1");
const sub2Input = document.getElementById("subject2");
const sub3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

function renderStudentsList() {
    if (studentsList.length === 0) {
        studentsListBox.innerHTML = `<p class="text-muted small mb-0">لم يتم إضافة طلاب بعد.</p>`;
        return;
    }

    studentsListBox.innerHTML = `
        <ul class="list-group list-group-flush">
            ${studentsList.map((student, index) => `
                <li class="list-group-item d-flex justify-content-between align-items-center px-0">
                    <span><strong>${index + 1}.</strong> ${student.name}</span>
                    <span class="badge bg-primary rounded-pill">المتوسط: ${student.getAverage().toFixed(1)}</span>
                </li>
            `).join("")}
        </ul>
    `;
}

addStudentBtn.onclick = function () {
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    try {
        const newStudent = new Student(
            nameInput.value,
            sub1Input.value,
            sub2Input.value,
            sub3Input.value,
            attendanceInput.value
        );
        studentsList.push(newStudent);
        renderStudentsList();

        nameInput.value = "";
        sub1Input.value = "";
        sub2Input.value = "";
        sub3Input.value = "";
        attendanceInput.value = "";
        nameInput.focus();

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

mercyBtn.onclick = function () {
    const strugglingStudents = studentsList.filter(student => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    if (strugglingStudents.length === 0) {
        reportBox.innerHTML = `
            <div class="alert alert-info mb-0">
                لا يوجد طلاب متعثرون (متوسط درجاتهم بين 40 و 49) يستحقون درجات الرأفة حالياً.
            </div>
        `;
        return;
    }

    const boostedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            oldAvg: student.getAverage(),
            newAvg: student.getAverage() + 5
        };
    });

    const totalBoostedAvg = boostedStudents.reduce((sum, item) => sum + item.newAvg, 0);
    const generalAverageAfterMercy = totalBoostedAvg / boostedStudents.length;

    const namesListHTML = boostedStudents
        .map(s => `<li>${s.name} (من <strong>${s.oldAvg.toFixed(1)}</strong> إلى <strong>${s.newAvg.toFixed(1)}</strong>)</li>`)
        .join("");

    reportBox.innerHTML = `
        <div class="alert alert-success mb-0">
            <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> ${boostedStudents.length} طالب</p>
            <p class="mb-1"><strong>أسماء الطلاب المستفيدين:</strong></p>
            <ul class="mb-2">${namesListHTML}</ul>
            <hr class="my-2">
            <p class="mb-0"><strong>المتوسط العام بعد الرأفة:</strong> ${generalAverageAfterMercy.toFixed(2)}</p>
        </div>
    `;
};