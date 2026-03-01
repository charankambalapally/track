function nextPage(page){
document.querySelectorAll(".page")
.forEach(p=>p.classList.remove("active"));

document.getElementById("page"+page)
.classList.add("active");
}


function addDiagnosis(){
let input=document.createElement("input");
input.placeholder="Diagnosis";

document.getElementById("diagnosisList")
.appendChild(input);
}


function showUpload(){
document.getElementById("uploadSection")
.classList.remove("hidden");

document.getElementById("doctorSection")
.classList.add("hidden");
}


function showDoctors(){
document.getElementById("doctorSection")
.classList.remove("hidden");

document.getElementById("uploadSection")
.classList.add("hidden");
}


function showFileName(input){
document.getElementById("fileName")
.innerText="Selected File: "+input.files[0].name;
}