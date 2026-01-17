const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".create-btn");
let notes = document.querySelectorAll(".input-box");

// localStorage.clear():
function showNotes(){
  // @ts-ignore
  notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();

function UpdateStorage(){
  // @ts-ignore
  localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn?.addEventListener("click", () => {
 let inputBox = document.createElement("p");
 let img = document.createElement("img");
 img.src = "./images/delete.png";
 inputBox.classList.add("input-box");
 inputBox.setAttribute("contenteditable", "true");
 notesContainer?.appendChild(inputBox).appendChild(img);
 UpdateStorage();
})

notesContainer?.addEventListener("click", (e) => {
  // @ts-ignore
  if (e.target.tagName === "IMG") {
    // @ts-ignore
    e.target.parentElement.remove();
    UpdateStorage();
  }
  // @ts-ignore
  else if(e.target.tagName === "P"){
    // @ts-ignore
    notes = document.querySelectorAll(".input-box");
    notes.forEach((note) => {
      // @ts-ignore
      note.onkeyup = function() {
        UpdateStorage();
      }
    })
  }
})

document.addEventListener("keydown", event => {
  if(event.key === "Enter"){
    document.execCommand("insertLineBreak");
    event.preventDefault();
  }
})