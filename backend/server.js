const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'mysql',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'usuariosdb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool;

async function initDatabase() {
  pool = mysql.createPool(dbConfig);
  let connected = false;

  for (let i = 1; i <= 20; i++) {
    try {
      const conn = await pool.getConnection();
      await conn.query(`
        CREATE TABLE IF NOT EXISTS usuarios (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nome VARCHAR(100) NOT NULL,
          email VARCHAR(100) NOT NULL UNIQUE,
          criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      conn.release();
      connected = true;
      console.log('Banco de dados conectado e tabela verificada.');
      break;
    } catch (error) {
      console.log(`Tentativa ${i}: aguardando MySQL iniciar...`);
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
  }

  if (!connected) {
    throw new Error('Não foi possível conectar ao MySQL.');
  }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'API online' });
});

app.get('/api/usuarios', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nome, email, criado_em FROM usuarios ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao listar usuários.' });
  }
});

app.post('/api/usuarios', async (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nome e e-mail são obrigatórios.' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
      [nome, email]
    );

    res.status(201).json({
      id: result.insertId,
      nome,
      email,
      mensagem: 'Usuário cadastrado com sucesso.'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Este e-mail já está cadastrado.' });
    }
    res.status(500).json({ erro: 'Erro ao cadastrar usuário.' });
  }
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
  })
  .catch(error => {
    console.error(error.message);
    process.exit(1);
  });
