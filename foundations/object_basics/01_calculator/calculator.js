const add = function(number1, number2) {
	return number1 + number2;
};

const subtract = function(number1 , number2) {
	return number1 - number2;
};

const sum = function(array) {
  let total = 0;
  for (let i = 0; i < array.length; i++) {
    total += array[i];
  }
  return total;
};

const multiply = function(array) {
  let result = 1;
  for (let i = 0; i < array.length; i++) {
    result *= array[i];
  }
  return result;
};

const power = function(base, exponent) {
  let result = 1;

	for (let i = 1; i <= exponent; i++) {

    result *= base;
  }
  return result;
};

const factorial = function(n) {
	if (n === 0) {
		return 1;
	}
	let result = 1;
	for (let i = 1; i <= n; i++) {
		result *= i;
	}
	return result;
};


// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
