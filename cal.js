function display(num){
    result.value += num
}
function clearAll(){
    result.value = ""
}
function back(){
    result.value = result.value.slice(0,-1)
}
function equal(){
    try {
        let expression = result.value
            .replace(/sin\(/g, "Math.sin(Math.PI/180*")
            .replace(/cos\(/g, "Math.cos(Math.PI/180*")
            .replace(/tan\(/g, "Math.tan(Math.PI/180*")
            .replace(/log\(/g, "Math.log10(")
            .replace(/\^/g, "**")
            .replace(/÷/g, "/")
            .replace(/×/g, "*")
            .replace(/%/g, "%")
            .replace(/√/g, "Math.sqrt" );
           

        result.value = eval(expression);
    } catch {
        result.value = "error";
        setTimeout(()=> result.value="", 1000);
    }
}

function toRad(){
    let res = document.getElementById("result");
    if(res.value !== ""){
        let val = parseFloat(res.value);
        res.value = (val * Math.PI / 180).toFixed(6);  // Degrees → Radians
    }
}

function toDeg(){
    let res = document.getElementById("result");
    if(res.value !== ""){
        let val = parseFloat(res.value);
        res.value = (val * 180 / Math.PI).toFixed(6);  // Radians → Degrees
    }
}

function pi(){
    result.value = Math.PI
}





