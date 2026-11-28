let form = document.querySelector("form");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");


let tasks = [];

function hienThi() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];
    let li = document.createElement("li");


    let chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = task.completed;
    chk.addEventListener("change", function () {
      task.completed = chk.checked;
      hienThi();
    });


    let text = document.createElement("span");
    text.textContent = " " + task.title + " ";
    if (task.completed) {
      text.style.textDecoration = "line-through";
    }


    let editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", function () {
      let moi = prompt("Sửa task:", task.title);
      if (moi && moi.trim() !== "") {
        task.title = moi.trim();
        hienThi();
      }
    });


    let delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function () {
      tasks.splice(i, 1);
      hienThi();
    });

    li.appendChild(chk);
    li.appendChild(text);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let title = taskInput.value.trim();
  if (title === "") return;

  tasks.push({
    id: iD() ,
    title: title,
    completed: false
  });

  taskInput.value = "";
  hienThi();
});


let demId = 1;
function iD() {
  return demId++;
}

hienThi();