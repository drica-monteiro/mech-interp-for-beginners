---
title: "11. Problemas em aberto e conclusão"
order: 11
---

## 11.2 Desafios em avaliação e Benchmarking

Não há padrões claramente definidos para os métodos em IM. Muitos são otimizados para objetivos específicos e faltam métricas generalizadas de *faithfulness*, robustez, escalabilidade. Tudo isso torna muito difícil comparar avanços de diferentes abordagens. 

## 11.5 Ontologia e incompletude

Também há um problema inerente de incompletude: reduzir as representações de sistemas altamente complexos a modelos causais interpretáveis por humanos pode deixar alguma informação perdida no caminho. Por exemplo, o trabalho de [Meng et al. (2022)](https://arxiv.org/abs/2202.05262) identificou um mecanismo causal relacionado à recuperação factual de um modelo, mas não identificou todos os outros caminhos possivelmente relacionados a esse comportamento.

Há também um problema ontológico que extrapola a dificuldade técnica: o quão próximas da verdade estão as interpretações dadas pelos métodos de IM? Dado que múltiplas descrições podem explicar o mesmo comportamento, como podemos confiar numa explicação mecanicista? Todas elas são válidas ou devemos buscar unicidade?


## Conclusão 

Apesar de numerosas, tais barreiras não são fundamentais. Há diversos trabalhos que indicam a utilidade de métodos de IM relevantes no contexto prático de segurança (detectando comportamento enganoso ([Goldowsky-Dill et al., 2025](https://arxiv.org/abs/2502.03407)) ou removendo capacidades perigosas ([Li et al., 2024](https://arxiv.org/abs/2403.03218))). Além disso, a área apresentou progresso relevante (e acelerado) nos últimos anos.

Então não é que IM seja bagunça: esse é um campo da ciência que oferece um caminho para jogar luz numa das ferramentas mais impressionantes já criadas pela humanidade, as redes neurais. Talvez um entendimento completo e formal desses sistemas seja inalcançável ou nem seja necessário, desde que o humano não perca sua capacidade de supervisão. Nesse sentido, IM não deve ser vista como uma bala de prata salvadora da humanidade, nem como algo inútil. Pesquisadores da área devem reconhecer seus limites (e trabalhar para que eles sejam expandidos), produzir trabalhos rigorosamente avaliados e combinar esses estudos com outras estratégias de segurança.
