// perfil.js
document.getElementById('formPerfil').addEventListener('submit', function(e) {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const descricao = document.getElementById('descricao').value;
    const orcamento = document.getElementById('orcamento').value;
    
    if (!titulo || !descricao || !orcamento) {
        document.getElementById('mensagem').textContent = 'Preencha todos os campos obrigatórios!'; // Alternativo
        return;
    }
    
    localStorage.setItem('perfilProjeto', JSON.stringify({ titulo, descricao, orcamento })); // Simula update
    document.getElementById('mensagem').textContent = 'Dados atualizados com sucesso!';
});