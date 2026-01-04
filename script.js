let userscore = 0;
let computerscore = 0;
let ties = 0;

function play() {
    const usernumber = Number(document.getElementById("usernum").value);

    if (usernumber < 1 || usernumber > 100) {
        alert("Please enter a valid number between 1 and 100");
        return;
    }

    const computernumber = Math.floor(Math.random() * 100) + 1;
    let message = `You: ${usernumber} | Computer: ${computernumber}`;

    if (usernumber > computernumber) {
        message += " → You win!";
        document.getElementById("result").style.color = "green";
        userscore++;
    } else if (usernumber < computernumber) {
        message += " → You lose!";
        document.getElementById("result").style.color = "red";
        computerscore++;
    } else {
        message += " → It's a Tie!";
        document.getElementById("result").style.color = "orange";
        ties++;
    }

    document.getElementById("result").textContent = message;
    document.getElementById("userscore").textContent = `You: ${userscore}`;
    document.getElementById("computerscore").textContent = `Computer: ${computerscore}`;
    document.getElementById("ties").textContent = `Ties: ${ties}`;
}

function restart() {
    userscore = 0;
    computerscore = 0;
    ties = 0;

    document.getElementById("result").textContent = "Find a greater one!";
    document.getElementById("userscore").textContent = "You: 0";
    document.getElementById("computerscore").textContent = "Computer: 0";
    document.getElementById("ties").textContent = "Ties: 0";

    document.getElementById("usernum").value = "";
}