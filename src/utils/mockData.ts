import { Article } from '../types';

export type { Article };

export const MOCK_ARTICLES: Article[] = [
  {
    id: 1,
    title: 'The Rise of AI in Creative Industries',
    description: 'How artificial intelligence is transforming art, music, and design.',
    image: 'https://images.unsplash.com/photo-1620712943543-2858200f948a?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about AI in creative industries...'
  },
  {
    id: 2,
    title: 'Sustainable Living: A Guide for Beginners',
    description: 'Simple and effective ways to live a more eco-friendly lifestyle.',
    image: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about sustainable living...'
  },
  {
    id: 3,
    title: 'The Future of Remote Work',
    description: 'Exploring the trends and technologies shaping the future of work.',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about remote work...'
  },
  {
    id: 4,
    title: 'Mindfulness and a Meditative State of Mind',
    description: 'Techniques to reduce stress and improve mental clarity.',
    image: 'https://images.unsplash.com/photo-1474418397713-7e15e4d5e1c6?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about mindfulness...'
  },
  {
    id: 5,
    title: 'Exploring the Deep Sea',
    description: 'Discover the mysteries lurking in the darkest corners of our oceans.',
    image: 'https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about the deep sea...'
  },
  {
    id: 6,
    title: 'The Art of Minimalist Design',
    description: 'Less is more. Understanding the principles of minimalist aesthetics.',
    image: 'https://images.unsplash.com/photo-1508808795033-1de3c1304383?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about minimalist design...'
  },
  {
    id: 7,
    title: 'Urban Gardening for Small Spaces',
    description: 'How to grow your own food even if you only have a balcony.',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=2070&auto=format&fit=crop',
    content: 'Full article content about urban gardening...'
  }
];

// Also, let's define the types in a separate file as planned.
// I'll create `src/types/index.ts`
// Actually, I'll just define it here for now to keep it simple.
// No, the plan said a types folder. I will stick to that.
// I will move the Article interface to `src/types/index.ts`.
// For now, I will leave it here and move it later. Let's create the types folder and file.
