const number_c = document.querySelector('#c');
const button = document.querySelector('button');
const wynik = document.querySelector('#wynik');

button.addEventListener('click', function () {
    let c = parseFloat(number_c.value);
    let mm = c * 25.3995;
    wynik.innerHTML = `podana długość w calach <b>${c}</b><br>
    wartość w milimetrach: <b>${mm}</b><br>`

});
