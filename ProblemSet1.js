var answer=7;
var input=document.getElementById("输入");
var boxDom=document.getElementById("输出框");
var buttonDom=document.getElementById("button");

buttonDom.onclick=checkAnswer;
function checkAnswer(){
  var userAnswer=input.value;

  if (userAnswer==answer) {
    boxDom.innerHTML="恭喜你猜对啦！！🎊";
    boxDom.style.color="green";
  }else {
    boxDom.innerHTML="很遗憾，再试一次！😭";
    boxDom.style.color="gray";
  }
}
