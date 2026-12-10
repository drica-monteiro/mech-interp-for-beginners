---
title: "10. AI Safety para além da Interpretabilidade Mecanicista"
order: 10
---

Enquanto os métodos aqui discutidos fornecem poderosas ferramentas para entender e modificar o comportamento dos modelos, existem outros problemas paralelos: o quanto desse comportamento está alinhado com o que nós, usuários e desenvolvedores, esperamos desses sistemas; como podemos controlar esses sistemas baseados em IA; e, por fim, como coordenar decisões entre as diferentes partes envolvidas no ecossistema da IA em todas as etapas desde o desenvolvimento até chegar no *deployment* pelo usuário final.

*AI Safety* é um campo de pesquisa com diversas abordagens atacando esses três problemas. Alinhamento é a linha que tenta entender como podemos fazer com que sistemas de IA sigam as nossas expectativas humanas. Ou seja, como podemos construir modelos que sigam nossos valores, intenções e, claro, sejam seguros. *AI control* ([Greenblatt et al., 2023](https://arxiv.org/abs/2312.06942)) desenha as estratégias para quando o alinhamento falha. E a pesquisa em governança propõe, entre outras coisas, a criação de regras ([Anderljung et al., 2023](https://arxiv.org/abs/2307.03718)), regulamentações ([União Europeia, 2024](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)) e auditorias externas ([METR, 2026](https://metr.org/blog/2026-09-22-claude-opus-5-5/)) de riscos catastróficos trazidos pela IA.



## 10.1 Os problemas do campo: por que é tão difícil construir uma IA segura?  
Se os modelos têm capacidades tão complexas, por que não simplesmente programamos um sistema para realizar atividades alinhadas ao que consideramos seguro? Nesse ensaio eu discuto três barreiras fundamentais: não entendemos o que construímos; os objetivos que especificamos têm falhas (*reward hacking*); e os sistemas fazem coisas que ninguém mandou eles fazerem (o incidente do Hugging Face). Muito do que aprendemos no cap. 2 sobre a discordância entre sinais internos e externos aparece por aqui.

**Texto completo no Substack:** [Por que é tão difícil construir uma IA segura?](https://dricamonteiro.substack.com/p/por-que-e-tao-dificil-construir-uma)

## 10.2 As abordagens do campo: como treinar uma IA segura? 
Uma solução possível para esse problema de segurança seria atacar pela raiz. Ou seja, pelo treinamento. Aqui eu discuto quatro técnicas, da mais simples à mais contraintuitiva: filtragem de dados, *reinforcement learning from human feedback* (RLHF), supervisão escalável e *inoculation prompting*. O problema de 'IA vigiando IA' que cito nesse artigo pode encontrar nas *probes* uma alternativa, assim como discutimos no cap. 8.

**Texto completo no Substack:** [Como treinar uma IA segura?](https://dricamonteiro.substack.com/p/como-treinar-uma-ia-segura)

## 10.3 Os critérios do campo: como os laboratórios decidem o que é perigoso
Em tempos de grandes empresas investindo enormes quantidades de capital em IA, é necessário entender qual o *framework* relacionado à segurança adotado por grandes laboratórios. Nesse artigo eu discuto conceitos como riscos catastróficos, capacidades perigosas e governança. Trago em detalhes documentos produzidos pela Anthropic e finalizo comparando com OpenAI, Meta e Google DeepMind. Além disso, o texto também mostra como aquele problema de saturação dos *benchmarks* que citamos no cap. 2 pode ser uma pedra no sapato nesse contexto. 

**Texto completo no Substack:** [Quem decide o que é perigoso?](https://dricamonteiro.substack.com/p/quem-decide-o-que-e-perigoso)

