function startGame(){

db.ref("game").set({

started:true,

question:0

});

}