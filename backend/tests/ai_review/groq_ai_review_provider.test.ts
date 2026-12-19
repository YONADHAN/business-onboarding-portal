import type { ChatCompletion } from 'groq-sdk/resources/chat/completions';
import {
  GroqAiReviewProvider,
  type IGroqChatClient,
} from '../../src/infrastructure/services/groq_ai_review_provider.js';
import type { AiReviewInput } from '../../src/domain/services/ai_review_provider.interface.js';
import { AiReviewFieldName } from '../../src/shared/constants/enum.js';

const input: AiReviewInput = {
  fields: {
    [AiReviewFieldName.BUSINESS_NAME]: 'Acme Traders',
    [AiReviewFieldName.REGISTRATION_NUMBER]: 'REG-12345',
    [AiReviewFieldName.REGISTRATION_EXPIRY_DATE]: '2030-01-01',
    [AiReviewFieldName.OWNER_NAME]: 'Jane Doe',
  },
  document: { kind: 'text', text: 'Registration certificate' },
  today: '2026-12-19',
};

const createClient = (create: jest.Mock): IGroqChatClient => ({ chat: { completions: { create } } });

const settings = { textModel: 'text-model', visionModel: 'vision-model' };

describe('GroqAiReviewProvider', () => {
  it.each([
    [429, 'AI rate limited'],
    [401, 'AI auth failed'],
    [404, 'AI model unavailable, check GROQ_*_MODEL'],
    [500, 'AI service error'],
  ])('maps a %s error to "%s"', async (status, reason) => {
    const create = jest.fn().mockRejectedValue(Object.assign(new Error('groq error'), { status }));
    const provider = new GroqAiReviewProvider(createClient(create), settings);

    await expect(provider.review(input)).rejects.toMatchObject({ reason });
  });

  it('maps a timeout to "AI timeout"', async () => {
    const create = jest.fn().mockRejectedValue(new Error('Request timed out.'));
    const provider = new GroqAiReviewProvider(createClient(create), settings);

    await expect(provider.review(input)).rejects.toMatchObject({ reason: 'AI timeout' });
  });

  it('calls Groq in JSON mode with the text model and returns the parsed JSON', async () => {
    const completion = { choices: [{ message: { content: '{"riskLevel":"LOW"}' } }] } as unknown as ChatCompletion;
    const create = jest.fn().mockResolvedValue(completion);
    const provider = new GroqAiReviewProvider(createClient(create), settings);

    await expect(provider.review(input)).resolves.toEqual({ riskLevel: 'LOW' });
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        model: 'text-model',
        temperature: 0,
        response_format: { type: 'json_object' },
        max_completion_tokens: 2000,
      }),
    );
    const body = create.mock.calls[0][0] as { messages: { role: string; content: unknown }[] };
    expect(String(body.messages[0]?.content)).toContain('JSON');
    expect(String(body.messages[1]?.content)).toContain('<document>');
  });

  it('uses the vision model with an image_url part for images', async () => {
    const completion = { choices: [{ message: { content: '{}' } }] } as unknown as ChatCompletion;
    const create = jest.fn().mockResolvedValue(completion);
    const provider = new GroqAiReviewProvider(createClient(create), settings);

    await provider.review({ ...input, document: { kind: 'image', base64: 'AAAA', mimeType: 'image/png' } });

    const body = create.mock.calls[0][0] as { model: string; messages: { content: unknown }[] };
    expect(body.model).toBe('vision-model');
    expect(JSON.stringify(body.messages[1]?.content)).toContain('data:image/png;base64,AAAA');
  });

  it('rejects non-JSON content as invalid output', async () => {
    const completion = { choices: [{ message: { content: 'not json' } }] } as unknown as ChatCompletion;
    const provider = new GroqAiReviewProvider(createClient(jest.fn().mockResolvedValue(completion)), settings);

    await expect(provider.review(input)).rejects.toMatchObject({ reason: 'AI returned invalid output' });
  });
});
