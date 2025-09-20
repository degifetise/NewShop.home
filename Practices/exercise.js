
const countEl = document.getElementById("countEl"); 

const incrementEl = document.getElementById("incrementBtn");

const saveBtn = document.getElementById("saveBtn");
 let count = 0;

function increment(){

count +=1;
saveBtn.innerText = "save ";
countEl.innerText = count;

}


function decrement(){

count -=1;
saveBtn.innerText = "save ";
countEl.innerText = count;

}

function save(){
let countStr = "previous entries:" + " "+ count + " ";

saveBtn.innerText = countStr;
countEl.innerText = " 0";
console.log(count);


}


if(countEl=12){
let prompt= prompt("good");
console.log(prompt);
}

const Num1 = document.getElementById("numone");
const Num2 = document.getElementById("numtwo");
const result;

const resultOf = document.getElementById(resultOf);
function add(){

result =  parseInt(Num1.innerText) + parseInt(Num2.innerText);
resultOf.innerText = result;
}



let age = document.getElementById("userinput");
let agEnter = age.value.trim();
 parseInt(agEnter.innerText);
let mesageofUser = document.getElementById("messagetaker");
let message;
function checkValidty(){
if(agEnter>=21){
message = "confirm entry to a venue and the ability to purchase alcohol";
messageofUser.innerText = message;
}
else if(agEnter>=19){
message = "confirm entry to the venue but deny the purchase of alcohol";
messageofUser.innerText = message;
}
else{
message = "deny entry if none are true"
messageofUser.innerText = message;
}
}
checkValidty();



//arrow functionss

let add = (x,y) =>{
return x+y;
}
console.log(add(3,4));











