// var a = document.querySelector("h1")
// a.innerHTML = "Change heading";
// a.style.color = "red";
// var a = document.querySelector("h1");
// a.addEventListener("click" , function one(){
//     a.innerHTML = "Badal gaya hu ma"
//     a.style.color = "pink";
//     a.style.borderRadius = "1px solid black";
//     a.style.backgroundColor = "red"
// })

var a = document.querySelector("#bulb");
var b = document.querySelector("button");
var flag = 0;
b.addEventListener("click", function(){
    if(flag === 0){
      a.style.backgroundColor = "yellow"
      alert("click");
      flag = 1;
    }else{
      a.style.backgroundColor = "transparent"
      alert("again click");
      flag = 0;
    }
 
})