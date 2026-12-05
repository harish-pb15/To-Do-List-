const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("you must write something!!");
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7" // unicode for X
        li.appendChild(span);
    }

    inputBox.value = '';  // we have to clear the search bar after adding the task
    saveData(); // saveData function call to save the data in the local storage of browser , ye function humne neeche define kiya hai
}


listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove(); // means span ka parent element means poori li remove krdo 
    }
    saveData();
}, false);


function saveData() {  // to save the data taaki site refresh krne par delete na ho
    localStorage.setItem("data", listContainer.innerHTML); /*local storage browser ki storge hoti hai jisme data save kr skte hai , setItem() key,value pair me data store krta hai ,humne jo dia usme key = data and value= listContainer.innerHtml*/
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");     // data key me stored value mil jaayegi 
}

showTask();