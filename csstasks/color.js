
let input=document.getElementById("input");

input.addEventListener("input",(ele)=>{

    let inputvalue=ele.target.value;
    if(inputvalue==="red"){
        document.body.style.backgroundColor="red";

    }else if(inputvalue==="yellow"){
        document.body.style.backgroundColor="yellow";

    }else{
        document.body.style.backgroundColor="green";
    }
})