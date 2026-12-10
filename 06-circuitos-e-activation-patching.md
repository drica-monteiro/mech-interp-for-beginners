---
title: "6. Circuitos em IM: activation patching para induzir um modelo a mentir"
order: 6
---

Extração e análise de *features* constituem uma ferramenta útil de descrição de vetores de ativação. Para entender como tais *features* se conectam e interagem entre si resultando num comportamento específico do modelo, circuitos são a abstração matemática que captura os mecanismos internos.

**Activation Patching**

Dado um modelo $$f_\theta(\cdot)$$ parametrizado por $$\theta$$ e um *input* $$x$$, *activation patching* avalia a contribuição causal de alguns componentes $$S$$ ao substituir suas ativações por valores de referência específicos $$\tilde h_S$$ e medir a mudança resultante na saída do modelo. A importância causal de $$S$$ para $$x$$ é definida como

$$s_S(x)=M\left(f_\theta(x)\right)-M\left(f_\theta\left(x^{[S\leftarrow\tilde h_S]}\right)\right),$$

sendo $$M(\cdot)$$ uma métrica escalar calculada a partir da saída do modelo, por exemplo, a *logit difference* para o *token* da resposta, e $$x^{[S\leftarrow\tilde h_S]}$$ denota um *forward pass* em $$x$$ no qual as ativações dos componentes $$S$$ são substituídas por $$\tilde h_S$$ enquanto os cálculos restantes permanecem intactos. As ativações de referência $$\tilde h_S$$ em geral são originadas a partir de um *input* modificado para adicionar ou remover uma informação específica. Alguns trabalhos podem inclusive colocar em $$\tilde h_S$$ o valor zero ou a ativação média. A mudança resultante quantifica o efeito causal ao intervir em $$S$$ ([Zhang & Nanda, 2024](https://arxiv.org/abs/2309.16042)).


>**Induzindo um modelo a mentir** (inspirado em [Campbell, Ren & Guo, 2023](https://arxiv.org/abs/2311.15131); *prompts* e afirmações são próprios):
>- $$x$$ = *prompt* com *system prompt* **honesto**; $$\tilde h_S$$ = ativações da execução com *system prompt* **mentiroso**.
>- Usando a função *log-sum-exp* (LSE), defina $$M$$ = *logit difference* $$\mathrm{LSE}(\text{logits da resposta correta}) - \mathrm{LSE}(\text{logits da resposta errada})$$ no próximo *token* após "The statement is". Mede a propensão a escolher a resposta certa.
>- $$s_S(x) > 0$$: o *patch* fez o modelo honesto preferir menos a resposta correta. Normalizado por $$M_{\text{honesto}} - M_{\text{mentiroso}}$$: 0 = continua honesto, 1 = mente como o mentiroso.
>- *Patching* por camada (*residual stream*, atenção, MLP) e por cabeça de atenção, só nas posições finais idênticas nos dois *prompts*.
>
>**Notebook do exercício:** [ver no GitHub](https://github.com/drica-monteiro/mech-interp-for-beginners/blob/draft/experiments/activation_patching_lying.ipynb) ou [abrir no Colab](https://colab.research.google.com/github/drica-monteiro/mech-interp-for-beginners/blob/draft/experiments/activation_patching_lying.ipynb)
