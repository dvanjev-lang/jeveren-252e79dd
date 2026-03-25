# ModelScout

> Instant AI model compatibility checker for your hardware

[![npm version](https://img.shields.io/npm/v/modelscout)](https://www.npmjs.com/package/modelscout)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Stars](https://img.shields.io/github/stars/jeveren-252e79dd/modelscout)](https://github.com/jeveren-252e79dd/modelscout)

ModelScout scans your local hardware, queries the Hugging Face model database, and instantly shows which AI models you can run — complete with VRAM estimates and benchmark scores.

---

## What it does

```
$ modelscout scan

🔍 Scanning hardware...
✓ GPU: NVIDIA RTX 4070 (12GB VRAM)
✓ RAM: 32GB DDR5
✓ CPU: AMD Ryzen 9 7900X (12 cores)

📦 Fetching compatible models from Hugging Face...

┌─────────────────────────────────┬──────────┬───────────┬──────────────┐
│ Model                           │ VRAM     │ Score     │ Status       │
├─────────────────────────────────┼──────────┼───────────┼──────────────┤
│ mistralai/Mistral-7B-v0.1       │ 6.2 GB   │ 78.4      │ ✅ Runs      │
│ meta-llama/Llama-2-13b-chat-hf  │ 11.8 GB  │ 83.1      │ ✅ Runs      │
│ meta-llama/Llama-2-70b-chat-hf  │ 48.0 GB  │ 91.2      │ ❌ Too large │
│ TheBloke/CodeLlama-7B-Q4_K_M    │ 4.1 GB   │ 74.9      │ ✅ Runs      │
│ stabilityai/stablelm-2-12b      │ 11.2 GB  │ 79.6      │ ✅ Runs      │
└─────────────────────────────────┴──────────┴───────────┴──────────────┘

4 models compatible with your hardware.
Run `modelscout info <model>` for details.
```

---

## Requirements

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher
- Windows 10+, macOS 12+, or Linux (Ubuntu 20.04+)
- Internet connection for Hugging Face API queries

GPU support:
- NVIDIA (CUDA 11.8+) — full VRAM detection
- AMD (ROCm 5.4+) — full VRAM detection
- Apple Silicon (M1/M2/M3) — unified memory detection
- CPU-only — RAM-based compatibility

---

## Installation

### Global CLI (recommended)

```bash
npm install -g modelscout
```

### Run without installing

```bash
npx modelscout scan
```

### From source

```bash
git clone https://github.com/jeveren-252e79dd/modelscout.git
cd modelscout
npm install
npm run build
npm link
```

---

## Quick Start

**1. Scan your hardware and list compatible models:**

```bash
modelscout scan
```

**2. Filter by task type:**

```bash
modelscout scan --task text-generation
modelscout scan --task image-classification
modelscout scan --task code-generation
```

**3. Set a custom VRAM budget:**

```bash
modelscout scan --vram 8
```

**4. Get detailed info on a specific model:**

```bash
modelscout info mistralai/Mistral-7B-v0.1
```

**5. Show top models by benchmark score:**

```bash
modelscout top --limit 20
```

---

## All Commands

### `modelscout scan`

Scans hardware and lists compatible models.

| Flag | Description | Default |
|------|-------------|---------|
| `--task <type>` | Filter by task (text-generation, code, vision, etc.) | all |
| `--vram <GB>` | Override detected VRAM budget | auto-detect |
| `--min-score <n>` | Minimum benchmark score (0–100) | 0 |
| `--limit <n>` | Max number of results | 25 |
| `--json` | Output raw JSON | false |
| `--no-color` | Disable colored output | false |
| `--quantized` | Include quantized model variants | true |

**Examples:**

```bash
# Show top 10 text generation models with score above 70
modelscout scan --task text-generation --min-score 70 --limit 10

# Export results as JSON for scripting
modelscout scan --json > compatible_models.json

# Simulate a different GPU budget
modelscout scan --vram 24
```

---

### `modelscout info <model>`

Shows detailed stats for a specific Hugging Face model.

```bash
modelscout info meta-llama/Llama-2-13b-chat-hf
```

Output includes:
- VRAM requirement (full precision + quantized variants)
- Benchmark scores (MMLU, HumanEval, HellaSwag, etc.)
- Hardware compatibility verdict for your system
- Download size
- License
- Recommended inference settings

---

### `modelscout hardware`

Shows your detected hardware specs.

```bash
modelscout hardware
```

```
Hardware Report
───────────────────────────────────────
GPU:    NVIDIA RTX 4070 Ti
VRAM:   12 GB (GDDR6X)
CUDA:   12.1
RAM:    32 GB DDR5
CPU:    AMD Ryzen 9 7900X @ 4.7GHz
Cores:  12 physical / 24 logical
OS:     Ubuntu 22.04.3 LTS
───────────────────────────────────────
Estimated FP16 budget: 11.4 GB
Estimated INT4 budget: ~46B parameters
```

---

### `modelscout top`

Shows the highest-scoring models your hardware can run.

```bash
modelscout top
modelscout top --limit 50 --task code-generation
```

---

### `modelscout update`

Updates the local benchmark cache.

```bash
modelscout update
```

The benchmark database is cached locally at `~/.modelscout/cache.json` and refreshed automatically every 24 hours, or manually with this command.

---

## Configuration

Create `~/.modelscout/config.json` to set persistent defaults:

```json
{
  "defaultLimit": 20,
  "defaultTask": "text-generation",
  "minScore": 60,
  "includeQuantized": true,
  "colorOutput": true,
  "apiKey": "your_premium_api_key_here"
}
```

Or use environment variables:

```bash
export MODELSCOUT_API_KEY=your_key_here
export MODELSCOUT_DEFAULT_TASK=text-generation
export MODELSCOUT_MIN_SCORE=65
```

---

## Premium API

The free CLI uses a public benchmark cache that refreshes daily.

**ModelScout Premium** ($15/mo) gives you:

| Feature | Free | Premium |
|---------|------|---------|
| Hardware scan | ✅ | ✅ |
| Basic model list | ✅ | ✅ |
| Benchmark scores | ✅ cached | ✅ live |
| Benchmark database | 500 models | 15,000+ models |
| Hardware recommendations | ❌ | ✅ |
| Cloud inference API | ❌ | ✅ |
| Priority updates | ❌ | ✅ |
| Team seats | ❌ | ✅ |

**Get an API key:** [modelscout.dev/pricing](https://modelscout.dev/pricing)

**Activate premium:**

```bash
modelscout auth login
# or
modelscout auth set-key YOUR_API_KEY
```

---

## Web Dashboard

The web interface at [modelscout.dev](https://modelscout.dev) lets you:

- Browse the full model database in your browser
- Enter your specs manually (no CLI install needed)
- Compare models side-by-side
- Share hardware profiles with your team

---

## How VRAM Estimation Works

ModelScout calculates VRAM requirements using:

```
VRAM (FP16) = parameters × 2 bytes + overhead
VRAM (INT8) = parameters × 1 byte + overhead
VRAM (INT4) = parameters × 0.5 bytes + overhead
```

Overhead includes KV cache, activation memory, and framework buffers. These estimates are validated against real benchmark runs in the database.

For quantized models (GGUF, GPTQ, AWQ), we use the actual reported sizes from the Hugging Face model card.

---

## Supported Model Types

| Task | Examples |
|------|----------|
| Text generation | LLaMA, Mistral, Falcon, MPT |
| Code generation | CodeLlama, StarCoder, DeepSeekCoder |
| Chat / instruction | Alpaca, Vicuna, OpenHermes |
| Embeddings | sentence-transformers, BGE, E5 |
| Image generation | Stable Diffusion, SDXL, Kandinsky |
| Vision-language | LLaVA, InstructBLIP, CogVLM |
| Audio | Whisper, MusicGen, AudioCraft |
| Image classification | ViT, ConvNeXT, EfficientNet |

---

## Scripting & CI Integration

Use `--json` to integrate ModelScout into scripts:

```bash
#!/bin/bash
# Check if Mistral-7B fits before pulling

RESULT=$(modelscout info mistralai/Mistral-7B-v0.1 --json)
COMPATIBLE=$(echo $RESULT | jq '.compatible')

if [ "$COMPATIBLE" = "true" ]; then
  echo "Compatible — pulling model..."
  huggingface-cli download mistralai/Mistral-7B-v0.1
else
  echo "Model too large for this machine. Aborting."
  exit 1
fi
```

---

## Development Setup

```bash
# Clone the repo
git clone https://github.com/jeveren-252e79dd/modelscout.git
cd modelscout

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run the CLI locally
node dist/cli.js scan

# Run tests
npm test

# Build for production
npm run build

# Run the Next.js web dashboard locally
npm run web
# → http://localhost:3000
```

### Project structure

```
modelscout/
├── src/
│   ├── cli/           # CLI entry point and commands
│   ├── scanner/       # Hardware detection modules
│   ├── hf/            # Hugging Face API client
│   ├── benchmark/     # Benchmark database + scoring
│   ├── components/    # Next.js React components
│   ├── app/           # Next.js app router pages
│   └── lib/           # Shared utilities
├── tests/
├── dist/              # Compiled output
└── README.md
```

---

## Contributing

Contributions are welcome. Please open an issue before submitting a large PR.

```bash
# Fork → clone → branch
git checkout -b feature/your-feature

# Make changes, add tests
npm test

# Submit PR against main
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

---

## Troubleshooting

**GPU not detected:**
```bash
# Check NVIDIA
nvidia-smi

# Check AMD
rocm-smi

# Force CPU mode
modelscout scan --cpu-only
```

**Hugging Face rate limit:**
```bash
# Add your HF token to avoid limits
export HF_TOKEN=hf_your_token_here
modelscout scan
```

**Stale benchmark cache:**
```bash
modelscout update --force
```

**Permission error on Linux:**
```bash
sudo npm install -g modelscout
# or use a local npm prefix:
npm config set prefix ~/.local
npm install -g modelscout
```

---

## License

MIT — see [LICENSE](LICENSE)

---

## Links

- **Website:** [modelscout.dev](https://modelscout.dev)
- **npm:** [npmjs.com/package/modelscout](https://www.npmjs.com/package/modelscout)
- **Issues:** [github.com/jeveren-252e79dd/modelscout/issues](https://github.com/jeveren-252e79dd/modelscout/issues)
- **Pricing:** [modelscout.dev/pricing](https://modelscout.dev/pricing)