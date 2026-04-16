const express = require('express');
const path = require('path');
const app = express();

// 1. Ajuste do Caminho Estático (CSS, Imagens)
// Se sua pasta for 'src', mude de 'scr' para 'src' abaixo
app.use(express.static(path.join( 'src', 'public')));

// 2. Rota Principal
app.get('/', (req, res) => {
    // Aqui está o segredo: verifique se a pasta é 'src' ou 'scr'
    // Se o seu erro diz 'scr', mas a pasta no Windows é 'src', mude aqui:
    res.sendFile(path.join('src', 'pages', 'index.html'));
});

// 3. Rotas dos Produtos (Exemplo)
app.get('/produtoA', (req, res) => {
    res.sendFile(path.join( 'src', 'pages', 'produtoA.html'));
});
//importa configurações de rotas
const ProdutoArotas = require('./rotas/ProdutoA');
const ProdutoBrotas = require('./rotas/ProdutoB');


app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});



