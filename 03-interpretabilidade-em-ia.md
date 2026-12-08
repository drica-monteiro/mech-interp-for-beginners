---
title: "3. IA Interpretabilidade (como traduzir ai interpretability): uma visão geral"
order: 3
---
<!-- NAO SEI SE VOU MANTER ESSA SECAO -->

Na seção anterior tivemos um brilho do porquê IM é necessária. Mas o campo de interpretabilidade em Inteligência Artificial (IA) é um termo guarda-chuva sob o qual estão várias abordagens que se diferem em como elas são aplicadas e quais conclusões elas fornecem. Aparece uma pergunta central: quando uma análise mecanicista é necessária e quando métodos mais simples são suficientes?



This section discussed different interpretability methods based on the evidence they provide. Behavioural methods measure and analyse model responses to inputs; concept-based methods explain predictions through human-interpretable concepts; input attribution methods identify which parts of the input influence an output; probing tests what information is decodable from representations; mechanistic methods identify and describe internal mechanisms that produce a behaviour. Among them, mechanistic analysis offers the strongest claims, but it is costly, often incomplete, and does not guarantee reliable control. In the next section, we introduce the core concepts on which mechanistic analysis is built

## 3.1 Behavioural Methods



*Page 17*

In general, behavioural evaluations provide a practical way to audit and assess models at scale. They are typically fast, inexpensive, and scalable, requiring only forward passes and comparisons between model outputs and reference answers. Although evaluation results on a finite testing set do not guarantee the mechanism that produced the behaviour of interest (Wani et al., 2026) (which the internal methods below aim to establish, as discussed in Section 2), behavioural methods nonetheless remain essential in practice for rapid iteration during development, prioritising which behaviours warrant deeper investigation, and surface-level safety screening when the cost of mechanistic analysis is prohibitive.

## 3.2 Concept-Based Approaches

<!-- PDF page 17 -->

*Page 17*

Concept-based methods occupy a middle ground: they examine internal representations but typically establish correlational rather than causal claims. However, when combined with interventions such as steering along concept directions and ablating concept-associated components, they become mechanistic by the criteria discussed in Section 1.2.

## 3.3 Input Attribution and Saliency Methods

<!-- PDF page 18 -->

*Page 18*

Input attribution methods aim to identify which input features most influence a model’s outputs. Techniques such as SHAP ([Lundberg & Lee, 2017](https://arxiv.org/abs/1705.07874)), LIME ([Ribeiro et al., 2016](https://arxiv.org/abs/1602.04938)), DeepLIFT ([Shrikumar et al., 2017](https://arxiv.org/abs/1704.02685)), and saliency-based methods ([Simonyan et al., 2014](https://arxiv.org/abs/1312.6034); [Sundararajan et al., 2017](https://arxiv.org/abs/1703.01365); [Zhou et al., 2016](https://arxiv.org/abs/1512.04150); [Selvaraju et al., 2017](https://arxiv.org/abs/1610.02391)) are scalable and widely used for explanation and debugging at the pixel and token levels. However, these methods indicate *which* input features matter for a prediction, but not necessarily *how* the model processes and leverages them.

## 3.4 Representation Probing and Related Post-hoc Analyses

<!-- PDF page 19 -->

*Page 19*

Probing classifiers ([Belinkov, 2022](https://arxiv.org/abs/2102.12452)) assess whether a model’s activations encode particular information by training “lightweight” classifiers—often logistic regression models—on intermediate representations to predict a target property, such as part-of-speech tags, syntactic structure, and gender (Belinkov et al., 2017; [Hewitt & Manning, 2019](https://aclanthology.org/N19-1419/); [Ravfogel et al., 2020](https://arxiv.org/abs/2004.07667)). Originally developed in the NLP community to analyse linguistic structure ([Gupta et al., 2015](https://aclanthology.org/D15-1002/); [Köhn, 2015](https://aclanthology.org/D15-1246/); [Adi et al., 2017](https://arxiv.org/abs/1608.04207)) and used by [Alain & Bengio (2017)](https://arxiv.org/abs/1610.01644) to trace how representations evolve across layers of deep learning models, probes have become one of the most widely used tools in mechanistic interpretability for tasks including, but not limited to, layer-level localisation (Tenney et al., 2019) and detection of latent behaviours ([MacDiarmid et al., 2024](https://www.anthropic.com/research/probes-catch-sleeper-agents)). We discuss the probing methodology, its limitations, and its relationship to causal interpretability in more detail in Section 8.6.

## 3.5 Mechanistic Interpretability Methods

<!-- PDF page 19 -->

*Page 19*

Mechanistic interpretability (MI) methods aim to causally understand model internals, such as the semantic meaning of parameters or activations, and how they relate to model behaviour. They are largely human-centric in the sense that the desired mechanistic understanding is one that humans can interpret and reason about—whether through natural-language descriptions ([Cunningham et al., 2024](https://arxiv.org/abs/2309.08600); [Ameisen et al., 2025](https://transformer-circuits.pub/2025/attribution-graphs/methods.html)), plots of attention patterns ([Clark et al., 2019](https://arxiv.org/abs/1906.04341); [Vig, 2019](https://arxiv.org/abs/1906.05714)), or token distributions ([nostalgebraist, 2020](https://www.lesswrong.com/posts/AcKRB8wDpdaN6v6ru/interpreting-gpt-the-logit-lens); [Belrose et al., 2025](https://arxiv.org/abs/2303.08112); [Gurnee et al., 2026](https://transformer-circuits.pub/2026/workspace/index.html)).

Despite these limitations, MI methods remain promising complementary tools that collectively enable systematic analysis of model internals.

## 3.6 When Mechanistic Understanding Becomes Necessary

<!-- PDF page 19 -->

*Page 19*

The methods we have discussed so far form a correlational-to-causal spectrum: behavioural evaluation establishes *what* a model does, attribution and probing identify *where* relevant information resides, and mechanistic analysis reveals *how* computations produce behaviour. These approaches complement each other: behavioural evaluations help validate mechanistic findings, and behavioural anomalies can motivate mechanistic investigation

For example, a probe can detect deceptive reasoning, but we still need targeted interventions to validate whether the detection is a false alarm; if not, we will further need more rigorous mechanistic analysis to understand why the model deceives

mechanistic methods are most needed for: identifying intents hidden from outputs, such as deception or side quests; understanding the internal mechanism of a model behaviour; verifying the *absence* of a capability (behavioural tests can only confirm presence); or providing safety guarantees that must hold beyond the evaluated input distribution

<!-- PDF page 20 -->

*Page 20*

practical cost, including not only compute but also researcher time, experimental complexity, and slower iteration. These costs position mechanistic methods as a complement to lighter-weight approaches, such as behavioural evaluations, rather than a full replacement.

## 3.7 Limitations of Mechanistic Analysis

<!-- PDF page 20 -->

*Page 20*

Mechanistic interpretability aims to provide causal explanations of model behaviour, but it faces important practical and conceptual limitations. First, mechanistic explanations are often incomplete. An analysis may identify an internal computation (e.g., “This MLP retrieves factual knowledge about Paris”, as identified through causal tracing ([Meng et al., 2022](https://arxiv.org/abs/2202.05262))) that captures a non-trivial causal pathway without identifying all others contributing to the behaviour. This concern makes it hard to tell whether the identified computation is sufficient or just one of several mechanisms jointly implementing the behaviour.

complex behaviours involve interactions across long generation trajectories that are hard to isolate.

Furthermore, an intervention that successfully steers one model’s behaviour on a task may not transfer to another model or setting.

<!-- PDF page 21 -->

*Page 21*

challenges but not fundamental barriers. Active research in areas such as establishing more effective representational units, discovering more robust model properties, developing more efficient circuit-discovery methods, and designing more reliable intervention approaches across distributions is working to address them. Nevertheless, these studies highlight a clear gap between mechanistic explanation and reliable control or safety guarantees


<!-- Add or replace with your own lecture notes here. Keep attribution for any retained or adapted source material. -->
