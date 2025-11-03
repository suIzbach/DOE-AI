document.getElementById('formNotificar').addEventListener('submit', function(e) {
    e.preventDefault();
    const doadores = Array.from(document.getElementById('doadores').selectedOptions).map(opt => opt.value);
    const tipo = document.getElementById('tipo').value;
    const conteudo = document.getElementById('conteudo').value;
    const anexo = document.getElementById('anexo').value;
    const mensagem = document.getElementById('mensagem');

    if (doadores.length === 0) {
        mensagem.textContent = 'Selecione ao menos um doador!'; // Fluxo alternativo A1
        return;
    }
    if (!tipo || !conteudo) {
        mensagem.textContent = 'Tipo e Conteúdo são obrigatórios!';
        return;
    }

    // Simula envio
    let notificacoes = JSON.parse(localStorage.getItem('notificacoes')) || [];
    notificacoes.push({ doadores, tipo, conteudo, anexo });
    localStorage.setItem('notificacoes', JSON.stringify(notificacoes));
    alert('Notificação enviada para: ' + doadores.join(', ')); // Simula envio
    mensagem.textContent = 'Notificações enviadas com sucesso!';
});