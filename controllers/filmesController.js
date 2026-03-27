const filmesModel = require('../models/filmesModel');

exports.getFilmes = async (req, res) => {
    try {
        const filmes = await filmesModel.findAll();
        res.json(filmes);
    } catch (error) {
        console.error('Erro ao buscar filmes:', error);
        res.status(500).json({ error: 'Erro ao buscar filmes' });
    }
};

exports.createFilme = async (req, res) => {
        const { nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma } = req.body;
        if (!nomeO || !nomeB || !anoO || !dataB || !resumo || !tempo || !classificacao || !paisO || !idioma) {
            return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
        }
        try {
            const novoFilme = await filmesModel.create(nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma);
            res.status(201).json(novoFilme);
        } catch (error) {
            console.error('Erro ao criar filme:', error);
            res.status(500).json({ error: 'Erro ao criar filme' });
        }
};

exports.updateFilme = async (req, res) => {
    const { id } = req.params;
    const { nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma } = req.body;

    if (!nomeO || !nomeB || !anoO || !dataB || !resumo || !tempo || !classificacao || !paisO || !idioma) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    try {
        const filmeAtualizado = await filmesModel.update(id, nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma);
        res.json(filmeAtualizado);
    } catch (error) {
        console.error('Erro ao atualizar filme:', error);
        res.status(500).json({ error: 'Erro ao atualizar filme' });
    }
};

exports.deleteFilme = async (req, res) => {
    const { id } = req.params;

    try {
        const filmeDeletado = await filmesModel.delete(id);
        if (filmeDeletado) {
            return res.json({ message: 'Filme deletado com sucesso', filme: filmeDeletado });
        } 
        res.json({ message: 'Filme não encontrado para deletar' });
    } catch (err) {
        console.error('Erro ao deletar filme:', err);
        res.status(500).json({ error: 'Erro ao deletar filme' });
    }
};