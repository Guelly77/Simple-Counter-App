let countEl = document.getElementById("count-el");
let increaseEl = document.getElementById("increase-el");
let decreaseEl = document.getElementById("decrease-el");

increaseEl.addEventListener("click", function(){
    countEl.textContent++;
});

decreaseEl.addEventListener("click", function(){
    if(countEl.textContent <= 0){
        countEl.textContent === 0;
        alert("Number cannot go below 0");
    } else {
        countEl.textContent = Number(countEl.textContent) - 1;
    }
})

