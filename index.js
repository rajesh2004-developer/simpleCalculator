const screen = document.getElementById("screen");
const submitButton = document.getElementById("submit");
const clearButton = document.getElementById("clear");

clearButton.addEventListener("click", function() {
    screen.value = "";
})

const btns = document.getElementsByClassName("btn");

for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function() {
        if(btns[i].innerHTML != "=" && btns[i].innerHTML != "c") {
            screen.value += btns[i].innerHTML;
        }
    })
}

submitButton.addEventListener("click", function() {
    try{
        screen.value = eval(screen.value);
    }
    catch(e) {
        screen.value = "Invalid Combination";
        setInterval(function() {
            screen.value = "";
        }, 2000)
    }
})