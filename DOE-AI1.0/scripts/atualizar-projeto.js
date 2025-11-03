document.getElementById('formAtualizarProjeto').addEventListener('submit', function(e) {
    e.preventDefault();
    const projetoId = document.getElementById('projetoId').value;
    const progresso = document.getElementById('progresso').value;
    const arrecadado = document.getElementById('arrecadado').value;
    const recursos = document.getElementById('recursos').value;
    const midiaInput = document.getElementById('midia');
    const mensagem = document.getElementById('mensagem');

    if (!projetoId || !progresso || !arrecadado) {
        mensagem.textContent = 'Campos obrigatórios: Projeto, Progresso e Arrecadado!'; // Fluxo alternativo A1
        return;
    }

    let midiaURL = '';
    if (midiaInput.files.length > 0) {
        const file = midiaInput.files[0];
        if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
            mensagem.textContent = 'Formato de mídia inválido!'; // Fluxo alternativo A2
            return;
        }
        midiaURL = URL.createObjectURL(file);
    }

    // Simula atualização
    let projetos = JSON.parse(localStorage.getItem('projetos')) || {};
    if (!projetos[projetoId]) projetos[projetoId] = {};
    projetos[projetoId] = { ...projetos[projetoId], progresso, arrecadado, recursos, midia: midiaURL };
    localStorage.setItem('projetos', JSON.stringify(projetos));
    mensagem.textContent = 'Projeto atualizado com sucesso!';
});

// Pré-visualização similar a CU03
document.getElementById('midia').addEventListener('change', function() {
    const preview = document.getElementById('preview');
    preview.innerHTML = '';
    if (this.files.length > 0) {
        const file = this.files[0];
        const url = URL.createObjectURL(file);
        const elem = file.type.startsWith('video/') ? document.createElement('video') : document.createElement('img');
        elem.src = url;
        elem.classList.add('preview');
        if (elem.tagName === 'VIDEO') elem.controls = true;
        preview.appendChild(elem);
    }
});