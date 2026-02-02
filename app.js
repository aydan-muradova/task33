let images = [
    "./img/istockphoto-2226755176-612x612.jpg",
    "./img/istockphoto-2165337331-612x612.jpg",
    "./img/istockphoto-2217518789-612x612.jpg",
    "./img/istockphoto-2210530797-612x612.jpg",
    "./img/istockphoto-2172201311-612x612.jpg"
];

let index = 0;
let turn = document.getElementById("turn");


function animateImage(newIndex) {
  
    turn.style.transform = "scale(0.7)";

    
    setTimeout(() => {
        index = newIndex;
        turn.src = images[index];
        turn.style.transform = "scale(1)";
    }, 200); 
}

document.getElementById("next").onclick = () => {
    let newIndex = index + 1;
    if (newIndex === images.length) {
        newIndex = 0;
    }
    animateImage(newIndex);
};

document.getElementById("prev").onclick = () => {
    let newIndex = index - 1;
    if (newIndex < 0) {
        newIndex = images.length - 1;
    }
    animateImage(newIndex);
};
