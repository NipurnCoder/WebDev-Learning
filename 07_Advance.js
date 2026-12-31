//AdvanceJS part3 [3/11/2026]


    //SCOPE

//Scope hai ke aap apne created variables and functions kaha tak use ker skte h

// Types - functional scope, global scope and block scope

// 1) Functional Scope - function ke ander hi use ho skti hai
// 2) Global Scope - poore code m kahi bhi use ho skti hai
// 3) Block Scope - {} curly braces m hi use ho skti h

function abcd(){ //functional scope
    var a = 12;
}
console.log(a); //error a is not defined as 'a' is scoped var so we can use it in function

//agar aapka code kisi bhi {} ke andar nahi hai to aapka code global hai
var a =  20; //global scope

//Block scope jisme {} bracket hi ho without function
if(s > 0){
    var s = 90; //block scope
}


//EXECUTION CONTEXT

//JS sabse phle jaise hi aapka function dekhta h sabse phle js banata hai
//  execution context, ye ek process hai jo ki do different phase m chalta h,
//  memory phase and 2nd execution phase
//it is abstract means hypothetical box = function, which contain containers (memory phase) + runable functions (execution phase)


//Lexical Scope VS Dynamic Scope

//in JS only lexical Scoping happening
//Lexical Scoping -> it means physical postionits, like functional scoping ki aap kaha par physically available ho ye poori tareeke se depend karta hai ki aap kya access kr paoge

function abcd(){ //lexical postion of a
    let a = 12;
    function defg(){
        console.log(a); //lexical scope
    }
}


//Dynamic Scope [10/11/2026]
// kaha se call kr rhe ho uspe depend krega ki kya value milegi

let ss = 12;
function f1(){
    console.log(ss);
};
function f2(){
    let ss = 13;
    f1(); //if dynamically scoped hoti to ss ki value 13 hoti
}
f2();


//CLOSURES 

//closers hote h functions jo ki kisi parent function ke andar ho aur andar waala function return ho raha ho, and returning fnc use kare, parent fnc ka koi variable
//by this we can privated the variables ans also reduse the global polution (no. of variables made)
function clo(){
    let s = 13;
    return function(){
        console,log(s);
    };
}
let fnc = clo();
fnc(); //How variables are preserved here
//ye sach hai ki fnc ke katam hone pe aapke fnc and uske variables khtm hojate hai, 
// par jab bhi closure banta hai to aapka fnc aur uske variables ka ek backlink banaya jata hai aur uska naam hota hai [[environment]]

//Uses : Counter
function countForMe(){
    let v = 0;
    return function(){
        v++;
       console.log(c);
    };
}
let fc = countForMe(); //it has its own v 
fc(); //1
fc(); //2
fc(); //3

let fc2 = countForMe(); // it has its own v
fc2(); //1
fc2(); //2


//ENCAPSULATION 

function clickLimiter(){
    let click = 0;      //private variable not change outside fnc
    return function(){
        if(click < 3){
            click++;
            console.log(`clicked : ${click} times`);
        } else {
            console.error("LIMIT EXCEED");
        }
    };
}

let fnct = clickLimiter();
fnct();
fnct();
fnct();
fnct(); //shows error msg


//[11/11/2026]
//Toaster
//on github repo


//Keyword: this
//it is special keyword, kyuki jaise ki baaki saare keyword ki value ya unka nature same rhta h 
// this ki value ya nature badal jaata h is baat se ki aap use kaha use kar rhe ho

//global scope
console.log(this); //this ki value window hoti h
//yehan window h prathan mantri yani supreme

//function ke ander
function thes(){
    console.log(this);
}
thes(); //this val is same as window

//Method: ek fnc jo kisi obj ke ander ho
let obj = {
    name: "Nipurn",
    age: 20,
    sayName: function(){
        console.log(this); //here this val is obj not window
        console.log(this.age); //here age val print
    },
};
obj.sayName();














