# Beyond Visual Understanding
[Project page](https://river-zhang.github.io/bvu-bench/) · Zhejiang University

This repository hosts the project website, research film, sampled stroke replays and results table. It does not contain the evaluation pipeline or manuscript sources.

Edit `results-data.js` to update model scores in Table 1. Each model has one row with named metrics. Use `null` for an unmeasured value. The table formats each metric and highlights column leaders automatically.

Edit `resources.js` to set the public arXiv, research code and Hugging Face links. GitHub Pages serves the root of `main` directly. No build step is required.

Examples include images from COCO, RefCOCOg, ReasonSeg, Hypersim, MPI Sintel, GIE-Bench and prompts from PartiPrompts. Third-party assets remain subject to their respective source terms.
