import type { Module, Resource } from './models';
'use strict';

const AXES = [
  ['Pensamento Computacional', 'Resolver problemas, passo a passo.', 'brain'],
  ['Mundo Digital', 'Entender o mundo conectado.', 'globe'],
  ['Cultura Digital', 'Criar e participar com responsabilidade.', 'chat']
] as const;
const LEVELS = ['EF Anos Iniciais', 'EF Anos Finais', 'Ensino Médio', 'Mais de um nível'];
const MEC = 'https://www.gov.br/mec/pt-br/escolas-conectadas/documentos/guia_eddigital_versofinaloficial.pdf';
const XP_PER_MODULE = 50;

const MODULES: readonly Module[] = [
  {
    title: 'Sequências e instruções simples', medal: 'Guia de Sequências',
    idea: 'Uma sequência organiza instruções na ordem em que devem ser executadas. A ordem pode mudar o resultado.',
    example: '“Primeiro escreva seu nome. Depois, entregue a folha.”',
    why: 'A turma depende da primeira ação para identificar a folha na hora da entrega.',
    concept: 'Ao escrever uma sequência, use verbos claros. Teste o roteiro com alguém que ainda não conhece a tarefa.',
    plugged: 'Em um editor de blocos, monte um caminho para o personagem chegar à saída. Troque dois blocos e compare os resultados.',
    unplugged: 'Espalhe cartões com instruções para chegar à porta. Em duplas, uma pessoa organiza os cartões e a outra executa literalmente.',
    evidence: 'O estudante ordena, executa e corrige uma sequência de instruções.',
    questions: [
      ['“Abra o caderno, copie a data e escreva o título.”', 'Qual ação vem primeiro?', ['Copiar a data', 'Abrir o caderno', 'Escrever o título'], 1, 'O caderno deve estar aberto antes da escrita.'],
      ['“O lápis precisa estar apontado para desenhar.”', 'Qual sequência funciona?', ['Desenhar e apontar', 'Soprar e desenhar', 'Apontar e desenhar'], 2, 'Apontar é uma preparação para desenhar.'],
      ['“Pegue aquilo e coloque lá.”', 'Como deixar a instrução mais clara?', ['Indicar objeto e local', 'Repetir a mesma frase', 'Falar mais alto'], 0, 'Dizer o objeto e o local evita interpretações diferentes.']
    ]
  },
  {
    title: 'Repetição e padrões', medal: 'Caçador de Padrões',
    idea: 'Padrões são regularidades. Identificar o trecho que se repete ajuda a prever o próximo elemento e a escrever instruções mais curtas.',
    example: '“Palma, estalo, palma, estalo…”',
    why: 'O par palma e estalo se repete. Se o último gesto foi palma, o próximo é estalo.',
    concept: 'Um laço repete um conjunto de instruções. Especifique quantas vezes ele roda ou em que condição deve parar.',
    plugged: 'Crie uma animação com quatro passos iguais. Substitua a cópia dos blocos por um bloco de repetição.',
    unplugged: 'Monte uma sequência com tampinhas de três cores. Peça que outra dupla descreva a unidade que se repete.',
    evidence: 'O estudante descreve a unidade do padrão e representa a repetição.',
    questions: [
      ['“Azul, amarelo, azul, amarelo, azul…”', 'Qual cor vem em seguida?', ['Azul', 'Amarelo', 'Verde'], 1, 'Depois de cada azul vem um amarelo.'],
      ['“Dê três palmas.”', 'Quantas vezes o laço roda?', ['Uma', 'Duas', 'Três'], 2, 'Três é o número de repetições da ação.'],
      ['“Repita até chegar à porta.”', 'O que encerra a repetição?', ['Chegar à porta', 'Começar a andar', 'Virar à esquerda'], 0, 'A condição de parada é chegar à porta.']
    ]
  },
  {
    title: 'Decisões simples (se…então)', short: 'Decisões simples', medal: 'Tomador de Decisões',
    idea: 'Decisões simples permitem escolher uma ação a partir de uma condição: algo que pode ser verdadeiro ou falso.',
    example: '“Se terminar a atividade, pode ir ao recreio.”',
    why: 'A condição é terminar a atividade. Se ela for verdadeira, a criança pode ir ao recreio.',
    concept: 'Na computação, usamos “se…então” para criar regras. Com “senão”, definimos o que fazer quando a condição não acontece.',
    plugged: 'Em Scratch ou outro editor de blocos, faça o personagem dizer “Bom dia” se a tecla espaço for pressionada. Teste a regra com a tecla livre e pressionada.',
    unplugged: 'Mostre cartões de sol e chuva. A turma decide onde será a aula usando uma regra “se…então…senão”. Troque o cartão e peça para justificarem a nova ação.',
    evidence: 'O estudante identifica a condição e prevê a ação em cada um dos dois casos.',
    questions: [
      ['“Se chover, a aula será na biblioteca. Senão, será no pátio.”', 'Qual é a condição nesta frase?', ['A aula', 'Chover', 'A biblioteca'], 1, 'Chover é a condição para escolher o local.'],
      ['“Se houver internet, a turma usará o Scratch. Senão, fará cartões.”', 'O que acontece se não houver internet?', ['Usará o Scratch', 'Fará cartões', 'Não terá aula'], 1, 'A ação do “senão” é fazer cartões.'],
      ['“Se terminar a atividade, pode ir ao recreio.”', 'O que acontece se a condição for verdadeira?', ['Começa outra tarefa', 'Pode ir ao recreio', 'Vai à biblioteca'], 1, 'Terminar a atividade permite ir ao recreio.']
    ]
  },
  {
    title: 'Decomposição de tarefas', medal: 'Mestre das Partes',
    idea: 'Decompor é dividir um problema em partes menores que podemos entender, resolver e juntar novamente.',
    example: '“Para montar uma feira, organize o espaço, prepare os materiais e combine as apresentações.”',
    why: 'Cada parte tem um resultado claro. Juntas, as partes permitem realizar a feira.',
    concept: 'Identifique dependências. Algumas partes podem acontecer em paralelo e outras precisam esperar uma etapa anterior.',
    plugged: 'Em um quadro digital, separe as etapas da feira em cartões. Desenhe setas entre tarefas que dependem umas das outras.',
    unplugged: 'Dê a cada grupo um desafio grande. Peça que escrevam as partes em papéis e expliquem onde duas tarefas podem ocorrer em paralelo.',
    evidence: 'O estudante propõe subtarefas e identifica uma dependência entre elas.',
    questions: [
      ['“É hora de organizar uma feira de ciências.”', 'Qual ação é um exemplo de decomposição?', ['Escolher o tema, montar estandes e ensaiar', 'Escrever só “fazer a feira”', 'Apagar a lista de tarefas'], 0, 'A feira foi dividida em partes com resultados claros.'],
      ['“Antes de imprimir, o cartaz deve estar pronto.”', 'Qual tarefa depende da outra?', ['Criar o cartaz depende da impressão', 'Imprimir depende de criar o cartaz', 'As tarefas não dependem uma da outra'], 1, 'Só é possível imprimir o cartaz depois de criá-lo.'],
      ['“Um grupo ensaia enquanto outro prepara a mesa.”', 'Como essas tarefas acontecem?', ['Em paralelo', 'Em repetição infinita', 'Em uma única etapa'], 0, 'As duas tarefas podem acontecer ao mesmo tempo.']
    ]
  },
  {
    title: 'Algoritmos e fluxogramas', medal: 'Autor de Algoritmos',
    idea: 'Um algoritmo é um conjunto de passos definidos para resolver um problema. O fluxograma mostra esses passos e as decisões do percurso.',
    example: '“Começar → ler a pergunta → conferir a resposta → terminar.”',
    why: 'As setas indicam a ordem. Uma decisão pode abrir caminhos diferentes.',
    concept: 'Em fluxogramas, o losango costuma indicar decisão. Dê nomes às saídas da condição e indique onde o processo termina.',
    plugged: 'Desenhe um fluxograma simples em um aplicativo de desenho e percorra todas as setas com dois exemplos.',
    unplugged: 'Distribua cartões de ação e decisão. Monte no chão o caminho de entrada na biblioteca em condições diferentes.',
    evidence: 'O estudante liga passos por setas e testa os dois caminhos de uma decisão.',
    questions: [
      ['“A carteirinha está válida?”', 'Qual símbolo pode representar essa pergunta?', ['Seta', 'Losango', 'Ponto final'], 1, 'O losango representa um ponto de decisão.'],
      ['“Se estiver válida, empreste. Senão, renove.”', 'Quantas saídas a decisão tem?', ['Uma', 'Duas', 'Quatro'], 1, 'Existem os caminhos de validação e de renovação.'],
      ['“A seta liga conferência e empréstimo.”', 'O que ela indica?', ['A cor do papel', 'A quantidade de livros', 'A ordem do fluxo'], 2, 'A seta aponta para o próximo passo.']
    ]
  },
  {
    title: 'Abstração no cotidiano', medal: 'Olhar Essencial',
    idea: 'Abstrair é escolher os detalhes relevantes para uma tarefa e deixar de fora os que não afetam a solução.',
    example: '“Para orientar a visita, o mapa da escola mostra salas e corredores.”',
    why: 'A cor de cada parede pode ser retirada do mapa sem atrapalhar a orientação.',
    concept: 'O que conta como detalhe relevante depende da pergunta. Um mapa de acessibilidade precisa mostrar rampas e obstáculos.',
    plugged: 'Simplifique um mapa digital para uma visita. Crie uma versão para encontrar salas e outra para localizar rampas.',
    unplugged: 'Em papel quadriculado, faça dois mapas da mesma sala com objetivos diferentes e compare o que aparece em cada um.',
    evidence: 'O estudante justifica quais elementos incluiu no modelo com base em seu objetivo.',
    questions: [
      ['“Queremos chegar à biblioteca.”', 'Qual detalhe é essencial no mapa?', ['A entrada da biblioteca', 'A marca da tinta', 'O tamanho da caneta'], 0, 'A entrada ajuda a localizar o destino.'],
      ['“O mapa agora é para uma pessoa que usa cadeira de rodas.”', 'Qual informação deve entrar?', ['O nome do desenhista', 'As rampas disponíveis', 'A cor da capa'], 1, 'Rampas indicam rotas de acesso.'],
      ['“A planta mostra só os elementos úteis à tarefa.”', 'Qual estratégia foi utilizada?', ['Repetição', 'Abstração', 'Impressão'], 1, 'Selecionar o que importa para o objetivo é abstrair.']
    ]
  },
  {
    title: 'Depuração e teste', medal: 'Detetive de Erros',
    idea: 'Depurar é localizar e corrigir erros. Um teste compara o resultado esperado com o resultado observado.',
    example: '“O robô deveria virar à direita, mas virou à esquerda.”',
    why: 'Comparar o passo executado ao passo esperado ajuda a localizar a instrução que precisa mudar.',
    concept: 'Use casos diferentes, altere uma coisa por vez e repita o teste depois da correção.',
    plugged: 'Prepare um trajeto com um bloco trocado. Execute passo a passo e registre a primeira ação que diverge.',
    unplugged: 'Uma dupla escreve uma receita com um erro proposital. Outra segue a receita e devolve um registro do erro e da correção.',
    evidence: 'O estudante identifica o primeiro passo incorreto e demonstra que sua correção funciona.',
    questions: [
      ['“O trajeto termina uma casa à frente.”', 'O que deve vir primeiro na investigação?', ['Apagar todos os passos', 'Comparar trajeto previsto e realizado', 'Trocar o destino'], 1, 'A comparação ajuda a localizar a divergência.'],
      ['“A instrução errada foi corrigida.”', 'Qual é a próxima etapa?', ['Testar novamente', 'Mudar todos os passos', 'Ignorar outros casos'], 0, 'O novo teste mostra se a correção funcionou.'],
      ['“Testamos entradas diferentes.”', 'Qual é a vantagem?', ['Reduzir a clareza', 'Protegir o papel', 'Encontrar falhas que um único caso não mostra'], 2, 'Diferentes casos exercitam partes distintas da solução.']
    ]
  },
  {
    title: 'Representar e organizar dados', medal: 'Organizador de Dados',
    idea: 'Representar dados é dar uma estrutura às informações para responder perguntas, comparar grupos ou apresentar resultados.',
    example: '“A turma registra os livros preferidos em uma tabela com livro e número de votos.”',
    why: 'A tabela deixa explícito o que foi contado e permite comparar os votos.',
    concept: 'Defina as categorias antes da coleta e padronize as unidades. Use um gráfico quando a comparação visual ajudar.',
    plugged: 'Monte uma tabela de livros e gere um gráfico de barras. Conferir se títulos e valores coincidem com a tabela.',
    unplugged: 'Crie um gráfico com adesivos. Cada adesivo equivale a um voto e cada coluna representa um livro.',
    evidence: 'O estudante organiza os dados em categorias e interpreta uma comparação.',
    questions: [
      ['“Cada adesivo vale um voto.”', 'O que significa ter cinco adesivos na coluna?', ['Cinco votos', 'Cinco livros', 'Cinco categorias'], 0, 'Cada adesivo conta como um voto.'],
      ['“Queremos comparar votos de três livros.”', 'Qual gráfico é adequado?', ['Mapa de ruas', 'Gráfico de barras', 'Organograma da escola'], 1, 'As barras facilitam comparar as três quantidades.'],
      ['“A tabela tem duas colunas.”', 'Quais títulos deixam a coleta clara?', ['A e B', 'Diversos e total', 'Livro e votos'], 2, 'Os títulos indicam categoria e quantidade.']
    ]
  },
  {
    title: 'Operadores lógicos', medal: 'Construtor de Regras',
    idea: 'Operadores como E, OU e NÃO combinam ou invertem condições. Eles determinam quando uma regra é verdadeira.',
    example: '“Para levar o material, é preciso autorização E uma mochila.”',
    why: 'A regra só é satisfeita quando as duas condições acontecem.',
    concept: 'No OU inclusivo, basta uma condição verdadeira, e as duas também podem ser verdadeiras. NÃO inverte o valor da condição.',
    plugged: 'Monte uma regra com E em um editor de blocos. Teste as quatro combinações possíveis de duas condições.',
    unplugged: 'Separe cartões de forma e cor. Uma dupla diz uma regra com E, OU ou NÃO e a outra seleciona os cartões que a atendem.',
    evidence: 'O estudante prevê resultados de combinações lógicas e explica seu raciocínio.',
    questions: [
      ['“Vermelho E circular.”', 'Qual cartão atende à regra?', ['Quadrado vermelho', 'Círculo vermelho', 'Círculo azul'], 1, 'O cartão precisa atender às duas condições.'],
      ['“Azul OU quadrado.”', 'Um quadrado azul atende à regra?', ['Sim', 'Só se for um triângulo', 'Não'], 0, 'No OU inclusivo, também vale quando as duas condições são verdadeiras.'],
      ['“NÃO verde.”', 'Qual cor pode ser aceita?', ['Verde', 'Nenhuma cor', 'Amarelo'], 2, 'Amarelo atende à condição de não ser verde.']
    ]
  },
  {
    title: 'Listas e classificação', medal: 'Classificador',
    idea: 'Listas organizam itens em uma ordem. Classificar é agrupar itens usando critérios explícitos.',
    example: '“Na biblioteca, os livros de história ficam em uma prateleira e as HQs em outra.”',
    why: 'O gênero funciona como critério de agrupamento. Dentro de cada grupo, cabe ainda uma ordem alfabética.',
    concept: 'Um mesmo item pode pertencer a mais de um grupo, dependendo dos critérios. Registre o critério antes de organizar.',
    plugged: 'Organize uma lista digital de livros por gênero e depois por título dentro de cada gênero.',
    unplugged: 'Dê cartões com títulos, gêneros e anos. Peça duas classificações e compare como a distribuição mudou.',
    evidence: 'O estudante distingue agrupamento de ordenação e aplica um critério consistente.',
    questions: [
      ['“Lápis, caneta e borracha foram agrupados por função.”', 'Qual agrupamento usa esse critério?', ['Escrita e correção', 'Azul e verde', 'Curtos e longos'], 0, 'O critério é o uso de cada material.'],
      ['“Os nomes de A a Z aparecem no caderno.”', 'O que foi aplicado?', ['Ordem alfabética', 'Divisão por cor', 'Condição de parada'], 0, 'A ordenação segue a sequência das letras.'],
      ['“Um livro é de aventura e também é HQ.”', 'O que isso mostra?', ['Ele não pode ser listado', 'Um item pode atender a dois critérios', 'A lista sempre está errada'], 1, 'As categorias podem se sobrepor.']
    ]
  },
  {
    title: 'Busca e eficiência', medal: 'Explorador de Estratégias',
    idea: 'Buscar é localizar um item. A estratégia muda conforme a organização da informação e o custo de cada tentativa.',
    example: '“Em uma lista alfabética, comece perto da letra do sobrenome.”',
    why: 'A ordem da lista permite descartar partes antes de verificar cada item.',
    concept: 'Uma busca sequencial confere um item de cada vez. Em uma lista ordenada, dividir o intervalo reduz tentativas.',
    plugged: 'Conte quantos passos são necessários para encontrar um valor por busca sequencial e por divisão do intervalo.',
    unplugged: 'Organize cartões numerados. Uma pessoa escolhe um cartão e a outra tenta encontrá-lo usando respostas “maior” ou “menor”.',
    evidence: 'O estudante compara duas estratégias e identifica quando cada uma é aplicável.',
    questions: [
      ['“As fichas estão sem ordem.”', 'Qual busca serve diretamente?', ['Dividir ao meio pelo valor', 'Conferir uma ficha por vez', 'Olhar só a última ficha'], 1, 'A busca sequencial funciona sem ordenação.'],
      ['“A lista numérica está ordenada.”', 'O valor procurado é menor que o do meio. Onde buscar?', ['Na metade maior', 'Em nenhuma metade', 'Na metade menor'], 2, 'A ordem garante que valores menores ficam antes.'],
      ['“Dois métodos encontraram o mesmo cartão.”', 'O que ajuda a comparar eficiência?', ['Contar as tentativas', 'Medir a cor dos cartões', 'Trocar o valor depois'], 0, 'O número de tentativas mede o trabalho de busca nesse caso.']
    ]
  },
  {
    title: 'Modelos e simulações', medal: 'Criador de Modelos',
    idea: 'Um modelo simplifica uma situação. Uma simulação executa as regras do modelo para explorar resultados.',
    example: '“Em um mapa quadriculado, fichas representam as pessoas entrando na escola.”',
    why: 'Com fichas e regras, dá para investigar o que muda ao abrir uma nova entrada.',
    concept: 'Registre as hipóteses do modelo e compare cenários mudando uma variável por vez.',
    plugged: 'Em uma tabela, simule uma fila com uma ou duas entradas. Registre o tempo de espera em cada cenário.',
    unplugged: 'Simule uma fila com fichas e cronômetro. Repita com duas entradas e compare as medições.',
    evidence: 'O estudante define regras, compara cenários e aponta um limite do modelo.',
    questions: [
      ['“Troque fichas por pessoas na fila.”', 'O que as fichas representam?', ['As pessoas', 'O relógio', 'A saída'], 0, 'Cada ficha representa uma pessoa no modelo.'],
      ['“Queremos medir o efeito de mais uma entrada.”', 'O que deve ser alterado entre os cenários?', ['Tudo ao mesmo tempo', 'Só o número de entradas', 'Nenhuma variável'], 1, 'Isolar uma mudança ajuda a investigar seu efeito.'],
      ['“Na simulação, todos andam na mesma velocidade.”', 'O que isso representa?', ['Um fato sobre toda pessoa', 'O resultado final', 'Uma hipótese do modelo'], 2, 'A hipótese simplifica o comportamento real.']
    ]
  },
  {
    title: 'Projeto final para a sala', medal: 'Formação Concluída',
    idea: 'Um projeto aplica estratégias de pensamento computacional a um problema real da turma, com objetivo e formas de verificar a aprendizagem.',
    example: '“Planejar um circuito na escola, testar o percurso e explicar por que o roteiro funciona.”',
    why: 'O projeto reúne sequência, decomposição, teste e comunicação de resultados.',
    concept: 'Comece pela aprendizagem esperada. Depois escolha materiais e critérios de avaliação observáveis.',
    plugged: 'Crie e teste um percurso com blocos. Compartilhe o resultado com outro grupo e revise a solução após o feedback.',
    unplugged: 'Monte um circuito com fita no chão. Defina as regras, teste caminhos em dupla e registre a revisão final.',
    evidence: 'O estudante apresenta sua solução, executa um teste e explica a melhoria que realizou.',
    questions: [
      ['“Vamos começar um projeto de computação.”', 'Qual decisão vem primeiro?', ['Definir o que a turma deve aprender', 'Escolher a cor dos slides', 'Digitar a nota final'], 0, 'O objetivo de aprendizagem orienta o projeto.'],
      ['“A turma concluiu o circuito.”', 'Qual evidência mostra compreensão?', ['A cor da fita', 'Explicar e corrigir o roteiro após um teste', 'Marcar a presença'], 1, 'Explicar e revisar demonstra raciocínio sobre o percurso.'],
      ['“Outra dupla encontrou um erro.”', 'O que fazer com esse feedback?', ['Ignorar e sair', 'Recomeçar sem registro', 'Revisar a solução e testar novamente'], 2, 'A revisão se apoia no teste e no feedback.']
    ]
  }
];

const EXAMPLES: readonly Resource[] = [
  {id:'demo-sequencias', title:'Jogo de Sequências', level:0, type:'Atividade', mode:'Desplugada', author:'Prof. Carlos M. · Exemplo', module:0, description:'Cartões de instruções para montar e testar trajetos em duplas.'},
  {id:'demo-rotas', title:'Depuração de Rotas', level:1, type:'Plano de aula', mode:'Desplugada', author:'Equipe LogicaEdu', module:6, description:'Encontre a primeira instrução que desvia o trajeto.'},
  {id:'demo-scratch', title:'Decisões com blocos', level:1, type:'Atividade', mode:'Plugada', author:'Equipe LogicaEdu', module:2, description:'Crie uma regra condicional e teste os caminhos possíveis.'}
];
export { AXES, LEVELS, MEC, MODULES, XP_PER_MODULE, EXAMPLES };
