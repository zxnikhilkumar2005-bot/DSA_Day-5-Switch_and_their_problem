const prompt = require("prompt-sync")();
//Q 22 using switch (check consonant or vowel using swich) 

let s = prompt("Enter a string: ")
let consonant = 0 ,vowel = 0;
for(let i = 0; i<s.length;i++){
    let ch = s.charAt(i);
    switch(ch){
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u': vowel++;
        break

        default : consonant++;
    }
}

console.log("consonant " + consonant);
console.log("Vowel" + vowel);