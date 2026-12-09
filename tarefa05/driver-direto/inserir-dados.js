
const conexao = require('../config/conexao');

async function inserirDados() {
  const conexaoAtiva = await conexao.getConnection();

  try {
    await conexaoAtiva.beginTransaction();

    const [resultadoAutor] = await conexaoAtiva.execute(
      'INSERT INTO autores (nome, pais, ano_nascimento) VALUES (?, ?, ?)',
      ['Carolina Maria de Jesus', 'Brasil', 1914]
    );

    const autorId = resultadoAutor.insertId;

    await conexaoAtiva.execute(
      'INSERT INTO livros (titulo, ano_publicacao, preco, autor_id) VALUES (?, ?, ?, ?)',
      ['Quarto de Despejo', 1960, 45.90, autorId]
    );

    await conexaoAtiva.commit();

    console.log('Autor e livro cadastrados com sucesso.');
    console.log('ID do autor:', autorId);
  } catch (erro) {
    await conexaoAtiva.rollback();
    console.error('Erro ao inserir os dados:', erro.message);
  } finally {
    conexaoAtiva.release();
  }

  await conexao.end();
}

inserirDados();
