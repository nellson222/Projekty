const number_x = document.querySelector('#x');
const button = document.querySelector('button');
const wynik = document.querySelector('#wynik');

button.addEventListener('click', function () {
    let x = parseFloat(number_x.value);
    let c = (x ** 2) / ((1 + Math.abs(x)) ** 2)
    wynik.innerHTML = `x: <b>${x}</b><br>
    wartość wyrażenia: <b>${c}</b><br>`

});