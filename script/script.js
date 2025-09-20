const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("navbar");
const close = document.getElementById("close");


if(hamburger){

hamburger.addEventListener('click', () =>{
nav.classList.add("active");
});
}
if(close){
close.addEventListener('click', () =>{

nav.classList.remove("active");
});
}


const heytext = document.getElementById("toclick");
if(heytext){
heytext.addEventListener('click' , () =>{
alert("well come to hU IT SEC2 Project Home");
});

}

const  show = document.getElementById("LGform");
const  openform = document.getElementById("userform");

if(show && openform){
show.addEventListener('click', () =>{
openform.classList.add("popupform");
openform.style.display = "flex";

});
}

<!-- shop bag comments-->
const buyit = document.getElementById("buyit");
const counter = document.getElementById("counter");
const buybag = document.getElementById("buybag");
let count = 0;
if(buybag){
buyit.addEventListener("click", function () {

count++;

counter.innerHTML = count;



});

}












const login = document.getElementsByClassName(".ensurelogin");

const signup = document.getElementsByClassName(".ensuresignup");

 const wellcome = document.getElementById("thankyou");

function showMessage(text) {
wellcome.textContent = text;

wellcome.style.display = "flex";
}

login.addEventListener('clcik', () => showMessage("login succcesfully"));

signup.addEventListener('clcik', () => showMessage("registered succcesfully"));
























