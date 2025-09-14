const colors = ["green", "red", "yellow", "blue","orange","deepskyblue","hotpink","darkviolet"];
const btn = document.getElementById("btn");
const color = document.querySelector(".color");

btn.addEventListener("click",()=>
{
    const randomNumber= l2cl();
    document.body.style.backgroundColor= colors[randomNumber]; 
    color.textContent= colors[randomNumber];
});
function l2cl()
{
    return Math.floor(Math.random()* colors.length);
}