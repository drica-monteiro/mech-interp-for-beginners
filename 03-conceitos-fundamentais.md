---
title: "3. Vocabulário: neurônios, features e circuitos"
order: 3
---
Esse é um capítulo 'dicionário'. Aqui reunimos vários termos e conceitos usados nesse material e difundidos na literatura da área.

## 3.1 Compreensão comportamental vs. mecanicista

**Interpretabilidade comportamental**

Interpretabilidade comportamental estuda um modelo $$f_\theta:\mathcal{X}\to\mathcal{Y}$$ através dos pares de *input*–*output* $$(x, f_\theta(x))$$ para $$x\in\mathcal{D}\subseteq\mathcal{X}$$, sendo $$\mathcal{D}$$ um conjunto de teste finito. Também podemos usar o termo '*black-box*' para nos referirmos a essa classe de métodos, já que, nesse caso, literalmente lidamos com o modelo como uma caixa-preta.

**Interpretabilidade Mecanicista (IM)**

Interpretabilidade Mecanicista estuda um modelo $$f_\theta:\mathcal{X}\to\mathcal{Y}$$ por meio do exame de seus cálculos internos, incluindo as ativações do modelo e os parâmetros $$\theta$$ que o produziram. Note que essa investigação pode acontecer em diferentes níveis de granularidade em relação ao comportamento do modelo. Resumidamente, IM caracteriza como um comportamento ou saída de um modelo é computado.

Os métodos de IM têm como principal objetivo produzir interpretações causais das representações internas que, em sua maioria, são inteligíveis a nós, humanos. Podemos citar, entre os vários do campo IM, métodos de extrações de *features*, descoberta de circuitos e métodos de decodificação. Cada abordagem possui premissas próprias que podem produzir diferentes explicações com limitações específicas. Apesar das limitações que serão discutidas nos próximos capítulos, é seguro dizer que o campo de IM produziu técnicas modernas com resultados consolidados, constituindo uma análise sistemática de diversas famílias de modelos, inclusive com aplicações relevantes no contexto de segurança ([Arditi et al., 2024](https://arxiv.org/abs/2406.11717); [MacDiarmid et al., 2024](https://www.anthropic.com/research/probes-catch-sleeper-agents)). 

## 3.2 Polissemia neural nas representações do modelo

**Conceito.** Um conceito é uma unidade de informação ou conhecimento que pode ser identificada e reutilizada em diferentes contextos e instâncias. Ele não necessariamente precisa corresponder a conceitos familiares para humanos, como 'um cachorro' ou 'a cor vermelha'.

Para um neurônio $$n_\ell$$ na camada $$\ell$$, considere sua ativação no *token* de posição $$t$$ avaliada em algum *prompt* $$x$$, denotada por $$n_\ell^t(x)$$. Podemos facilmente interpretar esse neurônio se ele responde a somente um único significado semântico. Por exemplo, quando $$n_\ell^t(x)$$ é grande e positivo toda vez que a posição $$t$$ corresponder à palavra 'azul' e fica perto de zero caso contrário, e também quando ele tem um efeito causal nas saídas do modelo em direções mais ou menos próximas a conceitos relacionados semanticamente à palavra azul. Nesse caso, podemos concluir que esse neurônio corresponde ao conceito de azul.

**Polissemia neural.** *Neuron Polysemanticity* é o fenômeno em que um neurônio $$n_\ell$$ responde simultaneamente a múltiplos conceitos. Formalmente, considere dois conceitos distintos $$c_1$$ e $$c_2$$ e seus *inputs* correspondentes $$x_1$$ e $$x_2$$, além de duas posições de *tokens* $$t_{c_1}$$ e $$t_{c_2}$$. Dizemos que o neurônio $$n_\ell$$ é polissêmico quando as ativações $$n_\ell^{t_{c_1}}(x_1)$$ e $$n_\ell^{t_{c_2}}(x_2)$$ são ambas altas, além de também influenciarem causalmente o comportamento do modelo associado aos dois conceitos.

## 3.3 Features como unidades de representação

Dado que neurônios podem ser polissêmicos, IM passou a olhar para outras alternativas de unidades de análise. Por exemplo, alguns trabalhos mostraram que modelos codificam conceitos interpretáveis por humanos como direções lineares ou variedades de baixa dimensão no espaço de ativações ([Arditi et al., 2024](https://arxiv.org/abs/2406.11717); [Wurgaft et al., 2026](https://arxiv.org/abs/2605.05115)). 

**Feature.** Uma *feature* $$\phi$$ associada ao conceito $$c$$ é uma estrutura geométrica no espaço de ativações do modelo $$\mathbb{R}^d$$ cuja ativação contém sinal preditivo e causal para o conceito $$c$$.

Note que o termo *feature* não tem uma formulação matemática precisa quanto a sua forma, premissas e restrições. Além disso, muitos trabalhos divergem quanto ao que se chama de *feature* e operacionalizam seus métodos de maneiras distintas: alguns podem calculá-las a partir de métodos lineares ou aproximadamente lineares ou componentes linearizadas das representações internas ([Yun et al., 2021](https://aclanthology.org/2021.deelio-1.1/); [Marks & Tegmark, 2024](https://arxiv.org/abs/2310.06824); [Arditi et al., 2024](https://arxiv.org/abs/2406.11717)), enquanto outros podem considerar *features* originadas a partir de estruturas não lineares ([Kirch et al., 2024](https://arxiv.org/abs/2411.03343)).

⚠️ **Atenção:** *Feature* no contexto de IM não tem o mesmo significado que tem em *Machine Learning* em geral. Ou seja, *feature* aqui não é uma variável a ser usada para um algoritmo de regressão ou classificação.

### 3.3.1 Espaço de ativações
É a cópia de $$\mathbb{R}^d$$ na qual vivem as ativações de uma certa camada, uma coordenada por neurônio. As *feature directions* discutidas nesse material são direções nesse espaço. Esse espaço pode estar relacionado a diferentes componentes: *residual stream*, saída do bloco MLP ou de atenção. A dimensão $$d$$ é o que chamamos de dimensão oculta.

### 3.3.2 Qual a diferença entre neurônio vs. ativação vs. pesos
Pesos são os números aprendidos durante o treinamento de um modelo (logo, eles independem do *prompt* usado como *input* por um usuário). No bloco MLP, eles são $$W_1, W_2$$ e $$b_1, b_2$$ usando a notação do cap. 0.

Um neurônio é uma unidade na camada oculta de uma rede neural: é um lugar na rede que também não depende do *input*. No caso do bloco MLP, um neurônio $$i$$ é a i-ésima coordenada da camada oculta do MLP. Já a ativação é o valor que esse neurônio assume ao realizarmos uma inferência. Então ela depende do *prompt* e também da posição $$t$$ de cada *token* desse *prompt*. Pensando no exemplo do 'neurônio relacionado à cor azul', o valor de suas ativações pode mudar a depender da frase ('a cor do céu'). *Patching* e *steering*, métodos estudados nesse material, mexem nas ativações, e não nos pesos. 

## 3.4 Circuitos como descrições de mecanismos internos

Já temos algumas seções escritas e uns kms rodados. Já usei algumas boas vezes o termo mecanismo e até agora não defini. Entenda como mecanismo interno toda a transformação feita por um modelo usando as ativações e suas unidades de representação para produzir um *output* específico. Uma maneira possível de estudar mecanismos internos é através de circuitos.

>**Circuito**
>
>Para uma computação específica de um modelo, seja $$G$$ o grafo computacional acíclico correspondente. Um circuito $$C \subseteq G$$ é um subgrafo de $$G$$, onde:
>- **Nós:** componentes computacionais, como $$\mathrm{Attn}_\ell$$ e $$\mathrm{MLP}_\ell$$, ou unidades de representação, como as *features* $$\phi_i$$;
>- **Arestas:** conexões direcionadas representando fluxo de informação ou transformações entre nós.
>
>O subgrafo $$C$$ representa uma coleção de componentes e interações que contribuem de forma conjunta a um comportamento ou *output* específico, e pode, portanto, servir como uma descrição daquele mecanismo correspondente.

**Exemplos de circuitos**
 - **Circuito *Induction head*:** duas cabeças de atenção que cooperativamente implementam *in-context learning* ([Olsson et al., 2022](https://arxiv.org/abs/2209.11895)).
 - **Circuito QK:** interações entre as matrizes *query-key* que priorizam certas posições de *tokens* ([Kamath et al., 2025](https://transformer-circuits.pub/2025/attention-qk/)).

## 3.5 Probes
*Probe* é uma função (em geral simples, por exemplo uma função linear) que aprende alguma quantidade de interesse a partir das ativações de uma rede neural.

## 3.6 Análise mecanicista
Embora *AI Interpretability* possa ser um termo muito amplo para métodos que trazem um entendimento dos mecanismos de um modelo de IA, vamos usar o termo 'mecanicista' apenas para aqueles cuja análise satisfaz dois critérios:

- Análise de componentes internos: tem como alvo as representações intermediárias do modelo, sejam elas neurônios, ativações, *features*, cabeças de atenção etc. ou quaisquer outros parâmetros de aprendizado (normalização, *embedding*, *unembedding*).
- Afirmações causais: análises que envolvem intervenção (ablações, *patching* ou *steering*) e estabelecem relações de causa e consequência.

Uma *probe* linear, por exemplo, pode ser ótima estratégia para extrair conceitos codificados no espaço de ativações, mas é ao realizar uma intervenção causal usando a *feature* extraída que a *probe* linear deixa de ser uma abordagem correlacional para se tornar mecanicista.

