// This is my function that sums two numbers
const sum = (a,b) => {
    return a + b;
}

const fromEuroToDollar = (amount) => {
    return amount * 1.07;
}

const fromDollarToYen = (amount) => {
    return Number((1 * 1.07 * 156.5).toFixed(2));
}

const fromYenToPound = (amount) => {
    return Number((1000 / 156.5 * 0.87).toFixed(2));
}

// Just a console log for ourselves
console.log(sum(7,3));

// Export the function to be used on other files 
// (similar to the keyword "export" when using webpack)
module.exports = { sum, fromEuroToDollar, fromDollarToYen, fromYenToPound };