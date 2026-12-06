let message=document.getElementById("message");
let result=document.getElementById("result");
let warning=document.getElementById("warning");
let reset=document.getElementById("reset");
 
message.addEventListener("input", function () {
  const count = message.value.length;
result.innerText = `Characters: ${count}`;

  if (count >= 100) {
    warning.innerText = "Warning: 100 se zyada characters ho gaye!";
  } else {
   warning.innerText = "";
  }
});

reset.addEventListener("click",function () {

    message.value = ""; 
    result.innerText="0";
    
})