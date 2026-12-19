function darkmode() {
    let bg = document.getElementById("bg");
    let button = document.getElementById("darkmodeButton");

    if (document.getElementById("bg").style.backgroundColor === "rgb(255, 255, 255)")
    {
    document.getElementById("bg").style.backgroundColor = "rgb(96, 82, 105)";
    document.getElementById("darkmodeButton").style.backgroundColor = "rgb(255, 255, 255)";
    }

    else {
    document.getElementById("bg").style.backgroundColor = "rgb(255, 255, 255)";
    document.getElementById("darkmodeButton").style.backgroundColor = "rgb(96, 82, 105)";
    }
}