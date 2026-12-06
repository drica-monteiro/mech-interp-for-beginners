---
title: "4. Foundational Concepts for Mechanistic Interpretability"
order: 4
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

## 4.1 Behavioural vs. Mechanistic Understanding

<!-- PDF page 21 -->

*Page 21*

**Behavioural Interpretability**

Behavioural interpretability studies a model $f_\theta:\mathcal{X}\to\mathcal{Y}$ through input–output pairs (x, $f_\theta(x)$) for $x\in\mathcal{D}\subseteq\mathcal{X}$, where D is a finite test set. Behavioural interpretability treats the model as a black box.

**Mechanistic Interpretability**

Mechanistic interpretability studies a model $f_\theta:\mathcal{X}\to\mathcal{Y}$ by examining its internal computations, including model activations and parameters θ that produce them, at different levels of granularity in relation to its behaviour. In short, mechanistic interpretability characterises how a model’s behaviour or output is computed.

## 4.2 Neuron Polysemanticity in Model Representations

<!-- PDF page 21 -->

*Page 21*

Notably, concepts do not necessarily correspond to categories humans can readily name or understand; neural networks may represent them in ways humans lack the vocabulary to describe

<!-- PDF page 22 -->

*Page 22*

For a single neuron $n_\ell$ in layer ℓ, consider its activation at token position t for some input prompt x, denoted by $n_\ell^t(x)$. We can straightforwardly interpret a neuron if it responds to a single concept. For example, if $n_\ell^t(x)$ is large and positive whenever position t corresponds to the word “blue”, remains close to zero otherwise, and can causally shift the model’s outputs towards or away from blue-related concepts when manipulated, we can conclude that the neuron corresponds to the concept of blue.

## 4.3 Features as Representational Units

<!-- PDF page 22 -->

*Page 22*

has increasingly shifted towards alternative units of analysis. For example, it has been found that models sometimes encode human-interpretable concepts as linear directions or low-dimensional manifolds in the activation space (Arditi et al., 2024; Wurgaft et al., 2026). We thus use the term *feature* broadly to encompass any model representation corresponding to a human-interpretable concept. Such distributed representations motivate analysing the activation space as a whole, rather than individual neurons in isolation

<!-- PDF page 23 -->

*Page 23*

At this stage, we remain agnostic about the precise mathematical form features take and how the model encodes them. Instead, we treat existing methods for identifying and manipulating features as operational approximations shaped by their methodological assumptions and constraints

practice, many such approaches operationalise features as approximately linear or linearised components of internal representations

important caveat is that, for a given concept, an identified manipulable geometric structure—that is, a candidate feature—may be only one of many possible internal representations associated with that concept. For example, a language model may encode the concept of “refusal” in a complex manner across multiple layers and components. Successfully identifying a linear direction in the residual stream that can steer the model towards or away from refusal (Arditi et al., 2024) does not imply that this direction uniquely or exhaustively captures how refusal is represented. Other causally relevant structures (e.g., low-dimensional manifolds) for refusal may also exist but remain unidentified.

## 4.4 Transformer Computation

<!-- PDF page 23 -->

*Page 23*

**Residual Stream and Computational Components**

Let

$$h_\ell^{1:T}(x)\in\mathbb{R}^{d\times T}$$

denote the sequence of residual-stream activations at layer ℓ for an input sequence x, where T is the sequence length and d is the model hidden size. The residual stream serves as the shared communication channel through which transformer components exchange information. Below, in this box, we let $h_\ell(x)$ := $h_\ell^{1:T}(x)$ to simplify the notation.

<!-- PDF page 24 -->

*Page 24*

For a standard transformer layer ℓ, consisting of a multi-head attention module $\operatorname{Attn}_\ell(\cdot)$ and a multi-layer perceptron $\operatorname{MLP}_\ell(\cdot)$, we have

$$h_\ell^{\prime}(x)=h_{\ell-1}(x)+\operatorname{Attn}_\ell(h_{\ell-1}(x)),$$

$$h_\ell(x)=h_\ell^{\prime}(x)+\operatorname{MLP}_\ell(h_\ell^{\prime}(x))=h_{\ell-1}(x)+\operatorname{Attn}_\ell(h_{\ell-1}(x))+\operatorname{MLP}_\ell(h_\ell^{\prime}(x)).$$

Unrolling the recursion gives

$$h_\ell(x)=h_0(x)+\sum_{k=1}^{\ell}\left(\operatorname{Attn}_k(h_{k-1}(x))+\operatorname{MLP}_k(h_k^{\prime}(x))\right),$$

where $h_0(x)$ denotes the input embedding representation. The equation shows that the residual stream at layer ℓ equals the input embeddings plus the accumulated outputs of all computational components that have written to the residual stream up to that point. This perspective is central to mechanistic interpretability, as it lets us decompose model computation into additive contributions from individual components (Elhage et al., 2021).

For simplicity, we omit layer-normalisation operations from the notation. Following Elhage et al. (2021), most of the layer-normalisation transformation can be absorbed into adjacent linear components

**Attention Module**

A multi-head attention module consists of $N_H$ attention heads operating in parallel. Consider the residual-stream activations $h_\ell^{1:T}(x)$ ∈ $\mathbb{R}^{d\times T}$ and let h := $h_\ell^{1:T}(x)$ for notational simplicity. For each head r ∈{1, . . . , $N_H$}, the residual stream is first projected into query, key, and value representations:

$$Q^r=W_Q^rh,\qquad K^r=W_K^rh,\qquad V^r=W_V^rh,$$

where $W_Q^r, W_K^r, W_V^r$ ∈ $\mathbb{R}^{d_{\mathrm{head}}\times d}$ and $d_{\mathrm{head}}$ denotes the dimensionality of each attention head. The *attention pattern* of head r is then computed as

$$A^r=\operatorname{softmax}\left(\frac{(Q^r)^\top K^r}{\sqrt{d_{\mathrm{head}}}}\right)\in\mathbb{R}^{T\times T},$$

where the softmax is applied row-wise. Thus, $A^r_{t,t^{\prime}}$ denotes the attention weight assigned by the query at position t to the key at position t′. The head then writes an update to the residual stream:

$$\Delta h^r=W_O^rV^r(A^r)^\top,$$

where $W_O^r$ ∈ $\mathbb{R}^{d\times d_{\mathrm{head}}}$. The output of the full multi-head attention module is the sum of the contributions from all heads:

$$\operatorname{Attn}(h)=\sum_{r=1}^{N_H}\Delta h^r.$$

<!-- PDF page 25 -->

*Page 25*

**MLP Block**

An MLP block applies a position-wise nonlinear transformation to each position of the residual stream. In the canonical transformer architecture (Vaswani et al., 2017), this transformation takes the form

$$\Delta h_{\mathrm{MLP}}=W_2\,\sigma(W_1h+b_1)+b_2,$$

where $W_1$ ∈ $\mathbb{R}^{d_{\mathrm{mlp}}\times d}$, $W_2$ ∈ $\mathbb{R}^{d\times d_{\mathrm{mlp}}}$, and σ(·) denotes a nonlinear activation function, for which the original transformer uses ReLU (Nair & Hinton, 2010). The same transformation is applied independently at each position in the sequence. MLP blocks primarily transform and generate internal features, writing new directions into the residual stream.

Notably, $W_1$ typically projects the activations into a much higher-dimensional space ($d_{\mathrm{mlp}}$ ≫d), which has recently been found to yield more interpretable representations natively in the model (Nikankin et al., 2025; Arora et al., 2026).

## 4.5 Circuits as Descriptions of Internal Mechanisms

<!-- PDF page 25 -->

*Page 25*

Sections 4.2–4.3 introduce neurons and features as representational units for describing what is represented in model activations, and Section 4.4 introduces the computations that transform and route activations through the model. We use the term *mechanism* to refer to the organisation of model activations, their representational units, or the transformations applied to them that together produce a particular model behaviour. A central topic in mechanistic interpretability is identifying and understanding such mechanisms in neural networks

<!-- PDF page 26 -->

*Page 26*

study of circuits has developed along two complementary lines. The first line of work referred to as *capability circuit discovery* by Wu & Barez (2026), aims to identify minimal sets of architectural components, such as attention heads or MLP layers, that are sufficient to reproduce a given *behaviour* or *capability* of the model, such as indirect object identification (Wang et al., 2023), numerical comparison (Hanna et al., 2023), and in-context learning (Kharlapenko et al., 2025

more

leverage

<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
