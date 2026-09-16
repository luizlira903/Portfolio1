// Renderização inicial dos ícones
lucide.createIcons();

// Alterna a navegação entre as seções do painel
function trocarAba(event, abaId) {
  event.preventDefault();

  // Atualiza classe 'active' nos links do menu
  const menuItems = document.querySelectorAll('.nav-item');
  menuItems.forEach(item => item.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // Esconde todas as abas e exibe a selecionada
  const abas = document.querySelectorAll('.aba-conteudo');
  abas.forEach(aba => aba.classList.remove('active'));
  document.getElementById(abaId).classList.add('active');
}

// Simula chamada de dados dinâmicos e insere novo registro na tabela
function atualizarDados() {
  const icon = document.getElementById('btn-icon');
  icon.classList.add('spin');

  setTimeout(() => {
    // Atualiza valores dos cards
    const novoReq = Math.floor(1300 + Math.random() * 300);
    const novaLatencia = Math.floor(180 + Math.random() * 100);

    document.getElementById('stat-req').innerText = novoReq.toLocaleString();
    document.getElementById('stat-time').innerText = `${novaLatencia} ms`;

    // Insere novo log no topo da tabela
    const tabela = document.getElementById('tabela-logs');
    const idAleatorio = Math.floor(1000 + Math.random() * 9000);
    const servicos = ['Classificação de Imagem', 'Geração de Embeddings', 'Análise Sentimental', 'Transcrição de Áudio'];
    const servicoSorteado = servicos[Math.floor(Math.random() * servicos.length)];

    const novaLinha = document.createElement('tr');
    novaLinha.innerHTML = `
      <td class="code-text">#TK-${idAleatorio}</td>
      <td>${servicoSorteado}</td>
      <td><span class="badge badge-success">Sucesso</span></td>
      <td class="code-text">${novaLatencia}ms</td>
    `;

    tabela.insertBefore(novaLinha, tabela.firstChild);
    icon.classList.remove('spin');
  }, 500);
}

// Manipulação do formulário de configurações
function salvarConfig(event) {
  event.preventDefault();
  alert('Configurações salvas com sucesso!');
}