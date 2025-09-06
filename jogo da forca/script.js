let palavra = "FRAMBOESA";
let letra
let alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let acertos = 0;
let erros = 0;
let maximoE = 6;


function letras() {
    let lCorreta = false;

    for (let i = 0; i < palavra.length; i++) {
        if (palavra[i] === letra) {
            document.getElementById(`letra${i}`).value = letra;
            acertos++;
            lCorreta = true;
            document.getElementById(`botao${alfabeto.indexOf(letra)}`).style.backgroundColor = '#44d128';
            document.getElementById(`botao${alfabeto.indexOf(letra)}`).style.color = 'white';
        }
    }
    if (acertos === palavra.length) {
        document.getElementById('menssagem').innerHTML = `Você ganhou! A palavra era: ${palavra}!<br>`;
        alert(`Você ganhou! A palavra era: ${palavra}!`);
        document.getElementById("menssagem").style.color = '#44d128';
        document.querySelectorAll('#botoes button').forEach(btn => { btn.disabled = true; });
    }

    for (let i = 0; i < palavra.length; i++) {
        if (palavra[i] === letra) {
            document.getElementById(`letra${i}`).value = letra;
        }
    }

    if (!palavra.includes(letra)) {
        erros++;
        document.getElementById("imagem").src = `imagem/0${erros + 1}.png`;
        document.getElementById(`botao${alfabeto.indexOf(letra)}`).style.backgroundColor = '#d12828';
        document.getElementById(`botao${alfabeto.indexOf(letra)}`).style.color = 'white';

        if (erros >= maximoE) {
            document.getElementById("menssagem").innerHTML = `Você perdeu! A palavra era: ${palavra}!<br>`;
            alert("Você perdeu! A palavra era: " + palavra + "!");

            document.getElementById("menssagem").style.color = '#d12828';
           
            document.querySelectorAll("#botoes button").forEach(btn => {
                btn.disabled = true;
            });
        }

    }
}


function gerarPalavra() {
    for (let i = 0; i < palavra.length; i++) {
        document.getElementById('botoes').innerHTML += `<input type="text" id="letra${i}" class="caixas"> `
    }
    document.getElementById('botoes').innerHTML += `<br> <br>`
}

gerarPalavra()

function botao0() {
    letra = "A"
    letras()
}
function botao1() {
    letra = "B"
    letras()
}
function botao2() {
    letra = "C"
    letras()
}
function botao3() {
    letra = "D"
    letras()
}
function botao4() {
    letra = "E"
    letras()
}
function botao5() {
    letra = "F"
    letras()
}
function botao6() {
    letra = "G"
    letras()
}
function botao7() {
    letra = "H"
    letras()
}
function botao8() {
    letra = "I"
    letras()
}
function botao9() {
    letra = "J"
    letras()
}
function botao10() {
    letra = "K"
    letras()
}
function botao11() {
    letra = "L"
    letras()
}
function botao12() {
    letra = "M"
    letras()
}
function botao13() {
    letra = "N"
    letras()
}
function botao14() {
    letra = "O"
    letras()
}
function botao15() {
    letra = "P"
    letras()
}
function botao16() {
    letra = "Q"
    letras()
}
function botao17() {
    letra = "R"
    letras()
}
function botao18() {
    letra = "S"
    letras()
}
function botao19() {
    letra = "T"
    letras()
}
function botao20() {
    letra = "U"
    letras()
}
function botao21() {
    letra = "V"
    letras()
}
function botao22() {
    letra = "W"
    letras()
}
function botao23() {
    letra = "X"
    letras()
}
function botao24() {
    letra = "Y"
    letras()
}
function botao25() {
    letra = "Z"
    letras()
}


function criarbotao() {

    for (let index = 0; index < alfabeto.length; index++) {
        document.getElementById('botoes').innerHTML += `<button onclick="botao${index}()" class="btn-alfabeto" id="botao${index}"> ${alfabeto[index]}</button>`
    }

}

criarbotao()

//reinicia o jogo
function limpa() {
    document.querySelectorAll('.caixas').forEach(caixa => {
        caixa.value = "";
    });

    erros = 0;
    acertos = 0;

    document.getElementById("imagem").src = "imagem/01.png";
    document.getElementById("menssagem").innerHTML = "";
   

    document.querySelectorAll("#botoes button").forEach(btn => {
        btn.disabled = false;
    });

    document.querySelectorAll('#botoes button').forEach(btn => { btn.style.backgroundColor = ''; });
    document.querySelectorAll('#botoes button').forEach(btn => { btn.style.color = ''; });

}

