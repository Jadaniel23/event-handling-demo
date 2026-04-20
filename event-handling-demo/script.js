
// ===============================
// STEP 4.1: DOM Access
// ===============================

const clickBtn = document.getElementById("clickBtn");
const textInput = document.getElementById("textInput");
const selectBox = document.getElementById("selectBox");
const form = document.getElementById("myForm");
const output = document.getElementById("output");
const nameInput = document.getElementById("nameInput");
const hoverBox = document.getElementById("hoverBox");


// ===============================
// STEP 4.2: CLICK EVENT
// ===============================

clickBtn.addEventListener("click", () => {
    output.innerText = "Button was clicked!";
});


// ===============================
// STEP 4.3: INPUT + CHANGE EVENTS
// ===============================

textInput.addEventListener("input", (e) => {
    output.innerText = "Typing: " + e.target.value;
});

selectBox.addEventListener("change", (e) => {
    output.innerText = "Selected: " + e.target.value;
});


// ===============================
// STEP 4.4: FORM SUBMIT EVENT
// ===============================

form.addEventListener("submit", (e) => {
    e.preventDefault();
    output.innerText = "Form Submitted: " + nameInput.value;
});


// ===============================
// STEP 4.5: KEYUP EVENT
// ===============================

textInput.addEventListener("keyup", (e) => {
    output.innerText = "Last key: " + e.key;
});


// ===============================
// STEP 4.6: MOUSE EVENTS
// ===============================

hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.background = "orange";
    hoverBox.innerText = "Mouse Inside!";
});

hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.background = "lightblue";
    hoverBox.innerText = "Hover over me";
});


// ===============================
// STEP 4.7: FOCUS & BLUR
// ===============================

nameInput.addEventListener("focus", () => {
    nameInput.style.border = "2px solid green";
});

nameInput.addEventListener("blur", () => {
    nameInput.style.border = "1px solid gray";
});