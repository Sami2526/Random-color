const getcolor= ()=>{
    const randomNumber=Math.floor(Math.random()*16777215)
    // console.log(randomNumber)
    const randomcolor="#"+randomNumber.toString(16)
    document.getElementById("color-code").innerText=randomcolor;
    document.body.style.backgroundColor=randomcolor;
}
document.getElementById("btn").addEventListener("click", getcolor)
getcolor()