// scripts/step3.js
const form = document.getElementById("step3Form");
const prevBtn = document.getElementById("prevBtn");
const feedbackGlobal = document.getElementById("feedback-global");

const inputs = {
    sentarAlcançar: document.getElementById("sentarAlcançar"),
    abdominal: document.getElementById("abdominal"),
    medicineball: document.getElementById("medicineball"),
    saltoHorizontal: document.getElementById("saltoHorizontal"),
    corrida20: document.getElementById("corrida20"),
    quadrado: document.getElementById("quadrado"),
    corrida6: document.getElementById("corrida6")
};

const msgs = {
    sentarAlcançar: document.getElementById("msg-sentarAlcançar"),
    abdominal: document.getElementById("msg-abdominal"),
    medicineball: document.getElementById("msg-medicineball"),
    saltoHorizontal: document.getElementById("msg-saltoHorizontal"),
    corrida20: document.getElementById("msg-corrida20"),
    quadrado: document.getElementById("msg-quadrado"),
    corrida6: document.getElementById("msg-corrida6")
};

// Adicionar listeners para blur
Object.keys(inputs).forEach(key => {
    inputs[key].addEventListener("blur", () => validateField(key));
});

// Funções de Validação
function validateField(field) {
    const input = inputs[field];
    const msgSpan = msgs[field];
    let valid = true;

    const value = parseFloat(input.value);
    if (isNaN(value) || value < 0) {  // Permitir 0 para alguns testes
        input.classList.add("erro");
        msgSpan.innerText = "Valor deve ser não negativo.";
        valid = false;
    } else {
        input.classList.remove("erro");
        msgSpan.innerText = "";
    }

    return valid;
}

function validateStep() {
    let valid = true;
    Object.keys(inputs).forEach(key => {
        valid &= validateField(key);
    });
    return valid;
}

// Evento de Envio
form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateStep()) {
        // Salvar dados no localStorage
        localStorage.setItem('sentarAlcançar', inputs.sentarAlcançar.value);
        localStorage.setItem('abdominal', inputs.abdominal.value);
        localStorage.setItem('medicineball', inputs.medicineball.value);
        localStorage.setItem('saltoHorizontal', inputs.saltoHorizontal.value);
        localStorage.setItem('corrida20', inputs.corrida20.value);
        localStorage.setItem('quadrado', inputs.quadrado.value);
        localStorage.setItem('corrida6', inputs.corrida6.value);

        // Simular finalização (pode exibir todos os dados ou enviar para servidor)
        mostrarFeedback("Sucesso! Avaliação concluída. Dados salvos.", "sucesso");

        // Opcional: Limpar localStorage após finalização
        // localStorage.clear();
    } else {
        mostrarFeedback("Verifique os campos em vermelho.", "erro");
    }
});

// Botão Voltar
prevBtn.addEventListener("click", () => {
    window.location.href = 'screen2.html';
});

// Função para Feedback Global
function mostrarFeedback(mensagem, tipo) {
    feedbackGlobal.innerText = mensagem;
    feedbackGlobal.classList.remove("hidden");

    if (tipo === "sucesso") {
        feedbackGlobal.style.backgroundColor = "#d4edda";
        feedbackGlobal.style.color = "#155724";
        feedbackGlobal.style.border = "1px solid #c3e6cb";
    } else {
        feedbackGlobal.style.backgroundColor = "#f8d7da";
        feedbackGlobal.style.color = "#721c24";
        feedbackGlobal.style.border = "1px solid #f5c6cb";
    }
}