const addStudentBtn = document.querySelector('#add-student');
const message = document.querySelector('.message');
const studentsWrapper = document.querySelector('.students');

let students = [];

function addStudent(name, age, grade) {
    students.push({ name, age, grade });
    emptyBox();
    reanderStudent();
}

function editStudent(name, age, grade, type) {
    students[type].name = name;
    students[type].age = age;
    students[type].grade = grade;
    emptyBox();
    document.querySelector('#add-student').innerHTML = 'Add Student';
    reanderStudent();
}

function edit(id) {
    document.querySelector('#name').value = students[id].name;
    document.querySelector('#age').value = students[id].age;
    document.querySelector('#grade').value = students[id].grade;
    document.querySelector('.type').value = id;
    document.querySelector('#add-student').innerHTML = 'Edit Student';
}

function deleteSt(id) {
    students.splice(id, 1);
    emptyBox();
    reanderStudent();
}

function emptyBox() {
    document.querySelector('#name').value = '';
    document.querySelector('#age').value = '';
    document.querySelector('#grade').value = '';
    document.querySelector('.type').value = 'new';
    document.querySelector('#add-student').innerHTML = 'Add Student';
}

function reanderStudent() {
    let html = '';
    if (0 < students.length) {
        for (let i = 0; i < students.length; i++) {
            html += `<div class="list">
                        <div class="info">
                            <h3>${students[i].name}</h3>
                            <span>Age: ${students[i].age} and Grade: ${students[i].grade}</span>
                        </div>
                        <div class="action">
                            <span onclick="edit(${i});" class="edit-btn">Edit</span>
                            <span onclick="deleteSt(${i});" class="delete-btn">Delete</span>
                        </div>
                    </div>`;
        }
    } else {
        html += `<div class="no-st"> No Student...</div>`;
    }
    studentsWrapper.innerHTML = html;
}

addStudentBtn.addEventListener('click', () => {
    const name = document.querySelector('#name').value;
    const age = document.querySelector('#age').value;
    const grade = document.querySelector('#grade').value;
    const type = document.querySelector('.type').value;
    if (name && age && grade) {
        message.style.display = 'none';
        if (type === 'new') {
            addStudent(name, age, grade);
        } else {
            editStudent(name, age, grade, type);
        }
    } else {
        message.innerHTML = 'All fields are required!';
        message.style.display = 'block';
    }
});

reanderStudent();
