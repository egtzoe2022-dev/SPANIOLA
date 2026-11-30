import type { CharacterId } from "@/lib/character";

export type OrpheusProvider = "local" | "groq" | "huggingface" | "none";
export type TtsProvider = "elevenlabs" | OrpheusProvider;
export type TtsEnginePreference = "auto" | "orpheus" | "elevenlabs" | "device";

export type OrpheusConfig = {
  configured: boolean;
  provider: OrpheusProvider;
  endpoint: string | null;
  model: string;
  boyVoice: string;
  girlVoice: string;
};

export type ElevenLabsConfig = {
  configured: boolean;
  endpoint: string;
  model: string;
  boyVoiceId: string;
  girlVoiceId: string;
};

export type UnifiedTtsConfig = {
  configured: boolean;
  activeProvider: TtsProvider;
  orpheus: OrpheusConfig;
  elevenLabs: ElevenLabsConfig;
};

export const ORPHEUS_VOICES = {
  boy: ["leo", "dan", "zac"] as const,
  girl: ["tara", "leah", "mia", "jess", "zoe"] as const,
};

export function resolveOrpheusVoice(
  gender: CharacterId,
  config?: Pick<OrpheusConfig, "boyVoice" | "girlVoice">,
): string {
  return gender === "boy" ? (config?.boyVoice || "leo") : (config?.girlVoice || "tara");
}

export function resolveElevenLabsVoiceId(
  gender: CharacterId,
  config?: Pick<ElevenLabsConfig, "boyVoiceId" | "girlVoiceId">,
): string {
  return gender === "boy"
    ? (config?.boyVoiceId || "ErXwobaYiN019PkySvjV")
    : (config?.girlVoiceId || "EXAVITQu4vr4xnSDxMaL");
}

export function detectOrpheusConfig(env: Record<string, string | undefined> = process.env): OrpheusConfig {
  const boyVoice = (env.ORPHEUS_VOICE_BOY || "leo").trim() || "leo";
  const girlVoice = (env.ORPHEUS_VOICE_GIRL || "tara").trim() || "tara";
  const localUrl = env.ORPHEUS_API_URL?.trim();

  if (localUrl) {
    const normalized = localUrl.endsWith("/audio/speech")
      ? localUrl
      : `${localUrl.replace(/\/+$/, "")}/v1/audio/speech`;
    return {
      configured: true,
      provider: "local",
      endpoint: normalized,
      model: env.ORPHEUS_MODEL?.trim() || "orpheus-3b-spanish-ft",
      boyVoice,
      girlVoice,
    };
  }

  if (env.GROQ_API_KEY?.trim()) {
    return {
      configured: true,
      provider: "groq",
      endpoint: "https://api.groq.com/openai/v1/audio/speech",
      model: env.ORPHEUS_GROQ_MODEL?.trim() || "canopylabs/orpheus-v1-english",
      boyVoice,
      girlVoice,
    };
  }

  if (env.HF_TOKEN?.trim()) {
    const hfModel = env.ORPHEUS_HF_MODEL?.trim() || "canopylabs/orpheus-3b-0.1-ft";
    return {
      configured: true,
      provider: "huggingface",
      endpoint: `https://router.huggingface.co/hf-inference/models/${hfModel}`,
      model: hfModel,
      boyVoice,
      girlVoice,
    };
  }

  return {
    configured: false,
    provider: "none",
    endpoint: null,
    model: "canopylabs/orpheus-3b-multilingual",
    boyVoice,
    girlVoice,
  };
}

export function detectElevenLabsConfig(env: Record<string, string | undefined> = process.env): ElevenLabsConfig {
  const key = env.ELEVENLABS_API_KEY?.trim();
  return {
    configured: Boolean(key),
    endpoint: "https://api.elevenlabs.io/v1/text-to-speech",
    model: env.ELEVENLABS_MODEL?.trim() || "eleven_multilingual_v2",
    boyVoiceId: env.ELEVENLABS_VOICE_BOY?.trim() || "ErXwobaYiN019PkySvjV",
    girlVoiceId: env.ELEVENLABS_VOICE_GIRL?.trim() || "EXAVITQu4vr4xnSDxMaL",
  };
}

export function detectUnifiedTtsConfig(
  env: Record<string, string | undefined> = process.env,
  preferred: TtsEnginePreference = "auto",
): UnifiedTtsConfig {
  const orpheus = detectOrpheusConfig(env);
  const elevenLabs = detectElevenLabsConfig(env);

  if (preferred === "device") {
    return { configured: false, activeProvider: "none", orpheus, elevenLabs };
  }
  if (preferred === "elevenlabs") {
    return {
      configured: elevenLabs.configured,
      activeProvider: elevenLabs.configured ? "elevenlabs" : "none",
      orpheus,
      elevenLabs,
    };
  }
  if (preferred === "orpheus") {
    return {
      configured: orpheus.configured,
      activeProvider: orpheus.configured ? orpheus.provider : "none",
      orpheus,
      elevenLabs,
    };
  }

  // Auto mode: prefer Orpheus if configured, otherwise ElevenLabs if configured
  if (orpheus.configured) {
    return { configured: true, activeProvider: orpheus.provider, orpheus, elevenLabs };
  }
  if (elevenLabs.configured) {
    return { configured: true, activeProvider: "elevenlabs", orpheus, elevenLabs };
  }
  return { configured: false, activeProvider: "none", orpheus, elevenLabs };
}

export function formatOrpheusInput(text: string): string {
  return text.replace(/\s+/g, " ").trim().slice(0, 600);
}
