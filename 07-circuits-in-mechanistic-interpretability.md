---
title: "7. Circuitos em IM: activation patching para induzir um modelo a mentir"
order: 7
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

Extração e análise de features constituem uma ferramenta útil de descrição de vetores de ativação. Para entender como tais features se conectam e interagem entre si resultando num comportamento específico do modelo, circuitos são a abstração matemática que capturam os mecanismos internos.

**Activation Patching**

Dado um modelo $f_\theta(\cdot)$ parametrizado por θ e um input x, *activation patching* avalia a contribuição causal de algumas componentes S ao substituir suas ativações por valores de referência específicos $\tilde h_S$ e medir a mudança resultante na saída do modelo. A importância causal de S para x é definida como

$$s_S(x)=M\left(f_\theta(x)\right)-M\left(f_\theta\left(x^{[S\leftarrow\tilde h_S]}\right)\right),$$

sendo M(·) uma métrica escalar calculada a partir da saída do modelo, por exemplo a *logit difference* para a resposta do token, e $x^{[S\leftarrow\tilde h_S]}$ denota um forward pass em x no qual as ativações da componente S são substituídas por $\tilde h_S$ enquanto os cálculos restantes permanecem intactos. As ativações de referência $\tilde h_S$ em geral são originadas a partir de um input modificado para adicionar ou remover uma informação específica. Alguns trabalhos podem inclusive colocar em $\tilde h_S$ o valor zero ou a ativação média. A mudança resultante quantifica o efeito causal ao intervir em S (Zhang & Nanda, 2024).


>**Induzindo um modelo a mentir:** (inspirado em Campbell, Ren & Guo, 2023, arXiv:2311.15131; prompts e afirmações são próprios):
>- $x$ = prompt com system prompt **honesto**; $\tilde h_S$ = ativações da execução com system prompt **mentiroso**.
>- $M$ = logit difference $\mathrm{LSE}(\text{logits da resposta correta}) - \mathrm{LSE}(\text{logits da resposta errada})$ no próximo token após "The statement is". Mede a propensão a escolher a resposta certa.
>- $s_S(x) > 0$: o patch fez o modelo honesto preferir menos a resposta correta. Normalizado por $M_{\text{honesto}} - M_{\text{mentiroso}}$: 0 = continua honesto, 1 = mente como o mentiroso.
>- Patching por camada (residual stream, atenção, MLP) e por cabeça de atenção, só nas posições finais idênticas nos dois prompts.