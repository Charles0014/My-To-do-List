
const taskField = document.getElementById("taskField"); 
const addButton = document.getElementById("addBtn"); 
const tasks = document.getElementById("tasks"); 

addButton.addEventListener("click", addTask);

function addTask(){

    const value = taskField.value.trim();
    if(value ==="") return;

    const li = document.createElement("li");

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => {
        text.classList.toggle("completed", checkbox.checked);
        
    });

    const text = document.createElement("span");
    text.textContent = value;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => li.remove();
     

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(removeBtn);
    tasks.appendChild(li);

    
    taskField.value = "";

     
}


