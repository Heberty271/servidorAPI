// Importa o Express (para criar o servidor) e o CORS (segurança)
const express = require('express');
const cors = require('cors');

const app = express();
// O Render define a porta automaticamente, se não existir, usa a 3000 (local)
const PORT = process.env.PORT || 3000;

// Configurações essenciais
app.use(express.json());

// ⚠️ CRUCIAL: O CORS permite que os arquivos HTML dos seus alunos 
// consigam acessar a sua API sem serem bloqueados pelo navegador.
app.use(cors());

// A lista de tarefas que os seus alunos vão puxar
const tarefasEscolares = [
    // --- JavaScript Básico e DOM ---
    "Ler o capítulo 1 do livro de JavaScript",
    "Praticar manipulação de DOM por 30 minutos",
    "Criar um contador de cliques usando JavaScript",
    "Trocar a cor de fundo da página dinamicamente via JS",
    "Estudar a diferença entre let, const e var",
    "Criar uma função que calcula a média de 3 notas",
    "Manipular classes CSS em um elemento usando classList.toggle",
    "Exibir uma mensagem de boas-vindas baseada no horário do dia",
    "Capturar o texto de um input e exibir em um parágrafo",
    "Criar um botão que esconde e mostra uma imagem",

    // --- HTML & CSS ---
    "Criar uma página HTML estilizada com CSS",
    "Alinhar três elementos lado a lado usando Flexbox",
    "Centralizar uma div perfeitamente na tela",
    "Criar um formulário de contato com validação nativa do HTML",
    "Criar um menu de navegação responsivo",
    "Aplicar um efeito de transição suave (transition) em um botão ao passar o mouse",
    "Estudar a diferença entre unidades px, em e rem",
    "Criar um card de produto elegante usando box-shadow e border-radius",
    "Implementar o Dark Mode básico na sua folha de estilos",
    "Configurar uma fonte customizada do Google Fonts no seu projeto",

    // --- Lógica e Conceitos Avançados ---
    "Resolver o desafio do try...catch",
    "Fazer uma requisição fetch para uma API pública e exibir no console",
    "Estudar como funcionam as Arrow Functions",
    "Transformar um objeto JavaScript em string usando JSON.stringify",
    "Criar uma função assíncrona usando async e await",
    "Usar o método .map() para transformar um array de números",
    "Filtrar uma lista de nomes usando o método .filter()",
    "Entender o que é e como funciona o localStorage do navegador",
    "Criar um mini-sistema de cronômetro com setInterval",
    "Tratar um erro de API de forma amigável para o usuário",

    // --- Ferramentas e Boas Práticas ---
    "Fazer o commit do projeto no GitHub",
    "Escrever um arquivo README.md bem explicado para o seu repositório",
    "Organizar a indentação de todo o seu código (Prettier/Format)",
    "Criar uma nova branch no Git para desenvolver uma funcionalidade",
    "Corrigir 3 avisos/erros do console do navegador",
    "Aprender a usar o comando git status e git diff no terminal",
    "Instalar e configurar uma extensão útil no VS Code",
    "Criar uma conta no GitHub e configurar sua chave SSH",
    "Inspecionar a rede (aba Network) para ver o tempo de resposta de uma API",
    "Remover códigos e variáveis comentadas que não estão mais sendo usadas",

    // --- Hábitos e Mentalidade (Gamificação) ---
    "Explicar o seu próprio código em voz alta para testar a lógica",
    "Beber um copo de água antes de começar a próxima linha de código",
    "Fazer uma pausa de 5 minutos a cada 25 minutos de estudo (Pomodoro)",
    "Alongar os braços e os pulsos para evitar lesões",
    "Ajudar um colega de turma com uma dúvida de código",
    "Comentar uma linha complexa do seu código para o seu 'eu do futuro'",
    "Ajustar a postura da coluna na cadeira de estudos",
    "Ler um artigo técnico de 5 minutos sobre tecnologia",
    "Desativar as notificações do celular durante o próximo bloco de código",
    "Celebrar a conclusão de uma tarefa difícil que você conseguiu resolver!"
];

// Rota principal: Quando o aluno acessar 'sua-api.com/api/tarefas', ele recebe a lista
app.get('/api/tarefas', (req, res) => {
    // Sorteia uma tarefa aleatória da lista para simular o comportamento que fizemos antes
    const tarefaAleatoria = tarefasEscolares[Math.floor(Math.random() * tarefasEscolares.length)];
    
    // Retorna a resposta em formato JSON
    res.json({
        title: tarefaAleatoria,
        xp: 100
    });
});

// Inicia o servidor e avisa no console
app.listen(PORT, () => {
    console.log(`🧙‍♂️ Guilda de Missões rodando na porta ${PORT}`);
});