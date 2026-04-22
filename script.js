const button = document.querySelector('.Learning')
const content = document.querySelector('.description')

button.addEventListener("click", (e) =>{
  e.stopPropagation()

  content.classList.toggle("show")
  if(content.classList.contains("show")){
    button.textContent = "Hide ↑"
  }else{
    button.textContent = "Learning ↓"
  }
})