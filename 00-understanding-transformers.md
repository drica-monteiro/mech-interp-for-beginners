---
title: "0. Entendendo a arquitetura Transformers"
order: 0
---

A famosa arquitetura Transformers é o que está por baixo do capô dos famosos *large language models* (LLMs) de IA do nosso dia a dia: Claude, ChatGPT e outros. Muito embora a pesquisa de interpretabilidade no contexto geral de IA vá além disso, nesse material vamos nos ater somente aos métodos de Interpretabilidade Mecanicista (IM) que analisam LLMs com essa arquitetura. Confira [nessa ferramenta](https://poloclub.github.io/transformer-explainer/) uma visualização interativa (e muito divertida) de uma instância do GPT-2.


## 0.1 Residual Stream e Componentes Computacionais

Seja $$h_\ell^{1:T}(x)\in\mathbb{R}^{d\times T}$$
a sequência de ativações do *residual stream* na camada $$\ell$$ para um *input* $$x$$, onde $$T$$ é o comprimento da sequência e $$d$$ é a dimensão oculta do modelo (por exemplo, $$d=1536$$ no [Qwen2.5-1.5B](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct/blob/main/config.json) e $$d=4096$$ no [Llama 3 8B](https://arxiv.org/abs/2407.21783)). O *residual stream* serve como um canal de comunicação comum pelo qual cada componente da Transformer troca informação. Simplificando a notação, seja $$h_\ell(x) := h_\ell^{1:T}(x)$$. Fixando a camada $$\ell$$ de uma rede com arquitetura Transformers, os módulos de atenção *multi-head* $$\operatorname{Attn}_\ell(\cdot)$$ e os de *multi-layer perceptron* (MLP) $$\operatorname{MLP}_\ell(\cdot)$$ estão relacionados ao *residual stream* por

$$h_\ell^{\prime}(x)=h_{\ell-1}(x)+\operatorname{Attn}_\ell(h_{\ell-1}(x)),$$

$$h_\ell(x)=h_\ell^{\prime}(x)+\operatorname{MLP}_\ell(h_\ell^{\prime}(x))=h_{\ell-1}(x)+\operatorname{Attn}_\ell(h_{\ell-1}(x))+\operatorname{MLP}_\ell(h_\ell^{\prime}(x)).$$

Expandindo os índices sobre todas as camadas, obtemos

$$h_\ell(x)=h_0(x)+\sum_{k=1}^{\ell}\left(\operatorname{Attn}_k(h_{k-1}(x))+\operatorname{MLP}_k(h_k^{\prime}(x))\right),$$

onde $$h_0(x)$$ denota o *embedding* do *input*. A equação mostra que o *residual stream* na camada $$\ell$$ é o *embedding* do *input* mais saídas acumuladas de todos os componentes que escreveram no *residual stream* até aquele ponto. Essa perspectiva é central em IM, dado que ela permite decompor as computações do modelo em contribuições aditivas a partir de componentes individuais ([Elhage et al., 2021](https://transformer-circuits.pub/2021/framework/index.html)).

Por simplicidade, foram omitidas dessa notação as operações de normalização por camada.

## 0.2 Módulo de Atenção

Um módulo de atenção *multi-head* consiste em $$N_H$$ cabeças de atenção operando em paralelo. Considere a ativação do *residual stream* $$h_\ell^{1:T}(x)\in\mathbb{R}^{d\times T}$$ e denote $$h := h_\ell^{1:T}(x)$$. Para cada cabeça $$r\in\{1,\ldots,N_H\}$$, o *residual stream* é primeiro projetado em três representações, *query*, *key* e *value*:

$$Q^r=W_Q^rh,\qquad K^r=W_K^rh,\qquad V^r=W_V^rh,$$

onde $$W_Q^r, W_K^r, W_V^r\in\mathbb{R}^{d_{\mathrm{head}}\times d}$$ e $$d_{\mathrm{head}}$$ denota a dimensão de cada cabeça de atenção (por exemplo, $$d_{\mathrm{head}}=1536/12=128$$ no Qwen2.5-1.5B e $$d_{\mathrm{head}}=4096/32=128$$ no Llama 3 8B). O *attention pattern* da cabeça $$r$$ é calculado como

$$A^r=\operatorname{softmax}\left(\frac{(Q^r)^\top K^r}{\sqrt{d_{\mathrm{head}}}}\right)\in\mathbb{R}^{T\times T},$$

onde a função softmax é aplicada em cada linha. Logo, $$A^r_{t,t^{\prime}}$$ denota o peso de atenção dado pelo *query* na posição $$t$$ ao *key* na posição $$t'$$. A cabeça então escreve a seguinte atualização no *residual stream*:

$$\Delta h^r=W_O^rV^r(A^r)^\top,$$

onde $$W_O^r\in\mathbb{R}^{d\times d_{\mathrm{head}}}$$. A saída do módulo de atenção *multi-head* é a soma das contribuições de todas as cabeças:

$$\operatorname{Attn}(h)=\sum_{r=1}^{N_H}\Delta h^r.$$

## 0.3 Bloco MLP

Um bloco MLP aplica uma transformação não linear em cada posição do *residual stream*. Na arquitetura canônica ([Vaswani et al., 2017](https://arxiv.org/abs/1706.03762)), essa transformação é

$$\Delta h_{\mathrm{MLP}}=W_2\,\sigma(W_1h+b_1)+b_2,$$

onde $$W_1\in\mathbb{R}^{d_{\mathrm{mlp}}\times d}$$, $$W_2\in\mathbb{R}^{d\times d_{\mathrm{mlp}}}$$, e $$\sigma(\cdot)$$ denota uma função não linear (ReLU na arquitetura original ([Nair & Hinton, 2010](https://mlanthology.org/icml/2010/nair2010icml-rectified))). A mesma transformação é aplicada de forma independente em cada posição do *input*. Blocos MLP principalmente transformam e geram *features*, escrevendo novas direções no *residual stream*.

