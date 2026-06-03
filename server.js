import Fastify from 'fastify';
import cors from '@fastify/cors';
import { Pool } from 'pg';

const servidor = Fastify();

servidor.register(cors, {
    origin: '*',
    methods: ['GET', 'PUT', 'POST','DELETE']
});

const sql = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'estoque_confeitaria',
  password: 'senai',
  port: 5432,
});




servidor.get('/ingredientes', async () => {
    const resultado = await sql.query(
        'select ingredientes.nome, ingredientes.quantidade, ingredientes.valor_unitario, categorias.nome as categoria from ingredientes inner join categorias on ingredientes.categoria_id = categorias.id'
    );
    return resultado.rows;
});

servidor.get('/ingredientes/custo-total', async () => {
    const resultado = await sql.query('select nome, quantidade, valor_unitario, round((quantidade * valor_unitario), 2) as custo_total from ingredientes');
    return resultado.rows;
});

servidor.get('/ingredientes/filtrar', async (request, reply) => {
    const { categoria } = request.query;
    const resultado = await sql.query(
        'select ingredientes.nome, ingredientes.quantidade, ingredientes.valor_unitario, categorias.nome as categoria from ingredientes inner join categorias on ingredientes.categoria_id = categorias.id where categorias.nome = $1', [categoria]
    );
    return resultado.rows;
});




servidor.post('/ingredientes', async (request, reply) => {
    const { nome, quantidade, valor_unitario, categoria } = request.body;

    const categoriaResultado = await sql.query('select id from categorias where nome = $1', [categoria]);

    if (categoriaResultado.rows.length === 0) {
        return reply.status(404).send({erro: 'Categoria não encontrada'});
    };

    const resultado = await sql.query('insert into ingredientes (nome, quantidade, valor_unitario, categoria_id) values ($1, $2, $3, $4)', [nome, quantidade, valor_unitario, categoriaResultado.rows[0].id]);
    return reply.status(200).send({message: 'Ingrediente adicionado ao estoque com sucesso'});
});

servidor.post('/ingredientes/adicionar-estoque', async (request, reply) => {
    const { nome, quantidade } = request.body;

    const resultado = await sql.query('update ingredientes set quantidade = quantidade + $2 where nome = $1', [nome, quantidade]);
    return reply.status(200).send({message: 'Estoque atualizado com sucesso'});
})




servidor.listen({
    port: 3000,
});