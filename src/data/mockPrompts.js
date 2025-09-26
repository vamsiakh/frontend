export const mockPrompts = {
  men: [
    {
      id: 1,
      category: "Men",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=face",
      prompt: "With the person in image, casually leaning against a modified red supra mk4, on a quiet urban street at night. The street is wet and reflective, illuminated by neon and street lights in the background"
    },
    {
      id: 2,
      category: "Men",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop&crop=face",
      prompt: "A stylish man in a dark modern suit with gold watch and bracelet, sitting in a luxurious lounge. He lights a cigar with a match, smoke rising. On the table: silver ice bucket with Jack Daniel's"
    },
    {
      id: 3,
      category: "Men",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop&crop=face",
      prompt: "Create a retro vintage grainy but bright image of the reference picture but draped in a perfect red wine color Pinterest aesthetic retro shirt with white pant and holding a rose flower in mouth"
    },
    {
      id: 4,
      category: "Men",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=300&fit=crop&crop=face",
      prompt: "A surreal black and white cinematic portrait of a young man (same as reference photo) wearing headphones, eyes closed, lost in music. He is standing in a dimly lit room wit"
    },
    {
      id: 5,
      category: "Men",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=300&fit=crop&crop=face",
      prompt: "Please generate a top-angle and close-up black and white portrait of my face, focused on the head facing forward. Use a 35mm lens look, 10.7K 4HD quality. Proud expression, waterdroplets on m"
    },
    {
      id: 6,
      category: "Men",
      image: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=400&h=300&fit=crop&crop=face",
      prompt: "A black and white, full-length portrait features a rugged man with a beard and short, tousled hair, leaning against a classic style motorcycle. He is wearing a dark, short-sleeved, collared shi"
    }
  ],
  women: [
    {
      id: 7,
      category: "Women",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop&crop=face",
      prompt: "Create a stunning portrait of an elegant woman in vintage fashion, sitting in a luxurious cafe with soft lighting and bokeh background effects"
    },
    {
      id: 8,
      category: "Women",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=300&fit=crop&crop=face",
      prompt: "Generate a fashion portrait of a confident woman in modern business attire, standing in a glass office building with city skyline in the background"
    },
    {
      id: 9,
      category: "Women",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop&crop=face",
      prompt: "Create a dreamy outdoor portrait of a woman in flowing dress, standing in a sunlit meadow with golden hour lighting and natural bokeh"
    },
    {
      id: 10,
      category: "Women",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop&crop=face",
      prompt: "Generate an artistic black and white portrait of a woman with dramatic lighting, showcasing strong facial features and emotional expression"
    }
  ],
  couple: [
    {
      id: 11,
      category: "Couple",
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=300&fit=crop",
      prompt: "Create a romantic portrait of a couple walking hand in hand through a charming European street at sunset, with warm golden lighting"
    },
    {
      id: 12,
      category: "Couple",
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=300&fit=crop",
      prompt: "Generate an intimate black and white portrait of a couple embracing, with soft studio lighting and elegant composition"
    },
    {
      id: 13,
      category: "Couple",
      image: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=400&h=300&fit=crop",
      prompt: "Create a cinematic wide shot of a couple dancing in an empty ballroom, with dramatic lighting streaming through tall windows"
    }
  ],
  kids: [
    {
      id: 14,
      category: "Kids",
      image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop&crop=face",
      prompt: "Create a joyful portrait of a child playing in a colorful playground, with bright natural lighting and candid expression of happiness"
    },
    {
      id: 15,
      category: "Kids",
      image: "https://images.unsplash.com/photo-1514626585111-9aa86183ac98?w=400&h=300&fit=crop&crop=face",
      prompt: "Generate a whimsical portrait of a child dressed as a superhero, with dramatic cape flowing in the wind against a sunset sky"
    },
    {
      id: 16,
      category: "Kids",
      image: "https://images.unsplash.com/photo-1508002366005-75a695ee2d17?w=400&h=300&fit=crop&crop=face",
      prompt: "Create an adorable close-up portrait of a child with paint on their hands and face, smiling while creating art in a bright studio"
    }
  ]
};

export const getCategoryPrompts = (category) => {
  if (category === 'all') {
    return Object.values(mockPrompts).flat();
  }
  return mockPrompts[category] || [];
};

export const getPromptById = (id) => {
  const allPrompts = Object.values(mockPrompts).flat();
  return allPrompts.find(prompt => prompt.id === parseInt(id));
};

export const getPromptCount = (category) => {
  if (category === 'all') {
    return Object.values(mockPrompts).flat().length;
  }
  return mockPrompts[category]?.length || 0;
};