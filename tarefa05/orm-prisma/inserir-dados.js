
const prisma = require('./conexao');

async function inserirDados() {
  try {
    const autor = await prisma.autor.create({
      data: {
        nome: 'Conceição Evaristo',
        pais: 'Brasil',
        anoNascimento: 1946,
        livros: {
          create: {
            titulo: 'Olhos d’Água',
            anoPublicacao: 2014,
            preco: 39.90
          }
        }
      },
      include: {
        livros: true
      }
    });

    console.log('Autor e livro cadastrados com sucesso!');
    console.log(autor);
  } catch (erro) {
    console.error('Erro ao inserir os dados:', erro.message);
  } finally {
    await prisma.$disconnect();
  }
}

inserirDados();
