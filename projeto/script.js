const seletorCor = document.getElementById("colorPicker");
const btnAplicarCor = document.getElementById("btnAplicarCor");

// () => {} --> Função anônima (Sem nome)
// e = event(evento em inglês)

btnAplicarCor.addEventListener("click", (e) => {
    const cor = seletorCor.value;
    document.documentElement.style.setProperty("--cor-fundo", cor);
    document.body.style.backgroundColor = cor;
});

const chips = document.querySelectorAll(".chip");
const galeria = document.getElementById("galeriaHero");

const imagemInicial = chips[0].dataset.imagem;
galeria.style.baclgroundImage =`url(${imagemInicial})`;

chips.forEach((chip) => {
    chip.addEventListener("click", (e) => {
        const imagemSelecionada = e.currentTarget.dataset.imagem;
        galeria.style.backgroundImage = `url(${imagemSelecionada})`;
    });
});