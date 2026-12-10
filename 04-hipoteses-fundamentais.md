---
title: "4. Hipóteses fundamentais: linearidade, superposição e universalidade"
order: 4
---
A Interpretabilidade Mecanicista se apoia em algumas hipóteses que não foram ainda rigorosamente provadas. Apesar disso, muito do que se pesquisa hoje em dia, incluindo escolhas metodológicas e investigações empíricas, tem como base tais hipóteses.

## 4.1 A hipótese da representação linear

Se neurônios não são uma unidade de representação tão efetiva, direções lineares no espaço de ativações podem ser a unidade fundamental de representação ([Park et al., 2024](https://arxiv.org/abs/2311.03658)).

**Hipótese da Representação Linear (HRL)**

Um conceito pode ser efetivamente representado por uma *feature* correspondente a uma direção linear $$\phi$$ no espaço de ativações $$\mathbb{R}^d$$. Linearidade implica que adicionar ou subtrair essa direção, ou um múltiplo escalar dela, das ativações de um modelo pode influenciar o comportamento final, enquanto a projeção $$\phi^\top h(x)$$ mede aproximadamente a força dessa *feature* nas ativações $$h(x)$$ para um *input* $$x$$.

Se o espaço de ativações é o $$\mathbb{R}^3$$, pense numa *feature* linear como uma seta $$w$$. Para entender a força dessa seta, podemos projetar as ativações em $$w$$. 

Sob uma versão forte da HRL, todos os conceitos são bem representados como *features* lineares. Nesse caso, as ativações de um modelo podem ser aproximadamente decompostas como uma combinação aditiva de tais *features*:

$$h(x)\approx\sum_i\alpha_i\phi_i,$$

onde $$\alpha_i\in\mathbb{R}$$ denota a força da *feature* $$\phi_i$$ dependendo do *input* $$x$$. Sob a versão fraca, somente alguns conceitos admitem tal representação linear ([Sharkey et al., 2025](https://arxiv.org/abs/2501.16496); [Smith, 2024](https://www.lesswrong.com/posts/tojtPCCRpKLSHBdpn/the-strong-feature-hypothesis-could-be-wrong)).

**Evidência empírica.** A linearidade torna a análise mecanicista bastante tratável, dado que métodos como *probes* lineares são capazes de identificar, manipular e facilmente medir *features* no espaço de ativações. Evidências empíricas suportam a versão fraca: *probes* lineares em diversos modelos e conceitos ([Belinkov, 2022](https://arxiv.org/abs/2102.12452)), *steering* de ativações ao longo de direções específicas induz comportamentos-alvo ([Turner et al., 2024](https://arxiv.org/abs/2308.10248)), e SAEs ([Bricken et al., 2023](https://transformer-circuits.pub/2023/monosemantic-features/index.html)). Também há considerável evidência de que nem todas as representações são lineares. Contraexemplos incluem interações não lineares entre *features*, representações algorítmicas baseadas em transformações não lineares e *features* distribuídas em múltiplos subespaços ([Nanda et al., 2023](https://arxiv.org/abs/2301.05217); [Engels et al., 2025](https://arxiv.org/abs/2405.14860); [Tiblias et al., 2026](https://arxiv.org/abs/2510.01025); [Csordás et al., 2024](https://arxiv.org/abs/2408.10920); [Feucht et al., 2026](https://arxiv.org/abs/2605.01148); [Wurgaft et al., 2026](https://arxiv.org/abs/2605.05115)). 


## 4.2 A hipótese de superposição
A hipótese de superposição diz que modelos codificam mais *features* do que suas representações internas têm dimensões.

**Hipótese de Superposição**

Se existem $$m$$ *features* e $$d$$ dimensões, então a hipótese de superposição afirma que $$m\gg d$$. Isso implica neurônios polissêmicos: o mesmo neurônio participa na codificação de múltiplos conceitos não relacionados. Quando $$m\gg d$$, as *features* não podem ser todas ortogonais, só quase.

**Superposição vs. HRL vs. neurônios polissêmicos.** Note que ela é compatível com a HRL: pensando novamente em $$\mathbb{R}^3$$, podem existir 4 setas (cada uma representando uma *feature* como na Figura 1) cuja soma resulta na ativação. O problema é que ao projetar cada *feature*, as outras também interferem nela. Além disso, a existência de neurônios polissêmicos é uma consequência dessa hipótese. 

<div>
<iframe src="figures/04-core-hypotheses/direcoes-de-features-em-r3.html" title="Quatro direções de features em R³, partindo da origem e apontando para os vértices de um tetraedro" loading="lazy" style="width:100%;height:720px;border:0"></iframe>
</div>

Figura 1: **Direções de features em R³.** [Abrir a figura em outra aba](figures/04-core-hypotheses/direcoes-de-features-em-r3.html){:target="_blank"}

**Evidência empírica.** Diversos trabalhos encontraram evidências de neurônios polissêmicos ([Olah et al., 2020](https://doi.org/10.23915/distill.00024.001); [Elhage et al., 2022a](https://arxiv.org/abs/2209.10652); [Bricken et al., 2023](https://transformer-circuits.pub/2023/monosemantic-features/index.html)), o que não estabelece uma prova concreta da hipótese de superposição. [Lecomte et al. (2024)](https://openreview.net/forum?id=KtGvG01cAt) identificaram neurônios polissêmicos mesmo quando o número de *features* não excede a dimensão, o que sugere um mecanismo alternativo à superposição para a existência de tais neurônios.  

## 4.3 Universalidade e Hipótese de Representação de Platão

**Hipótese de Representação de Platão.** Modelos treinados de forma independente em tarefas similares tendem a desenvolver representações internas ou algoritmos similares. Tais representações aproximam uma forma canônica da tarefa ([Huh et al., 2024](https://arxiv.org/abs/2405.07987); [Olah et al., 2020](https://doi.org/10.23915/distill.00024.001)). O nível de convergência depende do tamanho do modelo, arquitetura e dados de treinamento.

Uma distinção está no nível em que os modelos convergem: *Universalidade fraca* se refere à convergência relacionada aos algoritmos ou computações internas que os modelos implementam, ainda que eles sejam codificados de forma distinta nas representações internas. *Universalidade forte* propõe uma afirmação mais forte: as próprias representações internas convergem para uma forma canônica.

**Evidência empírica.** A versão fraca dessa hipótese pode ser ilustrada por estruturas recorrentes encontradas em diferentes modelos, tarefas e escalas, entre elas: padrões de atenção, *features* e circuitos ([Nanda et al., 2023](https://arxiv.org/abs/2301.05217); [Lan et al., 2024](https://arxiv.org/abs/2311.04131); [Olah et al., 2020](https://doi.org/10.23915/distill.00024.001); [Quirke et al., 2026](https://arxiv.org/abs/2402.02619)). Universalidade forte geralmente é demonstrada por métricas de similaridade de representações ([Kornblith et al., 2019](https://arxiv.org/abs/1905.00414); [Moschella et al., 2023](https://arxiv.org/abs/2209.15430); [Lan et al., 2025](https://arxiv.org/abs/2410.06981)).

**Consequências.** Se a versão forte for verdadeira, estudos mecanicistas específicos e seus métodos derivados podem ser transferidos entre modelos. Caso somente a versão fraca seja verdadeira, tais resultados podem se limitar a fatores como família de modelo e tarefa. Portanto, é fundamental deixar claro até que ponto a universalidade é satisfeita para verificar as afirmações, limitações e escalabilidade de uma pesquisa em IM.
