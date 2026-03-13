/* FIREWORKS */

function fireworks(){

for(let i=0;i<40;i++){

let f=document.createElement("div")

f.className="fire"

f.style.left=Math.random()*100+"vw"

f.style.top=Math.random()*100+"vh"

f.style.background=`hsl(${Math.random()*360},100%,50%)`

document.body.appendChild(f)

}

}

fireworks()

/* CAKE STATE */

function cakeCut(){

localStorage.setItem("cake","cut")

}

function cakeStatus(){

return localStorage.getItem("cake")==="cut"

}

/* HOME PAGE LOGIC */

function checkHome(){

if(cakeStatus()){

document.getElementById("cakeBtn")?.classList.add("hidden")

document.getElementById("memBtn")?.classList.remove("hidden")

document.getElementById("songBtn")?.classList.remove("hidden")

document.getElementById("msg").innerHTML="🎉 Cake cut ho gaya hai"

}

}

/* CAKE CUTTING */

function cutCake(){

let cake=document.getElementById("cake")

cake.classList.add("cut")

setTimeout(()=>{

cake.innerHTML="🍰"

cakeCut()

document.getElementById("knifeBtn").classList.add("hidden")

},1200)

}

/* SONG PAGE */

function speak(){

let name="mental"

let msg=new SpeechSynthesisUtterance("Happy Birthday "+name)

speechSynthesis.speak(msg)

}