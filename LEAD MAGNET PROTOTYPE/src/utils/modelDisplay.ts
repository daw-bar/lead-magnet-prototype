export function getModelDisplayName(modelName: string): string {
  const lowerName = modelName.toLowerCase();

  if (lowerName.includes('gpt')) {
    return 'ChatGPT';
  }

  if (lowerName.includes('claude')) {
    return 'Claude';
  }

  if (lowerName.includes('gemini')) {
    return 'Gemini';
  }

  if (lowerName.includes('sonar') || lowerName.includes('perplexity')) {
    return 'Perplexity';
  }

  return modelName;
}
