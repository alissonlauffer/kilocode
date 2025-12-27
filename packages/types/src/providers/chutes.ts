import type { ModelInfo } from "../model.js"

// https://llm.chutes.ai/v1 (OpenAI compatible)
export type ChutesModelId =
	| "Qwen/Qwen3-32B"
	| "tngtech/DeepSeek-TNG-R1T2-Chimera"
	| "deepseek-ai/DeepSeek-V3-0324-TEE"
	| "deepseek-ai/DeepSeek-V3.2-TEE"
	| "chutesai/Mistral-Small-3.1-24B-Instruct-2503"
	| "NousResearch/DeepHermes-3-Mistral-24B-Preview"
	| "tngtech/DeepSeek-R1T-Chimera"
	| "Qwen/Qwen3-235B-A22B-Instruct-2507"
	| "Qwen/Qwen3-14B"
	| "zai-org/GLM-4.6-TEE"
	| "unsloth/gemma-3-4b-it"
	| "deepseek-ai/DeepSeek-V3"
	| "zai-org/GLM-4.7-TEE"
	| "NousResearch/Hermes-4-405B-FP8"
	| "NousResearch/Hermes-4-70B"
	| "deepseek-ai/DeepSeek-R1-0528-TEE"
	| "unsloth/Mistral-Small-24B-Instruct-2501"
	| "moonshotai/Kimi-K2-Instruct-0905"
	| "openai/gpt-oss-120b-TEE"
	| "deepseek-ai/DeepSeek-V3.1-TEE"
	| "deepseek-ai/DeepSeek-V3.1-Terminus-TEE"
	| "tngtech/TNG-R1T-Chimera-TEE"
	| "unsloth/gemma-3-27b-it"
	| "chutesai/Mistral-Small-3.2-24B-Instruct-2506"
	| "Qwen/Qwen2.5-Coder-32B-Instruct"
	| "deepseek-ai/DeepSeek-R1-Distill-Llama-70B"
	| "moonshotai/Kimi-K2-Thinking-TEE"
	| "deepseek-ai/DeepSeek-R1"
	| "zai-org/GLM-4.5-TEE"
	| "unsloth/Mistral-Nemo-Instruct-2407"
	| "OpenGVLab/InternVL3-78B"
	| "Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8-TEE"
	| "Qwen/Qwen3-30B-A3B-Instruct-2507"
	| "zai-org/GLM-4.5-Air"
	| "zai-org/GLM-4.6V"
	| "Qwen/Qwen3-235B-A22B-Thinking-2507"
	| "unsloth/gemma-3-12b-it"
	| "Qwen/Qwen2.5-VL-72B-Instruct"
	| "openai/gpt-oss-20b"
	| "Qwen/Qwen3-Next-80B-A3B-Instruct"
	| "Qwen/Qwen3-VL-235B-A22B-Thinking"
	| "Qwen/Qwen2.5-VL-32B-Instruct"
	| "MiniMaxAI/MiniMax-M2.1-TEE"
	| "deepseek-ai/DeepSeek-V3.2-Speciale-TEE"
	| "Qwen/Qwen3-235B-A22B"
	| "Qwen/Qwen2.5-72B-Instruct"
	| "Qwen/Qwen3-VL-235B-A22B-Instruct"
	| "XiaomiMiMo/MiMo-V2-Flash"
	| "MiniMaxAI/MiniMax-M2"
	| "Qwen/Qwen3-30B-A3B"
	| "Alibaba-NLP/Tongyi-DeepResearch-30B-A3B"
	| "deepseek-ai/DeepSeek-V3.1"
	| "nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16"
	| "mistralai/Devstral-2-123B-Instruct-2512"
	| "NousResearch/Hermes-4.3-36B"
	| "ArliAI/QwQ-32B-ArliAI-RpR-v1"
	| "Qwen/Qwen3Guard-Gen-0.6B"
	| "NousResearch/Hermes-4-14B"
	| "rednote-hilab/dots.ocr"

export const chutesDefaultModelId: ChutesModelId = "deepseek-ai/DeepSeek-R1-0528-TEE"

export const chutesModels = {
	"Qwen/Qwen3-32B": {
		maxTokens: 40960,
		contextWindow: 40960,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.08,
		outputPrice: 0.24,
		description: "Qwen3 32B model.",
	},
	"tngtech/DeepSeek-TNG-R1T2-Chimera": {
		maxTokens: 163840,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "TNGTech DeepSeek TNG R1T2 Chimera model.",
	},
	"deepseek-ai/DeepSeek-V3-0324-TEE": {
		maxTokens: 65536,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.24,
		outputPrice: 0.84,
		description: "DeepSeek V3 0324 TEE model.",
	},
	"deepseek-ai/DeepSeek-V3.2-TEE": {
		maxTokens: 16384,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.27,
		outputPrice: 0.41,
		description: "DeepSeek V3.2 TEE model.",
	},
	"chutesai/Mistral-Small-3.1-24B-Instruct-2503": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.03,
		outputPrice: 0.11,
		description: "ChutesAI Mistral Small 3.1 24B Instruct 2503 model.",
	},
	"NousResearch/DeepHermes-3-Mistral-24B-Preview": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.02,
		outputPrice: 0.1,
		description: "NousResearch DeepHermes 3 Mistral 24B Preview model.",
	},
	"tngtech/DeepSeek-R1T-Chimera": {
		maxTokens: 163840,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "TNGTech DeepSeek R1T Chimera model.",
	},
	"Qwen/Qwen3-235B-A22B-Instruct-2507": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.08,
		outputPrice: 0.55,
		description: "Qwen3 235B A22B Instruct 2507 model with 262K context window.",
	},
	"Qwen/Qwen3-14B": {
		maxTokens: 40960,
		contextWindow: 40960,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.05,
		outputPrice: 0.22,
		description: "Qwen3 14B model.",
	},
	"zai-org/GLM-4.6-TEE": {
		maxTokens: 65536,
		contextWindow: 202752,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.4,
		outputPrice: 1.75,
		description: "GLM-4.6 TEE model with 200K context window.",
	},
	"unsloth/gemma-3-4b-it": {
		maxTokens: 96000,
		contextWindow: 96000,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.01,
		outputPrice: 0.03,
		description: "Unsloth Gemma 3 4B IT model.",
	},
	"deepseek-ai/DeepSeek-V3": {
		maxTokens: 163840,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "DeepSeek V3 model.",
	},
	"zai-org/GLM-4.7-TEE": {
		maxTokens: 65535,
		contextWindow: 202752,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.4,
		outputPrice: 1.5,
		description: "GLM-4.7 TEE model with 200K context window.",
	},
	"NousResearch/Hermes-4-405B-FP8": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "NousResearch Hermes 4 405B FP8 model.",
	},
	"NousResearch/Hermes-4-70B": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.11,
		outputPrice: 0.38,
		description: "NousResearch Hermes 4 70B model.",
	},
	"deepseek-ai/DeepSeek-R1-0528-TEE": {
		maxTokens: 163840,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.4,
		outputPrice: 1.75,
		description: "DeepSeek R1 0528 TEE model.",
	},
	"unsloth/Mistral-Small-24B-Instruct-2501": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.03,
		outputPrice: 0.11,
		description: "Unsloth Mistral Small 24B Instruct 2501 model.",
	},
	"moonshotai/Kimi-K2-Instruct-0905": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.39,
		outputPrice: 1.9,
		description: "Moonshot AI Kimi K2 Instruct 0905 model with 256k context window.",
	},
	"openai/gpt-oss-120b-TEE": {
		maxTokens: 65536,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.04,
		outputPrice: 0.25,
		description: "OpenAI GPT OSS 120B TEE model.",
	},
	"deepseek-ai/DeepSeek-V3.1-TEE": {
		maxTokens: 65536,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.2,
		outputPrice: 0.8,
		description: "DeepSeek V3.1 TEE model.",
	},
	"deepseek-ai/DeepSeek-V3.1-Terminus-TEE": {
		maxTokens: 65536,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.23,
		outputPrice: 0.9,
		description: "DeepSeek V3.1 Terminus TEE model.",
	},
	"tngtech/TNG-R1T-Chimera-TEE": {
		maxTokens: 65536,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "TNGTech TNG R1T Chimera TEE model.",
	},
	"unsloth/gemma-3-27b-it": {
		maxTokens: 96000,
		contextWindow: 96000,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.04,
		outputPrice: 0.15,
		description: "Unsloth Gemma 3 27B IT model.",
	},
	"chutesai/Mistral-Small-3.2-24B-Instruct-2506": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.06,
		outputPrice: 0.18,
		description: "ChutesAI Mistral Small 3.2 24B Instruct 2506 model.",
	},
	"Qwen/Qwen2.5-Coder-32B-Instruct": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.03,
		outputPrice: 0.11,
		description: "Qwen2.5 Coder 32B Instruct model.",
	},
	"deepseek-ai/DeepSeek-R1-Distill-Llama-70B": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.03,
		outputPrice: 0.11,
		description: "DeepSeek R1 Distill Llama 70B model.",
	},
	"moonshotai/Kimi-K2-Thinking-TEE": {
		maxTokens: 65535,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.4,
		outputPrice: 1.75,
		description: "Moonshot AI Kimi K2 Thinking TEE model.",
	},
	"deepseek-ai/DeepSeek-R1": {
		maxTokens: 163840,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "DeepSeek R1 model.",
	},
	"zai-org/GLM-4.5-TEE": {
		maxTokens: 65536,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.35,
		outputPrice: 1.55,
		description: "GLM-4.5 TEE model with 128K context window.",
	},
	"unsloth/Mistral-Nemo-Instruct-2407": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.02,
		outputPrice: 0.04,
		description: "Unsloth Mistral Nemo Instruct model.",
	},
	"OpenGVLab/InternVL3-78B": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.1,
		outputPrice: 0.39,
		description: "OpenGVLab InternVL3 78B vision-language model.",
	},
	"Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8-TEE": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.22,
		outputPrice: 0.95,
		description: "Qwen3 Coder 480B A35B Instruct FP8 TEE model.",
	},
	"Qwen/Qwen3-30B-A3B-Instruct-2507": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.08,
		outputPrice: 0.33,
		description: "Qwen3 30B A3B Instruct 2507 model.",
	},
	"zai-org/GLM-4.5-Air": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.05,
		outputPrice: 0.22,
		description: "GLM-4.5-Air model with 131,072 token context window.",
	},
	"zai-org/GLM-4.6V": {
		maxTokens: 65536,
		contextWindow: 131072,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 0.9,
		description: "GLM-4.6V vision-language model.",
	},
	"Qwen/Qwen3-235B-A22B-Thinking-2507": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.11,
		outputPrice: 0.6,
		description: "Qwen3 235B A22B Thinking 2507 model with 262K context window.",
	},
	"unsloth/gemma-3-12b-it": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.03,
		outputPrice: 0.1,
		description: "Unsloth Gemma 3 12B IT model.",
	},
	"Qwen/Qwen2.5-VL-72B-Instruct": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.07,
		outputPrice: 0.26,
		description: "Qwen2.5 VL 72B Instruct vision-language model.",
	},
	"openai/gpt-oss-20b": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.02,
		outputPrice: 0.1,
		description: "OpenAI GPT OSS 20B model.",
	},
	"Qwen/Qwen3-Next-80B-A3B-Instruct": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.1,
		outputPrice: 0.8,
		description: "Qwen3 Next 80B A3B Instruct model.",
	},
	"Qwen/Qwen3-VL-235B-A22B-Thinking": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "Qwen3 VL 235B A22B Thinking vision-language model.",
	},
	"Qwen/Qwen2.5-VL-32B-Instruct": {
		maxTokens: 16384,
		contextWindow: 16384,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.05,
		outputPrice: 0.22,
		description: "Qwen2.5 VL 32B Instruct vision-language model.",
	},
	"MiniMaxAI/MiniMax-M2.1-TEE": {
		maxTokens: 65536,
		contextWindow: 196608,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "MiniMaxAI MiniMax M2.1 TEE model.",
	},
	"deepseek-ai/DeepSeek-V3.2-Speciale-TEE": {
		maxTokens: 65536,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.27,
		outputPrice: 0.41,
		description: "DeepSeek V3.2 Speciale TEE model.",
	},
	"Qwen/Qwen3-235B-A22B": {
		maxTokens: 40960,
		contextWindow: 40960,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "Qwen3 235B A22B model.",
	},
	"Qwen/Qwen2.5-72B-Instruct": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.13,
		outputPrice: 0.52,
		description: "Qwen2.5 72B Instruct model.",
	},
	"Qwen/Qwen3-VL-235B-A22B-Instruct": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.3,
		outputPrice: 1.2,
		description: "Qwen3 VL 235B A22B Instruct vision-language model.",
	},
	"XiaomiMiMo/MiMo-V2-Flash": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.17,
		outputPrice: 0.65,
		description: "XiaomiMiMo MiMo V2 Flash model.",
	},
	"MiniMaxAI/MiniMax-M2": {
		maxTokens: 196608,
		contextWindow: 196608,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.26,
		outputPrice: 1.02,
		description: "MiniMaxAI MiniMax M2 model.",
	},
	"Qwen/Qwen3-30B-A3B": {
		maxTokens: 40960,
		contextWindow: 40960,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.06,
		outputPrice: 0.22,
		description: "Qwen3 30B A3B model.",
	},
	"Alibaba-NLP/Tongyi-DeepResearch-30B-A3B": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.1,
		outputPrice: 0.39,
		description: "Alibaba-NLP Tongyi DeepResearch 30B A3B model.",
	},
	"deepseek-ai/DeepSeek-V3.1": {
		maxTokens: 65536,
		contextWindow: 163840,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.2,
		outputPrice: 0.8,
		description: "DeepSeek V3.1 model.",
	},
	"nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16": {
		maxTokens: 262144,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.06,
		outputPrice: 0.24,
		description: "NVIDIA Nemotron 3 Nano 30B A3B BF16 model.",
	},
	"mistralai/Devstral-2-123B-Instruct-2512": {
		maxTokens: 65536,
		contextWindow: 262144,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.05,
		outputPrice: 0.22,
		description: "MistralAI Devstral 2 123B Instruct 2512 model.",
	},
	"NousResearch/Hermes-4.3-36B": {
		maxTokens: 524288,
		contextWindow: 524288,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.1,
		outputPrice: 0.39,
		description: "NousResearch Hermes 4.3 36B model.",
	},
	"ArliAI/QwQ-32B-ArliAI-RpR-v1": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.03,
		outputPrice: 0.11,
		description: "ArliAI QwQ 32B ArliAI RpR v1 model.",
	},
	"Qwen/Qwen3Guard-Gen-0.6B": {
		maxTokens: 32768,
		contextWindow: 32768,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.01,
		outputPrice: 0.01,
		description: "Qwen3 Guard Gen 0.6B model.",
	},
	"NousResearch/Hermes-4-14B": {
		maxTokens: 40960,
		contextWindow: 40960,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.01,
		outputPrice: 0.05,
		description: "NousResearch Hermes 4 14B model.",
	},
	"rednote-hilab/dots.ocr": {
		maxTokens: 131072,
		contextWindow: 131072,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.01,
		outputPrice: 0.01,
		description: "RedNote Hilab Dots OCR model.",
	},
} as const satisfies Record<string, ModelInfo>

export const chutesDefaultModelInfo: ModelInfo = chutesModels[chutesDefaultModelId]
