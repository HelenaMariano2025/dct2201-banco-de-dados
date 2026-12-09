
const conexao = require('../config/conexao');

async function consultarLivros() {
  try {
    const [livros] = await conexao.execute(`
      SELECT
        livros.id,
        livros.titulo,
        livros.ano_publicacao,
        livros.preco,
        autores.nome AS nome_autor
      FROM livros
      INNER JOIN autores
        ON livros.autor_id = autores.id
      ORDER BY livros.id
    `);

    console.log('Livros cadastrados:\n');

    livros.forEach((livro) => {
      console.log(`ID: ${livro.id}`);
      console.log(`Título: ${livro.titulo}`);
      console.log(`Ano: ${livro.ano_publicacao}`);
      console.log(`Preço: R$ ${livro.preco}`);
      console.log(`Autor: ${livro.nome_autor}`);
      console.log('-------------------------');
    });
  } catch (erro) {
    console.error('Erro ao consultar livros:', erro.message);
  } finally {
    await conexao.end();
  }
}

consultarLivros();
