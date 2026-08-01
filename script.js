// Lógica para abrir e fechar as perguntas do FAQ
function toggleFaq(element) {
    const answer = element.querySelector('.faq-answer');
    const icon = element.querySelector('i');
    
    if (answer.style.display === "block") {
        answer.style.display = "none";
        icon.style.transform = "rotate(0deg)";
    } else {
        answer.style.display = "block";
        icon.style.transform = "rotate(45deg)";
    }
}

// Simulação de ação ao clicar em comprar
function simularCompra(plano) {
    alert(`[GATEWAY]: Redirecionando para o checkout seguro do plano ${plano}...`);
}