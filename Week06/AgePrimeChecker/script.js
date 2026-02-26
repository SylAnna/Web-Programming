function calculateAge(birthYear) {
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
    return age;
}

function isPrime(number) {
    if (number < 2) return false;

    for (let i = 2; i < number; i++) {
        if (number % i === 0) return false;
    }

    return true;
}

function checkAgePrime() {
    let birthYear = Number(document.getElementById("year").value);

    let ageMsg = document.getElementById("msg-age");
    let primeCheckMessage = document.getElementById("prime-check-msg")

    if (!birthYear || birthYear<1900 || birthYear>2026) {
        alert("Please enter a valid birth year.");
        return;
    }


    let age = calculateAge(birthYear);

    if (isPrime(age)) {
      ageMsg.textContent = `Your age is ${age}`;
      primeCheckMessage.textContent =`${age} IS A Prime Number`
        alert(`Your age is: ${age} . ${age} is a Prime number.`);
    } else {
      ageMsg.textContent = `Your age is: ${age}.`;
      primeCheckMessage.textContent =`${age} is NOT A Prime Number`
        alert(`Your age is: ${age}. ${age} is NOT a Prime number.`);
    }
}

let btn = document.getElementById("submit-btn");

btn.addEventListener("click", function(e) {
    e.preventDefault();
    checkAgePrime();
});

function generateStars() {
    let stars = "";
    for (let i = 0; i < 200; i++) {
        let x = Math.floor(Math.random() * 100);
        let y = Math.floor(Math.random() * 100);
        let size;

        if (Math.random() < 0.9) {
            size = "1px";
        } else {
            size = "2px";
        }

        stars = stars + `radial-gradient(${size} ${size} at ${x}% ${y}%, white, transparent),`;
    }
    return stars;
}

let containers = document.querySelectorAll(".form-container");
for (let i = 0; i < containers.length; i++) {
    let stars = generateStars();
    let gradient = "linear-gradient(to bottom, #5b7abf, #a94bb8)";
    let fullBackground = stars + gradient;
    containers[i].style.background = fullBackground;
}