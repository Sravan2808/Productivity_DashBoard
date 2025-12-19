var allElems = document.querySelectorAll(".elem");
var fullElemPage = document.querySelectorAll(".fullElem")
var fullElemPageBackBtn = document.querySelectorAll(".fullElem .back")

allElems.forEach(function (elem) {
  elem.addEventListener("click", function () {
    // console.log(elem.id);
    fullElemPage[elem.id].style.display = "block";
  }); 
});

fullElemPageBackBtn.forEach(function(back){
    back.addEventListener("click",function(){
        fullElemPage[back.id].style.display="none";
    })
})
