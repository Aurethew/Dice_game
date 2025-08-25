//Generate random num 1
var randomNumber1 = Math.floor(Math.random()*6 + 1);

//Generate random image 1

var randomDiceImage = "dice" + randomNumber1 + ".png";
var randomImageSrc = "./images/" + randomDiceImage;

var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImageSrc);

//Generate random num 2
var randomNumber2 = Math.floor(Math.random()*6 + 1);

//Generate random image 2

var randomDiceImage = "dice" + randomNumber2 + ".png";
var randomImageSrc = "./images/" + randomDiceImage;

var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImageSrc);

//Text change 
if(randomNumber1>randomNumber2)
{
    document.querySelector("h1").innerHTML="<em>Player 1 won!<em>";
}

else if(randomNumber1<randomNumber2)
{
    document.querySelector("h1").innerHTML="<em>Player 2 won!<em>";
}

else
{
    document.querySelector("h1").innerHTML="<em>Draw!<em>";
}
