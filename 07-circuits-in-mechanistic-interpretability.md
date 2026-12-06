---
title: "7. Circuits in Mechanistic Interpretability"
order: 7
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

<!-- PDF page 53 -->

*Page 53*

Feature analysis is a useful tool for describing activation vectors, but it describes them in isolation. Many model behaviours arise from structured interactions among multiple components that operate together across layers. To explain these behaviours and their mechanisms, we need a high-level abstraction that captures critical computational patterns of these features. The circuit framework (Figure 3; introduced in Section 4.5) addresses this gap by modelling behaviour as coordinated computational graphs and making explicit how components causally interact.

## 7.1 Circuit Discovery Methods

<!-- PDF page 53 -->

*Page 53*

Circuit discovery methods aim to identify internal computational graphs responsible for specific capabilities or outputs in a neural network. Below, and in Table 8, we formalise key techniques and methods, along with their strengths and limitations.

**Activation Patching**

Given a model $f_\theta(\cdot)$ parameterised by θ and an input sequence x, *activation patching* evaluates the causal contribution of some model components S by replacing their activations with specified reference values $\tilde h_S$ and measuring the resulting change in the model output. The causal importance of S for x

<!-- PDF page 54 -->

*Page 54*

is defined as

$$s_S(x)=M\left(f_\theta(x)\right)-M\left(f_\theta\left(x^{[S\leftarrow\tilde h_S]}\right)\right),$$

where M(·) is a scalar performance metric computed from the model output, such as the logit difference for the answer token, and $x^{[S\leftarrow\tilde h_S]}$ denotes a forward pass on x in which the activations of components in S are replaced by $\tilde h_S$ while the remaining computation proceeds normally. The reference activations $\tilde h_S$ usually come from a corrupted reference run, where the input is modified to add or remove specific information. Some works have also set $\tilde h_S$ to zero or the mean model activation. The resulting change in model output quantifies the causal effect of intervening on S (Zhang & Nanda, 2024).

## 7.2 Circuit Discovery with Replacement Models

<!-- PDF page 56 -->

*Page 56*

Table 8: Trade-offs and characteristics of circuit discovery methods.

| Method | Core Idea | Strengths | Limitations |
|---|---|---|---|
| Activation Patching | Intervene on components and measure the resulting output change | Simple and intuitive; provides direct causal evidence | Requires many interventions; component-level granularity can be coarse |

## 7.5 A Unified Evaluation Framework for Mechanistic Interpretability

<!-- PDF page 58 -->

*Page 58*

A persistent challenge in mechanistic interpretability (MI) is the lack of standardised evaluation. Different interpretability methods use incompatible metrics

<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
