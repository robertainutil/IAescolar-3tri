const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Sua escola começa a usar uma IA para corrigir automaticamente as redações dos alunos. Qual é sua reação?",
        alternativas: [
            { texto: "Acho ótimo! Vai agilizar o processo e dar mais feedback.", afirmacao: "Você valoriza eficiência e acredita que a IA pode apoiar o aprendizado." },
            { texto: "Fico preocupado, e se a IA não entender bem minha escrita?", afirmacao: "Você valoriza a avaliação humana e a interpretação mais sensível." }
        ]
    },
    {
        enunciado: "Um professor sugere que a IA ajude a preparar planos de aula personalizados para cada turma. O que você pensa disso?",
        alternativas: [
            { texto: "Incrível! Assim os conteúdos ficam mais adaptados às necessidades da turma.", afirmacao: "Você apoia a inovação e acredita em aulas mais dinâmicas." },
            { texto: "Prefiro que o professor planeje sozinho, ele conhece melhor a turma.", afirmacao: "Você valoriza o papel central do professor no processo de ensino." }
        ]
    },
    {
        enunciado: "Durante uma prova, alguns colegas querem usar a IA escondido no celular. Qual sua posição?",
        alternativas: [
            { texto: "Não concordo, a prova deve medir o que cada um aprendeu.", afirmacao: "Você defende a honestidade acadêmica e a responsabilidade individual." },
            { texto: "Se todo mundo fizer, por que não usar também?", afirmacao: "Você se adapta às situações, mesmo que haja riscos éticos." }
        ]
    },
    {
        enunciado: "A escola propõe usar IA para recomendar livros e materiais extras a cada aluno. Como você reagiria?",
        alternativas: [
            { texto: "Acho ótimo, ajuda a aprender de forma mais direcionada.", afirmacao: "Você acredita que a IA pode enriquecer o aprendizado de forma personalizada." },
            { texto: "Prefiro escolher meus materiais sozinho.", afirmacao: "Você valoriza a autonomia e gosta de explorar seu próprio caminho de estudos." }
        ]
    },
    {
        enunciado: "Seu grupo de trabalho usa IA para gerar parte do conteúdo do projeto. Como você agiria?",
        alternativas: [
            { texto: "Aceito, mas faço questão de revisar e complementar com ideias próprias.", afirmacao: "Você entende a utilidade da IA, mas valoriza a criatividade humana." },
            { texto: "Deixo a IA fazer quase tudo, é mais prático.", afirmacao: "Você confia na tecnologia e prioriza rapidez sobre esforço humano." }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "No futuro da sua escola...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
