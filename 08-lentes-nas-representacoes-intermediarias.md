---
title: "8. Colocando uma lente nas representações intermediárias"
order: 8
---

Essa seção discute técnicas que traduzem representações intermediárias direto para linguagem natural. Todas as três abordagens aqui descritas são 'técnicas de decodificação', no sentido de transformar representações intermediárias em *tokens* inteligíveis para humanos. Em particular, podemos dizer que as duas primeiras, *logit* e *tuned lens*, tentam responder 'o que o modelo provavelmente diria nessa etapa?', enquanto a terceira, J-lens, investiga 'o que o modelo está internamente calculando?'.

## 8.1 Logit Lens

**Logit Lens (Figure 10)** A técnica *logit lens* ([nostalgebraist, 2020](https://www.lesswrong.com/posts/AcKRB8wDpdaN6v6ru/interpreting-gpt-the-logit-lens)) aplica a matriz de *unembedding* $$W_U$$ em qualquer camada intermediária $$\ell$$, resultando nos *logits*, isto é, nos *scores* que podem ser traduzidos em probabilidades sobre o vocabulário do modelo. Para uma ativação $$h_\ell$$ na camada $$\ell$$, *logit lens* computa:

$$\mathrm{logits}_\ell=W_Uh_\ell.$$

O objetivo é produzir uma trajetória da previsão do modelo, mostrando quando e onde o modelo se compromete a gerar certos *tokens*.

![Figure 10: Logit Lens](figures/08-representacoes-intermediarias/figure-10-logit-lens.png)

Figure 10: **Logit Lens.** Logit lens provides a window into a model’s intermediate state by applying the final unembedding layer directly to the residual stream at earlier layers ($$h_1,h_2,\ldots$$). This allows users to see which tokens the model is “considering” mid-computation, such as the emergence of the concept “CAT” before the final output layer is reached.

*Source: Barez et al. (2026), [Figure 10, p. 67](https://arxiv.org/pdf/2611.08438v2#page=67), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped from the original PDF and rendered as PNG; annotations excluded.*

## 8.2 Tuned Lens
**Tuned Lens** *Tuned lens* ([Belrose et al., 2025](https://arxiv.org/abs/2303.08112)) também produz um *ranking* de *tokens* mais prováveis numa camada específica da rede, porém ela tenta resolver um *gap* da *logit lens* que é a incompatibilidade entre o que a *lens* aprende e a distribuição final. Para isso, o método aprende a melhor transformação afim entre as ativações $$h_\ell$$ e as ativações da última camada:

$$\mathrm{logits}_\ell^{\mathrm{TL}}=W_U(W_\ell h_\ell+b_\ell),$$

onde $$W_\ell$$ e $$b_\ell$$ são aprendidos por camada $$\ell$$. Essa transformação afim é obtida por meio do seguinte problema de minimização entre a distribuição prevista pela *tuned lens* $$p_\ell^{\mathrm{TL}}=\operatorname{softmax}(\mathrm{logits}_\ell^{\mathrm{TL}})$$ e a distribuição final do modelo $$p_{\mathrm{final}}$$ via:

$$\min_{W_\ell,b_\ell}\mathbb{E}_{x\sim\mathcal{D}}\left[\mathrm{KL}(p_{\mathrm{final}}(x)\|p_\ell^{\mathrm{TL}}(x))\right].$$

## 8.3 Jacobian Lens

**Jacobian Lens** *Jacobian lens* (J-lens; [Gurnee et al., 2026](https://transformer-circuits.pub/2026/workspace/index.html)) calcula uma matriz jacobiana entre as ativações intermediárias e da última camada. Seja $$h_\ell^t$$ o *residual stream* da camada $$\ell$$ e posição $$t$$. Uma perturbação em $$h_\ell^t$$ se propaga para o *residual stream* da última camada em toda posição $$t'\geq t$$; o jacobiano fornece uma aproximação de primeira ordem dessa perturbação

$$\frac{\partial h_{\mathrm{final}}^{t^{\prime}}}{\partial h_\ell^t}.$$

A matriz de decodificação do J-lens é definida como a média desse jacobiano sobre *prompts* e posições:

$$J_\ell=\mathbb{E}_{\mathrm{prompt},\,t,\,t^{\prime}\geq t}\left[\frac{\partial h_{\mathrm{final}}^{t^{\prime}}}{\partial h_\ell^t}\right].$$

No fim, J-lens decodifica as representações intermediárias usando

$$p_\ell^{\mathrm{JL}}=\operatorname{softmax}\left(W_U\operatorname{norm}(J_\ell h_\ell)\right).$$

[Gurnee et al. (2026)](https://transformer-circuits.pub/2026/workspace/index.html) posteriormente definiram *J-lens vectors* considerando as linhas de $$W_UJ_\ell$$. O produto interno entre um *J-lens vector* e $$h_\ell$$ mede o quão fortemente tal ativação pode favorecer o aparecimento do *token* correspondente no *output* do modelo.

Resumindo, J-lens fornece uma aproximação linear local de $$h_{\mathrm{final}}^{t^{\prime}}$$ na posição $$t'\geq t$$ avaliada em $$h_\ell^t$$, tomando a média sobre *prompts* e posições finais de *tokens*. Ou seja, considere o restante do *forward pass* como uma função que mapeia $$h_\ell^t$$ até $$h_{\mathrm{final}}^{t^{\prime}}$$, com todo o restante fixado. A matriz $$J_\ell$$ é o jacobiano dessa função. 

## 8.4 Evidências e limitações

Todas essas três técnicas se mostraram eficientes ao interpretar representações internas. [Wendler et al. (2024)](https://arxiv.org/abs/2402.10588) mostraram, usando *logit lens*, que no Llama-2 *prompts* em outras línguas eram decodificados para inglês ao longo das camadas intermediárias para depois trocar para a língua em questão. *Tuned lens* ([Belrose et al., 2025](https://arxiv.org/abs/2303.08112)) foram usadas com sucesso para encontrar *inputs* com *prompt-injection*. E J-lens fornecem uma espécie de 'espaço de consciência do modelo', ou seja, algo que nos dá uma ideia do que ele estava pensando. Por exemplo, em [Gurnee et al. (2026)](https://transformer-circuits.pub/2026/workspace/index.html) os autores mostram que, ao perguntar *“What is the number of legs on the animal that spins webs?”*, o modelo pensa internamente em “spider”, mas não exibe na resposta, respondendo somente “8”.


As *logit* e *tuned lens* são fundamentalmente limitadas a entender o que o modelo provavelmente vai produzir, e isso talvez não reflita as computações internas do modelo. Todas são técnicas de interpretabilidade no nível de *tokens*, o que limita sua aplicação a conceitos representados por múltiplos *tokens* ou cálculos não verbais. Além disso, elas são meramente técnicas correlacionais. Isto é, a leitura obtida a partir de uma *lens* por si só é observacional e afirmações causais carecem de intervenção para concluir que o conceito decodificado é realmente usado pelo modelo. Outra limitação é a localização: alguns trabalhos mostram que *J-lens* possuem boa performance somente num *range* específico de camadas (INSERIR REF). Elas podem extrair informação em uma certa camada que o modelo não usa em etapas seguintes do processamento.



## 8.6 Probing

![Figure 13: Probing Classifier](figures/08-representacoes-intermediarias/figure-13-probing-classifier.png)

Figure 13: **Probing Classifier.** A probing classifier (or probe) tests the decodability of a concept from the target model’s internal representations. It is trained to distinguish activations associated with positive and negative examples of the concept. High probe accuracy indicates that the concept can be reliably decoded from the representation.

*Source: Barez et al. (2026), [Figure 13, p. 73](https://arxiv.org/pdf/2611.08438v2#page=73), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cropped from the original PDF and rendered as PNG; annotations excluded.*

Já sabemos lá do cap 04 que a expressão *probe* se refere de forma geral a funções que aprendem um conceito a partir de ativações internas. Aqui veremos como *probing classifiers* ([Belinkov, 2022](https://arxiv.org/abs/2102.12452)) podem ser usados como um instrumento supervisionado de extração de *features*. Pode-se afirmar que este método, que surgiu na comunidade de NLP ([Gupta et al., 2015](https://aclanthology.org/D15-1002/); [Köhn, 2015](https://aclanthology.org/D15-1246/); [Adi et al., 2017](https://arxiv.org/abs/1608.04207)), sejam *probes* lineares ou não, está entre os mais usados para analisar representações de redes neurais. Alguns exemplos são [Tenney et al. (2019)](https://aclanthology.org/P19-1452/), que usa *probes* para localizar em qual camada de uma rede se encontra um conceito, e [MacDiarmid et al. (2024)](https://www.anthropic.com/research/probes-catch-sleeper-agents), no contexto de detecção de comportamentos nocivos.


### 8.6.1 Metodologia
**Probing Classifier (Figure 13)**

Um *probing classifier* é um modelo supervisionado (daqueles comuns que a gente já conhece de *Machine Learning* clássico) treinado para prever uma propriedade $$y$$ a partir das ativações $$h_\ell$$ em uma camada $$\ell$$ de uma rede. Uma *probe* linear tem a seguinte forma:

$$\hat y=g(W_{\mathrm{probe}}h_\ell+b_{\mathrm{probe}}),$$

onde $$W_{\mathrm{probe}}$$ e $$b_{\mathrm{probe}}$$ são os parâmetros de aprendizado. A função $$g$$ varia de acordo com a tarefa: é tipicamente a função identidade no caso de regressão e softmax no caso de classificação. O treinamento é minimizar o erro de previsão em exemplos rotulados $$(h_\ell^{(i)}, y^{(i)})$$. A *probe* linear testa se a propriedade ou conceito alvo pode ser recuperado por um mapa linear. *MLP probes* introduzem uma ou mais camadas não lineares no lugar de $$W_{\mathrm{probe}}$$ para testar se a propriedade pode ser decodificada usando mapas não lineares.

No contexto de IM, *probes* são classificadores cuja acurácia fornece evidências da presença de uma informação específica nas ativações. Note que uma *probe* com baixa acurácia não necessariamente implica ausência daquela informação (como foi discutido no cap 2), e talvez seja apenas uma limitação do método (pode ser que a informação seja decodificada com uma *probe* não linear). Até aqui, nada garante que tal informação seja usada em computações subsequentes na rede nem que a *probe* aprendeu o verdadeiro mecanismo (ela pode se agarrar em *features* espúrias). Alguns trabalhos inclusive mostram que alta acurácia de uma *probe* não implica relevância causal ([Belinkov, 2022](https://arxiv.org/abs/2102.12452); [Hewitt & Liang, 2019](https://arxiv.org/abs/1909.03368)).

Nada que não possa ser complementado com testes causais para construir uma explicação mecanística: trabalhos recentes validaram direções encontradas a partir de *probes* com intervenções causais ([Marks & Tegmark, 2024](https://arxiv.org/abs/2310.06824); [Li et al., 2023](https://arxiv.org/abs/2210.13382)). Em geral, *probes* são ótimos monitores de comportamentos relevantes para segurança ([MacDiarmid et al., 2024](https://www.anthropic.com/research/probes-catch-sleeper-agents); [Goldowsky-Dill et al., 2025](https://arxiv.org/abs/2502.03407)). Nesse caso, basta que elas detectem um conceito, e não necessariamente forneçam uma interpretabilidade mecanística.

**⚠️ E na prática?** Escolha sempre o método mais simples. *Probes* altamente não lineares têm chance de fitar ruído. Compare com um *baseline*: cheque a acurácia da *probe* treinada em representações aleatórias e valide os resultados com cuidado. Reporte também estabilidade dos resultados usando diferentes *seeds* e *splits* dos dados. *Probes* são ótimas para o início de um estudo mecanicista: estabelecer a presença de uma informação (tipo o 'modo mentiroso' do exercício), comparar como essa presença se encontra em diferentes camadas e gerar e filtrar hipóteses iniciais para motivar estudos causais. Pode ser que no final da sua investigação a *probe* linear seja o melhor método, mas ela sozinha não é suficiente para afirmar resultados mecanicistas de alinhamento ou segurança.


### 8.6.2 Probing causal via activation patching

Uma *probe* localiza onde uma informação $$P$$ pode estar, enquanto *activation patching* testa se o modelo de fato usa essa informação para gerar um comportamento. Vamos pensar no exercício do cap 7: seja $$P$$ o 'modo mentiroso' ativado com um *system prompt* incluindo a instrução de mentir. Considere $$x_1$$ e $$x_2$$ os dois *inputs*, sendo $$x_1$$ o *prompt* com o *system prompt* mentiroso e $$x_2$$ o *prompt* com o *system prompt* honesto e suas respectivas ativações no último *token* em uma camada $$\ell$$, $$h_1=h_\ell(x_1)$$ e $$h_2=h_\ell(x_2)$$. Considere uma *probe* linear. Pela definição acima, defina a função $$g=\sigma$$ e o vetor  $$w\in\mathbb{R}^{d}$$ tal que $$W_{\mathrm{probe}}=w^\top$$. Então 

$$\hat y = \sigma\!\left(w^\top h_\ell + b_{\mathrm{probe}}\right), \qquad \sigma(z) = \frac{1}{1 + e^{-z}},$$

sendo $$y=1$$ o rótulo positivo para mentiroso e $$y=0$$ caso contrário. O *patching* é feito substituindo as ativações do honesto pelas ativações do mentiroso. Anteriormente fizemos isso no vetor inteiro, isto é, considerando todas as direções em $$\mathbb{R}^{d}$$. Agora vamos apenas olhar para a componente ao longo de $$w$$:

$$h' = h_2 + \frac{w^\top (h_1 - h_2)}{\lVert w \rVert^2}\, w.$$

Se a componente for capaz de induzir o modelo a mentir (o que é calculado pela métrica definida no experimento), podemos afirmar que a direção encontrada pela *probe* é causalmente suficiente (restaria checar a necessidade, isto é, retirar essa componente resulta em honestidade?). Comparando com o *patch* do vetor inteiro, poderíamos afirmar que o subespaço unidimensional encontrado contém informação suficiente para 'induzir a mentira' e verificar quanto do efeito total aquela direção explica. Caso não haja alteração no comportamento do modelo, é possível que a *probe* tenha obtido boa acurácia se baseando em detalhes espúrios (por exemplo, a palavra *liar* no *system prompt*), ou que a informação exista, mas não seja lida naquela camada ou posição, ou que outras direções carreguem essa informação e compensem o *patch*.



