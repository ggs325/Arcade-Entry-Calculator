// switch statement

let userInput = 1;

switch (userInput) {
    case 1:
        // code block for case 1
        break;
    case 2:
        // code block for case 2
        break;
    default:
        // code block for default case
}


// if statement
if (userInput === 1) {
    // code block for case 1
} else if (userInput === 2) {
    // code block for case 2
} else {
    // code block for default case
}

// ternary operator -> condition ? if its true do a thing : if its false do a different thing
userInput === 1 ? userInput === 2 : userInput === 3;



// START OF ASSIGNMENT

// 1

let age = 25;
let day = "Mon";
let hasMembership = true;

// 2 

let basePrice;

switch (day) {
    case "Mon":
        basePrice = 12;
        break;
    case "Tue": 
        basePrice = 12;
        break;
    case "wed":
    basePrice = 12;    
    case "thur":
    basePrice = 12;    
    case "fri":
     basePrice = 15; 
    case "sat":
     basePrice = 18; 
    case "sun":
     basePrice = 18; 
        break;
    default: basePrice = 0;       
}
age = 65 
ageDiscount = 0
``
if age < 10:
    ageDiscount = 50  
elif age <= 17:
    ageDiscount = 25  
elif age >= 60:
    ageDiscount = 30  
else:
    ageDiscount = 0   
