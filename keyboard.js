// document.addEventListener("keydown", (event) =>{
//     console.log(event.key);
// });

// document.addEventListener("keypress", (event) =>{
//     console.log(event.key);
// });

// document.addEventListener("keyup", (event) =>{
//     console.log(event.key);
// });

// const Name = document.getElementById("name");
// const surname = document.getElementById("surname");
// const btn = document.getElementById("btn");

// btn.onclick = ()=>{
//     console.log(Name.value);
//     console.log(surname.value);
// }

const form = document.forms[0];
form.addEventListener("submit", (e) =>{
    e.preventDefault();
    let elements = form.elements;
    console.log(elements[0].value);
    console.log(elements[1].value);
    console.log(elements[2].value);
    console.log(elements[3].value);
});