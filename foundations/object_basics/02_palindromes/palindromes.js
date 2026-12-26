const palindromes = function (World) {


    function isAlphaNumeric(char) {
        return /[a-z0-9A-Z]/.test(char);
    }
    let text = World.split("").filter(isAlphaNumeric).join("").toLowerCase();
    let reverseString = text.split("").reverse().join("");
    return text === reverseString;
};

// Do not edit below this line
module.exports = palindromes;