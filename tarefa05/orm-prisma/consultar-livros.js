
const prisma = require('./conexao');

async function consultarLivros() {
  try {
    const autores = await prisma.autor.findMany({
      include: {
        livros: true
      },
      orderBy: {
        id: 'asc'
      }
    });

    console.log('Autores e seus livros:\n');

    autores.forEach((autor) => {
      console.log(`Autor: ${autor.nome}`);
      console.log(`País: ${autor.pais}`);

      if (autor.livros.length > 0) {
        autor.livros.forEach((livro) => {
          console.log(`  Livro: ${livro.titulo}`);
          console.log(`  Ano: ${livro.anoPublicacao}`);
          console.log(`  Preço: R$ ${livro.preco}`);
        });
      } else {
        console.log('  Nenhum livro cadastrado.');
      }

      console.log('-------------------------');
    });
  } catch (erro) {
    console.error('Erro ao consultar os dados:', erro.message);
  } finally {
    await prisma.$disconnect();
  }
}

consultarLivros();
