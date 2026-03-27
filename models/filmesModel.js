const pool = require('../db');

exports.findAll = async () => {
    const text = 'SELECT id, nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma FROM filmes';
    const result = await pool.query(text);
    return result.rows;
};

exports.create = async (nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma) => {
    const text = `
        INSERT INTO filmes (nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *`;
    const values = [nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.update = async (id, nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma) => {
    const text = `
        UPDATE filmes
        SET nomeO = $2, nomeB = $3, anoO = $4, dataB = $5, resumo = $6, tempo = $7, classificacao = $8, paisO = $9, idioma = $10
        WHERE id = $1
        RETURNING *`;
    const values = [id, nomeO, nomeB, anoO, dataB, resumo, tempo, classificacao, paisO, idioma];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.delete = async (id) => {
    const text = 'DELETE FROM filmes WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
};