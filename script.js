// Seleciona os elementos necessários
const btnEquipe = document.getElementById("abrir-equipe");
const modalEquipe = document.getElementById("modal-equipe");
const btnFechar = document.querySelector(".fechar");

// Função para abrir o modal
btnEquipe.addEventListener("click", function() {
    modalEquipe.style.display = "block";
});

// Função para fechar no "X"
btnFechar.addEventListener("click", function() {
    modalEquipe.style.display = "none";
});

// Função para fechar se clicar fora da caixa branca
window.addEventListener("click", function(event) {
    if (event.target == modalEquipe) {
        modalEquipe.style.display = "none";
    }
});

// --- ADIÇÃO PARA O MODAL DA PROFESSORA ---

const modalProf = document.getElementById("modal-prof");
const linksProf = document.querySelectorAll(".link-prof");
const btnFecharProf = document.querySelector(".fechar-prof");

// Faz todos os links da sidebar abrirem o modal da prof
linksProf.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault(); // Evita que a página suba ao clicar
        modalProf.style.display = "block";
    });
});

// Fecha o modal da prof no "X"
btnFecharProf.addEventListener("click", function() {
    modalProf.style.display = "none";
});

// Fecha o modal da prof se clicar fora da imagem
window.addEventListener("click", function(event) {
    if (event.target == modalProf) {
        modalProf.style.display = "none";
    }
});