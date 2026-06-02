// CAMPOS
const celular = document.getElementById("celular");
const cpf = document.getElementById("cpf");
const cep = document.getElementById("cep");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const cidade = document.getElementById("cidade");


// MÁSCARA CELULAR
celular.addEventListener("input", () => {

    let valor = celular.value;

    valor = valor.replace(/\D/g, "");

    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");

    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    celular.value = valor;

});


// MÁSCARA CPF
cpf.addEventListener("input", () => {

    let valor = cpf.value;

    valor = valor.replace(/\D/g, "");

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");

    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;

});


// MÁSCARA CEP
cep.addEventListener("input", () => {

    let valor = cep.value;

    valor = valor.replace(/\D/g, "");

    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    cep.value = valor;

});


// BUSCAR CEP AUTOMATICAMENTE
cep.addEventListener("blur", async () => {

    let valor = cep.value.replace(/\D/g, "");

    // VERIFICA SE TEM 8 NÚMEROS
    if (valor.length !== 8) {
        return;
    }

    try {

        // BUSCA API
        const resposta = await fetch(`https://viacep.com.br/ws/${valor}/json/`);

        const dados = await resposta.json();

        // VERIFICA SE CEP EXISTE
        if (dados.erro) {

            alert("CEP não encontrado!");

            return;
        }

        // PREENCHE CAMPOS
        document.getElementById("endereco").value = dados.logradouro;

        document.getElementById("bairro").value = dados.bairro;

        document.getElementById("cidade").value = dados.localidade;

        document.getElementById("estado").value = dados.uf;

    } catch (erro) {

        alert("Erro ao buscar CEP!");

        console.log(erro);

    }

});


// VALIDAR CPF
function validarCPF(cpfValor) {

    cpfValor = cpfValor.replace(/\D/g, "");

    // VERIFICA SE TEM 11 DÍGITOS
    if (cpfValor.length !== 11) {
        return false;
    }

    // BLOQUEIA CPF IGUAL
    if (/^(\d)\1+$/.test(cpfValor)) {
        return false;
    }

    let soma = 0;
    let resto;

    // PRIMEIRO DÍGITO
    for (let i = 1; i <= 9; i++) {

        soma += parseInt(cpfValor.substring(i - 1, i)) * (11 - i);

    }

    resto = (soma * 10) % 11;

    if ((resto === 10) || (resto === 11)) {
        resto = 0;
    }

    if (resto !== parseInt(cpfValor.substring(9, 10))) {
        return false;
    }

    soma = 0;

    // SEGUNDO DÍGITO
    for (let i = 1; i <= 10; i++) {

        soma += parseInt(cpfValor.substring(i - 1, i)) * (12 - i);

    }

    resto = (soma * 10) % 11;

    if ((resto === 10) || (resto === 11)) {
        resto = 0;
    }

    if (resto !== parseInt(cpfValor.substring(10, 11))) {
        return false;
    }

    return true;

}


// FORMULÁRIO
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const cpfDigitado = cpf.value;

    const idade = calcularIdade(dataNascimento.value);

if (idade < 15) {

    mostrarErro("Idade mínima para inscrição é 15 anos.");

    return;

}

if (idade > 99) {

    mostrarErro("Idade inválida para inscrição.");

    return;

}

    // VALIDA CPF
    if (!validarCPF(cpfDigitado)) {

        mostrarErro("CPF inválido!");

        return;

    }

    const toast = new bootstrap.Toast(
    document.getElementById("toastSucesso")
);

toast.show();

gerarPDF();

formulario.reset();

localStorage.removeItem("formularioPercorre");

});

// CURSOS

const cursos = [

    {
        unidade: "Sede",
        turno: "Manhã",
        curso: "Gestão Empresarial com ERP",
        idadeMin: 15,
        idadeMax: 24
    },

    {
        unidade: "Sede",
        turno: "Manhã",
        curso: "Desenvolvimento Web",
        idadeMin: 15,
        idadeMax: 24
    },

    {
        unidade: "Sede",
        turno: "Tarde",
        curso: "Análise de Dados com Power BI",
        idadeMin: 19,
        idadeMax: 24
    },

    {
        unidade: "Recife",
        turno: "Tarde",
        curso: "IA aplicada ao trabalho",
        idadeMin: 24,
        idadeMax: 99
    }

];


// CAMPOS DOS SELECTS

const dataNascimento = document.getElementById("dataNascimento");

const hoje = new Date().toISOString().split("T")[0];

dataNascimento.max = hoje;

const unidade = document.getElementById("unidade");

const turno = document.getElementById("turno");

const curso = document.getElementById("curso");


// CALCULAR IDADE

function calcularIdade(data) {

    const hoje = new Date();

    const nascimento = new Date(data);

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const mes = hoje.getMonth() - nascimento.getMonth();

    if (
        mes < 0 ||
        (mes === 0 && hoje.getDate() < nascimento.getDate())
    ) {

        idade--;

    }

    return idade;

}


// ATUALIZAR CURSOS

function atualizarCursos() {

    console.log("Função atualizarCursos executou");

    unidade.innerHTML = '<option value="">Selecione</option>';

    turno.innerHTML = '<option value="">Selecione</option>';

    curso.innerHTML = '<option value="">Selecione</option>';

    const data = dataNascimento.value;

    if (!data) {
        return;
    }

    const idade = calcularIdade(data);

    console.log("Idade calculada:", idade);

    const cursosFiltrados = cursos.filter(item => {

        return idade >= item.idadeMin &&
               idade <= item.idadeMax;

    });

    console.log("Cursos filtrados:", cursosFiltrados);

    const unidadesUnicas = [...new Set(
        cursosFiltrados.map(item => item.unidade)
    )];

    console.log("Unidades:", unidadesUnicas);

    unidadesUnicas.forEach(item => {

        unidade.innerHTML += `
            <option value="${item}">
                ${item}
            </option>
        `;

    });

}
    

// QUANDO ALTERAR DATA DE NASCIMENTO

dataNascimento.addEventListener("change", () => {

    atualizarCursos();

    const idade = calcularIdade(dataNascimento.value);

    const idadeTexto = document.getElementById("idadeTexto");

    if (idadeTexto) {

        idadeTexto.innerText =
            `Idade calculada: ${idade} anos`;

    }

});


// ATUALIZAR TURNOS

function atualizarTurnos() {

    turno.innerHTML = '<option value="">Selecione</option>';

    curso.innerHTML = '<option value="">Selecione</option>';

    const idade = calcularIdade(dataNascimento.value);

    const unidadeSelecionada = unidade.value;

    // FILTRA
    const cursosFiltrados = cursos.filter(item => {

        return idade >= item.idadeMin &&
               idade <= item.idadeMax &&
               item.unidade === unidadeSelecionada;

    });

    // TURNOS ÚNICOS
    const turnosUnicos = [...new Set(

        cursosFiltrados.map(item => item.turno)

    )];

    // PREENCHE
    turnosUnicos.forEach(item => {

        turno.innerHTML += `
            <option value="${item}">
                ${item}
            </option>
        `;

    });

}


// QUANDO ESCOLHER UNIDADE

unidade.addEventListener("change", () => {

    atualizarTurnos();

});


// ATUALIZAR CURSOS SELECT

function atualizarCursoSelect() {

    curso.innerHTML = '<option value="">Selecione</option>';

    const idade = calcularIdade(dataNascimento.value);

    const unidadeSelecionada = unidade.value;

    const turnoSelecionado = turno.value;

    // FILTRA CURSOS
    const cursosFiltrados = cursos.filter(item => {

        return idade >= item.idadeMin &&
               idade <= item.idadeMax &&
               item.unidade === unidadeSelecionada &&
               item.turno === turnoSelecionado;

    });

    // PREENCHE CURSOS
    cursosFiltrados.forEach(item => {

        curso.innerHTML += `
            <option value="${item.curso}">
                ${item.curso}
            </option>
        `;

    });

}

// QUANDO ESCOLHER TURNO

turno.addEventListener("change", () => {

    atualizarCursoSelect();

});

// SALVAR DADOS

function salvarDados() {

    const dadosFormulario = {

        nome: document.getElementById("nome").value,

        email: document.getElementById("email").value,

        celular: document.getElementById("celular").value,

        cpf: document.getElementById("cpf").value,

        dataNascimento: document.getElementById("dataNascimento").value,

        genero: document.getElementById("genero").value,

        etnia: document.getElementById("etnia").value,

        cep: document.getElementById("cep").value,

        endereco: document.getElementById("endereco").value,

        numero: document.getElementById("numero").value,

        complemento: document.getElementById("complemento").value,

        bairro: document.getElementById("bairro").value,

        cidade: document.getElementById("cidade").value,

        estado: document.getElementById("estado").value,

        residentes: document.getElementById("residentes").value,

        renda: document.getElementById("renda").value

    };

    localStorage.setItem(
        "formularioPercorre",
        JSON.stringify(dadosFormulario)
    );

}


// TODOS OS CAMPOS

const campos = document.querySelectorAll("input, select");


// MONITORA ALTERAÇÕES

campos.forEach(campo => {

    campo.addEventListener("input", salvarDados);

    campo.addEventListener("change", salvarDados);

});


// CARREGAR DADOS

function carregarDados() {

    const dados = localStorage.getItem("formularioPercorre");

    // SE NÃO EXISTIR
    if (!dados) {
        return;
    }

    const dadosConvertidos = JSON.parse(dados);

    // PREENCHE CAMPOS
    document.getElementById("nome").value =
        dadosConvertidos.nome || "";

    document.getElementById("email").value =
        dadosConvertidos.email || "";

    document.getElementById("celular").value =
        dadosConvertidos.celular || "";

    document.getElementById("cpf").value =
        dadosConvertidos.cpf || "";

    document.getElementById("dataNascimento").value =
        dadosConvertidos.dataNascimento || "";

    document.getElementById("genero").value =
        dadosConvertidos.genero || "";

    document.getElementById("etnia").value =
        dadosConvertidos.etnia || "";

    document.getElementById("cep").value =
        dadosConvertidos.cep || "";

    document.getElementById("endereco").value =
        dadosConvertidos.endereco || "";

    document.getElementById("numero").value =
        dadosConvertidos.numero || "";

    document.getElementById("complemento").value =
        dadosConvertidos.complemento || "";

    document.getElementById("bairro").value =
        dadosConvertidos.bairro || "";

    document.getElementById("cidade").value =
        dadosConvertidos.cidade || "";

    document.getElementById("estado").value =
        dadosConvertidos.estado || "";

    document.getElementById("residentes").value =
        dadosConvertidos.residentes || "";

    document.getElementById("renda").value =
        dadosConvertidos.renda || "";

}

// INICIAR

carregarDados();

if (dataNascimento.value) {

    atualizarCursos();

}

// GERAR PDF

function gerarPDF() {

    if (!window.jspdf) {

        alert("Biblioteca PDF não carregada!");

        return;

    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text("Comprovante de Inscrição", 20, 20);

    doc.setFontSize(12);

    doc.text(`Nome: ${nome.value}`, 20, 40);

    doc.text(`Email: ${email.value}`, 20, 50);

    doc.text(`Celular: ${celular.value}`, 20, 60);

    doc.text(`CPF: ${cpf.value}`, 20, 70);

    doc.text(`Curso: ${curso.value}`, 20, 80);

    doc.text(`Unidade: ${unidade.value}`, 20, 90);

    doc.text(`Turno: ${turno.value}`, 20, 100);

    doc.text(`Cidade: ${cidade.value}`, 20, 110);

    const dataAtual = new Date();

    doc.text(
        `Data da inscrição: ${dataAtual.toLocaleDateString("pt-BR")}`,
        20,
        130
    );

    doc.save("comprovante-inscricao.pdf");

}


function mostrarErro(mensagem) {

    document.getElementById("mensagemErro").innerText = mensagem;

    const toast = new bootstrap.Toast(
        document.getElementById("toastErro")
    );

    toast.show();

}
