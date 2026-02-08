const boxA = document.querySelector(".box-A");
const boxB = document.querySelector(".box-B");
const boxC = document.querySelector(".box-C");

boxA.addEventListener(
    "click",
    (e) =>{
        e.stopPropagation();
        console.log(e.target);
    }
);

boxB.addEventListener(
    "click",
    (e) =>{
        e.stopPropagation();
        console.log(e.target);
    }
);

boxC.addEventListener(
    "click",
    (e) =>{
        e.stopPropagation();
        console.log(e.target);
    }
);