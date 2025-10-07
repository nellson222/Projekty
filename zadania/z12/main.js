const number_min = document.querySelector('#min');
const number_max = document.querySelector('#max');
const button = document.querySelector('button');
const wynik = document.querySelector('#wynik');
function liczba_losowa(min,max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}
button.addEventListener('click', function () {
    let min = parseInt(number_min.value);
    let max = parseInt(number_max.value);

    let p1 = liczba_losowa(min, max);
    let p2 = liczba_losowa(min, max);
    let p3 = liczba_losowa(min, max);
    let p4 = liczba_losowa(min, max);
    let p5 = liczba_losowa(min, max);
        let sum = p1 + p2 + p3 + p4 + p5;
        let iloczyn = p1 * p2 + p3 * p4 * p5;
        let srednia = (p1 + p2 + p3 + p4 + p5) / 5;

    wynik.innerHTML = `
    losowa liczba p 1 = ${p1}
     losowa liczba p 2 = ${p2}
     losowa liczba p 3 = ${p3}
     losowa liczba p 4 = ${p4}
     losowa liczba p 5 = ${p5}
        suma = ${sum}
        iloczyn = ${iloczyn}
        średnia = ${srednia}<br>`
})

