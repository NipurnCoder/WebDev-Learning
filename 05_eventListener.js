// //Event Listeners [26/07/2026]

// //Event = any action on screen like - clicking, drag, etc.
// //EventListener = actions reaction - when click it turn red


//     //addEventListener

// element.addEventListener("event name", function() {}); //Formate 

// let h = document.querySelector("h1");
// h.addEventListener("click", function() {
//     h.style.color = "red";
// });

// //Select the pararaph first
// let p = document.querySelector("p");
// p.addEventListener("dblclick", function() {
//     p.style.color = "green";
// });


//     //removeEventListener

// let para = document.querySelector(para);

// function fncName(){
//     para.style.color = "Grey";
// };

// p.addEventListener("dblclick", fncName);
// p.removeEventListener("dblclick", fncName);


//     //Events - click, dblclick, input, change, submit, mouseover, keyup 

//     //click

// let he = document.querySelector("h1");
// he.addEventListener("click", function() {
//     he.style.color = "red";
// });

//     //input

// //In HTML in body -- <input type = "type" placeholder = "name">
// let inpt = document.querySelector("input");
// inpt.addEventListener("input", function(){
//     console.log("typed"); //at every change count++ of (typed)
// });
            
// let inp = document.querySelector("input");
// inp.addEventListener("input", function(dets) {
//     if(dets.data != null){ //it print every change 
//         console.log(dets.data);
//     }
// });

//     //change
    
// //It work when any changes occur in textarea & selectarea

// let sel = document.querySelector("select");
// sel.addEventListener("change", function(dets) {
//     console.log(dets.target.value); //it show the selected value
// });

// let selt = document.querySelector("select");
// let dev = document.querySelector("#device");
// selt.addEventListener("change", function(dets) {
//     //dev.textContent = "Device Selected"; //it change the heading when selected

//     dev.textContent = `${dets.target.value} Device Selected`; //it show selected name also in heading
// });

//     //cart select change name (keydown)


// //every typed alphabet show in window
// let h1 = document.querySelector("h1");
// window.addEventListener("keydown", function(dets) {

//     // h1.textcontent = dets.key
//     if(dets.key === " "){
//         h1.textContent = "Jaghe";
//     }
//     else{
//         h1.textContent = dets.key;
//     }
// });



//     //Custom Btn - file btn change (click , change)  [31/07/2026]

// let btn = document.querySelector("#btn");
// let fileinp = document.querySelector("#fileinp");

// btn.addEventListener("click", function(){
//     fileinp.click(); //by js we join both clicks to the original file click
// });

// fileinp.addEventListener("change", function(dets){
//    // btn.textContent = dets.target.files[0].name; //after file select it change the btn name to file's name
//    const file = dets.target.file[0];
//    if(file){
//         btn.textContent = file.name; //if we cancle the selected file then fount no error
//    }
// });



    //Card forming: submit [25/10/2026]

// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");

// form.addEventListener("submit", function(dets){
//     dets.preventDefault(); //stop to refresh because by this the data will not resets and keep save

//     //Create element by JS
//     let card = document.createElement("div"); //create div by JS
//     card.classList.add("card");

//     let profile = document.createElement("div");
//     profile.classList.add("profile");

//     let img = document.createElement("img");
//     // img.setAttribute("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQee7EL4gfjt43NQV7weI1SjseslM8qIc7lxlwt4wJ0QQ&s=10");
//     img.setAttribute("src", inputs[0].value);

//     let h3 = document.createElement("h3");
//     // h3.textContent = "NIPURN CODER";
//     h3.textContent = inputs[1].value;

//     let h5 = document.createElement("h5");
//     // h5.textContent = "Brillient Coder";
//     h5.textContent = inputs[2].value;

//     let p = document.createElement("p");
//     // p.textContent = "I am a guy who has knowlwedge about how to code and use our creative mind";
//     p.textContent = inputs[3].value;

//     profile.appendChild(img);
//     card.appendChild(profile);

//     card.appendChild(h3);
//     card.appendChild(h5);
//     card.appendChild(p);

//     main.appendChild(card);

//     //by this block of code after card print it resets
//     inputs.forEach(function (inp){
//         if(inp.type != "submit"){
//             inp.value = "";
//         }
//     });
// });



    //MOUSE-OVER & MOUSE-OUT[28/10/2026]

// let abcd = document.querySelector("#abcd"); //select div by #

// abcd.addEventListener("mouseover", function(){ //when wee take mouse on the box it changes acc to given fnc
//     abcd.style.backgroundColor = "yellow";
// });

// abcd.addEventListener("mouseout", function(){ //same happening when mouse is out of box
//     abcd.style.backgroundColor = "red";
// });

// window.addEventListener("mouseover", function(dets){ //dets is event obj
//     abcd.style.top = dets.clientX + "px"; //x-direction move
//     abcd.style.left = dets.clientY + "px"; //Y-direction move
// });//KEYUP....homework



    //BUBBLING & TOGGLE DELEGATION
    
// jispe event aayega agar usper listener nahi hua to humara event uske parent pr listener dhundega aur aisa krte krte upar ki taraf move karega    
  
// document.querySelector("#nav").addEventListener("click", function(){ //nav is parent so click on nav show alert msg but 
//         // when i click the btn due to nav is parent it also show the alert msg -- this is known as Bubbling
//     alert("clicked"); //show alert msg
// });

// let ul = document.querySelector("ul"); 
// ul.addEventListener("click", function(dets){
//     // dets.target.style.textDecoration = "line-through"; //cuts the selected text
//     dets.target.classList.toggle("lt"); // toggle agr hogi to hata dega or lagi to hata
// });

// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c = document.querySelector(".c");
// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     console.log("button clicked");
// });

// c.addEventListener("click", function(){
//     console.log("c clicked");
// });

// b.addEventListener("click", function(){
//     console.log("b clicked");
// });

// a.addEventListener("click", function(){
//     console.log("a clicked");
// });



    // CAPTURING
//jab bhi aap click krte ho ya koi bhi event raise krte ho to aapka jo event flow do phases m chalta hai :
//Phase 1 : event top level element se neeche ki tarafh aayega
//Pahse 2 : event raised element se parent ki tarafh jaayga
//aur pahle phase 1 hoti hai
//hamesa phase 1 hi pahle hoti hai par vo by defaut off rhti h, agar hum usey on kar dein to phle phase 1 ka answer milega

// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c = document.querySelector(".c");
// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     console.log("button clicked");
// });

// c.addEventListener(
//     "click", 
//     function(){
//         console.log("c clicked");
//     },
//     true //capturing : phle ye run karega bubbling se
// );

// b.addEventListener("click", function(){
//     console.log("b clicked");
// });

// a.addEventListener(
//     "click", 
//     function(){
//         console.log("a clicked");
//     },
//     true //capturing 
// );



    //LIVE CHARACTER COUNTER [30/10/2026]
// let inp = document.querySelector("input");
// let span = document.querySelector("span");

// inp.addEventListener("input", function(){
//     //console.log("input hua");
//     // span.textContent = inp.value.length; //show count of typing by span tag
//     // span.textContent = 20-inp.value.length; //max val = 20

//     let left = 20 - inp.value.length; //when goes -ve the color change to red and when +ve color goes again white
//     span.textContent = left;
//     if(left < 0){
//         span.style.color = "red";
//     } else{
//         span.style.color = "white";
//     }
// });



    //FORMS & FORM VALIDATION
//In form filling the criteria to neccessary fill the fields for submition

// let nm = document.querySelector("#name");
// let form = document.querySelector("form");
// //JS based Validation
// form.addEventListener("submit", function(dets){

//     dets.preventDefault(); //check krne se phle submit nhi hoga
//     // if(nm.value.length <= 2){
//     //     document.querySelector("#hide").style.display = "initial"; //red hoga: neeche condition line show hogi
//     // }else{
//     //     document.querySelector("#hide").style.display = "none" //back to same color: line hidden
//     // }

//     //[1/11/2026]
//     //REJEX : is inbuld code use for check same as validation condition
//     const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; //chatGPT code
//     let ans = regex.test("anshu@gamil.com"); //test method is inbuld to check the email by JS
//     console.log(ans);
// });



    //TIMERS & INTERVERSE

// SetTime out: To slow the output
// setTimeout(() => { }, timeout); 1sec = 1000 millisec

// setTimeout(function(){  //after 5sec output print one time only 
//     console.log("show output slow"); 
// }, 5000);

// setInterval(function(){ //repeatedly show output at every intervel
//     console.log("show output at every interval");
// }, 5000);

// let tm = setTimeout(function(){
//     console.log("function need to store in var for cleartime out");
// }, 3000);
// clearTimeout(tm); 

// let st = setInterval(function(){
//     console.log("clear the intervel");
// }, 3000);
// clearInterval(st);


//print value upto 10 
// let count = 10;
// let interval = setInterval(function(){
//     if(count >= 0){
//         console.log(count);
//         count--;
//     }else clearInterval(interval);
// }, 1000);


//Downloader
// let counter = 0;
// let sec = 5;
// let progress = document.querySelector(".progress-bar"); //select class by .
// let percentText = document.querySelector("#percentText"); //select ID by #

// let intv = setInterval(
//     function(){
//         if(counter <= 99){
//             counter++;
//             progress.style.width = `${counter}%`; //dynamic changes
//             percentText.textContent = `${counter}%`;
//         } else{
//             document.querySelector("h2").textContent = "Downloaded";
//             clearInterval(intv);
//         }
//     },(sec * 1000) / 100 //maths
// )



    // LOCAL-STORAGE, SESSION-STORAGE & COOKIES [2/11/2026]

// LocalStorage -> aapke browser ke ander data store karna jo ki browser band hone pr bhi delete nhi hota

//SessionStorage -> ye aapke data ko temporarily store karta hai matlab ki TAB band hua to data gaya

//Cookies -> ye bhi data store karta hai and aapka data browser ke cookies naam ki property mai save hota hai and ye cookie concept kam data ya light data ke liye hota hai


//LocalStorage
// localStorage.setItem("name", "Nipurn"); //store the value even if browser get off

// let get = localStorage.getItem("name"); //get (fetch) the value of set items

// localStorage.removeItem("name"); //remove the item's value

// localStorage.setItem("name", "Anshu"); //update item's value : if hogi to change kr dega or nhi hogi to add dega

// localStorage.clear(); //clear the stored data

// localStorage.setItem("friends", {one: "oye", two: "boye"}) //in local storage we can't store obj and arr formate only string stored
// localStorage.setItem("friendas",  ["an", "bn", "sn"]) //same store in string
// localStorage.clear();

// //to preserve the arr formate we use JSON.stringify() because localStorage store data in string formate
// localStorage.setItem("friendas", JSON.stringify(["ana", "bana", "sana"])); 
// //to get the output in arr formate we usee JSON.parse()
// let fr = JSON.parse(localStorage.getItem("friendas"));
// console.log(fr);


// //SessionStorage
// sessionStorage.setItem("name", "sessionName"); // After close the tab the stored value will removed
// sessionStorage.getItem("name");
// sessionStorage.removeItem("name");
// sessionStorage.setItem("name", "Ash");
// sessionStorage.clear();


// //Cookies
// //browser m chota data store karne ke liy cookies ka use hota hai
// //cookies size ~4kb
// //localStorage & sessionStorage size ~5Mb
// //cookies m jo bhi data store karoge wo data page reload par automatically server par jaayega

// document.cookie = "email=nipurn@gamil.com"; // by this we set cookie on browser, it stay on browser for long till you ourself remove it
// //to check written cookie: write on crome "edit this cookie" click the (V3)website intension install then you use it
// document.cookie = "age=20";



// THEME PREFERENCE 3/11/2026]
//to see our laptop is on darkmode or light mode we use 'window.matchMedia'

function applyTheme(theme){
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme);
}

function getSystemTheme(){
    return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function setInitialTheme(){
    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme || getSystemTheme());
}

setInitialTheme();

//listen to system theme changes only if no theme is stored
window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", ()=>{
        if(!localStorage.getItem("theme")){
            applyTheme(getSystemTheme());
        }
    });

    //Theme toggle button
document.querySelector("button").addEventListener("click", () => {
    const currentTheme = document.body.classList.contains("dark")
    ? "dark"
    : "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});    

//Projects



