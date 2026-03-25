// ==================== UTILITÁRIOS ====================

// Formatar data para exibição
function formatarData(dataString) {
    if (!dataString) return '---';
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR');
}

// Formatar hora para exibição
function formatarHora(horaString) {
    if (!horaString) return '--:--';
    return horaString;
}

// Formatar valor para moeda brasileira
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { 
        style: 'currency', 
        currency: 'BRL' 
    });
}

// Escapar HTML para prevenir XSS
function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Resumir texto
function resumirTexto(texto, limite) {
    if (!texto) return "";
    if (texto.length <= limite) return texto;
    return texto.substring(0, limite) + '...';
}

// Obter data atual formatada
function getDataAtual() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
}

// Obter hora atual formatada
function getHoraAtual() {
    const agora = new Date();
    return `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
}

// Gerar timestamp para ordenação
function gerarTimestamp(dataStr, horaStr) {
    if (!dataStr) return 0;
    const [ano, mes, dia] = dataStr.split('-');
    const [hora, minuto] = horaStr ? horaStr.split(':') : ['00', '00'];
    const dataObj = new Date(ano, mes - 1, dia, hora || 0, minuto || 0);
    return dataObj.getTime();
}