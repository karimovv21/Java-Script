const btn = document.createElement("button");
btn.style.width = "150px"
btn.style.height = "50px"
btn.style.fontSize = "16px"
btn.innerText = "click"
document.body.appendChild(btn);

const title = document.createElement("h1");
title.style.fontSize = "100px";
title.innerText = "hello"
document.body.appendChild(title)

btn.onclick = () =>{
  title.innerText = "salom";
}

const img = document.createElement("img");
img.src = "./boy.jpg"
img.style.width = "400px";
img.style.height = "500px"
document.body.appendChild(img);

img.addEventListener("mouseenter", ()=>{
  img.style.width = "300px"
  img.style.height = "250px"
});

img.addEventListener("mouseleave", ()=>{
  img.style.width = "400px"
  img.style.height = "500px"
});