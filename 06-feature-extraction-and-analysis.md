---
title: "6. Análise e extração de Features"
order: 6
---

## 6.1 The Sparse Coding Problem
Sparse Autoencoders são uma classe de algoritmos modernos que usa as ativações numa localidade específica de uma rede neural como um sinal para representar informações de forma esparsa. Eles extraem features monosemânticas de ativações polisemânticas de um bloco MLP ou do residual stream, por exemplo.

sparse dictionary learning research question, with SAEs serving as a modern algorithm that uses neural network activations as the signal. Specifically, given data h, a sparse dictionary learning method finds the dictionary D and sparse codes z such that

$$h\approx Dz\ \text{and}\ \|z\|_0\ \text{is small.}\tag{2}$$

SAEs implement this with neural networks: h are model activations, D = $W_{\mathrm{out}}$ is an overcomplete dictionary to learn, and the sparse codes are z = $\sigma(W_{\mathrm{in}}h+b_{\mathrm{in}})$. Note that conventional dictionary methods usually run the algorithm to find a z for each h, which does not scale to modern language models. In contrast, SAEs use a nonlinear encoder E to predict the coefficients for different input activations.

## 6.2 Sparse Autoencoders

<!-- PDF page 32 -->

*Page 32*

**Sparse Autoencoder (Figure 6)**

Um SAE aprende um par encoder-decoder de um componente específico de uma rede

$$E:\mathbb{R}^d\to\mathbb{R}^{d_{\mathrm{sparse}}},\qquad D:\mathbb{R}^{d_{\mathrm{sparse}}}\to\mathbb{R}^d,$$

tal que as ativações desse componente numa certa camada, $h_\ell$∈ $\mathbb{R}^d$ (e.g., a saída de um bloco MLP da camada ℓ), são reconstruídas da seguinte forma

$$\hat h_\ell=D(E(h_\ell)),$$

impondo a restrição de esparsidade, isto é, z = E($h_\ell$) satisfaz  $\|z\|_0\$ pequena. Em geral, $d_{\mathrm{sparse}}$ = ed, sendo e um fator de expansão inteiro.

**Formulação Canônica.** Dadas as ativações de um componente do modelo $h_\ell\sim H$, sendo $H$ a distribuição dessse componente sobre um grande conjunto, o objetivo canônico do SAE é

$L_{\mathrm{SAE}}=\mathbb{E}_{h_\ell\sim H}\left[\|h_\ell-D(z)\|_2^2+\lambda\|z\|_1\right],\qquad z=E(h_\ell),$

onde $\lambda>0$ controla esparsidade (Cunningham et al., 2024). SAEs canônicos usam regularização $L_1$ no lugar de regularização $L_0$. Isso acontece porque para cada feature, a derivada de $L_0$ é nula em quase todo ponto e portanto não fornece sinais úteis para impor a esparsidade durante a descida de gradiente. Além disso, as colunas do decoder são tipicamente de norma 1, o que evita que o SAE aprenda a reduzir a norma $L_1$ ao gerar pequenos valores de $z$ (não exatamente 0 o que ativa muitas features) o que aumenta a norma de cada coluna do decoder para compensar.

**Da monossemia a identificação de conceitos.** Para cada ativação de um input, as saídas raw do SAE são um pequeno conjunto de vetores. Interpretabilidade na prática requer traduzir para linguagem natural os conceitos semânticos aos quais correspondem esses vetores.
Empiricamente, as features resultantes do SAE são ativadas de forma seletiva em padrões estruturados de tokens que aparecem em sequências, sugerindo conceitos semânticos, funcionais ou lexicais (Marks et al., 2024b). 

### 6.2.1 SAEs: desafios e falhas

Além do alto custo computacional para treinar um SAE, tal método exibe falhas sistemáticas que limitam suas afirmações. 

*Feature morta* é um elemento no dicionário que foi aprendido mas que nunca se ativa ou ativa muito raramente. 
*Duplicação de feature* ocorre quando múltiplas features no dicionário codificam o mesmo ou conceitos parecidos (Templeton et al., 2024).
*Identificabilidade* é a premissa de que o dicionário recupera as verdadeiras features, e não mera decomposição das mesmas. Isto é, suponha que as ativações são geradas por um processo latente e esparso:
$h = D^*z^*+\epsilon$, sendo $D^*$ o dicionário ground-truth e $z^*$ os coeficientes da feature. Um SAE é identificável quando seu treinamento recupera $D^*$ e $z^*$ a menos de simetrias como permutação e mudança de escala.


## 6.6 PAREI AQUI Multi-Layer Feature Extraction and Analysis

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
