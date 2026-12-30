---
title: "Managing structures that deteriorate together"
---

Revised in December 2026. Based on [a paper with C. P. Andriotis, K. G. Papakonstantinou and P. Rigo](https://doi.org/10.1016/j.ress.2023.109144).

Welded joints in the same offshore structure often share their loads and their manufacturing. When a fatigue crack is found in one joint, the estimated failure probability of the other joints should increase as well. Many maintenance planning methods treat each component as independent, because the number of states of the joint problem grows exponentially with the number of components.

## Keeping the problem tractable

We describe the condition of one component by 930 states, defined by crack depth and deterioration rate. Ten components described jointly would need 930<sup>10</sup> states. We let the components depend on a small number of shared random variables. Once those are known, the components can be treated separately, and the most general case we studied needs about 6 × 10<sup>7</sup> states. Through the shared variables, a crack detected in one component updates the estimates for the others.

## Learning when to inspect and repair

Each component is assigned an agent, a neural network that chooses between inspection, repair and no action. During training, a single critic evaluates the whole system, so the agents learn from the total cost and the risk of system failure.

## What we found

We compared the learned policies with heuristic rules whose parameters had been optimized. In a system that needs nine of its ten components, life-cycle costs were 9.7% to 21.9% lower. In a steel frame with 22 fatigue-critical locations, they were 20.1% to 22.8% lower. In the first system, the difference was larger when inspections and repairs were planned separately than when they shared a campaign cost.

With a campaign cost, the policies grouped inspections in the same year. In the steel frame, they repaired mainly the locations that matter most to the reliability of the whole structure.

## Limitations

The correlation between components has to be specified in advance. Training took 30 to 46 hours for the ten-component system and 85 to 96 hours for the frame.
