document.getElementById('formPostagem').addEventListener('submit', function(e) {
    e.preventDefault();
    const conteudo = document.getElementById('conteudo').value;
    const midiaInput = document.getElementById('midia');
    const mensagem = document.getElementById('mensagem');

    if (!conteudo) {
        mensagem.textContent = 'O conteúdo é obrigatório!'; // Fluxo alternativo A1
        return;
    }

    let midiaURL = '';
    if (midiaInput.files.length > 0) {
        const file = midiaInput.files[0];
        if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
            mensagem.textContent = 'Formato de mídia inválido! Use imagem ou vídeo.'; // Fluxo alternativo A2
            return;
        }
        midiaURL = URL.createObjectURL(file); // Simula upload
    }

    // Simula publicação
    let posts = JSON.parse(localStorage.getItem('posts')) || [];
    posts.push({ conteudo, midia: midiaURL });
    localStorage.setItem('posts', JSON.stringify(posts));
    mensagem.textContent = 'Postagem publicada com sucesso!';

    // Atualiza feed mock
    renderFeed();
});

function renderFeed() {
    const feed = document.getElementById('feed');
    feed.innerHTML = '';
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    posts.forEach(post => {
        const item = document.createElement('div');
        item.classList.add('feed-item');
        item.innerHTML = `<p>${post.conteudo}</p>`;
        if (post.midia) {
            if (post.midia.startsWith('blob:')) { // Simula preview
                item.innerHTML += post.midia.includes('video') ? `<video src="${post.midia}" controls width="100%"></video>` : `<img src="${post.midia}" alt="Mídia" width="100%">`;
            }
        }
        feed.appendChild(item);
    });
}

// Pré-visualização de mídia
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

// Carrega feed ao iniciar
renderFeed();