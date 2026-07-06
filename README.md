# MiniRouter Optimization Challenge

Evolve the world's smallest routing head. Beat the baseline. Win the pool.

The **MiniRouter** is a ~10K-parameter neural head that decides *which* LLM to call and in *what role* — Thinker, Worker, or Verifier. This competition challenges you to design a better head.

[View the competition site →](https://tmimmanuel.github.io/minirouter-competition)

## Competition Details

- **Task:** Optimize the routing head of MiniRouter (TRINITY coordinator)
- **Encoder:** Frozen 0.6B model producing 1024-dim hidden states
- **Training:** Separable CMA-ES (evolution strategy)
- **Evaluation:** Macro-average accuracy across GSM8K, MMLU, MATH, HumanEval, BBH
- **Prize Pool:** $850 (1st: $500, 2nd: $250, 3rd: $100)
- **Deadline:** September 1, 2026

## Structure

```
├── index.html          # Landing page
├── leaderboard.html    # Full leaderboard
├── rules.html          # Competition rules
├── submit.html         # Submission instructions
├── css/
│   └── style.css       # Styles
└── js/
    ├── leaderboard.js  # Leaderboard rendering
    └── upload.js       # File upload handling
```

## Development

Just open any `.html` file in a browser. No build step needed.

## License

MIT
