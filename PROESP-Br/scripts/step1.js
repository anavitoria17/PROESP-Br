// scripts/step1.js
const form = document.getElementById("step1Form");
const feedbackGlobal = document.getElementById("feedback-global");

const inputs = {
    nome: document.getElementById("nome"),
    dataNascimento: document.getElementById("dataNascimento"),
    escola: document.getElementById("escola")
};

const radios = {
    sexo: document.querySelectorAll('input[name="sexo"]'),
    parq: document.querySelectorAll('input[name="parq"]')
};

const msgs = {
    nome: document.getElementById("msg-nome"),
    dataNascimento: document.getElementById("msg-dataNascimento"),
    sexo: document.getElementById("msg-sexo"),
    escola: document.getElementById("msg-escola"),
    parq: document.getElementById("msg-parq")
};

const feedbackTriagem = document.getElementById("feedback-triagem");

// Adicionar listeners para blur
Object.keys(inputs).forEach(key => {
    inputs[key].addEventListener("blur", () => validateField(key));
});

// Para radios PAR-Q
document.querySelectorAll('input[name="parq"]').forEach(radio => {
    radio.addEventListener("change", updateParqFeedback);
});

// Funções de Validação
function validateField(field) {
    const input = inputs[field];
    const msgSpan = msgs[field];
    let valid = true;

    if (input.type === 'text') {
        const value = input.value.trim();
        if (value.length < 3) {
            input.classList.add("erro");
            msgSpan.innerText = "Deve ter pelo menos 3 caracteres.";
            valid = false;
        } else {
            input.classList.remove("erro");
            msgSpan.innerText = "";
        }
    } else if (input.type === 'date') {
        if (!input.value) {
            input.classList.add("erro");
            msgSpan.innerText = "Selecione uma data válida.";
            valid = false;
        } else {
            input.classList.remove("erro");
            msgSpan.innerText = "";
        }
    }

    return valid;
}

function validateRadio(groupName) {
    const radioGroup = radios[groupName];
    const msgSpan = msgs[groupName];
    const checked = Array.from(radioGroup).some(r => r.checked);
    if (!checked) {
        msgSpan.innerText = "Selecione uma opção.";
        return false;
    } else {
        msgSpan.innerText = "";
        return true;
    }
}

function updateParqFeedback() {
    validateRadio('parq');
    const value = document.querySelector('input[name="parq"]:checked')?.value;
    if (value === 'sim') {
        feedbackTriagem.innerText = "Atenção: Consulte um médico antes de prosseguir com atividades físicas.";
        feedbackTriagem.style.backgroundColor = "#f8d7da";
        feedbackTriagem.style.color = "#721c24";
        feedbackTriagem.style.border = "1px solid #f5c6cb";
        feedbackTriagem.classList.remove("hidden");
    } else {
        feedbackTriagem.innerText = "";
        feedbackTriagem.classList.add("hidden");
    }
}

function validateStep() {
    let valid = true;
    valid &= validateField('nome');
    valid &= validateField('dataNascimento');
    valid &= validateRadio('sexo');
    valid &= validateField('escola');
    valid &= validateRadio('parq');
    return valid;
}

// Evento de Envio
form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateStep()) {
        // Salvar dados no localStorage
        localStorage.setItem('nome', inputs.nome.value);
        localStorage.setItem('dataNascimento', inputs.dataNascimento.value);
        localStorage.setItem('sexo', document.querySelector('input[name="sexo"]:checked').value);
        localStorage.setItem('escola', inputs.escola.value);
        localStorage.setItem('parq', document.querySelector('input[name="parq"]:checked').value);

        // Redirecionar para próxima etapa
        window.location.href = 'screen2.html';
    } else {
        mostrarFeedback("Verifique os campos em vermelho.", "erro");
    }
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