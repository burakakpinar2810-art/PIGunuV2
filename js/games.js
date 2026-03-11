function startPi(){

let digits="141592653589793238462643";

let index=0;

let score=0;

let area=document.getElementById("game-area");

area.innerHTML="<input id='answer'>";

document.getElementById("answer").addEventListener("input",function(){

if(this.value==digits[index]){

score++;

index++;

}

});

}