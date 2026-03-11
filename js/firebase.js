const firebaseConfig = {

apiKey: "APIKEY",

authDomain: "project.firebaseapp.com",

databaseURL: "https://project-default-rtdb.firebaseio.com",

projectId: "project",

storageBucket: "project.appspot.com",

messagingSenderId: "",

appId: ""

};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();