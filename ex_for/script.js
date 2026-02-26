function gerarTabuada(){

    let n = Number(document.getElementById("numTabuada").value);
    let display = document.getElementById("resultado");

    let conteudo = "<h3> Tabuada do" + n + "</h3>";

    for (let i = 1; i <= 10; i ++){

        let resultado = n;

        resultado *= i;

        conteudo += n + "x " + i + "=" + resultado + "<br>";
        
        display.innerHTML = conteudo;
    }
}