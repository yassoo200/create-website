async function generateIdea() {
  const ideas = [
    "Minimalist e-commerce layout with AI-driven color palette",
    "Dynamic portfolio with smart recommendations",
    "AI chatbot integration for customer support"
  ]
  const randomIdea = ideas[Math.floor(Math.random() * ideas.length)]
  document.getElementById('ai-output').innerText = randomIdea
}
