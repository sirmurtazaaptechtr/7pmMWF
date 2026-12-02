
// for(let cnt = 1; cnt <= 10; cnt++) {
//     document.write(`<p>${cnt}. My name is Hussain</p>`);
// }


// for(let cnt = 10; cnt >= 1; cnt--) {
//     document.write(`<p>${cnt}. My name is Hussain</p>`);
// }


// const main = document.getElementById('main');

// let tab = Number(prompt("Enter any number"));

// main.innerHTML = `<h1>Displaying table of ${tab}</h1>`;

// for(let mul = 1; mul <= 10; mul++) {
//     main.innerHTML += `<p>${tab} X ${mul} = ${tab * mul}</p>`;
// }


// let sum = 0;
// let input = prompt("Enter number or = to stop");

// while(input != '=') {
//     let num = Number(input);
//     sum += num;// sum = sum + num;

//     input = prompt(`Enter number to add in ${sum} or = to stop`);
// }

// document.write(`Total = ${sum}`);


let pin;
do {
    pin = prompt("Enter 4-digit pin");
    if(pin != '1234') {
        alert("Incorrect Pin!");
    } 
}while(pin != '1234');

document.write("Access Granted<br>Welcome to Admin Panel");



