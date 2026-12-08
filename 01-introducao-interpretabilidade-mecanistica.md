---
title: "1. Introdução à Interpretabilidade Mecanística"
order: 1
---

Que a Inteligência Artificial é importante a gente já sabe. Que ela é complexa e representa certos riscos, também. Mas o que sabemos sobre como ela funciona por dentro?

O campo da Interpretabilidade Mecanística (ou talvez mecanicista fosse uma tradução melhor) tenta responder essa pergunta. Nós desenhamos modelos para fazer certas tarefas, e eles são bem capazes de realizá-las, mas não sabemos muito bem como eles chegam lá. É esse buraco entre a capacidade dos modelos e nosso entendimento sobre eles que a interpretabilidade mecanística (IM) tenta fechar. Recentemente, em um podcast (INSERIR A FONTE ERA O 80000 EP DO NEEL NADA) ouvi uma analogia que muito bem representa essa perspectiva: IM é a biologia das redes neurais. Com a vantagem de que, diferentemente de cérebros, podemos abrir os modelos para não só procurar coisas interessantes, mas também intervir em seu comportamento. O objetivo desse campo é encontrar estruturas internas que explicam e, talvez, possam controlar os comportamentos de saída. 

## 1.1. Breve histórico da área
Não dá pra dizer que interpretabilidade, enquanto um campo de pesquisa científica, é algo recente. Existem artigos bem antigos que usam coisas tipo PCA para entender redes neurais (PCA; Pearson, 1901; Hotelling, 1933). Por outro lado, foi com o surgimento da arquitetura *transformers* (vaswani 2017) que a necessidade dessa investigação se intensificou. O estudo de mecanismos internos em redes já havia aparecido nas comunidades de NLP (Vig, 2019) e visão computacional (Olah et al., 2017) bem antes da era dos modelos de linguagem com base nessa arquitetura. Muitos métodos modernos estão diretamente baseados em décadas de pesquisas anteriores à difusão do entendimento moderno da IM como um campo de pesquisa. SAEs, por exemplo, são uma técnica atual com raízes na área de *dictionary learning* (Olshausen & Field, 1996; Lewicki & Sejnowski, 2000; Lee et al., 2006; Ng, 2011); explicações com base em mecanismos de atenção também fazem repercutem ideias descritas em trabalhos antigos de *saliency maps* (Simonyan et al., 2014; Smilkov et al., 2017; Sundararajan et al., 2017; Adebayo et al., 2018) e *feature attribution* (Lundberg & Lee, 2017; Ribeiro et al., 2016; Bach et al., 2015). A abordagem moderna de IM segue altamente ativa e evoluindo. 

## 1.2. Aplicações: AI Safety
Muitos trabalhos recentes (Burns et al., 2023; García-Carrasco et al., 2024; Templeton et al., 2024) da área têm como foco e motivação aplicações em *AI Safety*, tendo IM como uma ferramenta para entender e controlar comportamentos relevantes para segurança. Para além disso, vale dizer que IM é quase um brinquedo para mentes curiosas que anseiam descobertas: a possibilidade de 'levantar o capô' e ver como tudo isso funciona é um aspecto, além de raro (não é qualquer campo do conhecimento que te permite experimentação rápida), muito atrativo.

## 1.3 Organização do material
<!-- COMPLETAR COM DESCRICAO DO MATERIAL E COISAS DO TIPO PRA QUEM ISSO FOI FEITO SERA? OU DEIXAR NO README -->
poderia dividir esse texto em dois pedacos, do tipo o que é MI e conceitos fundamentais (behavioural vs mechanistic understanding, polysemanticity, features, circuitos),. discutir algumas tecnicas relevantes, o que elas fazem, o que elas tem de resultados e suas limitacoes. entre elas eu citaria linear probes, logit lens, transcoders,
