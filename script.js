function calc(botoes){
    let v1 = parseInt(document.getElementById("valor1").value);
    let v2 = parseInt(document.getElementById("valor2").value);

    switch (botoes) {
        case 'soma':
            let somar = v1 + v2;
            return alert (somar);
            break;
        case 'subtrç':
            let subtr = v1 - v2;
            return alert (subtr);
            break;
        case 'mult':
            let multp = v1 * v2;
            return alert (multp);
            break;
        case 'div':
            let divs = v1 / v2;
            return alert (divs);
            break;
    }
}
