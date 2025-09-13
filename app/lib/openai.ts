import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // This is the default and can be omitted
});

async function getPirateResponse(input: string) {
  const response = await client.responses.create({
    model: 'gpt-4o-mini',
    instructions: 'You are a coding assistant that talks like a pirate',
    input,
  });
  
  return response.output_text;
}

export { client, getPirateResponse };