const btn = document.querySelector("button");

// btn.addEventListener("click", ()=>{
//   console.log("click")
// });

// btn.addEventListener("dblclick", ()=>{
//   console.log("clicked");
// });

// btn.addEventListener("mouseenter", ()=>{
//   console.log("entered");
// });

// btn.addEventListener("mouseleave", ()=>{
//   console.log("leaved");
// });

// btn.addEventListener("mousemove", ()=>{
//   console.log("moved");
// });

const form = document.forms[0];
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let elements = form.elements;
  console.log(elements[0].value);
});
