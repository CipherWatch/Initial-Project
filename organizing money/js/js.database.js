// GERENCIAMENTO DE DADOS 

const STORAGE_RENDAS = "fin_rendas_datahora";
const STORAGE_DIVIDAS = "fin_dividas_datahora";

// Variáveis globais
let rendas = [];
let dividas = [];

// Carregar dados iniciais
function carregarDados() {
    // Carregar rendas
    const rendasSalvas = localStorage.getItem(STORAGE_RENDAS);
    if (rendasSalvas) {
        try {
            rendas = JSON.parse(rendasSalvas);
            rendas.forEach(r => {
                if (r.timestamp === undefined) {
                    r.timestamp = gerarTimestamp(r.data, r.hora);
                }
            });
        } catch(e) { 
            rendas = []; 
        }
    }
    
    // Dados de exemplo se estiver vazio
    if (!rendasSalvas || rendas.length === 0) {
        const hoje = getDataAtual();
        const horaAgora = getHoraAtual();
        rendas = [
            { id: Date.now() + 101, descricao: "Salário Mensal", valor: 4800.00, data: hoje, hora: "09:00", timestamp: gerarTimestamp(hoje, "09:00") },
            { id: Date.now() + 102, descricao: "Freela Site", valor: 1200.00, data: "2025-03-20", hora: "14:30", timestamp: gerarTimestamp("2025-03-20", "14:30") },
            { id: Date.now() + 103, descricao: "Aluguel Recebido", valor: 950.00, data: "2025-03-18", hora: "11:15", timestamp: gerarTimestamp("2025-03-18", "11:15") }
        ];
    }

    // Carregar dívidas
    const dividasSalvas = localStorage.getItem(STORAGE_DIVIDAS);
    if (dividasSalvas) {
        try {
            dividas = JSON.parse(dividasSalvas);
            dividas.forEach(d => {
                if (d.timestamp === undefined) d.timestamp = gerarTimestamp(d.data, d.hora);
            });
        } catch(e) { 
            dividas = []; 
        }
    }
    
    if (!dividasSalvas || dividas.length === 0) {
        const hoje = getDataAtual();
        dividas = [
            { id: Date.now() + 201, descricao: "Cartão Nubank", valor: 1850.75, data: "2025-03-25", hora: "10:00", timestamp: gerarTimestamp("2025-03-25", "10:00") },
            { id: Date.now() + 202, descricao: "Empréstimo", valor: 620.30, data: hoje, hora: getHoraAtual(), timestamp: gerarTimestamp(hoje, getHoraAtual()) },
            { id: Date.now() + 203, descricao: "Internet/Mensal", valor: 129.90, data: "2025-03-22", hora: "18:45", timestamp: gerarTimestamp("2025-03-22", "18:45") }
        ];
    }
}

// Salvar dados
function salvarRendas() { 
    localStorage.setItem(STORAGE_RENDAS, JSON.stringify(rendas)); 
}

function salvarDividas() { 
    localStorage.setItem(STORAGE_DIVIDAS, JSON.stringify(dividas)); 
}

// Cálculos
function calcularTotalRendas() { 
    return rendas.reduce((acc, r) => acc + (r.valor || 0), 0); 
}

function calcularTotalDividas() { 
    return dividas.reduce((acc, d) => acc + (d.valor || 0), 0); 
}

function calcularSaldoLivre() { 
    return calcularTotalRendas() - calcularTotalDividas(); 
}

// Operações CRUD
function adicionarRenda(desc, valor, data, hora) {
    if (!data) data = getDataAtual();
    if (!hora) hora = getHoraAtual();
    const timestamp = gerarTimestamp(data, hora);
    const novaRenda = { 
        id: Date.now() + Math.random(), 
        descricao: desc, 
        valor: valor, 
        data: data, 
        hora: hora, 
        timestamp: timestamp 
    };
    rendas.push(novaRenda);
    salvarRendas();
    return novaRenda;
}

function adicionarDivida(desc, valor, data, hora) {
    if (!data) data = getDataAtual();
    if (!hora) hora = getHoraAtual();
    const timestamp = gerarTimestamp(data, hora);
    const novaDivida = { 
        id: Date.now() + Math.random(), 
        descricao: desc, 
        valor: valor, 
        data: data, 
        hora: hora, 
        timestamp: timestamp 
    };
    dividas.push(novaDivida);
    salvarDividas();
    return novaDivida;
}

function removerRenda(id) {
    rendas = rendas.filter(r => r.id !== id);
    salvarRendas();
}

function removerDivida(id) {
    dividas = dividas.filter(d => d.id !== id);
    salvarDividas();
}

function atualizarRenda(id, novosDados) {
    const renda = rendas.find(r => r.id === id);
    if (renda) {
        Object.assign(renda, novosDados);
        renda.timestamp = gerarTimestamp(renda.data, renda.hora);
        salvarRendas();
    }
}

function atualizarDivida(id, novosDados) {
    const divida = dividas.find(d => d.id === id);
    if (divida) {
        Object.assign(divida, novosDados);
        divida.timestamp = gerarTimestamp(divida.data, divida.hora);
        salvarDividas();
    }
}

function resetarTodosDados() {
    rendas = [];
    dividas = [];
    salvarRendas();
    salvarDividas();
}

// Ordenação
function ordenarRendas(ordem) {
    const copia = [...rendas];
    if (ordem === "recente") {
        return copia.sort((a,b) => (b.timestamp || 0) - (a.timestamp || 0));
    } else if (ordem === "antigo") {
        return copia.sort((a,b) => (a.timestamp || 0) - (b.timestamp || 0));
    } else if (ordem === "maiorValor") {
        return copia.sort((a,b) => b.valor - a.valor);
    }
    return copia;
}

function ordenarDividas(ordem) {
    const copia = [...dividas];
    if (ordem === "recente") {
        return copia.sort((a,b) => (b.timestamp || 0) - (a.timestamp || 0));
    } else if (ordem === "antigo") {
        return copia.sort((a,b) => (a.timestamp || 0) - (b.timestamp || 0));
    } else if (ordem === "maiorValor") {
        return copia.sort((a,b) => b.valor - a.valor);
    }
    return copia;
}