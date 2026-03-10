function generateNumber() {

const min = parseInt(document.querySelector('#numberInput').value);
const max = parseInt(document.querySelector('#numberInput2').value);

const result = Math.floor(Math.random() * (max - min)) + min;

alert(`O número sorteado é: ${result}`);
}

