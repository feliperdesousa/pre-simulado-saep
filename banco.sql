CREATE TABLE categorias (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE ingredientes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE,
    quantidade NUMERIC(10,2) NOT NULL CHECK (quantidade >= 0),
    valor_unitario NUMERIC(10,2) NOT NULL CHECK (valor_unitario >= 0),
    categoria_id INTEGER NOT NULL,

    CONSTRAINT fk_categoria
        FOREIGN KEY (categoria_id)
        REFERENCES categorias(id)
);

INSERT INTO categorias (nome) VALUES
    ('Doces'),
    ('Massas'),
    ('Laticínios');

INSERT INTO ingredientes
    (nome, quantidade, valor_unitario, categoria_id)
VALUES
    ('Chocolate', 10, 25.50, 1),
    ('Açúcar', 30, 4.80, 1),
    ('Farinha', 50, 6.20, 2),
    ('Leite', 20, 7.50, 3);