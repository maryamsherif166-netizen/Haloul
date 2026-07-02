for(let i=0;i<60;i++){

let circle=document.createElement("div");

circle.className="circle";

circle.style.left=Math.random()*100+"%";

let size=Math.random()*25+10;

circle.style.width=size+"px";
circle.style.height=size+"px";

circle.style.background=Math.random()>0.5?"#b6f5c7":"#fff4a8";

circle.style.animationDuration=(Math.random()*8+5)+"s";

document.querySelector(".floating").appendChild(circle);

}