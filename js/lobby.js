function joinLobby(){

let name=document.getElementById("name").value;

db.ref("players/"+name).set({

name:name,

score:0

});

}

db.ref("players").on("value",snap=>{

let players=snap.val();

let list=document.getElementById("players");

list.innerHTML="";

for(let p in players){

let li=document.createElement("li");

li.innerText=players[p].name;

list.appendChild(li);

}

});