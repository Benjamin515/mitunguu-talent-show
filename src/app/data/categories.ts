import { CategoryInfo, TalentCategory } from '../types';

export const categoryData: Record<TalentCategory, CategoryInfo> = {
  'modelling-mister': {
    id: 'modelling-mister',
    name: 'Mister Mitunguu',
    description: 'Catwalk, photo modeling, fashion poses, themed attire - highlighting poise, presentation, confidence, and stage presence',
    icon: 'UserSquare2',
    isMainCategory: true,
    ageRequirement: '18+',
    scoringCriteria: [
      {
        component: 'Modelling & Stage Presence',
        weight: 40,
        metrics: ['Runway walk', 'posture', 'poise', 'confidence', 'charisma', 'audience connection']
      },
      {
        component: 'Talent Performance (Optional)',
        weight: 20,
        metrics: ['Optional talent like singing or dance', 'creativity', 'entertainment value']
      },
      {
        component: 'Creativity & Styling',
        weight: 15,
        metrics: ['Outfit originality', 'coordination', 'theme adherence']
      },
      {
        component: 'Audience Engagement',
        weight: 15,
        metrics: ['Votes', 'social media interaction', 'live audience appeal']
      },
      {
        component: 'Overall Impression & Personality',
        weight: 10,
        metrics: ['Communication', 'charm', 'professionalism']
      }
    ]
  },
  'modelling-miss': {
    id: 'modelling-miss',
    name: 'Miss Mitunguu',
    description: 'Catwalk, photo modeling, fashion poses, themed attire - highlighting poise, presentation, confidence, and stage presence',
    icon: 'UserSquare2',
    isMainCategory: true,
    ageRequirement: '18+',
    scoringCriteria: [
      {
        component: 'Modelling & Stage Presence',
        weight: 40,
        metrics: ['Runway walk', 'posture', 'poise', 'confidence', 'charisma', 'audience connection']
      },
      {
        component: 'Talent Performance (Optional)',
        weight: 20,
        metrics: ['Optional talent like singing or dance', 'creativity', 'entertainment value']
      },
      {
        component: 'Creativity & Styling',
        weight: 15,
        metrics: ['Outfit originality', 'coordination', 'theme adherence']
      },
      {
        component: 'Audience Engagement',
        weight: 15,
        metrics: ['Votes', 'social media interaction', 'live audience appeal']
      },
      {
        component: 'Overall Impression & Personality',
        weight: 10,
        metrics: ['Communication', 'charm', 'professionalism']
      }
    ]
  },
  'music-vocal': {
    id: 'music-vocal',
    name: 'Music - Vocal',
    description: 'Singing performances, solo or group, to showcase vocal talent and entertainment',
    icon: 'Mic2',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Vocal pitch', 'tone control', 'rhythm', 'breath control']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Song choice', 'interpretation', 'arrangement']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Engagement', 'energy', 'audience connection', 'professionalism']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Live or online votes', 'crowd response']
      }
    ]
  },
  'music-instrumental': {
    id: 'music-instrumental',
    name: 'Music - Instrumental',
    description: 'Guitar, piano, drums, traditional instruments - highlighting musical skill and creativity',
    icon: 'Guitar',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Instrument accuracy', 'technique', 'rhythm', 'complexity']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Piece selection', 'improvisation', 'arrangement']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Engagement', 'energy', 'audience connection', 'professionalism']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Live or online votes', 'crowd response']
      }
    ]
  },
  'dance-solo': {
    id: 'dance-solo',
    name: 'Dance - Solo',
    description: 'Individual dance performances showcasing rhythm, creativity, and stage presence',
    icon: 'PersonStanding',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Choreography precision', 'technique', 'flexibility', 'coordination']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Choreography innovation', 'music choice', 'style']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Energy', 'expression', 'audience connection', 'costume']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Live or online votes', 'crowd response']
      }
    ]
  },
  'dance-group': {
    id: 'dance-group',
    name: 'Dance - Group',
    description: 'Choreographed group dance routines displaying teamwork, coordination, and performance energy',
    icon: 'Users',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Synchronization', 'precision', 'formations', 'transitions']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Choreography innovation', 'concept', 'music integration']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Energy', 'teamwork', 'audience connection', 'costumes']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Live or online votes', 'crowd response']
      }
    ]
  },
  'comedy': {
    id: 'comedy',
    name: 'Comedy / Stand-Up',
    description: 'Skits, jokes, humorous storytelling to entertain and highlight creativity',
    icon: 'Laugh',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Timing', 'delivery', 'stage presence', 'material quality']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Original material', 'concept', 'humor style']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Confidence', 'audience interaction', 'recovery', 'professionalism']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Laughter response', 'votes', 'crowd reaction']
      }
    ]
  },
  'spoken-word': {
    id: 'spoken-word',
    name: 'Spoken Word / Poetry',
    description: 'Poetry recitations, storytelling showcasing expression, creativity, and culture',
    icon: 'BookOpen',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Delivery', 'diction', 'voice modulation', 'memory']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Original work', 'imagery', 'message', 'cultural relevance']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Expression', 'emotion', 'audience connection', 'presence']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Emotional response', 'votes', 'crowd reaction']
      }
    ]
  },
  'drama': {
    id: 'drama',
    name: 'Drama / Acting',
    description: 'Monologues, short plays highlighting acting skills and emotional expression',
    icon: 'Drama',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Acting technique', 'character development', 'voice control', 'blocking']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Script selection', 'interpretation', 'concept']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Emotional depth', 'presence', 'believability', 'costume']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Emotional impact', 'votes', 'crowd reaction']
      }
    ]
  },
  'magic': {
    id: 'magic',
    name: 'Magic / Illusions',
    description: 'Stage magic and tricks to entertain and demonstrate creativity',
    icon: 'Wand2',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Trick execution', 'sleight of hand', 'precision', 'timing']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Trick selection', 'presentation style', 'innovation']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Showmanship', 'audience interaction', 'storytelling', 'mystery']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Wow factor', 'votes', 'crowd reaction']
      }
    ]
  },
  'visual-arts': {
    id: 'visual-arts',
    name: 'Visual Arts / Live Art',
    description: 'Painting, sculpture, digital art highlighting visual creativity and originality',
    icon: 'Palette',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill',
        weight: 40,
        metrics: ['Precision', 'mastery', 'execution quality', 'technique']
      },
      {
        component: 'Creativity & Innovation',
        weight: 30,
        metrics: ['Originality', 'concept', 'artistic vision', 'style']
      },
      {
        component: 'Presentation & Aesthetics',
        weight: 20,
        metrics: ['Visual impact', 'composition', 'color use', 'finish']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Online votes', 'likes', 'social sharing']
      }
    ]
  },
  'fashion-design': {
    id: 'fashion-design',
    name: 'Fashion / Costume Design',
    description: 'Designer showcases or thematic attire supporting Modelling with outfits and styling',
    icon: 'Shirt',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill',
        weight: 40,
        metrics: ['Construction quality', 'fit', 'finishing', 'craftsmanship']
      },
      {
        component: 'Creativity & Innovation',
        weight: 30,
        metrics: ['Design originality', 'concept', 'fabric choice', 'innovation']
      },
      {
        component: 'Presentation & Aesthetics',
        weight: 20,
        metrics: ['Visual appeal', 'styling', 'theme coherence', 'presentation']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Online votes', 'likes', 'social sharing']
      }
    ]
  },
  'martial-arts': {
    id: 'martial-arts',
    name: 'Martial Arts / Stunts',
    description: 'Karate, Taekwondo, acrobatics showcasing skill and athleticism',
    icon: 'Swords',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Technique', 'form', 'difficulty', 'control', 'precision']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Routine composition', 'style fusion', 'innovation']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Power', 'confidence', 'discipline', 'presentation']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Impact', 'votes', 'crowd reaction']
      }
    ]
  },
  'culinary': {
    id: 'culinary',
    name: 'Culinary Arts / Food Presentation',
    description: 'Cooking or food styling demonstrating creativity and presentation',
    icon: 'ChefHat',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill',
        weight: 40,
        metrics: ['Technique', 'execution', 'knife skills', 'cooking methods']
      },
      {
        component: 'Creativity & Innovation',
        weight: 30,
        metrics: ['Recipe originality', 'flavor combination', 'innovation']
      },
      {
        component: 'Presentation & Aesthetics',
        weight: 20,
        metrics: ['Plating', 'visual appeal', 'garnish', 'overall presentation']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Online votes', 'likes', 'social sharing']
      }
    ]
  },
  'technology': {
    id: 'technology',
    name: 'Technology / Innovation',
    description: 'Robotics, coding, innovative projects highlighting technical creativity and problem-solving',
    icon: 'Cpu',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill',
        weight: 40,
        metrics: ['Implementation', 'functionality', 'code quality', 'technical complexity']
      },
      {
        component: 'Creativity & Innovation',
        weight: 30,
        metrics: ['Problem-solving', 'innovation', 'usefulness', 'originality']
      },
      {
        component: 'Presentation & Aesthetics',
        weight: 20,
        metrics: ['Demo quality', 'UI/UX', 'documentation', 'presentation']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Online votes', 'likes', 'social sharing']
      }
    ]
  },
  'multi-talent': {
    id: 'multi-talent',
    name: 'Multi-Talent / Variety Acts',
    description: 'Combination acts showcasing versatility',
    icon: 'Sparkles',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Skill in multiple areas', 'execution quality', 'versatility']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Act combination', 'concept', 'transitions']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Overall performance', 'engagement', 'cohesion']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Entertainment value', 'votes', 'crowd reaction']
      }
    ]
  },
  'youth-talent': {
    id: 'youth-talent',
    name: 'Children / Youth Talent',
    description: 'Age-specific category under 16 to encourage young talent',
    icon: 'Baby',
    isMainCategory: false,
    ageRequirement: 'Under 16',
    requiresParentalConsent: true,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Age-appropriate skill', 'execution', 'effort']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Creativity', 'imagination', 'concept']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Confidence', 'enthusiasm', 'presentation']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Charm', 'votes', 'crowd reaction']
      }
    ]
  },
  'cultural-heritage': {
    id: 'cultural-heritage',
    name: 'Cultural Heritage / Traditional Skills',
    description: 'Indigenous dance, music, crafts preserving and celebrating Meru culture',
    icon: 'Flame',
    isMainCategory: false,
    scoringCriteria: [
      {
        component: 'Technical Skill / Execution',
        weight: 50,
        metrics: ['Authenticity', 'technique', 'traditional accuracy']
      },
      {
        component: 'Creativity & Originality',
        weight: 20,
        metrics: ['Interpretation', 'presentation', 'educational value']
      },
      {
        component: 'Stage Presence & Performance',
        weight: 20,
        metrics: ['Cultural expression', 'storytelling', 'engagement']
      },
      {
        component: 'Audience Engagement',
        weight: 10,
        metrics: ['Cultural impact', 'votes', 'educational response']
      }
    ]
  }
};

export const getAllCategories = (): CategoryInfo[] => {
  return Object.values(categoryData);
};

export const getMainCategories = (): CategoryInfo[] => {
  return getAllCategories().filter(cat => cat.isMainCategory);
};

export const getSupportingCategories = (): CategoryInfo[] => {
  return getAllCategories().filter(cat => !cat.isMainCategory);
};

export const getCategoryById = (id: TalentCategory): CategoryInfo | undefined => {
  return categoryData[id];
};
