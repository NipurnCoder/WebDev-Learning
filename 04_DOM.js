//DOM [23/07/2026]
// Document Object Manipulation


    //select html

let abcd = document.getElementById("abcd");
console.log(abcd); //if after reload not visible then use console.dir(abcd);

let ac = document.getElementsByClassName("a");
console.log(ac); //select by class name and it shows it as array (html collection)

let hq = document.querySelector(h1);//it select the 1st h1 only
document.querySelectorAll(h1); //selects all h1 ans show as node-list

document.querySelectorAll(".Class") //use .class to select it
document.querySelector("#class") //it need # to select class

let li = document.querySelectorAll("al li:nth-child(2n"); //it select every even item in list

    //select text

let h1 = document.querySelector("h1");
console.dir(h1); //first we need to check where it is present in dir and choose any one of them
h1.textContent = "it change content directly"; //it is faster
h1.innerText = "do the same change the content"
h1.innerHTML = "<i> it change html and also its font in italic </>";
h1.hidden = true; //dom manipulation


    //attribute manipulation -[setAttribute, getAttribute, removeAttribute]

let a = document.querySelector(a);
console.log(a); //check href u see url of the same open webside if u not provide link to <a>tag

a.href = "https://www.google.com" //it manipulate the previous link
a.setAttribute("href", "https://www.google.com"); //it do the same but need 2 things(attribute_name, val)

let img = document.querySelector("img");
img.setAttribute("src", "new img link"); //it manipulate img

let get = document.querySelector("a");
console.log(a.getAttribute("href")); //get the link of href
a.removeAttribute("href"); //remove href 


    //Dynamic DOM -[createElement, appendChild, removeChild, prepend]

let h3 = document.createElement("h3"); //create element
h3.textContent = "new content is created"; 

document.body.append(h2); //create after scipt
document.querySelector("body").append(h3); //also do like this
document.body.prepend(h3); //create before <script>

h3.remove(); //remove h3

let h = document.createElement("h1");
h.textContent = "it create new line";

document.querySelector("div").appendChild(h); //it add this in last of its parents like (h1,h2,h3)


    //style updates via style and classList(ad, remove, toggle)

//change css by js
let hh = document.querySelector("h1");
hh.style.color = "red"; //change h1 color in red
hh.style.backgroundColor = "green";
hh.style.fontFamily = "Gilroy";
hh.style.textTransform = "capitalized";

hh.classList.add("huluclass") //it adds the class property
hh.classList.remove("hulu") //remove the class
h1.classList.toggle("hulu") //class hati hogi to laga dega or iska ulta lagi to hata



