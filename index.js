"use strict"
console.log ("Ev Tapşrığı");
console.log ("Haqqimda Məlumat");

//let name= "elnur";
  // console.log(name);          
//let name= "elnur";           /variable   dəyişən
// var name= "Elnur";         / variable   dəyişən / istifadə etmirik 
// const name= "Elnur";      /variable dəyişməyən


let name  = "Elnur";
console.log(name);
const surname = "Zeynalov"
console.log(surname);
let yaş = "40";
console.log(yaş);
//camelCase             /ilk hərif balaca sonraki Böyük  *****Bundan istifadə edirik
//PascalCase            / bütün sözlər bitişik və böyük hərfnən    
//snake_case            /sözlər balaca hərifnən va altdan xətt ilə
 //                      Data Tipe
 //   Tip    --   Nədir  ------------------   Nümunə
 // string   | mətn text  (dirnaq içində) | "Elnur" "salam"
 //number    | rəqəm (tam və ya kəsr)     |   25  ,  3.14
 //boolean   | yalniz 2  dəyər            | true(düz), false (səhv)
 // null     | bilərəkdən "boş" dəyər     | null
 //undefined | dəyər təyin olunmayib      | undefined

let ad = "Elnur";
let yas =40;
let evlidirmi = true;
let bos = null;
let yoxdur;

console.log(typeof ad);
console.log(typeof yas);
console.log(typeof evlidirmi);
console.log(typeof bos);
console.log(typeof yoxdur);

//    string birləşmə
//let name=Elnur      bu data tip yuxarıda istifadə edildiyi üçün 2 ci ddəfə istifadəyə icazə vermir js
let salam = "Salam, " + name  + "!";
console.log(salam);

//     Template literal    
// yuxarida istifade etdiyimiz data tipe lər yenidən yazmayacam sadəcə console.log ilə çağıracam
console.log(`Salam, ${ad}! Sən ${yas} yaşındasan.`);

let a = 15;
let b = 4;

console.log("Toplama:", a + b);
console.log("Çıxma:", a - b);
console.log("Vurma:", a * b);
console.log("Bölmə:", a / b);
console.log("Qalıq:", a % b);

let c = 10;
let d = 2 ;
let e = 3;
console.log("Cüt", c % d);

console.log("Tək", c % e);

let x

console.log(typeof x)

let y = null ;
console.log(typeof y)

// x və y dəyərlərini yoxladim |  x təyin olunmadiği üçün undefined nəticəsi verdi | y isə object olaraq nəticələndi