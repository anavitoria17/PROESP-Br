// scripts/step2.js
const form = document.getElementById("step2Form");
const prevBtn = document.getElementById("prevBtn");
const feedbackGlobal = document.getElementById("feedback-global");

const inputs = {
    peso: document.getElementById("peso"),
    altura: document.getElementById("altura"),
    envergadura: document.getElementById("envergadura")
};

const msgs = {
    peso: document.getElementById("msg-peso"),
    altura: document.getElementById("msg-altura"),
    envergadura: document.getElementById("msg-envergadura")
};

const imcInput = document.getElementById("imc");
const feedbackImc = document.getElementById("feedback-imc");

// Adicionar listeners para blur
Object.keys(inputs).forEach(key => {
    inputs[key].addEventListener("blur", () => {
        validateField(key);
        if (key === 'peso' || key === 'altura') calculateIMC();
    });
});

// Funções de Validação
function validateField(field) {
    const input = inputs[field];
    const msgSpan = msgs[field];
    let valid = true;

    const value = parseFloat(input.value);
    if (isNaN(value) || value <= 0) {
        input.classList.add("erro");
        msgSpan.innerText = "Valor deve ser positivo.";
        valid = false;
    } else {
        input.classList.remove("erro");
        msgSpan.innerText = "";
    }

    return valid;
}

function validateStep() {
    let valid = true;
    valid &= validateField('peso');
    valid &= validateField('altura');
    valid &= validateField('envergadura');
    return valid;
}

function calculateIMC() {
    const peso = parseFloat(inputs.peso.value);
    const altura = parseFloat(inputs.altura.value);
    if (!isNaN(peso) && !isNaN(altura) && altura > 0) {
        const imc = peso / Math.pow(altura / 100, 2);
        imcInput.value = imc.toFixed(2);
        let message = "";
        let bgColor = "";
        let textColor = "";
        if (imc < 18.5) {
            message = "Baixo peso";
            bgColor = "#fff3cd";
            textColor = "#856404";
        } else if (imc < 25) {
            message = "Peso normal";
            bgColor = "#d4edda";
            textColor = "#155724";
        } else if (imc < 30) {
            message = "Sobrepeso";
            bgColor = "#fff3cd";
            textColor = "#856404";
        } else {
            message = "Obesidade";
            bgColor = "#f8d7da";
            textColor = "#721c24";
        }
        feedbackImc.innerText = message;
        feedbackImc.style.backgroundColor = bgColor;
        feedbackImc.style.color = textColor;
        feedbackImc.style.border = `1px solid ${bgColor.replace('fff', 'eee')}`;
        feedbackImc.classList.remove("hidden");
    } else {
        imcInput.value = "";
        feedbackImc.innerText = "";
        feedbackImc.classList.add("hidden");
    }
}

// Evento de Envio
form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateStep()) {
        // Salvar dados no localStorage
        localStorage.setItem('peso', inputs.peso.value);
        localStorage.setItem('altura', inputs.altura.value);
        localStorage.setItem('envergadura', inputs.envergadura.value);
        localStorage.setItem('imc', imcInput.value);

        // Redirecionar para próxima etapa
        window.location.href = 'screen3.html';
    } else {
        mostrarFeedback("Verifique os campos em vermelho.", "erro");
    }
});

// Botão Voltar
prevBtn.addEventListener("click", () => {
    window.location.href = 'screen1.html';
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