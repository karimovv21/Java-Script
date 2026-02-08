 JS Introducrion
  ✅ Data types.(Ma'lumot turlari)
    🔷Primitive
        🎁 String => ""
        🎁 Number => 1234
        🎁 Boolean => true/false
        🎁 Undefined => Undefined
        🎁 Null => null

    🔷Non-Primative(referens type) 
        🎁 object   
        🎁 array    
        🎁 function 

  ✅ Variables(O'zgaruvchilar)
        🎁 const 
        🎁 let   
        🎁 var   

        (
            Const-o'zgarmas o'zgaruvchi. Buning qiymatini hech qachon o'zgartirish mumkin emas. 

            let-Ular o'zgaruvchilar. Bularni qiymatini istalgan joyda o'zgartirish mumkin. 
            Let yangi versiya.

            Var-Ular o'zgaruvchilar. Bularni qiymatini istalgan joyda o'zgartirish mumkin. 
            Var eski versiya undan foydalanilmedi.
        )

Mantiqiy amallar:
 + 
 - 
 / 
 * 
 % 
 ** 

let - o'zgaruvchi nomi = qiymati 
let - adress  = qiymati 

= chap tomonida diomo adress ,
 o'ng tomonida esa doimo qiymati

 let name = "name" //string
 let age = 24 //number
 let isMarried = true; //boolean
 let null = "" //null
 let bottle ; //undefined

 console.log() - biz yozgan kodlariiznng natijalarini brauzer consolida vaqtichalik korib olish uchun ishlatamiz consolda chiqarish uchun ozgaruvchining nomi yoki togridan togri qiymat ishlatishimiz mumkin. 

O'zgaruvchilarni bir xil nom bilan yozish mumkin emas.

Funksiyalar turlari 3ta 

1 - Function Declaration 
2 - Function Expression  
3 - Arrow Function

Function Declaration - bu funksiyani istalgan joyda ishlatish mumkin.

Function Expression 
                    -bu funksiyalarni faqat yaratilgandan keyin ishlatsa bo'ladi 
Arrow Function

<!-- Function Declaration -->
*params(parametrlar)
*name(args)(argumentlar)

function plus(a, b, c){
    console.log(a + b - c)
}


<!-- Function Expression -->
const plus 2 = function (a, b){
    console.log(a + b)
}

plus 2(12, 100)

funksiya nomlarini bir xil nom bilan yozish taqiqlanadi .

<!-- Arrow Function -->
const plus3 = (a, b) =>{
    console.log(a - b)
} 

plus3(208, 7)


Shart operatori 

reja :
* If (agar)
* If ... else (aks holda)
* If ... else, if else 

if (condition){
    //condition=true bo'lganda bajariluvchi block
}

condition - mantiqiy operatorlardan tuzilgan shart qismi

IF / ELSE 

if (condition){
    //condition=true bo'lganda bajariluvchi block
}

else {
    //condition=false bo'lganda bajariluvchi block
}


let time = 18;

if (time <= 18) {
  console.log("Good day 🌞");
} else {
  console.log("Good evening 🌙");
}

let harorat = 40;

if (harorat < 10) {
  console.log("cold 🥶❄️");
} else if (harorat > 10 && harorat < 30) {
  console.log("normal ☁️");
} else {
  console.log("hot 🥵");
}


Tanlash opratori 

switch operatori 

switch operatorining kalit so'zlari : case , break , default.

switch(expresstion){
  case x:
   //code block

   break;
    case:
     //case block

   break;
     case z:
      //code block

    break;
     default:
       //code block

       breack;
}

break-har bir casedan keyin ishlatilaigan kalit so'z.

let n = 1;
switch (n) {
    case 1:
        console.log("Bahor fasli 🌷");
        break;
    case 2:
        console.log("Yoz fasli ☀️");
        break;
    case 3:
        console.log("Kuz fasli 🍂");
        break;
    case 4:
        console.log("Qish fasli ⛄️ ❄️ 🥶");
        break;
    default:
        console.log("Bunday raqamdagi fasl mavjud emas ❌❌❌");
        break;
}

takrorlanuvchi operatorlar 3ta turi bor
while
do while
for


// Object
/**
 * let obj = {
 *   key: value
 * }
 * Obyektni qiymatlarini 2 xil usul bilan olish mumkin:
 * 1. Nuqta orqali
 * 2. Kvadrat qavs orqali
 */

let person = {
  name: "Ali",
  age: 25,
  address: "Andijon",
  isMarried: true,
  children: 2,
  phone: "+998901234567",
  job: "web-developer",
};

console.log(person);
console.log(person.job);
console.log(person.name);
console.log(person["phone"]);
console.log(person["isMarried"]);

// Array
/**
 * index: 0   1    2      3     4          5
 * value: "Ali", 25, true, null, undefined
 *
 * Massiv ichidagi qiymatlarni olish uchun kvadrat qavsdan foydalanamiz.
 * Massivlar index va value dan tashkil topgan.
 */

let arr = ["Ali", 25, true, null, undefined];

console.log(arr);
console.log(arr[0]);
console.log(arr[2]);




/**
 * FUNCTION TYPES
 *
 * 1. Function Declaration => istalgan joyda ishlatishimiz mumkin
 * 2. Function Expression
 * 3. Arrow Function
 *
 * F1  function name () {}
 *
 * F2  const name = function () {}
 *
 * F3  const name = () => {}
 *
 * Functionni ishlatish uchun uni chaqirish kerak
 *
 * Funksiyani biron bir funksiyaga ichida ishlatish mumkin,
 * lekin o‘zini ichida o‘zi chaqirib ishlatish mumkin emas — ERROR beradi
 *
 * Function declarationni istalgan joyda chaqirish mumkin,
 * lekin expression va arrow functionni faqat e’lon qilingan joydan keyin chaqirish mumkin.
 */

// ========================
//   Function Declaration
// ========================

function run() {
  console.log("I am running 🏃‍♂️");
}

function greeting() {
  console.log("Assalomu alaykum 👋");
  run();
}

greeting();

// ========================
//   Function Expression
// ========================

const greeting2 = function () {
  console.log("Salom 👋");
};

greeting2();

// ========================
//   Arrow Function
// ========================

const greeting3 = () => {
  console.log("Hello");
};

greeting3();



// // 1 massivda 2 soni nechta bor?
// let js1 = [1, 2, 1, 2,  4, 2, 7, 22, 0];
// let count = 0;
// for (let n = 0; n < js1.length; n++){
//     if (js1[n] === 2){
//         count++;
//     }
// }
// console.log(count);

// 2 qaytarish

// let js2 = "hello";
// let js3 = 4;

// function repeat(js2, js3) {
//   console.log(js2.slice(-3).repeat(js3));
// }

// repeat(js2, js3);

// 3

// const check = s =>
//   s.startsWith('b') && s.endsWith('b') && /b.b/.test(s);

// console.log(check("bob"));
// console.log(check("bb"));
// console.log(check("abcb"));

// 4 

// const check2 = a =>
//   a.startsWith("6") && a.endsWith("6") && /6.6 /.test(a);

// console.log(check2("1, 2, 3, 4, 5"));
// console.log(check2("6, 7, 9, 3, 5, 1, 6"));
// console.log(check2("2, 4, 1, 0, 5, 9"));




agar men gitga yanagi proekt joylash uchun terminalga yozadigon boshlangich komandalar : 
1- git init;
git branch nomini ozgartirish uchun git branch -m ( hohlagan nom ); branch ni hohlagan payt ozgartrsa boladi

2- git add file nomi yoki . bu eng oson usuli 
nutqaning manosi hamma fayllarni bitta nutqa blan add qilish 

3- git commit -m "start codes";

4- "git remote add origin" gitdan copy qilingan iink; 

5- git push origin "brinchi yozgan nom";