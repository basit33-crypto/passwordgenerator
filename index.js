let password1El = document.getElementById("password1-el")
let password2El = document.getElementById("password2-el")


let randTypeChar = ["lowercase", "uppercase", "numbers", "symbols"]
let randChar = {
    // Lowercase characters
    lowercase: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
        'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't',
        'u', 'v', 'w', 'x', 'y', 'z'],

    // Uppercase characters
    uppercase: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
        'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
        'U', 'V', 'W', 'X', 'Y', 'Z'],

    // Numbers (0–9)
    numbers: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],

    // Symbols
    symbols: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')',
        '-', '_', '=', '+', '[', ']', '{', '}', ';', ':',
        "'", '"', ',', '.', '<', '>', '/', '?', '|', '\\']
}



function generatePassword() {
    password1El.textContent = ""
    password2El.textContent = ""

    for (let j = 0; j < 2; j++) {
        let newPassword = ""
        for (let i = 0; i <= 14; i++) {
            let randType = Math.floor(Math.random() * 4)
            let choosenType = randTypeChar[randType]
            let randomNum = Math.floor(Math.random() * randChar[choosenType].length)
            newPassword += randChar[choosenType][randomNum]
        }
        if(j === 0) password1El.textContent = newPassword;
        else password2El.textContent = newPassword;
    }

}


