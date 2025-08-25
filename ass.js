const container = document.getElementById("form-container");
container.style.width = "320px";
container.style.margin = "100px auto";
container.style.padding ="20px";
container.style.border = "2px solid #4B0082";
container.style.borderRadius ="10px";
container.style.boxShadow ="0 0 10px rgba(0,0,0,0.3)";
container.style.backgroundColor ="#f3e8ff";
container.style.fontFamily ="Arial, san-serif"

const title = document.getElementById("form-title");
title.style.textAlign ="center";
title.style.color ="#4B0082";
title.style.marginBottom ="20px";


const form = document.getElementById("loginForm");
form.style.display ="flex";
form.style.flexDirection ="column";


const inputs =form.querySelectorAll("input");
inputs. forEach(inputs =>{
    inputs.style.padding = "10px";
    inputs.style.marginBottom ="15px";
    inputs.style.border ="1px solid #999";
    inputs.style.borderRadius ="5px";
    inputs.style.fontSize ="14px";
});


const button = form.querySelectorAll("button");
button.style.padding ="10px";
button.style.backgroundColor ="#4B0082";
button.style.color = "white";
button.style.border ="none";
button.style.borderRadius ="5px";
button.style.cursor ="pointer";
button.style.fontSize ="16px";

button.onmouseover = function(){
    button.style.backgroundColor ="#6a0dad";
};

button.onmouseout = function(){
    button.style.backgroundColor ="#4B0082";
};