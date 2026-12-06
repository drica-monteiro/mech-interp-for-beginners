---
title: "8. Understanding Intermediate Representations"
order: 8
---

> **Source material — draft, not original lecture notes.** Selected excerpts from Fazl Barez, Tung-Yu Wu, Hunar Batra, Gabriele Dominici, Florent Draye, Yanai Elazar, Damiano Fornasiere, Antía García, Abir Harrasse, Riley Harris, Sara Hooker, Michael Lan, Belinda Z. Li, Aaron Maiwald, Narmeen Fatimah Oozeer, Naomi Saphra, Or David Shafran, Adi Simhi, Robert Trager, Shriyash Kaustubh Upadhyay, Ziyu Yao, Yu Zhao, Shay B. Cohen, Mor Geva, Yoshua Bengio, Stella Biderman and Hassan Sajjad (2026), *[Understanding AI from the Inside: The State of Mechanistic Interpretability for AI Safety](https://arxiv.org/abs/2611.08438v2)*, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Excerpts selected from the annotated PDF, transcribed and reformatted as Markdown; omissions and possible extraction errors remain. The course author's original contributions are separately licensed under CC BY-SA 4.0. No endorsement is implied.

## 8.1 Logit Lens: Tracing Predictions Through Depth

<!-- PDF page 67 -->

*Page 67*

**Logit Lens (Figure 10)**

Logit lens (nostalgebraist, 2020) applies the model’s unembedding matrix to activations at intermediate layers, revealing what the model *would predict* if computation stopped at that layer. For a hidden activation $h_\ell$ at layer ℓ, logit lens computes:

$$\mathrm{logits}_\ell=W_Uh_\ell,$$

where $W_U$ represents the model’s unembedding matrix. Applying it across layers reveals the prediction trajectory, showing when and where the model commits to specific outputs (nostalgebraist, 2020).

## 8.2 Tuned Lens: Learning Per-Layer Transforms

<!-- PDF page 68 -->

*Page 68*

**Tuned Lens**

Tuned lens (Belrose et al., 2025) addresses logit lens’ concern of representational mismatch by learning per-layer affine transformations that map intermediate activations to the output layer’s activation space: 

$$\mathrm{logits}_\ell^{\mathrm{TL}}=W_U(W_\ell h_\ell+b_\ell),$$

where $W_\ell$ and $b_\ell$ are learned affine transformations for layer ℓ. These transforms are trained to minimise the divergence between the tuned lens’ predicted distribution $p_\ell^{\mathrm{TL}}=\operatorname{softmax}(\mathrm{logits}_\ell^{\mathrm{TL}})$ and the model output distribution $p_{\mathrm{final}}$ via:

$$\min_{W_\ell,b_\ell}\mathbb{E}_{x\sim\mathcal{D}}\left[\mathrm{KL}(p_{\mathrm{final}}(x)\|p_\ell^{\mathrm{TL}}(x))\right].$$

## 8.3 Jacobian Lens: Decoding Computational Dispositions

<!-- PDF page 68 -->

*Page 68*

**Jacobian Lens**

Jacobian lens (J-lens; Gurnee et al., 2026) adopts a decoding paradigm distinct from logit lens and tuned lens. It uses the Jacobian to characterise how an intermediate representation influences certain model outputs.

Let $h_\ell^t$ denote the residual stream at layer ℓ and position t. A perturbation to $h_\ell^t$ propagates to the final-layer residual stream at every position t′ ≥t; to first order, this influence is captured by the Jacobian 

$$\frac{\partial h_{\mathrm{final}}^{t^{\prime}}}{\partial h_\ell^t}.$$

The lens matrix is defined as the expectation of this Jacobian over prompts and positions:

$$J_\ell=\mathbb{E}_{\mathrm{prompt},\,t,\,t^{\prime}\geq t}\left[\frac{\partial h_{\mathrm{final}}^{t^{\prime}}}{\partial h_\ell^t}\right].$$

<!-- PDF page 69 -->

*Page 69*

J-lens then decodes intermediate representations by

$$p_\ell^{\mathrm{JL}}=\operatorname{softmax}\left(W_U\operatorname{norm}(J_\ell h_\ell)\right).$$

Gurnee et al. (2026) further defined layer-specific concept (token) representations using the rows of $W_UJ_\ell$, called *J-lens vectors*. The inner product between a J-lens vector and $h_\ell$ measures how strongly the current activation will promote the corresponding token in model outputs.

## 8.6 Probing Classifiers: Capabilities, Critiques, and Causal Limitations

<!-- PDF page 72 -->

*Page 72*

Probing classifiers (Figure 13) are among the most widely used tools for analysing neural network representations. A probe is a classifier trained to predict a property of the input, such as part of speech, sentiment, or entity type, from model activations. High probe accuracy means that the property is decodable from the activations. However, information decodability is a relatively coarse-grained, correlational interpretability claim compared with causal claims about information in model computation. This section reviews probing methodology, its major critiques, and its appropriate role in interpretability research.

As a side note, discovered probe directions can also be used as supervised feature extractors. We discuss this perspective in Section 6.9.4, including comparisons with SAEs, and in Section 9.3, where we discuss their use as steering vectors.

### 8.6.1 Standard Probing Methodology

<!-- PDF page 72 -->

*Page 72*

**Probing Classifier (Figure 13)**

A *probing classifier* is a supervised model trained to predict a target property y from neural network activations $h_\ell$ at layer ℓ. A *linear probe* follows the form:

$$\hat y=g(W_{\mathrm{probe}}h_\ell+b_{\mathrm{probe}}),$$

where $W_{\mathrm{probe}}$ and $b_{\mathrm{probe}}$ are learned parameters. g, typically an identity function for regression and softmax for classification, maps the probe’s raw output to the prediction space. The probe is trained by minimising prediction error on labelled examples ($h_\ell^{(i)}, y^{(i)}$). The linear probe tests whether the target property is linearly accessible from the representation. *MLP probes* introduce one or more nonlinear hidden layers instead of $W_{\mathrm{probe}}$ to test whether the property can be retrieved through more expressive nonlinear mappings.

Probing provides evidence about whether activations contain information about a property. High probe accuracy indicates the information is present; low accuracy suggests it is absent or the probe is not expressive enough. Note that probing alone does not show whether the model actually depends on that information in its decision-making process. A representation can encode information that downstream computation never accesses, such as “leftover” information from earlier processing.

**The Probe Causality Problem**

High probe accuracy does not imply causal relevance (Belinkov, 2022; Hewitt & Liang, 2019). The probe can work by detecting features spuriously correlated with the target property (e.g., word frequency correlates with part of speech) rather than detecting the target property itself. Furthermore, subsequent layers may never use the decoded property to influence the model output. Finally, a

<!-- PDF page 73 -->

*Page 73*

sufficiently expressive probe can achieve high accuracy by exploiting noise even when the representations contain no such information.

summary, using probing alone generally does not provide actionable mechanistic understanding and therefore does not, under our definition, constitute mechanistic interpretability research. However, subsequent work has proposed refined probing paradigms that explicitly incorporate causal considerations into probe design and evaluation, enabling more actionable mechanistic understanding (Elazar et al., 2021); see Section 8.6.4 for details. Recent interpretability studies have similarly used causal interventions to validate probe-discovered concept directions, building a more complete mechanistic explanation (Marks & Tegmark, 2024; Li et al., 2023).

### 8.6.3 Concerns of Probe Complexity

<!-- PDF page 74 -->

*Page 74*

**The Complexity–Interpretability Trade-off**

**Observation.** In general, more complex probes achieve higher accuracy but provide less interpretable deliverables.

**Interpretation problem.** Does high accuracy with a complex probe indicate (a) the property is encoded but in a complex, nonlinear form, or (b) the probe itself is computing the property from spurious features? If (b), the probe at most demonstrates that the property is *computable from* the representation, not that it is *encoded in* the representation in any meaningful sense. A worse case in (b) is that a highly nonlinear probe may learn to construct the property of interest from random noise rather than any features (Sutter et al., 2025). In this case, the computable illusion likely stems from limited test-set size.

**Minimum Description Length Probes.** To address this, Voita & Titov (2020) proposed evaluating probes via the minimum description length (MDL) principle: prefer probes that achieve good accuracy with minimal complexity. The proposed MDL-based evaluation offers an information-theoretic measure of how efficiently a probe can extract a target property from model representations, accounting for both probe accuracy and complexity. A property is considered “more encoded” if it can be extracted with a simpler probe. This paradigm shifts the question from “can we extract it?” to “how easily can we extract it?”

**Practical Guidance.** Users should prefer simple probes when possible, compare against probes trained on random representations to establish baselines, and consider MDL-based evaluation to analyse the trade-off between accuracy and model complexity. If linear probes fail but MLP probes succeed, cautiously validate the result and interpretability claim.

### 8.6.4 Amnesic Probing and Causal Probing

<!-- PDF page 75 -->

*Page 75*

**Amnesic Probing**

Given a model activation h and a probe trained to predict a property P, *amnesic probing* tests whether information about P is causally relevant to downstream model behaviour by removing information about P from the representation and evaluating the effects on model outputs. Assume P is a binary property (e.g., positive vs. negative sentiment) and that w := $W_{\mathrm{probe}}^\top$ ∈ $\mathbb{R}^d$ denotes the probe’s direction. Amnesic probing projects h onto the subspace orthogonal to a probe direction w (i.e., the null space of the probe):

$$\tilde h=h-\frac{h^\top w}{\|w\|^2}w.$$

Amnesic probing then measures the change in model performance on downstream tasks with the modified representation $\tilde h$. A substantial degradation indicates that the removed information causally contributes to the evaluated behaviour. Notably, unchanged performance does not establish that the information is unused since redundant representations or alternative computational pathways may preserve the behaviour.

**Causal Probing via Activation Patching.** Activation patching tests the causality of a component’s representations by swapping them between inputs that differ in the target property. This technique has also been used to test the causality of probes (Huang et al., 2024; Arora et al., 2024). Suppose $x_1$ and $x_2$ are two inputs, where $x_1$ has the target property P and $x_2$ does not. $W_{\mathrm{probe}}$ is the fitted probing matrix whose rows span a probing subspace (or a direction if the matrix has only one row, such as that of a binary classification probe) where P resides. After choosing the intervention location (e.g., the last-token residual stream at a middle layer), the method first feeds $x_1$ to the model and extracts the component of the representation in the probing subspace. Then, it feeds $x_2$ to the model while patching the corresponding component of the model representation with the previously acquired one. If the model output for $x_2$ shifts towards P, the patched subspace representation contains information about P that the model uses.

Compared with amnesic probing, which tests the effect of removing information about P, activation patching examines whether the probe-identified information is sufficient to implement the target behaviour. However, this requires specifying what representation (i.e., which layer, component, and token position) to probe and patch, which may confound the analysis.

### 8.6.6 When Is Probing Appropriate?

<!-- PDF page 76 -->

*Page 76*

Given the preceding discussion, Table 11 summarises appropriate uses of probing. We argue that probing is most productive when treated as a tool for *hypothesis generation*, that is, using probes to identify candidate properties that may be encoded in a representation and potentially causally relevant. Users then test these hypotheses using causal methods, such as activation steering or patching. In this sense, probing serves as an efficient first step in mechanistic investigation rather than as a decisive explanation

### 8.6.7 Methodological Standards in Probing Research

<!-- PDF page 76 -->

*Page 76*

So far we have reviewed several strengths and limitations of probes. Based on them, we summarise several methodological standards for the design and interpretation of probing studies: (1) Report control-task baselines to distinguish genuine decodability from spurious exploitation; (2) Use minimally expressive probes unless additional complexity is justified; (3) Test causal relevance by methods like amnesic probing or activation patching; (4) Analyse layer-wise trends besides the peak accuracy; (5) Distinguish encoding from causality and acknowledge that successful probing shows information presence rather than causal use; (6) Report the stability of findings by evaluating across seeds and data splits. In sum, we believe these standards help ensure responsible, effective use of probing in interpretability research and downstream applications.

<!-- PDF page 77 -->

*Page 77*

*Why this works despite the causality critiques*: In this use case, the goal is *detection* (information presence), not mechanistic understanding. A safety filter’s primary goal is to detect encoded deceptive intent and flag potential danger, not to discover its internal mechanism. In summary, this use case shows that probing remains valuable for auditing or detection even though it cannot support causal claims.

<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
