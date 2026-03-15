const questions = document.querySelectorAll(".question");

questions.forEach(q => {

q.querySelector(".q").addEventListener("click", () => {

questions.forEach(item=>{
if(item !== q){
item.classList.remove("active")
item.querySelector(".icon").src="icon-plus.svg"
}
})

q.classList.toggle("active")

const icon = q.querySelector(".icon")

if(q.classList.contains("active")){
icon.src="icon-minus.svg"
}else{
icon.src="icon-plus.svg"
}

})

})