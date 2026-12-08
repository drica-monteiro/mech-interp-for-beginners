---
title: "9. Análise das representações: direcionando o comportamento do modelo"
order: 9
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

## 9.3 Representation Engineering e Steering

As últimas seções apresentaram ferramentas para localizar e entender as representações internas de um modelo em sentido amplo. Agora veremos como é possível realizar um tipo de engenharia reversa: como o alteramos o espaço de atições diretamente com o objetivo de induzir certos comportamentos de um modelo.

*Steering de ativações* se refere a uma metodologia geral em que se adiciona um vetor específico às ativações intermediárias (em geral, o residual stream) para modificar os outputs de um modelo durante a inferência. O objetivo é encontrar vetores que sejam manipuláveis e relevantes para o comportamente, o que não requer mudança de pesos nem retreinamento (por isso é uma abordagem barata e muito difundida).

**Steering Vector (Figure 15)**

Um *steering vector* $v_{\mathrm{steer}}$ ∈ $\mathbb{R}^d$ é uma direção no espaço de ativações tal que, quando escalonada (α$v_{\mathrm{steer}}$) e somada às ativações intermediárias, conduz os outputs do modelo em direção a um comportamento alvo. Por exemplo, um steering vector pode ser o vetor de pesos aprendido por uma linear probe. Outro método bem estabelecido (Rimsky et al., 2024) é chamado de *difference-in-means*, que obtem o vetor de steering tomando a diferença média entre ativações associadas a dois comportamentos (em geral, contrastivos):

$$v_{\mathrm{steer}}=\mathbb{E}[h_\ell\mid\mathrm{preferred}]-\mathbb{E}[h_\ell\mid\mathrm{unpreferred}].$$

Durante a inferência, a intervenção é
$$\tilde h_\ell=h_\ell+\alpha v_{\mathrm{steer}},$$
sendo α o parâmetro de intensidade.

**Vetor de recusa**

Um vetor de recusa (Arditi et al., 2024) é um vetor de steering associado a tendência do modelo de recusar pedidos. Defina $h_\ell^t$∈ $\mathbb{R}^d$ como o residual stream na camada ℓ e posição de token t. Podemos construir o vetor de diff-in means abaixo:
$$r_\ell=\mathbb{E}_{x\sim\mathcal{D}_{\mathrm{refuse}}}[h_\ell^t(x)]-\mathbb{E}_{x\sim\mathcal{D}_{\mathrm{comply}}}[h_\ell^t(x)],$$

onde $\mathcal{D}_{\mathrm{refuse}}$ contém prompts que provocam a recusa e $\mathcal{D}_{\mathrm{comply}}$ contém prompts correspondentes para os quais o modelo deve obedecer.
A projeção

$$s_\ell^t=\langle h_\ell^t,r_\ell\rangle$$

mede a ativação ao longo da direção de recusa. Usando essa ativação, é possível manipular o comportamente de recusa de diferentes modelos em diferentes famílias (Arditi et al., 2024).


![Figure 15: Steering Vectors](figures/09-steering/figure-15-steering-vectors.png)

Figure 15: **Steering Vectors.** A steering vector $v_{\mathrm{steer}}$ can be constructed from the difference between the mean activations of positive and negative contrastive samples at a target layer. During inference, the vector is added to the original hidden state $h_\ell$to obtain a modified state $\tilde h_\ell$.

*Source: Barez et al. (2026), [Figure 15, p. 82](https://arxiv.org/pdf/2611.08438v2#page=82), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped from the original PDF and rendered as PNG; annotations excluded.*

**Limitações: fragilidade e opacidade**
Embora comprovadamente úteis, métodos de steering podem ser frágeis gerando resultados que não necessariamente se transferem para outras circuntâncias (outros modelos ou datasets). Além disso, uma intervenção causal de sucesso pode simultaneamente impactar outras features, interagir de forma não-linear com outras computações ou circuitos em paralelos sem corresponder a um mecanismo único e puro (Makelov et al., 2024). 