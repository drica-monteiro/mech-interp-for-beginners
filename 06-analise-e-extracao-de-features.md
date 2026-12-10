---
title: "6. Análise e extração de Features"
order: 6
---


## 6.2 Sparse Autoencoders (SAEs)

**Sparse Autoencoder (Figura 2)**

Um SAE aprende um par *encoder-decoder* de um componente específico de uma rede

$$E:\mathbb{R}^d\to\mathbb{R}^{d_{\mathrm{sparse}}},\qquad D:\mathbb{R}^{d_{\mathrm{sparse}}}\to\mathbb{R}^d,$$

tal que as ativações desse componente numa certa camada, $$h_\ell\in\mathbb{R}^d$$ (por exemplo, a saída de um bloco MLP da camada $$\ell$$), são reconstruídas da seguinte forma

$$\hat h_\ell=D(E(h_\ell)),$$

impondo a restrição de esparsidade, isto é, $$z=E(h_\ell)$$ satisfaz $$\|z\|_0$$ pequena. Em geral, $$d_{\mathrm{sparse}} = ed$$, sendo $$e$$ um fator de expansão inteiro.

![Figura 2: Sparse Autoencoder (SAE)](figures/06-feature-extraction/figure-06-sae.png)

Figura 2: **Sparse Autoencoder (SAE).** SAEs são treinados para reconstruir as ativações de um componente específico numa camada $$\ell$$, $$h_\ell$$, a partir de uma representação $$z$$ em um espaço maior e esparso. Impondo a esparsidade, as representações polissêmicas são decompostas em *features* monossêmicas interpretáveis por humanos.

*Fonte: Barez et al. (2026), [Figure 6, p. 33](https://arxiv.org/pdf/2611.08438v2#page=33), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Recortada do PDF original e convertida em PNG, sem as anotações do PDF. Legenda traduzida e adaptada.*

**Formulação canônica.** Dadas as ativações de um componente do modelo $$h_\ell\sim H$$, sendo $$H$$ a distribuição desse componente sobre um grande conjunto, o objetivo canônico do SAE é

$$L_{\mathrm{SAE}}=\mathbb{E}_{h_\ell\sim H}\left[\|h_\ell-D(z)\|_2^2+\lambda\|z\|_1\right],\qquad z=E(h_\ell),$$

onde $$\lambda>0$$ controla esparsidade ([Cunningham et al., 2024](https://arxiv.org/abs/2309.08600)). SAEs canônicos usam regularização $$L_1$$ no lugar de regularização $$L_0$$. Isso acontece porque, para cada *feature*, a derivada de $$L_0$$ é nula em quase todo ponto e, portanto, não fornece sinais úteis para impor a esparsidade durante a descida de gradiente. Além disso, as colunas do *decoder* são tipicamente de norma 1, o que evita que o SAE aprenda a reduzir a norma $$L_1$$ ao gerar pequenos valores de $$z$$ (não exatamente 0, o que ativa muitas *features*), o que aumenta a norma de cada coluna do *decoder* para compensar.

**Da monossemia à identificação de conceitos.** Para cada ativação de um *input*, as saídas *raw* do SAE são um pequeno conjunto de vetores. Interpretabilidade na prática requer traduzir para linguagem natural os conceitos semânticos aos quais correspondem esses vetores.
Empiricamente, as *features* resultantes do SAE são ativadas de forma seletiva em padrões estruturados de *tokens* que aparecem em sequências, sugerindo conceitos semânticos, funcionais ou lexicais ([Marks et al., 2024b](https://arxiv.org/abs/2411.01220)). 

### 6.2.1 SAEs: desafios e falhas

Além do alto custo computacional para treinar um SAE, tal método exibe falhas sistemáticas que limitam suas afirmações. 

*Feature morta* é um elemento no dicionário que foi aprendido, mas que nunca se ativa ou se ativa muito raramente. 

*Duplicação de feature* ocorre quando múltiplas *features* no dicionário codificam o mesmo ou conceitos parecidos ([Templeton et al., 2024](https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html)).

*Identificabilidade* é a premissa de que o dicionário recupera as verdadeiras *features*, e não mera decomposição das mesmas. Isto é, suponha que as ativações são geradas por um processo latente e esparso:
$$h = D^{\ast}z^{\ast}+\epsilon$$, sendo $$D^{\ast}$$ o dicionário *ground-truth* e $$z^{\ast}$$ os coeficientes da *feature*. Um SAE é identificável quando seu treinamento recupera $$D^{\ast}$$ e $$z^{\ast}$$ a menos de simetrias como permutação e mudança de escala.


## 6.6 Extração e análise de features em múltiplas camadas

Enquanto SAEs analisam camadas individuais de forma isolada, métodos baseados em *transcoders* permitem extração e análise de *features* em múltiplas camadas.

### 6.6.1 Transcoders: considerando as não linearidades


**Transcoder (Figura 3a).** Um *transcoder* aprende um mapa esparso entre o *input* e o *output* de um componente do modelo (por exemplo, um bloco MLP), numa camada $$\ell$$:

$$h_\ell^{\mathrm{out}}\approx W_{\mathrm{out}}z+b_{\mathrm{out}},\qquad z=\sigma(W_{\mathrm{in}}h_\ell^{\mathrm{in}}+b_{\mathrm{in}})$$

onde $$z\in\mathbb{R}^{d_{\mathrm{sparse}}}$$ são ativações esparsas das *features* fazendo a ponte não linear entre *input* e *output* do MLP, e $$W_{\mathrm{out}}\in\mathbb{R}^{d\times d_{\mathrm{sparse}}}$$ e $$b_{\mathrm{out}}\in\mathbb{R}^d$$ são os parâmetros do *decoder* $$D$$ ([Dunefsky et al., 2024](https://arxiv.org/abs/2406.11944)).

**Arquitetura e motivação.** Enquanto SAEs não explicam transformações não lineares (considerando as matrizes de peso dos blocos de atenção e MLP) que produziram as ativações, um *transcoder* aplica a ideia de *dictionary learning* diretamente ao mapa que liga o *input* ao *output*, minimizando a seguinte perda:

$$\mathcal{L}=\|h_\ell^{\mathrm{out}}-(W_{\mathrm{out}}z+b_{\mathrm{out}})\|_2^2+\lambda\|z\|_1,$$

onde $$z=\sigma(W_{\mathrm{in}}h_\ell^{\mathrm{in}}+b_{\mathrm{in}})$$ é definido como acima. Por esse motivo, são mais eficientes em analisar blocos MLP, por exemplo, enquanto SAEs são o suficiente para analisar ativações do *residual stream* ([Dunefsky et al., 2024](https://arxiv.org/abs/2406.11944)). Ou seja, *transcoders* reconstroem a saída de um bloco a partir da entrada daquele bloco. SAEs, por outro lado, encontram alguma representação esparsa para a saída do bloco em análise a partir dela mesma.


![Figura 3: Transcoders e CLTs](figures/06-feature-extraction/figure-07-transcoders.png)

Figura 3: **Transcoders e CLTs.**

*Fonte: Barez et al. (2026), [Figure 7, p. 42](https://arxiv.org/pdf/2611.08438v2#page=42), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Recortada do PDF original e convertida em PNG, sem as anotações do PDF.*

### 6.6.2 Cross-Layer Transcoders (CLTs) 
*Transcoders* reconstroem o *output* de um bloco MLP a partir do seu *input* numa mesma camada fixa. CLTs estendem esse processo para um aprendizado parcial de múltiplas saídas de camadas subsequentes.

**Cross-Layer Transcoder (Figura 3b).** CLTs fornecem uma decomposição esparsa de *features* espalhadas ao longo de todas as camadas de uma rede. Em cada camada $$\ell$$, as ativações esparsas de uma *feature* são lidas a partir do *residual stream* via

$$z_\ell=\sigma_{\mathrm{JumpReLU}}\left(W_{\mathrm{in}}^\ell h_\ell^{\mathrm{in}}\right),$$

onde $$z_\ell^j$$ denota a ativação de uma *feature* $$j$$ na camada $$\ell$$.

Cada *feature* escreve no *output* de um bloco MLP de sua própria camada e nas camadas subsequentes por meio dos vetores de *decoder* de cada camada específica. A contribuição das *features* lidas na camada $$\ell$$ para a saída do bloco MLP numa camada subsequente $$\ell'$$ é

$$\hat{h}_{\ell\to\ell'}^{\mathrm{out}}=\sum_j W_{\mathrm{out},j}^{\ell\to\ell'}z_\ell^j,$$

onde $$W_{\mathrm{out},j}^{\ell\to\ell'}$$ é o vetor de *decoder* da *feature* $$j$$ na camada $$\ell$$ para a saída do bloco MLP na camada $$\ell'$$. A saída do bloco MLP reconstruída numa camada $$\ell'$$ é então

$$\hat{h}_{\ell'}^{\mathrm{out}}=\sum_{\ell=1}^{\ell'}\hat{h}_{\ell\to\ell'}^{\mathrm{out}}=\sum_{\ell=1}^{\ell'}\sum_j W_{\mathrm{out},j}^{\ell\to\ell'}z_\ell^j,$$

a qual aproxima o *output* original do MLP $$h_{\ell'}^{\mathrm{out}}$$.

CLTs são treinados minimizando conjuntamente sobre todas as $$L$$ camadas a seguinte perda: 

$$\mathcal{L}=\sum_{\ell'=1}^{L}\left\|\hat{h}_{\ell'}^{\mathrm{out}}-h_{\ell'}^{\mathrm{out}}\right\|_2^2+\lambda\sum_{\ell=1}^{L}\sum_j\tanh\left(c\,z_\ell^j\sqrt{\sum_{\ell'=\ell}^{L}\left\|W_{\mathrm{out},j}^{\ell\to\ell'}\right\|_2^2}\right),$$

onde $$c$$ é um hiperparâmetro de *sharpness* ([Ameisen et al., 2025](https://transformer-circuits.pub/2025/attribution-graphs/methods.html)).

