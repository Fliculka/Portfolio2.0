/* FAILED ATTEMPT TO MAKE IT BETTER
let darkmode = false;

function darkmode2() {
    let bg = document.getElementById("bg");
    let button = document.getElementById("darkmodeButton");

    if (darkmode === false)
    {
    document.getElementById("bg").style.backgroundColor = "rgb(96, 82, 105)";
    document.getElementById("darkmodeButton").style.backgroundColor = "rgb(255, 255, 255)";
    darkmode = true;
    color = "rgb(255, 255, 255)";
    }

    else {
    document.getElementById("bg").style.backgroundColor = "rgb(255, 255, 255)";
    document.getElementById("darkmodeButton").style.backgroundColor = "rgb(96, 82, 105)";
    darkmode = false;
    }
}
*/
function darkmode() {

    let bg = document.getElementById("bg");
    let button = document.getElementById("darkmodeButton");
    let moon = document.getElementById("moon");
    let sun = document.getElementById("sun");
    let p = document.getElementsByClassName("article")

    if (bg.style.backgroundColor === "rgb(255, 255, 255)")
    {
    bg.style.backgroundColor = "rgb(96, 82, 105)";
    button.style.backgroundColor = "rgb(246, 135, 178)";
    sun.style.display = "inline";
    moon.style.display = "none";
    p.style.color = "rgb(255, 255, 255)";
    }

    else {
    bg.style.backgroundColor = "rgb(255, 255, 255)";
    document.getElementById("darkmodeButton").style.backgroundColor = "rgb(96, 82, 105)";
    moon.style.color = "rgb(246, 135, 178)";
    sun.style.display = "none"
    moon.style.display = "inline"
    }
}