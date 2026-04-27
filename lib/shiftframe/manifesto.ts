// The Steel Gate: These rules protect the creative integrity of the platform.
export const checkManifesto = (text: string) => {
  // We're targeting words that signal 'clout chasing' or 'toxic' social habits.
  const bannedTerms = [
    'clout', 
    'followers', 
    'toxic', 
    'ratio', 
    'canceled', 
    'viral', 
    'algorithm',
    'likes',
    'views'
  ];
  
  const found = bannedTerms.filter(term => text.toLowerCase().includes(term));
  
  return {
    isClean: found.length === 0,
    violations: found
  };
};