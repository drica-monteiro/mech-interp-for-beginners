---
title: "0. Understanding Transformers"
order: 0
---

<!-- Preliminary chapter outline. Add your own lecture notes below each heading. -->
TESTE USANDO O VSCODE PARA ALTERAR OS .md
## 4.4 Transformer Computation

<!-- PDF page 23 -->

*Page 23*

**Residual Stream and Computational Components**

Let

$$h_\ell^{1:T}(x)\in\mathbb{R}^{d\times T}$$

denote the sequence of residual-stream activations at layer $$\ell$$ for an input sequence $$x$$, where $$T$$ is the sequence length and $$d$$ is the model hidden size. The residual stream serves as the shared communication channel through which transformer components exchange information. Below, in this box, we let $$h_\ell(x) := h_\ell^{1:T}(x)$$ to simplify the notation.

<!-- PDF page 24 -->

*Page 24*

For a standard transformer layer $$\ell$$, consisting of a multi-head attention module $$\operatorname{Attn}_\ell(\cdot)$$ and a multi-layer perceptron $$\operatorname{MLP}_\ell(\cdot)$$, we have

$$h_\ell^{\prime}(x)=h_{\ell-1}(x)+\operatorname{Attn}_\ell(h_{\ell-1}(x)),$$

$$h_\ell(x)=h_\ell^{\prime}(x)+\operatorname{MLP}_\ell(h_\ell^{\prime}(x))=h_{\ell-1}(x)+\operatorname{Attn}_\ell(h_{\ell-1}(x))+\operatorname{MLP}_\ell(h_\ell^{\prime}(x)).$$

Unrolling the recursion gives

$$h_\ell(x)=h_0(x)+\sum_{k=1}^{\ell}\left(\operatorname{Attn}_k(h_{k-1}(x))+\operatorname{MLP}_k(h_k^{\prime}(x))\right),$$

where $$h_0(x)$$ denotes the input embedding representation. The equation shows that the residual stream at layer $$\ell$$ equals the input embeddings plus the accumulated outputs of all computational components that have written to the residual stream up to that point. This perspective is central to mechanistic interpretability, as it lets us decompose model computation into additive contributions from individual components ([Elhage et al., 2021](https://transformer-circuits.pub/2021/framework/index.html)).

For simplicity, we omit layer-normalisation operations from the notation. Following [Elhage et al. (2021)](https://transformer-circuits.pub/2021/framework/index.html), most of the layer-normalisation transformation can be absorbed into adjacent linear components

**Attention Module**

A multi-head attention module consists of $$N_H$$ attention heads operating in parallel. Consider the residual-stream activations $$h_\ell^{1:T}(x)\in\mathbb{R}^{d\times T}$$ and let $$h := h_\ell^{1:T}(x)$$ for notational simplicity. For each head $$r\in\{1,\ldots,N_H\}$$, the residual stream is first projected into query, key, and value representations:

$$Q^r=W_Q^rh,\qquad K^r=W_K^rh,\qquad V^r=W_V^rh,$$

where $$W_Q^r, W_K^r, W_V^r\in\mathbb{R}^{d_{\mathrm{head}}\times d}$$ and $$d_{\mathrm{head}}$$ denotes the dimensionality of each attention head. The *attention pattern* of head $$r$$ is then computed as

$$A^r=\operatorname{softmax}\left(\frac{(Q^r)^\top K^r}{\sqrt{d_{\mathrm{head}}}}\right)\in\mathbb{R}^{T\times T},$$

where the softmax is applied row-wise. Thus, $$A^r_{t,t^{\prime}}$$ denotes the attention weight assigned by the query at position $$t$$ to the key at position $$t'$$. The head then writes an update to the residual stream:

$$\Delta h^r=W_O^rV^r(A^r)^\top,$$

where $$W_O^r\in\mathbb{R}^{d\times d_{\mathrm{head}}}$$. The output of the full multi-head attention module is the sum of the contributions from all heads:

$$\operatorname{Attn}(h)=\sum_{r=1}^{N_H}\Delta h^r.$$

<!-- PDF page 25 -->

*Page 25*

**MLP Block**

An MLP block applies a position-wise nonlinear transformation to each position of the residual stream. In the canonical transformer architecture ([Vaswani et al., 2017](https://arxiv.org/abs/1706.03762)), this transformation takes the form

$$\Delta h_{\mathrm{MLP}}=W_2\,\sigma(W_1h+b_1)+b_2,$$

where $$W_1\in\mathbb{R}^{d_{\mathrm{mlp}}\times d}$$, $$W_2\in\mathbb{R}^{d\times d_{\mathrm{mlp}}}$$, and $$\sigma(\cdot)$$ denotes a nonlinear activation function, for which the original transformer uses ReLU ([Nair & Hinton, 2010](https://mlanthology.org/icml/2010/nair2010icml-rectified)). The same transformation is applied independently at each position in the sequence. MLP blocks primarily transform and generate internal features, writing new directions into the residual stream.

Notably, $$W_1$$ typically projects the activations into a much higher-dimensional space ($$d_{\mathrm{mlp}}\gg d$$), which has recently been found to yield more interpretable representations natively in the model (Nikankin et al., 2025; Arora et al., 2026



## 0.1 From text to tokens and embeddings

## 0.2 The Transformer architecture

## 0.3 Self-attention: queries, keys, and values

## 0.4 Multi-head attention and positional information

## 0.5 MLP layers, residual stream, and normalization

## 0.6 From hidden representations to next-token probabilities

## 0.7 Prefill, autoregressive generation, and the KV cache

## 0.8 What can we observe inside a Transformer?

