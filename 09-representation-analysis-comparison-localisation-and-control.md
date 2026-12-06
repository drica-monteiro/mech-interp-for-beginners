---
title: "9. Representation Analysis: Comparison, Localisation, and Control"
order: 9
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

## 9.3 Representation Engineering and Steering

<!-- PDF page 80 -->

*Page 80*

representation engineering alters activation-space representations directly,

*Activation steering* generally refers to methods that target intermediate activations (usually the residual stream) by adding certain vectors that shift model outputs during inference. This differs from localisation methods, which determine where information or behaviour is represented, as steering techniques aim to identify a specific, manipulable vector that *changes* model behaviour. Because they require no weight updates or retraining, these interventions are lightweight approaches for controlling behaviour.

**Steering Vector (Figure 15)**

A *steering vector* $v_{\mathrm{steer}}$ ∈ $\mathbb{R}^d$ is an activation-space direction which, when scaled (α$v_{\mathrm{steer}}$) and added to an intermediate activation, shifts model outputs towards a targeted behaviour. For instance, one steering direction can use the weight vector of a trained linear probe. Another popular method is *difference-in-means*, which obtains the steering vector by taking the difference between activations associated with two behaviours (Rimsky et al., 2024):

$$v_{\mathrm{steer}}=\mathbb{E}[h_\ell\mid\mathrm{preferred}]-\mathbb{E}[h_\ell\mid\mathrm{unpreferred}].$$

<!-- PDF page 81 -->

*Page 81*

During inference, the intervention takes the form

$$\tilde h_\ell=h_\ell+\alpha v_{\mathrm{steer}},$$

where α controls the intervention strength.

**Refusal Vector**

A *refusal vector* (Arditi et al., 2024) is a steering direction associated with a model’s tendency to refuse requests. Define $h_\ell^t$∈ $\mathbb{R}^d$ as the residual stream at layer ℓ and token position t. A simple contrastive construction is

$$r_\ell=\mathbb{E}_{x\sim\mathcal{D}_{\mathrm{refuse}}}[h_\ell^t(x)]-\mathbb{E}_{x\sim\mathcal{D}_{\mathrm{comply}}}[h_\ell^t(x)],$$

where $\mathcal{D}_{\mathrm{refuse}}$ contains prompts eliciting refusal behaviour and $\mathcal{D}_{\mathrm{comply}}$ contains matched prompts for which the model should comply.

The projection

$$s_\ell^t=\langle h_\ell^t,r_\ell\rangle$$

measures the activation along the refusal direction. When intervening on this direction, one can test if and how refusal behaviour is causally influenced by it. Previous experimental work shows that these interventions can strongly modulate refusal behaviour; however, the construction and interpretation of refusal directions can vary across models and experimental settings (Arditi et al., 2024).

**Steering as a Causal Test for Feature Interpretability.** Activation steering can causally evaluate representations previously labelled by feature-extraction methods (such as CLTs or SAEs). For instance, a feature may be hypothesised to represent a particular concept. Supporting evidence can be obtained by steering along the identified feature direction and evaluating the resulting change in behaviour.

<!-- PDF page 82 -->

*Page 82*

[Figure 15 — see the original survey, p. 82](https://arxiv.org/pdf/2611.08438v2#page=82)

Figure 15: **Steering Vectors.** A steering vector $v_{\mathrm{steer}}$ can be constructed from the difference between the mean activations of positive and negative contrastive samples at a target layer. During inference, the vector is added to the original hidden state $h_\ell$to obtain a modified state $\tilde h_\ell$.

**Limitations: Brittleness and Mechanistic Opacity**

While steering methods effectively control behaviours and support causal testing, they have limitations. Notably, they can be brittle, as a direction identified for one distribution, model, or task may not generalise reliably. Another limitation is that successful behavioural steering does not, by itself, establish mechanistic transparency, because an intervention may simultaneously impact multiple features, interact nonlinearly with existing computations, or exploit unintended pathways that produce the desired behaviour without corresponding to a clean mechanism (Makelov et al., 2024). Thus, steering should generally be interpreted as evidence for causal influence, but it should not, by itself, be taken as a mechanistic explanation of the behaviour.

and representation engineering analyses how representation manipulation controls behaviour. Steering has two important roles: as a control technique and as a way to causally test how representations affect behaviour (while noting that successful localisation or steering does not, by itself, provide a complete explanation for the mechanism underlying that behaviour

<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
