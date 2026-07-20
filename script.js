const text = [
    "Frontend Developer",
    "Python Developer",
    "Flask Developer",
    "Computer Engineer"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");

    if (!typing) return;

    if (!deleting) {

        typing.innerHTML = text[textIndex].substring(0, charIndex++);
    } else {

        typing.innerHTML = text[textIndex].substring(0, charIndex--);
    }

    let speed = deleting ? 50 : 120;

    if (!deleting && charIndex === text[textIndex].length + 1) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        textIndex = (textIndex + 1) % text.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();