---
title: "6. Feature Extraction and Analysis"
order: 6
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

## 6.1 The Sparse Coding Problem

<!-- PDF page 32 -->

*Page 32*

sparse dictionary learning research question, with SAEs serving as a modern algorithm that uses neural network activations as the signal. Specifically, given data h, a sparse dictionary learning method finds the dictionary D and sparse codes z such that

$$h\approx Dz\ \text{and}\ \|z\|_0\ \text{is small.}\tag{2}$$

SAEs implement this with neural networks: h are model activations, D = $W_{\mathrm{out}}$ is an overcomplete dictionary to learn, and the sparse codes are z = $\sigma(W_{\mathrm{in}}h+b_{\mathrm{in}})$. Note that conventional dictionary methods usually run the algorithm to find a z for each h, which does not scale to modern language models. In contrast, SAEs use a nonlinear encoder E to predict the coefficients for different input activations.

## 6.2 Sparse Autoencoders

<!-- PDF page 32 -->

*Page 32*

SAEs (Figure 6) extract monosemantic features from polysemantic model activations. They are trained to reconstruct activations at a specific location in neural networks, such as the output of an MLP block or an entire transformer layer (i.e., the residual stream), while keeping only a few features active in any given forward pass.

**Sparse Autoencoder (Figure 6)**

A sparse autoencoder learns a component-specific encoder–decoder pair

$$E:\mathbb{R}^d\to\mathbb{R}^{d_{\mathrm{sparse}}},\qquad D:\mathbb{R}^{d_{\mathrm{sparse}}}\to\mathbb{R}^d,$$

such that activations of a particular model component at a given layer, $h_\ell$∈ $\mathbb{R}^d$ (e.g., the output of the layer-ℓ MLP block), are reconstructed as

$$\hat h_\ell=D(E(h_\ell)),$$

while encouraging the feature activations z = E($h_\ell$) to be sparse. Usually, $d_{\mathrm{sparse}}$ = ed, where e is an integer expansion factor.

**Canonical Formulation.** Given activations of a model component $h_\ell\sim H$, where $H$ is the distribution of that component’s activations over a large corpus, the canonical SAE objective is

$L_{\mathrm{SAE}}=\mathbb{E}_{h_\ell\sim H}\left[\|h_\ell-D(z)\|_2^2+\lambda\|z\|_1\right],\qquad z=E(h_\ell),$

where $\lambda>0$ controls sparsity (Cunningham et al., 2024). Canonical SAEs use $L_1$ regularisation instead of $L_0$ regularisation. This is because, for each feature, $L_0$’s derivative is almost everywhere zero and thus does not provide useful signals for promoting feature sparsity during gradient descent. Additionally, the decoder columns are typically constrained to unit norm. This is to prevent the case where the SAE learns to reduce its $L_1$ loss by generating smaller values of $z$—not exactly 0 so that many features can be active, each having a small coefficient—and enlarging the norm of each column of the decoder to compensate. In this way, the SAE output remains the same, while $L_1$ loss can be substantially reduced, without any real gain in sparsity.

<!-- PDF page 33 -->

*Page 33*

**From Monosemanticity to Concept Identification.** For each input activation, the raw SAE outputs are just a small set of vectors. Practical interpretability requires identifying the semantic concepts these vectors correspond to in natural language (so that they become human-understandable features). Empirically, SAE features selectively activate on structured token patterns that recur across input sequences, suggesting sensitivity to specific abstract semantic, functional, or lexical concepts (Marks et al., 2024b). Automated analysis pipelines (Gur-Arieh et al., 2025a; Paulo et al., 2025b) aggregate highly activating inputs to infer the concept each feature captures (see Section 12.6 for a detailed discussion

## 6.5 Challenges and Failure Modes of SAEs

<!-- PDF page 37 -->

*Page 37*

SAEs have become a standard tool for feature extraction, but they exhibit systematic failure modes that undermine their interpretability claims. It is therefore essential to understand these issues when using SAEs as mechanistic tools. This section provides a systematic discussion of them.

### 6.5.1 Dead Features

<!-- PDF page 37 -->

*Page 37*

*dead feature* is an element in the learned dictionary that never activates or activates extremely rarely across training. Dead features waste the dictionary’s capacity, and they are common. In fact, they can constitute up to 10–50% of the dictionary in a poorly tuned SAE

### 6.5.2 Feature Duplication

<!-- PDF page 37 -->

*Page 37*

Feature duplication occurs when multiple features in the dictionary encode the same or similar concepts (Templeton et al., 2024), leading to potentially redundant features.

### 6.5.5 Identifiability and Theoretical Concerns

<!-- PDF page 40 -->

*Page 40*

dictionary learning, identifiability holds under low-coherence conditions, i.e., dictionary elements are sufficiently orthogonal to one another. However, when coherence is high, ambiguity arises: multiple distinct sparse combinations of features from the same dictionary can generate the same output (Schnass & Vandergheynst, 2008). In large language model activations, high coherence is likely unavoidable because of the model’s complicated internal structure and correlations within its feature space (Li et al., 2025b). So far, identifiability remains a stubborn issue in SAEs, even though it offers a theoretical explanation for several empirical observations.

## 6.6 Multi-Layer Feature Extraction and Analysis

<!-- PDF page 41 -->

*Page 41*

Standard SAEs analyse individual layers in isolation. However, features can evolve as information propagates through the network. Transcoders (Figure 7a), cross-layer transcoders (Figure 7b), and crosscoders (Figure 9) enable multi-layer feature extraction and analysis, revealing how representations and features associated with particular model components—most commonly MLP blocks—transform across depth.

## 6.8 Case Study: Induction Heads

<!-- PDF page 47 -->

*Page 47*

Here, we examine induction heads (Olsson et al., 2022), a mechanism found in many modern language models, as a case study. We first describe their conditional-copying function and role in in-context learning, and then relate them to feature-extraction methods such as SAEs and CLTs, which reveal how this computation can be distributed across broader feature circuits

specific attention heads implementing this copying rule.

## 6.9 Comparison with Alternative Feature Extraction Methods

### 6.9.2 Principal Component Analysis

<!-- PDF page 49 -->

*Page 49*

Principal Component Analysis (PCA; Pearson, 1901; Hotelling, 1933) decomposes activations by finding an orthonormal basis of directions that maximise explained variance. Given a mean-centred activation matrix H ∈ $\mathbb{R}^{d\times n}$, where each column is an activation vector, PCA computes a low-rank approximation $H\approx U\Sigma V^\top$, where the columns of U are the principal directions ordered by explained variance. PCA is fast, stable, and scalable. However, PCA imposes constraints and inductive biases that may misalign with neural network activations. Specifically, it identifies principal directions that maximise explained variance in the activation distribution, but much of the information of interest is region- or context-dependent and cannot be captured by variance alone. Moreover, PCA constrains the principal directions to be orthogonal, but in practice the underlying features correlate or partially overlap. Recent benchmarks (Wu et al., 2025b) reflect this misalignment: PCA underperformed most baselines, including SAEs, on both steering and concept-detection evaluations. While PCA can outperform SAEs in some localisation settings (Mueller et al., 2025), it still generally lags behind simple supervised baselines.

## 6.10 Interpretability-by-Design Methods for Intrinsic Interpretability

### 6.10.3 Attention-Sparse Training

<!-- PDF page 51 -->

*Page 51*

transformers, attention patterns produced by an attention head are usually *diffuse*, i.e., every token attends to every other token. Diffuse attention patterns are difficult to interpret and audit. Previous studies have therefore explored *attention-sparse training*, which aims to sparsify attention patterns to make them more interpretable (Lei et al., 2025; Draye et al., 2026

<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
