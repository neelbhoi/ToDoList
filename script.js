console.log("Connected");
const inputBox = document.getElementById("input-box");
// console.log(inputBox);
const listContainer = document.getElementById("list-container");
// console.log(listContainer);

function addTask() {
  if (inputBox.value === "") {
    alert("You have to write something");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
}

listContainer.addEventListener(
  "click",
  (e) => {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false,
);

function saveData() {
  localStorage.setItem("Data", listContainer.innerHTML);
}
function showTask() {
  listContainer.innerHTML = localStorage.getItem("Data");
}
showTask();
