// server.js

const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;
const DATA_FILE = 'data.json'; // O arquivo onde os dados serão salvos permanentemente.

// 1. MIDDLEWARES
// Permite que seu frontend (HTML) faça requisições para este servidor
app.use(cors()); 
// Permite que o servidor entenda o corpo das requisições como JSON
app.use(express.json()); 

// 2. FUNÇÕES DE PERSISTÊNCIA NO ARQUIVO
const loadData = () => {
    try {
        // Tenta ler o arquivo de dados
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // Se falhar (arquivo não existe/inválido), retorna objeto vazio
        console.log("Arquivo de dados não encontrado ou inválido. Iniciando com dados vazios.");
        return {};
    }
};

const saveData = (data) => {
    try {
        // Salva o objeto completo no arquivo, formatado (null, 2)
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
        console.error("Erro ao salvar dados no arquivo:", error);
    }
};

// 3. ROTAS DA API

// ROTA GET: Buscar todos os dados
app.get('/api/data', (req, res) => {
    const data = loadData();
    res.json(data); // Envia o JSON com todos os dados
});

// ROTA PUT: Substituir/Salvar todos os dados (Recebe o objeto completo e salva)
app.put('/api/data', (req, res) => {
    const newData = req.body; 
    if (!newData || typeof newData !== 'object') {
        return res.status(400).send({ message: 'Dados inválidos.' });
    }
    
    saveData(newData);
    res.status(200).send({ message: 'Dados salvos com sucesso no servidor!' });
});

// 4. INICIALIZAÇÃO DO SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor de dados rodando em: http://localhost:${PORT}`);
    console.log(`Dados persistentes em: ${DATA_FILE}`);
});