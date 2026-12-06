---
title: "4. Conceitos fundamentais"
order: 4
---
Essa é uma seção dicionário. Aqui reunimos vários termos e conceitos usados nesse material e difundidos na literatura da área.

## 4.1 Compreensão comportamental vs. mecanicista

**Interpretabilidade comportamental**

Interpretabilidade comportamental estuda um modelo $f_\theta:\mathcal{X}\to\mathcal{Y}$ através dos pares de input–output (x, $f_\theta(x)$) para $x\in\mathcal{D}\subseteq\mathcal{X}$, sendo D um conjunto de teste finito. Também podemos usar o termo 'black-box' para nos referirmos a essa classe de métodos, já que nesse caso, literalmente lidamos com o modelo como uma caixa-preta.

**Interpretabilidade Mecanística (IM)**
Interpretabilidade Mecanística estuda um modelo model $f_\theta:\mathcal{X}\to\mathcal{Y}$ por meio do exame de seus cálculos internos, incluindo as ativações do modelo e os parâmetros θ que o produziram. Note que essa investigação pode acontecer em diferentes níveis de granularidade em relação ao comportamento do modelo. Resumidamente, IM caracteriza como um comportamento ou saída de um modelo é computado.

## 4.2 Polissemia neural nas representações do modelo

**Conceito.** Um conceito é uma unidade de informação ou conhecimento que pode ser identificada e reutilizada em diferentes contextos e instâncias. Podem corresponder ou não a conceitos familiares para humanos, como 'um cachorro' ou 'a cor vermelha'.

Para um neurônio $n_\ell$ na camada ℓ, considere sua ativação no token de posição t para algum prompt de x, denotado por $n_\ell^t(x)$. Podemos facilmente interpretar esse neurônio se ele responde a somente um único significado semântico. Por exemplo, quando $n_\ell^t(x)$ é maior e positivo toda vez que a posição t corresponder a palavra 'azul' e fica perto de zero caso contrário,e também quando ele tem um efeito causal nas saídas do modelo em direções mais próximas ou mais distantes a conceitos relacionados semanticamente a palavra azul. Nesse caso, podemos concluir que esse neurônio corresponde ao conceito de azul.

**Polissemia neural.**Neuron Polysemanticity é o fenômeno em que um neurônio $n_\ell$ responde simultaneamente a múltiplos conceitos. Formalmente, considere dois conceitos distintos $c_1$ e $c_2$ e seus inputs correspondentes $x_1$ e $x_2$, além de duas posições de tokens de interesse $t_{c_1}$ e $t_{c_2}$. As ativações $n_\ell^{t_{c_1}}(x_1)$ e $n_\ell^{t_{c_2}}(x_2)$ são ambas altas, além de também influenciarem causalmente o comportamente do modelo associado aos dois conceitos.

## 4.3 Features como unidades de representação

Dado que neurônios podem ser polissêmicos, IM passou a olhar para outras alternativas de unidades de análise. Por exemplo, alguns trabalhos mostraram que modelos codificam conceitos interpretáveis a humanos como direções lineares ou variedades de baixa-dimensão no espaço de ativações (Arditi et al., 2024; Wurgaft et al., 2026). 

**Feature.** Uma feature $\phi$ associada ao conceito $c$ é i,a estrutura geométrica no espaço de ativações do modelo $\mathbb{R}^d$ cuja ativação contém sinal preditivo e causal para o conceito $c$.

Note que o termo feature não tem uma formulação matemática precisa quanto a sua forma, premissas e restrições. Além disso, muitos trabalhos divergem quanto ao que se chama de feature e operacionalizam seus métodos de maneiras distintas: alguns podem calculá-las a partir de métodos lineares ou aproximadamente lineares ou componentes linearizadas das representações internas enquanto outros podem considerar features originadas a partir de estuturas nao-lineares (ADICIONAR REFS DE CADA UM DOS CASOS).

⚠️ **Atenção** Feature no contexto de IM não tem o mesmo significado de Machine Learning em geral. Ou seja, feature aqui não é uma variável a ser usada para um algoritmo de regressão ou classificação.

### 4.3.1 Espaço de ativações
É uma cópia de $\mathbb{R}^d$ onde vivem as ativações.
### 4.3.2 Qual a diferença entre neurônio vs ativação vs pesos
Será que coloco isso?

## 4.5 Circuitos como descrições de mecanismos internos

Já temos algumas seções escritas e uns kms rodados. Já usei algumas boas vezes o termo mecanismo e até agora não defini. Entenda como mecanismo interno toda a transformação feita por um modelo usando as ativações e suas unidades de representação para produzir um output específico.
*Page 25*

Sections 4.2–4.3 introduce neurons and features as representational units for describing what is represented in model activations, and Section 4.4 introduces the computations that transform and route activations through the model. We use the term *mechanism* to refer to the organisation of model activations, their representational units, or the transformations applied to them that together produce a particular model behaviour. A central topic in mechanistic interpretability is identifying and understanding such mechanisms in neural networks

> **Circuit (Figure 3)**
>
> For a fixed model computation, let $G$ denote the corresponding directed acyclic computational graph. A circuit $C \subseteq G$ is a subgraph of $G$, where:
>
> - **Nodes:** computational components, such as $\mathrm{Attn}_\ell$ and $\mathrm{MLP}_\ell$, or representational units, such as features $\phi_i$;
> - **Edges:** directed connections representing information flow or transformation between nodes.
>
> The subgraph $C$ represents a collection of components and interactions that jointly contribute to a particular computation or model behaviour, and can therefore serve as a description of the underlying mechanism.

> **Examples of Circuits**
>
> - **Induction head circuit:** Two attention heads cooperate to implement in-context learning (Olsson et al., 2022).
> - **QK circuits:** Query–Key interactions prioritising specific token positions (Kamath et al., 2025).

*Source: [Fazl_mechinterp_survey.pdf](https://drive.google.com/file/d/1aP6thgRGHvfz_8j95ty_1jKNa73Owm86/view), p. 25. Verbatim excerpts reformatted in Markdown and LaTeX.*

<!-- PDF page 26 -->

*Page 26*

study of circuits has developed along two complementary lines. The first line of work referred to as *capability circuit discovery* by Wu & Barez (2026), aims to identify minimal sets of architectural components, such as attention heads or MLP layers, that are sufficient to reproduce a given *behaviour* or *capability* of the model, such as indirect object identification (Wang et al., 2023), numerical comparison (Hanna et al., 2023), and in-context learning (Kharlapenko et al., 2025

more

leverage

<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
