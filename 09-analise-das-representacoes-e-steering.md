---
title: "9. Análise das representações: direcionando o comportamento do modelo"
order: 9
---

## 9.3 Representation Engineering e Steering

Os últimos capítulos apresentaram ferramentas para localizar e entender as representações internas de um modelo a partir de um comportamento observado. Agora veremos como é possível realizar o caminho inverso: como alteramos o espaço de ativações diretamente com o objetivo de induzir comportamentos específicos.

*Steering de ativações* se refere a uma metodologia geral em que se adiciona um vetor específico às ativações intermediárias (em geral, o *residual stream*) para modificar os *outputs* de um modelo durante a inferência. O objetivo é encontrar vetores que sejam manipuláveis e relevantes para o comportamento, o que não requer mudança de pesos nem retreinamento (por isso é uma abordagem barata e muito difundida).

**Steering Vector (Figura 6)**

Um *steering vector* $$v_{\mathrm{steer}}\in\mathbb{R}^d$$ é uma direção no espaço de ativações tal que, quando multiplicada por um escalar ($$\alpha v_{\mathrm{steer}}$$) e somada às ativações intermediárias, conduz os *outputs* do modelo em direção a um comportamento-alvo. Por exemplo, um *steering vector* pode ser o vetor de pesos aprendido por uma *probe* linear. Outro método bem estabelecido ([Rimsky et al., 2024](https://aclanthology.org/2024.acl-long.828/)) é chamado de *difference-in-means*, que obtém o *steering vector* tomando a diferença entre as médias das ativações associadas a dois comportamentos (em geral, contrastivos):

$$v_{\mathrm{steer}}=\mathbb{E}[h_\ell\mid\mathrm{preferred}]-\mathbb{E}[h_\ell\mid\mathrm{unpreferred}].$$

Durante a inferência, a intervenção é

$$\tilde h_\ell=h_\ell+\alpha v_{\mathrm{steer}},$$

sendo $$\alpha$$ o parâmetro de intensidade.

![Figura 6: Steering Vectors](figures/09-steering/figure-15-steering-vectors.png)

Figura 6: **Steering Vectors.** Um *steering vector* $$v_{\mathrm{steer}}$$ é construído a partir da diferença entre as médias e somado ao estado original $$h_\ell$$ para obter o modificado $$\tilde h_\ell$$ durante a inferência.

*Fonte: Barez et al. (2026), [Figure 15, p. 82](https://arxiv.org/pdf/2611.08438v2#page=82), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Recortada do PDF original e convertida em PNG, sem as anotações do PDF. Legenda traduzida e adaptada.*

**Vetor de recusa**

Um vetor de recusa ([Arditi et al., 2024](https://arxiv.org/abs/2406.11717)) é um *steering vector* associado à tendência do modelo de recusar pedidos. Defina $$h_\ell^t\in\mathbb{R}^d$$ como o *residual stream* na camada $$\ell$$ e posição de *token* $$t$$. Podemos construir o vetor de *difference-in-means* abaixo:

$$r_\ell=\mathbb{E}_{x\sim\mathcal{D}_{\mathrm{refuse}}}[h_\ell^t(x)]-\mathbb{E}_{x\sim\mathcal{D}_{\mathrm{comply}}}[h_\ell^t(x)],$$

onde $$\mathcal{D}_{\mathrm{refuse}}$$ contém *prompts* que provocam a recusa e $$\mathcal{D}_{\mathrm{comply}}$$ contém *prompts* correspondentes para os quais o modelo deve obedecer.

A projeção

$$s_\ell^t=\langle h_\ell^t,r_\ell\rangle$$

mede a ativação ao longo da direção de recusa. Usando a direção $$r_\ell$$, é possível manipular o comportamento de recusa de diferentes modelos em diferentes famílias ([Arditi et al., 2024](https://arxiv.org/abs/2406.11717)).


**Limitações: fragilidade e opacidade**

Embora comprovadamente úteis, métodos de *steering* podem ser frágeis, gerando resultados que não necessariamente se transferem para outras circunstâncias (outros modelos ou *datasets*). Além disso, uma intervenção causal de sucesso pode simultaneamente impactar outras *features*, interagir de forma não linear com outras computações ou circuitos em paralelo sem corresponder a um mecanismo único e puro ([Makelov et al., 2024](https://arxiv.org/abs/2311.17030)). 

