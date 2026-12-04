let num = Number(prompt("Enter Number"));
let op = Number(prompt("What do you want to konw?\n1. Even/Odd\n2. Prime/Composite\nEnter you choice (1-2)"));

switch(op) {
    case 1:
        
        if(num % 2 == 0) {
            document.write(`${num} is Even`);
        }else {
            document.write(`${num} is Odd`);
        }
        
        break;
    case 2:

        let isPrime = true;// flag variable
        for(let dvr = 2; dvr < num; dvr++) {
            if(num % dvr == 0) {
                isPrime = false;
                break
            }
        }
        if(isPrime) {
            document.write(`${num} is Prime`);
        }else {
            document.write(`${num} is Composite`);
        }

        break;
    default:

        document.write("Invalid Choice!");

        break;
}