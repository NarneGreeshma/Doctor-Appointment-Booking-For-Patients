const form=document.getElementById("form")

const popup=document.getElementById("popup")

const details=document.getElementById("details")


form.addEventListener("submit",function(e){

e.preventDefault()

let name=document.getElementById("name").value

let doctor=document.getElementById("doctor").value

let date=document.getElementById("date").value


localStorage.setItem("patient",name)


details.innerHTML=

"Patient: "+name+

"<br>Doctor: "+doctor+

"<br>Date: "+date


popup.classList.add("show")

})


function closePopup(){

popup.classList.remove("show")

}