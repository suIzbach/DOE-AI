document.getElementById('formCadastro').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const confirmaEmail = document.getElementById('confirmaEmail').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const confirmaSenha = document.getElementById('confirmaSenha').value.trim();
    const mensagem = document.getElementById('mensagem');

    if (!nome || !email || !confirmaEmail || !senha || !confirmaSenha) {
        mensagem.textContent = 'Todos os campos são obrigatórios!';
        return;
    }

    if (email !== confirmaEmail) {
        mensagem.textContent = 'Os e-mails não coincidem!';
        return;
    }

    if (senha !== confirmaSenha) {
        mensagem.textContent = 'As senhas não coincidem!';
        return;
    }

    if (senha.length < 8 || !/[A-Z]/.test(senha) || !/[a-z]/.test(senha) || !/[0-9]/.test(senha) || !/[!@#$%^&*]/.test(senha)) {
        mensagem.textContent = 'A senha deve ter pelo menos 8 caracteres, incluindo letra maiúscula, minúscula, número e símbolo!';
        return;
    }

    if (localStorage.getItem(email)) {
        mensagem.textContent = 'E-mail já cadastrado!';
        return;
    }

    try {
        localStorage.setItem(email, JSON.stringify({ nome, senha }));
        mensagem.textContent = 'Cadastro realizado com sucesso!';
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    } catch (error) {
        mensagem.textContent = 'Erro ao salvar o cadastro. Tente novamente.';
        console.error('Erro no localStorage:', error);
    }
});