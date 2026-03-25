// ==================== LÓGICA PRINCIPAL ====================

// Inicialização
function init() {
    carregarDados();
    atualizarUICompleta();
    
    // Event Listeners
    document.getElementById("btnAddRenda").addEventListener("click", handleAddRenda);
    document.getElementById("btnAddDivida").addEventListener("click", handleAddDivida);
    document.getElementById("btnResetAll").addEventListener("click", handleResetAll);
    document.getElementById("ordemRendas").addEventListener("change", () => renderizarListaRendas());
    document.getElementById("ordemDividas").addEventListener("change", () => renderizarListaDividas());
    
    // Preencher data/hora atuais
    document.getElementById("rendaData").value = getDataAtual();
    document.getElementById("rendaHora").value = getHoraAtual();
    document.getElementById("dividaData").value = getDataAtual();
    document.getElementById("dividaHora").value = getHoraAtual();
}

// Handlers
function handleAddRenda() {
    const desc = document.getElementById("rendaDesc").value.trim();
    const valorInput = document.getElementById("rendaValor").value;
    let data = document.getElementById("rendaData").value;
    let hora = document.getElementById("rendaHora").value;
    
    if (desc === "") {
        alert("Informe a descrição da renda.");
        return;
    }
    
    const valor = parseFloat(valorInput);
    if (isNaN(valor) || valor <= 0) {
        alert("Valor inválido.");
        return;
    }
    
    adicionarRenda(desc, valor, data, hora);
    
    // Limpar formulário
    document.getElementById("rendaDesc").value = "";
    document.getElementById("rendaValor").value = "";
    document.getElementById("rendaData").value = getDataAtual();
    document.getElementById("rendaHora").value = getHoraAtual();
    
    atualizarUICompleta();
}

function handleAddDivida() {
    const desc = document.getElementById("dividaDesc").value.trim();
    const valorInput = document.getElementById("dividaValor").value;
    let data = document.getElementById("dividaData").value;
    let hora = document.getElementById("dividaHora").value;
    
    if (desc === "") {
        alert("Descreva a dívida.");
        return;
    }
    
    const valor = parseFloat(valorInput);
    if (isNaN(valor) || valor <= 0) {
        alert("Valor inválido.");
        return;
    }
    
    adicionarDivida(desc, valor, data, hora);
    
    // Limpar formulário
    document.getElementById("dividaDesc").value = "";
    document.getElementById("dividaValor").value = "";
    document.getElementById("dividaData").value = getDataAtual();
    document.getElementById("dividaHora").value = getHoraAtual();
    
    atualizarUICompleta();
}

function handleResetAll() {
    if (confirm("⚠️ Isso apagará TODAS as rendas e dívidas. Continuar?")) {
        resetarTodosDados();
        atualizarUICompleta();
    }
}

// Renderização
function renderizarListaRendas() {
    const container = document.getElementById("listaRendas");
    const ordem = document.getElementById("ordemRendas").value;
    const ordenadas = ordenarRendas(ordem);
    
    if (!ordenadas.length) {
        container.innerHTML = `<div style="text-align: center; color: #6c7e8f; padding: 20px;">Nenhuma renda cadastrada</div>`;
        return;
    }
    
    let html = "";
    ordenadas.forEach(renda => {
        html += `
            <div class="item-lista" data-id="${renda.id}">
                <div class="info-principal">
                    <span class="nome-item">${escapeHtml(renda.descricao)}</span>
                    <span class="valor-item">${formatarMoeda(renda.valor)}</span>
                </div>
                <div class="info-secundaria">
                    <div class="data-hora">
                        📅 ${formatarData(renda.data)} &nbsp; ⏰ ${formatarHora(renda.hora)}
                    </div>
                    <div class="acoes-item">
                        <button class="editar-renda" data-id="${renda.id}">✏️ Editar</button>
                        <button class="remover-renda remover-btn" data-id="${renda.id}">🗑️ Remover</button>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
    
    // Adicionar event listeners aos botões
    document.querySelectorAll('.remover-renda').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = Number(btn.getAttribute('data-id'));
            removerRenda(id);
            atualizarUICompleta();
        });
    });
    
    document.querySelectorAll('.editar-renda').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = Number(btn.getAttribute('data-id'));
            editarRendaPorId(id);
        });
    });
}

function renderizarListaDividas() {
    const container = document.getElementById("listaDividas");
    const ordem = document.getElementById("ordemDividas").value;
    const ordenadas = ordenarDividas(ordem);
    
    if (!ordenadas.length) {
        container.innerHTML = `<div style="text-align: center; color: #6c7e8f; padding: 20px;">Nenhuma dívida cadastrada</div>`;
        return;
    }
    
    let html = "";
    ordenadas.forEach(divida => {
        html += `
            <div class="item-lista divida-item" data-id="${divida.id}">
                <div class="info-principal">
                    <span class="nome-item">${escapeHtml(divida.descricao)}</span>
                    <span class="valor-item">${formatarMoeda(divida.valor)}</span>
                </div>
                <div class="info-secundaria">
                    <div class="data-hora">
                        📅 ${formatarData(divida.data)} &nbsp; ⏰ ${formatarHora(divida.hora)}
                    </div>
                    <div class="acoes-item">
                        <button class="editar-divida" data-id="${divida.id}">✏️ Editar</button>
                        <button class="remover-divida remover-btn" data-id="${divida.id}">🗑️ Remover</button>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
    
    document.querySelectorAll('.remover-divida').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = Number(btn.getAttribute('data-id'));
            removerDivida(id);
            atualizarUICompleta();
        });
    });
    
    document.querySelectorAll('.editar-divida').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = Number(btn.getAttribute('data-id'));
            editarDividaPorId(id);
        });
    });
}

// Edição
function editarRendaPorId(id) {
    const renda = rendas.find(r => r.id === id);
    if (!renda) return;
    
    const novaDesc = prompt("Editar descrição da renda:", renda.descricao);
    if (novaDesc !== null && novaDesc.trim() !== "") renda.descricao = novaDesc.trim();
    
    let novoValor = prompt("Editar valor (R$):", renda.valor);
    if (novoValor !== null) {
        let valorNum = parseFloat(novoValor.replace(',', '.').replace(/[^0-9.-]/g, ''));
        if (!isNaN(valorNum) && valorNum >= 0) renda.valor = valorNum;
    }
    
    const novaData = prompt("Editar data (AAAA-MM-DD):", renda.data || getDataAtual());
    if (novaData && novaData.match(/^\d{4}-\d{2}-\d{2}$/)) renda.data = novaData;
    
    const novaHora = prompt("Editar hora (HH:MM):", renda.hora || getHoraAtual());
    if (novaHora && novaHora.match(/^\d{2}:\d{2}$/)) renda.hora = novaHora;
    
    renda.timestamp = gerarTimestamp(renda.data, renda.hora);
    salvarRendas();
    atualizarUICompleta();
}

function editarDividaPorId(id) {
    const divida = dividas.find(d => d.id === id);
    if (!divida) return;
    
    const novaDesc = prompt("Editar descrição da dívida:", divida.descricao);
    if (novaDesc !== null && novaDesc.trim() !== "") divida.descricao = novaDesc.trim();
    
    let novoValor = prompt("Editar valor da dívida (R$):", divida.valor);
    if (novoValor !== null) {
        let valorNum = parseFloat(novoValor.replace(',', '.').replace(/[^0-9.-]/g, ''));
        if (!isNaN(valorNum) && valorNum >= 0) divida.valor = valorNum;
    }
    
    const novaData = prompt("Editar data (AAAA-MM-DD):", divida.data || getDataAtual());
    if (novaData && novaData.match(/^\d{4}-\d{2}-\d{2}$/)) divida.data = novaData;
    
    const novaHora = prompt("Editar hora (HH:MM):", divida.hora || getHoraAtual());
    if (novaHora && novaHora.match(/^\d{2}:\d{2}$/)) divida.hora = novaHora;
    
    divida.timestamp = gerarTimestamp(divida.data, divida.hora);
    salvarDividas();
    atualizarUICompleta();
}

// Atualizar interface
function atualizarUICompleta() {
    const totalRenda = calcularTotalRendas();
    const totalDivida = calcularTotalDividas();
    const saldoLivre = calcularSaldoLivre();
    
    document.getElementById("totalRendaDisplay").innerText = formatarMoeda(totalRenda);
    document.getElementById("totalDividasDisplay").innerText = formatarMoeda(totalDivida);
    document.getElementById("saldoDisponivelDisplay").innerText = formatarMoeda(saldoLivre);
    document.getElementById("totalRendasMini").innerHTML = `💰 Total de Rendas: ${formatarMoeda(totalRenda)}`;
    document.getElementById("totalDividasMini").innerHTML = `⚠️ Total de Dívidas: ${formatarMoeda(totalDivida)}`;
    
    const alertaDiv = document.getElementById("alertaFinanceiro");
    if (saldoLivre < 0) {
        alertaDiv.innerHTML = `🚨 ALERTA: Saldo livre negativo (${formatarMoeda(saldoLivre)}). Reduza dívidas!`;
        alertaDiv.style.background = "#ffe0e0";
    } else if (saldoLivre < (totalRenda * 0.2) && totalRenda > 0) {
        alertaDiv.innerHTML = `⚠️ Saldo livre baixo: ${formatarMoeda(saldoLivre)}. Cuidado com emergências.`;
        alertaDiv.style.background = "#fff3cf";
    } else {
        alertaDiv.innerHTML = `✅ Saúde ok! Sobram ${formatarMoeda(saldoLivre)} após dívidas.`;
        alertaDiv.style.background = "#e3f5ec";
    }
    
    renderizarListaRendas();
    renderizarListaDividas();
}

// Iniciar aplicação
init();