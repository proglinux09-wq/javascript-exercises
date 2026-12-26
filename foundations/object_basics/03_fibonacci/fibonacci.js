const fibonacci = function(area) {
    if(area === 0 || area < 0 || !Number.isInteger(area)) {
        return "OOPS";
    }
    let fib = [0, 1];
    for(let i = 2; i <= area; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib[area];
};

// Do not edit below this line
module.exports = fibonacci;
