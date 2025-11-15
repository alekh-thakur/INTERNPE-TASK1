const buttons = document.querySelectorAll("input[type='button']")
const entryBox = document.querySelector("#entry-box")
buttons.forEach(button=> {
    button.addEventListener("click",(e)=>{
    e.preventDefault()
    const value = button.value;
    if(value==="AC"){
        entryBox.value="";
    }
    else if(value==="DEL"){
        entryBox.value = entryBox.value.slice(0,-1)
    }
    else if(value === "="){
        entryBox.value = eval(entryBox.value)
    }
    else{
        entryBox.value +=value
    }
})
});
