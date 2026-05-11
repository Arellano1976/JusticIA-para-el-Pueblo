import Anthropic from '@anthropic-ai/sdk';

let _anthropic: Anthropic | undefined;

export const anthropic = new Proxy({} as Anthropic, {
  get(_target, prop, receiver) {
    if (!_anthropic) {
      _anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY!,
        // Timeout bajo el umbral de 10 min del SDK para evitar el error
        // "Streaming is required for operations that may take longer than 10 minutes"
        timeout: 290_000,
      });
    }
    return Reflect.get(_anthropic, prop, receiver);
  },
});
