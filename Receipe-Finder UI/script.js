const recipes = [
  // Vegetarian
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Masala Dosa",
    image: "Explore categories 1.jpeg",
    description: "Crispy dosa filled with a flavorful potato masala.",
    ingredients: [
      { name: "Rice", quantity: "1", unit: "cup" },
      { name: "Urad dal", quantity: "0.5", unit: "cup" },
      { name: "Potato", quantity: "2", unit: "medium" },
      { name: "Onion", quantity: "1", unit: "medium" },
      { name: "Mustard seeds", quantity: "1", unit: "tsp" },
      { name: "Curry leaves", quantity: "handful", unit: "" },
    ],
    instructions: [
      "Soak rice and urad dal and grind into a smooth batter.",
      "Ferment the batter overnight until slightly sour.",
      "Prepare the masala with potatoes, onion, and spices.",
      "Pour batter on a hot griddle, spread thinly, and add masala.",
      "Fold and serve hot with chutney and sambar.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    servings: "2-3",
    difficulty: "Easy",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Onion Dosa",
    image: "Explore categories 1.jpeg",
    description: "Golden dosa topped with crunchy onions and mild spices.",
    ingredients: [
      { name: "Dosa batter", quantity: "1", unit: "cup" },
      { name: "Onion", quantity: "1", unit: "medium" },
      { name: "Green chili", quantity: "1", unit: "piece" },
      { name: "Coconut chutney", quantity: "0.5", unit: "cup" },
      { name: "Salt", quantity: "to taste", unit: "" },
    ],
    instructions: [
      "Prepare the dosa batter and keep it ready.",
      "Heat the tawa and spread a thin dosa.",
      "Sprinkle chopped onion and chili evenly.",
      "Cook until crisp and fold before serving.",
      "Serve with coconut chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "2",
    difficulty: "Easy",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Podi Dosa",
    image: "Explore categories 1.jpeg",
    description: "Classic dosa dusted with spicy podi for bold flavor.",
    ingredients: ["Dosa batter", "Podi", "Ghee", "Coconut chutney"],
    instructions: [
      "Spread a thin dosa on a hot pan.",
      "Sprinkle podi generously on top.",
      "Drizzle with ghee for extra richness.",
      "Cook until crisp and serve hot.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Ghee Dosa",
    image: "Explore categories 1.jpeg",
    description: "Rich, crispy dosa cooked with ghee for a buttery finish.",
    ingredients: ["Dosa batter", "Ghee", "Coconut chutney", "Sambar"],
    instructions: [
      "Spread batter into a thin round dosa.",
      "Cook until golden and drizzle with ghee.",
      "Flip briefly and crisp it further.",
      "Serve with sambar and chutney.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Rava Dosa",
    image: "Explore categories 1.jpeg",
    description: "Thin semolina dosa with delicate crunch and a crisp texture.",
    ingredients: ["Rava", "Rice flour", "Buttermilk", "Onion", "Cumin"],
    instructions: [
      "Mix rava and rice flour with buttermilk and water to form batter.",
      "Add onion, cumin, and seasoning.",
      "Pour batter onto a hot tawa in a circular motion.",
      "Cook until crisp and serve warm.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "2-3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Neer Dosa",
    image: "Explore categories 1.jpeg",
    description: "Soft, lace-like dosa made from a watery rice batter.",
    ingredients: ["Rice", "Water", "Salt", "Coconut chutney"],
    instructions: [
      "Soak and grind rice into a thin batter.",
      "Add water to make it flowy.",
      "Pour in a circular motion on a hot pan.",
      "Cook gently and serve with chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Set Dosa",
    image: "Explore categories 1.jpeg",
    description:
      "Thick, fluffy dosa served in a stack with chutney and sambar.",
    ingredients: ["Rice", "Urad dal", "Salt", "Coconut chutney", "Sambar"],
    instructions: [
      "Prepare batter and ferment properly.",
      "Pour thick batter in a small circle.",
      "Cook until soft and golden.",
      "Serve in sets with chutney and sambar.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "2-3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Paneer Dosa",
    image: "Explore categories 1.jpeg",
    description: "Crisp dosa filled with spiced paneer cubes.",
    ingredients: ["Dosa batter", "Paneer", "Onion", "Chili", "Turmeric"],
    instructions: [
      "Prepare paneer masala with onion and spices.",
      "Spread dosa batter on a hot pan.",
      "Add paneer filling and fold.",
      "Cook until crisp and serve hot.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Tomato Dosa",
    image: "Explore categories 1.jpeg",
    description: "Tangy dosa with a tomato-onion topping and mild spice.",
    ingredients: ["Dosa batter", "Tomato", "Onion", "Garlic", "Chili"],
    instructions: [
      "Cook tomato-onion masala with spices.",
      "Spread dosa and add the topping.",
      "Cook until crisp and fold.",
      "Serve warm with chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Dosa",
    variety: "Cheese Dosa",
    image: "Explore categories 1.jpeg",
    description: "Crispy dosa loaded with melted cheese and herbs.",
    ingredients: ["Dosa batter", "Cheese", "Pepper", "Herbs"],
    instructions: [
      "Spread a thin dosa and cook partially.",
      "Sprinkle grated cheese and herbs.",
      "Fold gently and cook until melted.",
      "Serve hot with tomato chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Idly",
    variety: "Plain Idly",
    image: "Explore categories 1.jpeg",
    description: "Soft and fluffy steamed rice cakes.",
    ingredients: ["Rice", "Urad dal", "Salt"],
    instructions: [
      "Soak rice and dal and grind to a smooth batter.",
      "Ferment overnight.",
      "Pour into idly moulds and steam.",
      "Serve hot with chutney and sambar.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "2-3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Idly",
    variety: "Rava Idly",
    image: "Explore categories 1.jpeg",
    description: "Soft idly made with semolina and mild spices.",
    ingredients: ["Rava", "Yogurt", "Cumin", "Mustard", "Curry leaves"],
    instructions: [
      "Roast rava lightly and mix with yogurt.",
      "Add tempering and rest briefly.",
      "Steam in idly moulds.",
      "Serve with chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Poori",
    variety: "Plain Poori",
    image: "Explore categories 1.jpeg",
    description: "Golden fried whole wheat bread with a soft center.",
    ingredients: ["Wheat flour", "Salt", "Water", "Oil"],
    instructions: [
      "Knead wheat flour into smooth dough.",
      "Roll into small discs.",
      "Deep fry until puffed and golden.",
      "Serve warm with potato masala.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Poori",
    variety: "Masala Poori",
    image: "Explore categories 1.jpeg",
    description: "Poori flavored with spices and herbs.",
    ingredients: ["Wheat flour", "Turmeric", "Cumin", "Chili", "Salt"],
    instructions: [
      "Mix spices in the flour.",
      "Knead into a firm dough.",
      "Roll and fry until crisp.",
      "Serve with curry.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Pongal",
    variety: "Sambar Pongal",
    image: "Explore categories 1.jpeg",
    description: "Comforting rice and lentil dish with peppery goodness.",
    ingredients: ["Rice", "Moong dal", "Pepper", "Cumin", "Ghee"],
    instructions: [
      "Cook rice and moong dal together.",
      "Temper with pepper, cumin, and cashews.",
      "Add ghee and mix well.",
      "Serve with sambar.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Sambar",
    variety: "Plain Sambar",
    image: "Explore categories 1.jpeg",
    description: "Classic tamarind-based sambar with vegetables and lentils.",
    ingredients: [
      "Toor dal",
      "Tamarind",
      "Sambar powder",
      "Drumstick",
      "Onion",
    ],
    instructions: [
      "Cook toor dal until soft.",
      "Add tamarind and sambar powder.",
      "Simmer with vegetables.",
      "Finish with tempering and serve.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Sambar",
    variety: "Vegetable Sambar",
    image: "Explore categories 1.jpeg",
    description: "Sambar loaded with seasonal vegetables and warm spices.",
    ingredients: ["Toor dal", "Carrot", "Beans", "Pumpkin", "Sambar powder"],
    instructions: [
      "Cook dal until creamy.",
      "Add chopped vegetables and boil.",
      "Mix in tamarind and spice powder.",
      "Serve with idly or dosa.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Sambar",
    variety: "Drumstick Sambar",
    image: "Explore categories 1.jpeg",
    description: "Aromatic sambar with drumstick pieces for a rich taste.",
    ingredients: [
      "Toor dal",
      "Drumstick",
      "Tamarind",
      "Sambar powder",
      "Curry leaves",
    ],
    instructions: [
      "Boil drumstick until tender.",
      "Cook dal and add tamarind.",
      "Combine with vegetables and spices.",
      "Temper with mustard and curry leaves.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Sambar",
    variety: "Tomato Sambar",
    image: "Explore categories 1.jpeg",
    description: "Tangy sambar with tomato and lentils for a zesty finish.",
    ingredients: ["Toor dal", "Tomato", "Tamarind", "Sambar powder", "Onion"],
    instructions: [
      "Cook dal and tomatoes together.",
      "Add tamarind and sambar powder.",
      "Simmer till thickened.",
      "Temper and serve hot.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Sambar",
    variety: "Brinjal Sambar",
    image: "Explore categories 1.jpeg",
    description: "Hearty sambar with brinjal, lentils, and a warm spice mix.",
    ingredients: [
      "Toor dal",
      "Brinjal",
      "Tamarind",
      "Sambar powder",
      "Mustard",
    ],
    instructions: [
      "Cook dal and brinjal together.",
      "Stir in tamarind and sambar powder.",
      "Simmer until the flavors blend.",
      "Finish with mustard tempering.",
    ],
    preparationTime: "18 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Sambar",
    variety: "Kootu Sambar",
    image: "Explore categories 1.jpeg",
    description:
      "Comforting mixed-vegetable sambar with a thick, wholesome texture.",
    ingredients: ["Toor dal", "Beans", "Carrot", "Potato", "Tamarind"],
    instructions: [
      "Boil beans, carrot, and potato.",
      "Cook dal till soft and add tamarind.",
      "Combine everything and simmer.",
      "Add seasoning before serving.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Rice",
    variety: "Lemon Rice",
    image: "Explore categories 1.jpeg",
    description: "Tangy rice with roasted peanuts and curry leaves.",
    ingredients: ["Rice", "Lemon", "Peanuts", "Turmeric", "Mustard"],
    instructions: [
      "Cook rice and cool slightly.",
      "Prepare tempering with mustard and curry leaves.",
      "Mix in lemon juice and turmeric.",
      "Serve with papad.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Rice",
    variety: "Tomato Rice",
    image: "Explore categories 1.jpeg",
    description: "Flavored rice cooked with tomatoes, spices, and cashews.",
    ingredients: ["Rice", "Tomato", "Onion", "Ginger", "Cashews"],
    instructions: [
      "Cook rice and cool slightly.",
      "SautÃ© onion, tomato, and spices.",
      "Combine with rice and toss gently.",
      "Serve hot with raita.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Rice",
    variety: "Curd Rice",
    image: "Explore categories 1.jpeg",
    description: "Refreshing rice dish with yogurt, curry leaves, and mustard.",
    ingredients: ["Rice", "Curd", "Mustard", "Curry leaves", "Ginger"],
    instructions: [
      "Cook rice and cool completely.",
      "Mix with curd and salt.",
      "Temper with mustard and curry leaves.",
      "Serve chilled or at room temperature.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Rice",
    variety: "Coconut Rice",
    image: "Explore categories 1.jpeg",
    description: "Fragrant coconut rice with a gentle nutty aroma.",
    ingredients: ["Rice", "Coconut", "Mustard", "Curry leaves", "Cashews"],
    instructions: [
      "Cook rice and keep fluffy.",
      "SautÃ© mustard, curry leaves, and coconut.",
      "Fold into the rice gently.",
      "Serve warm with pickle.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Rice",
    variety: "Tamarind Rice",
    image: "Explore categories 1.jpeg",
    description: "Tangy tamarind rice with peanuts and curry leaves.",
    ingredients: ["Rice", "Tamarind", "Peanuts", "Mustard", "Sesame"],
    instructions: [
      "Cook rice and cool slightly.",
      "Make tamarind spice mix.",
      "Combine with rice and toss well.",
      "Serve with papad or pickle.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Rice",
    variety: "Jeera Rice",
    image: "Explore categories 1.jpeg",
    description: "Basmati rice tempered with cumin and ghee.",
    ingredients: ["Basmati rice", "Cumin", "Ghee", "Mint", "Salt"],
    instructions: [
      "Cook basmati rice until fluffy.",
      "Temper cumin in ghee and pour over rice.",
      "Mix gently and serve.",
      "Pair with dal or curry.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Rice",
    variety: "Veg Pulao",
    image: "Explore categories 1.jpeg",
    description: "Aromatic vegetable pulao with fragrant spices and herbs.",
    ingredients: ["Basmati rice", "Carrot", "Peas", "Onion", "Cinnamon"],
    instructions: [
      "Cook rice partially and keep aside.",
      "SautÃ© vegetables with whole spices.",
      "Layer with rice and steam.",
      "Serve with raita.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Paneer",
    variety: "Paneer Tikka",
    image: "Explore categories 1.jpeg",
    description: "Char-grilled paneer cubes marinated in yogurt and spices.",
    ingredients: ["Paneer", "Yogurt", "Bell pepper", "Ginger", "Chili"],
    instructions: [
      "Marinate paneer with yogurt and spices.",
      "Skewer with vegetables.",
      "Grill until smoky and golden.",
      "Serve with mint chutney.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Dal",
    variety: "Yellow Dal Tadka",
    image: "Explore categories 1.jpeg",
    description:
      "Classic yellow lentils finished with ghee and aromatic tadka.",
    ingredients: ["Toor dal", "Ghee", "Garlic", "Cumin", "Tomato"],
    instructions: [
      "Cook dal until smooth and creamy.",
      "Prepare tempering with ghee, cumin, and garlic.",
      "Pour over dal and simmer.",
      "Serve with rice or naan.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Naan",
    variety: "Butter Naan",
    image: "Explore categories 1.jpeg",
    description: "Soft leavened bread brushed with butter and served warm.",
    ingredients: ["Flour", "Yeast", "Milk", "Butter", "Salt"],
    instructions: [
      "Prepare dough and let it rise.",
      "Roll into naan and cook in tandoor or skillet.",
      "Brush with butter while hot.",
      "Serve with curries.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Paratha",
    variety: "Aloo Paratha",
    image: "Explore categories 1.jpeg",
    description: "Stuffed flatbread with spiced potato filling.",
    ingredients: ["Wheat flour", "Potato", "Onion", "Ghee", "Spices"],
    instructions: [
      "Prepare potato filling with spices.",
      "Stuff into rolled dough.",
      "Cook on a hot tawa with ghee.",
      "Serve with yogurt.",
    ],
    preparationTime: "25 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "North Indian",
    dish: "Khichdi",
    variety: "Moong Khichdi",
    image: "Explore categories 1.jpeg",
    description: "Comforting lentil and rice dish cooked in gentle spices.",
    ingredients: ["Rice", "Moong dal", "Ghee", "Cumin", "Turmeric"],
    instructions: [
      "Cook rice and moong dal together.",
      "Temper with cumin and turmeric.",
      "Add ghee and simmer until soft.",
      "Serve hot with pickle.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Tandoori",
    variety: "Tandoori Chicken",
    image: "Explore categories 2.jpeg",
    description: "Smoky grilled chicken marinated in yogurt and spices.",
    ingredients: ["Chicken", "Yogurt", "Ginger", "Garlic", "Chili"],
    instructions: [
      "Marinate chicken for a few hours.",
      "Skewer and grill until charred.",
      "Finish with lemon and chat masala.",
      "Serve with mint chutney.",
    ],
    preparationTime: "25 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Butter Chicken",
    variety: "Butter Chicken",
    image: "Explore categories 2.jpeg",
    description: "Tender chicken in a velvety tomato and butter gravy.",
    ingredients: ["Chicken", "Tomato", "Cream", "Butter", "Cashew"],
    instructions: [
      "Cook chicken with a masala base.",
      "Add tomato, butter, and cream.",
      "Simmer until rich and smooth.",
      "Serve with naan or rice.",
    ],
    preparationTime: "25 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Rogan Josh",
    variety: "Rogan Josh",
    image: "Explore categories 2.jpeg",
    description: "Slow-cooked mutton in a deep, aromatic Kashmiri gravy.",
    ingredients: ["Mutton", "Yogurt", "Onion", "Ginger", "Garlic"],
    instructions: [
      "Brown onions and cook spices.",
      "Add mutton and simmer slowly.",
      "Stir in yogurt and cook until tender.",
      "Serve with naan.",
    ],
    preparationTime: "30 minutes",
    cookingTime: "55 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Kebab",
    variety: "Seekh Kebab",
    image: "Explore categories 2.jpeg",
    description: "Minced skewered kebabs with herbs and warming spice.",
    ingredients: ["Minced meat", "Onion", "Mint", "Coriander", "Chili"],
    instructions: [
      "Mix meat with spices and herbs.",
      "Shape onto skewers.",
      "Grill until browned.",
      "Serve with salad and chutney.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Biryani",
    variety: "Lucknowi Biryani",
    image: "Explore categories 2.jpeg",
    description: "Fragrant biryani with delicate spices and tender meat.",
    ingredients: ["Basmati rice", "Chicken", "Saffron", "Onion", "Mint"],
    instructions: [
      "Cook rice and meat separately.",
      "Layer with herbs and saffron.",
      "Dum cook slowly.",
      "Serve hot with raita.",
    ],
    preparationTime: "30 minutes",
    cookingTime: "40 minutes",
    servings: "4",
  },
  {
    category: "Snacks",
    cuisine: "Italian",
    dish: "Pasta",
    variety: "Creamy Pasta",
    image: "Explore Categories 3.jpeg",
    description: "Rich pasta tossed in a smooth creamy sauce.",
    ingredients: ["Pasta", "Cream", "Garlic", "Cheese", "Herbs"],
    instructions: [
      "Boil pasta until al dente.",
      "Prepare creamy garlic sauce.",
      "Combine and toss well.",
      "Serve hot with herbs.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Italian",
    dish: "Pizza",
    variety: "Margherita Pizza",
    image: "Explore Categories 3.jpeg",
    description: "Classic pizza with tomato, basil, and mozzarella.",
    ingredients: ["Pizza base", "Tomato", "Basil", "Mozzarella"],
    instructions: [
      "Spread tomato sauce on base.",
      "Top with basil and cheese.",
      "Bake until crust is golden.",
      "Slice and serve hot.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Italian",
    dish: "Risotto",
    variety: "Veg Risotto",
    image: "Explore Categories 3.jpeg",
    description: "Creamy arborio rice cooked with vegetables and cheese.",
    ingredients: ["Rice", "Vegetables", "Stock", "Parmesan", "Butter"],
    instructions: [
      "Cook rice slowly in stock.",
      "Add vegetables and stir continuously.",
      "Finish with cheese and butter.",
      "Serve creamy and hot.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Chinese",
    dish: "Noodles",
    variety: "Veg Noodles",
    image: "Explore Categories 3.jpeg",
    description: "Stir-fried noodles with vegetables and savory sauce.",
    ingredients: ["Noodles", "Carrot", "Cabbage", "Soy sauce", "Garlic"],
    instructions: [
      "Cook noodles and set aside.",
      "Stir-fry vegetables and garlic.",
      "Add noodles and sauce.",
      "Toss and serve.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Chinese",
    dish: "Fried Rice",
    variety: "Veg Fried Rice",
    image: "Explore Categories 3.jpeg",
    description: "Fried rice tossed with vegetables and soy sauce.",
    ingredients: ["Rice", "Carrot", "Peas", "Soy sauce", "Spring onion"],
    instructions: [
      "Cook rice and cool it.",
      "Stir-fry vegetables with sauce.",
      "Add rice and toss.",
      "Serve hot.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Chinese",
    dish: "Manchurian",
    variety: "Veg Manchurian",
    image: "Explore Categories 3.jpeg",
    description: "Crispy vegetable balls in a savory tangy sauce.",
    ingredients: ["Vegetables", "Flour", "Soy sauce", "Garlic", "Cornflour"],
    instructions: [
      "Prepare vegetable balls and fry.",
      "Cook the sauce with garlic and soy.",
      "Add fried balls and toss.",
      "Serve with spring onion.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Mexican",
    dish: "Tacos",
    variety: "Veg Tacos",
    image: "Explore Categories 3.jpeg",
    description: "Warm tacos packed with vegetables and salsa.",
    ingredients: ["Taco shells", "Beans", "Lettuce", "Tomato", "Salsa"],
    instructions: [
      "Cook the filling.",
      "Stuff into taco shells.",
      "Top with salsa and lettuce.",
      "Serve immediately.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Mexican",
    dish: "Burrito",
    variety: "Bean Burrito",
    image: "Explore Categories 3.jpeg",
    description: "Stuffed burrito with beans, rice, and vegetables.",
    ingredients: ["Wrap", "Beans", "Rice", "Tomato", "Cheese"],
    instructions: [
      "Fill a wrap with rice and beans.",
      "Add vegetables and cheese.",
      "Roll tightly.",
      "Serve warm.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "10 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Mexican",
    dish: "Quesadilla",
    variety: "Cheese Quesadilla",
    image: "Explore Categories 3.jpeg",
    description: "Crispy tortilla filled with melted cheese and spices.",
    ingredients: ["Tortilla", "Cheese", "Corn", "Pepper", "Onion"],
    instructions: [
      "Fill tortillas with cheese and veggies.",
      "Fold and cook on a skillet.",
      "Press until golden.",
      "Serve with salsa.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "12 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Chinese",
    dish: "Beverage",
    variety: "Iced Tea",
    image: "Explore Categories 6.jpeg",
    description: "Light and refreshing iced tea with citrus notes.",
    ingredients: ["Tea", "Lemon", "Sugar", "Ice"],
    instructions: [
      "Brew tea and cool.",
      "Add lemon and sugar.",
      "Serve over ice.",
      "Garnish with mint.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Chinese",
    dish: "Beverage",
    variety: "Lychee Cooler",
    image: "Explore Categories 6.jpeg",
    description: "Sweet and chilled lychee drink with a clean finish.",
    ingredients: ["Lychee", "Water", "Sugar", "Ice"],
    instructions: [
      "Blend or crush lychee.",
      "Add water and sugar.",
      "Serve over ice.",
      "Chill before serving.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Chinese",
    dish: "Beverage",
    variety: "Mango Cooler",
    image: "Explore Categories 6.jpeg",
    description: "Tangy chilled mango blend for a refreshing finish.",
    ingredients: ["Mango", "Lime", "Water", "Sugar", "Ice"],
    instructions: [
      "Blend mango with water.",
      "Add lime and sweetener.",
      "Pour over ice.",
      "Serve chilled.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Italian",
    dish: "Coffee",
    variety: "Espresso",
    image: "Explore Categories 6.jpeg",
    description: "Strong and concentrated coffee with a bold aroma.",
    ingredients: ["Coffee beans", "Water"],
    instructions: [
      "Grind beans finely.",
      "Brew under pressure.",
      "Serve immediately.",
      "Enjoy strong and aromatic.",
    ],
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    servings: "1",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Italian",
    dish: "Coffee",
    variety: "Cappuccino",
    image: "Explore Categories 6.jpeg",
    description: "Espresso topped with velvety milk foam.",
    ingredients: ["Espresso", "Milk", "Foam"],
    instructions: [
      "Brew espresso.",
      "Steam milk until frothy.",
      "Pour over the coffee.",
      "Top with foam.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Italian",
    dish: "Coffee",
    variety: "Latte",
    image: "Explore Categories 6.jpeg",
    description: "Smooth coffee with a mellow milk finish.",
    ingredients: ["Coffee", "Milk", "Sugar"],
    instructions: [
      "Brew coffee and warm milk.",
      "Pour milk over coffee.",
      "Add sugar if needed.",
      "Serve warm.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Mexican",
    dish: "Mocktail",
    variety: "Citrus Spritz",
    image: "Explore Categories 6.jpeg",
    description: "Bright, sparkling mocktail with a citrus kick.",
    ingredients: ["Orange juice", "Lime", "Sparkling water", "Mint"],
    instructions: [
      "Mix citrus juices.",
      "Add sparkling water.",
      "Top with mint.",
      "Serve chilled.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Mexican",
    dish: "Mocktail",
    variety: "Pineapple Splash",
    image: "Explore Categories 6.jpeg",
    description: "Sweet pineapple mocktail with a light fizzy finish.",
    ingredients: ["Pineapple juice", "Lime", "Sparkling water", "Mint"],
    instructions: [
      "Blend pineapple and lime.",
      "Combine with sparkling water.",
      "Serve over ice.",
      "Garnish with mint.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Mexican",
    dish: "Mocktail",
    variety: "Berry Fizz",
    image: "Explore Categories 6.jpeg",
    description: "Refreshing berry mocktail with a sparkling finish.",
    ingredients: ["Berry juice", "Lime", "Soda", "Mint"],
    instructions: [
      "Mix berry juice and lime.",
      "Add soda gently.",
      "Stir softly and serve.",
      "Top with mint.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Chapathi",
    variety: "Plain Chapathi",
    image: "Explore categories 1.jpeg",
    description: "Soft whole-wheat flatbread perfect with curry.",
    ingredients: ["Wheat flour", "Water", "Salt"],
    instructions: [
      "Knead wheat flour into a soft dough.",
      "Roll into thin circles.",
      "Cook on a hot tawa with a little oil.",
      "Serve warm.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Parotta",
    variety: "Kerala Parotta",
    image: "Explore categories 1.jpeg",
    description: "Flaky layered flatbread with a rich texture.",
    ingredients: ["Wheat flour", "Oil", "Water"],
    instructions: [
      "Make a smooth dough and rest.",
      "Brush with oil and layer.",
      "Fold and roll out thinly.",
      "Cook on a tawa until crisp.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Vada",
    variety: "Medu Vada",
    image: "Explore Categories 3.jpeg",
    description: "Classic crispy lentil fritters with a soft inside.",
    ingredients: ["Urad dal", "Onion", "Chili", "Salt"],
    instructions: [
      "Soak dal, grind to thick batter.",
      "Add onion and chili.",
      "Shape into rings and fry.",
      "Serve with chutney.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Uthapam",
    variety: "Onion Uthapam",
    image: "Explore categories 1.jpeg",
    description: "Soft pancake topped with onion and green chilies.",
    ingredients: ["Rice batter", "Onion", "Green chili", "Coconut chutney"],
    instructions: [
      "Pour batter onto a hot pan.",
      "Top with onion and chili.",
      "Cook gently until set.",
      "Serve hot with chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Vegetarian",
    cuisine: "South Indian",
    dish: "Paniyaram",
    variety: "Vegetable Paniyaram",
    image: "Explore categories 1.jpeg",
    description: "Mini savory cakes with a crispy outside and soft center.",
    ingredients: ["Rice batter", "Carrot", "Onion", "Coriander", "Chili"],
    instructions: [
      "Mix batter with chopped vegetables.",
      "Pour into a paniyaram pan.",
      "Cook until golden and crisp.",
      "Serve with chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },

  // Non-Veg categories
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Biryani",
    variety: "Chicken Dum Biryani",
    image: "Explore categories 2.jpeg",
    description: "Aromatic dum biryani layered with basmati rice and chicken.",
    ingredients: ["Basmati rice", "Chicken", "Yogurt", "Onion", "Mint"],
    instructions: [
      "Marinate chicken.",
      "Cook rice partially.",
      "Layer rice and chicken.",
      "Dum cook and serve.",
    ],
    preparationTime: "30 minutes",
    cookingTime: "45 minutes",
    servings: "4",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Biryani",
    variety: "Mutton Biryani",
    image: "Explore categories 2.jpeg",
    description: "Rich and aromatic mutton biryani with saffron and herbs.",
    ingredients: ["Basmati rice", "Mutton", "Yogurt", "Saffron", "Onion"],
    instructions: [
      "Marinate mutton with yogurt and spices.",
      "Cook rice with saffron.",
      "Layer with mutton and herbs.",
      "Cook on low heat until tender.",
    ],
    preparationTime: "35 minutes",
    cookingTime: "50 minutes",
    servings: "4",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Biryani",
    variety: "Egg Biryani",
    image: "Explore categories 2.jpeg",
    description: "Simple biryani with eggs, rice, and aromatic spices.",
    ingredients: ["Basmati rice", "Egg", "Onion", "Tomato", "Mint"],
    instructions: [
      "Boil eggs and marinate lightly.",
      "Cook rice and layer with eggs.",
      "Simmer until flavors merge.",
      "Serve with yogurt.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "South Indian",
    dish: "Biryani",
    variety: "Fish Biryani",
    image: "Explore categories 2.jpeg",
    description: "Coastal biryani with fish and fragrant spice layers.",
    ingredients: ["Basmati rice", "Fish", "Coriander", "Onion", "Coconut"],
    instructions: [
      "Cook fish with spices.",
      "Prepare aromatic rice.",
      "Layer fish and rice.",
      "Steam until done.",
    ],
    preparationTime: "30 minutes",
    cookingTime: "35 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "North Indian",
    dish: "Biryani",
    variety: "Paneer Biryani",
    image: "Explore categories 2.jpeg",
    description: "Rich biryani with paneer and warm north Indian spice notes.",
    ingredients: ["Basmati rice", "Paneer", "Cashew", "Onion", "Coriander"],
    instructions: [
      "Cook paneer with spices.",
      "Prepare fragrant rice.",
      "Layer paneer and rice.",
      "Steam lightly and serve.",
    ],
    preparationTime: "25 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Chicken",
    variety: "Butter Chicken",
    image: "Explore categories 2.jpeg",
    description: "Creamy tomato chicken curry with mild spices.",
    ingredients: ["Chicken", "Tomato", "Cream", "Garlic", "Butter"],
    instructions: [
      "Marinate chicken.",
      "Cook in tomato gravy.",
      "Add cream and simmer.",
      "Serve with naan.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Fish",
    variety: "Fish Curry",
    image: "Explore categories 2.jpeg",
    description: "Spicy coastal fish curry with coconut and tamarind.",
    ingredients: ["Fish", "Coconut", "Onion", "Tamarind", "Curry leaves"],
    instructions: [
      "Cook onion and spices.",
      "Add coconut and tamarind.",
      "Add fish and simmer.",
      "Serve hot.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "2",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Egg",
    variety: "Egg Curry",
    image: "Explore categories 2.jpeg",
    description: "Boiled eggs simmered in a spicy onion-tomato gravy.",
    ingredients: ["Eggs", "Tomato", "Onion", "Garlic", "Spices"],
    instructions: [
      "Boil eggs.",
      "Cook onion and tomato gravy.",
      "Add eggs and simmer.",
      "Serve with rice or roti.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "2",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Mutton",
    variety: "Mutton Curry",
    image: "Explore categories 2.jpeg",
    description: "Slow-cooked mutton in a rich and aromatic gravy.",
    ingredients: ["Mutton", "Onion", "Tomato", "Ginger", "Garlic"],
    instructions: [
      "Marinate mutton.",
      "Cook onions and spices.",
      "Add mutton and simmer slowly.",
      "Serve with rice or roti.",
    ],
    preparationTime: "30 minutes",
    cookingTime: "60 minutes",
    servings: "3",
  },
  {
    category: "Non-Vegetarian",
    cuisine: "Indian",
    dish: "Prawn",
    variety: "Prawn Masala",
    image: "Explore categories 2.jpeg",
    description: "Juicy prawns cooked in a spicy masala sauce.",
    ingredients: ["Prawn", "Onion", "Tomato", "Ginger", "Garlic"],
    instructions: [
      "Marinate prawns.",
      "Cook onion-tomato masala.",
      "Add prawns and simmer.",
      "Serve with rice.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },

  // Snacks
  {
    category: "Snacks",
    cuisine: "Indian",
    dish: "Samosa",
    variety: "Potato Samosa",
    image: "Explore Categories 3.jpeg",
    description: "Crispy pastry filled with spiced potato and peas.",
    ingredients: ["Flour", "Potato", "Peas", "Spices", "Oil"],
    instructions: [
      "Prepare filling and pastry.",
      "Shape and seal.",
      "Deep fry until golden.",
      "Serve hot with chutney.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "4",
  },
  {
    category: "Snacks",
    cuisine: "South Indian",
    dish: "Vada",
    variety: "Masala Vada",
    image: "Explore Categories 3.jpeg",
    description: "Deep-fried lentil fritter with onion and green chili.",
    ingredients: ["Chana dal", "Onion", "Green chili", "Coriander"],
    instructions: [
      "Soak dal and grind.",
      "Mix with onion and spices.",
      "Shape and fry.",
      "Serve with chutney.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Snacks",
    cuisine: "South Indian",
    dish: "Bonda",
    variety: "Potato Bonda",
    image: "Explore Categories 3.jpeg",
    description: "Crispy potato-filled snack with a soft interior.",
    ingredients: ["Potato", "Gram flour", "Onion", "Chili"],
    instructions: [
      "Cook potato filling.",
      "Prepare batter.",
      "Coat and fry.",
      "Serve hot.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Snacks",
    cuisine: "South Indian",
    dish: "Bajji",
    variety: "Onion Bajji",
    image: "Explore Categories 3.jpeg",
    description: "Golden fried onion slices coated in spiced gram flour.",
    ingredients: ["Onion", "Gram flour", "Chili", "Salt"],
    instructions: [
      "Make gram flour batter.",
      "Coat onion slices.",
      "Deep fry until crisp.",
      "Serve hot.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Snacks",
    cuisine: "South Indian",
    dish: "Sundal",
    variety: "Chickpea Sundal",
    image: "Explore Categories 3.jpeg",
    description: "Light, healthy snack with chickpeas and coconut.",
    ingredients: ["Chickpeas", "Coconut", "Mustard", "Curry leaves"],
    instructions: [
      "Cook chickpeas.",
      "Temper with mustard and curry leaves.",
      "Mix with coconut.",
      "Serve warm.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "South Indian",
    dish: "Murukku",
    variety: "Ribbon Murukku",
    image: "Explore Categories 3.jpeg",
    description: "Crunchy spiral snack with a savory taste.",
    ingredients: ["Rice flour", "Sesame", "Cumin", "Salt"],
    instructions: [
      "Mix flour with spices.",
      "Press through a murukku mould.",
      "Deep fry until crisp.",
      "Cool and store.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "4",
  },
  {
    category: "Snacks",
    cuisine: "Chinese",
    dish: "Momos",
    variety: "Vegetable Momos",
    image: "Explore Categories 3.jpeg",
    description: "Steamed dumplings filled with vegetables and herbs.",
    ingredients: ["Flour", "Cabbage", "Carrot", "Garlic", "Ginger"],
    instructions: [
      "Prepare dumpling dough.",
      "Stuff with vegetables.",
      "Steam until cooked.",
      "Serve with chutney.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Snacks",
    cuisine: "Chinese",
    dish: "Spring Rolls",
    variety: "Veg Spring Rolls",
    image: "Explore Categories 3.jpeg",
    description: "Crisp rolls wrapped with fresh veggies and noodles.",
    ingredients: ["Wrapper", "Carrot", "Cabbage", "Noodles", "Soy sauce"],
    instructions: [
      "Prepare filling.",
      "Wrap in spring roll sheets.",
      "Deep fry until crisp.",
      "Serve with sauce.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    servings: "4",
  },
  {
    category: "Snacks",
    cuisine: "Italian",
    dish: "Garlic Bread",
    variety: "Cheesy Garlic Bread",
    image: "Explore Categories 3.jpeg",
    description: "Toasted bread with garlic butter and melted cheese.",
    ingredients: ["Bread", "Butter", "Garlic", "Cheese", "Parsley"],
    instructions: [
      "Mix butter with garlic and herbs.",
      "Toast bread and spread mixture.",
      "Top with cheese.",
      "Bake until melted.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "12 minutes",
    servings: "2",
  },
  {
    category: "Snacks",
    cuisine: "Indian",
    dish: "Puri",
    variety: "Masala Puri",
    image: "Explore Categories 3.jpeg",
    description: "Crisp fried poori served with spicy chutney.",
    ingredients: ["Wheat flour", "Oil", "Salt", "Chutney"],
    instructions: [
      "Roll dough into discs.",
      "Fry until puffed.",
      "Serve with masala.",
      "Enjoy hot.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    servings: "3",
  },
  {
    category: "Snacks",
    cuisine: "Indian",
    dish: "Chips",
    variety: "Masala Chips",
    image: "Explore Categories 3.jpeg",
    description: "Crunchy potato chips coated with masala.",
    ingredients: ["Potato", "Oil", "Chili powder", "Salt"],
    instructions: [
      "Slice potatoes thinly.",
      "Fry until crisp.",
      "Sprinkle chili and salt.",
      "Serve as a snack.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },

  // Desserts
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Mysore Pak",
    variety: "Classic Mysore Pak",
    image: "Explore Categories 5.jpeg",
    description:
      "Rich gram flour sweet with a soft, melt-in-the-mouth texture.",
    ingredients: ["Gram flour", "Ghee", "Sugar", "Cardamom"],
    instructions: [
      "Roast gram flour in ghee.",
      "Prepare sugar syrup.",
      "Combine and pour into tray.",
      "Cool and cut into squares.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "4",
  },
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Gulab Jamun",
    variety: "Classic Gulab Jamun",
    image: "Explore Categories 5.jpeg",
    description: "Soft milk dumplings soaked in aromatic sugar syrup.",
    ingredients: ["Milk powder", "Flour", "Milk", "Sugar", "Cardamom"],
    instructions: [
      "Knead dough.",
      "Shape and fry.",
      "Soak in syrup.",
      "Serve warm.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "25 minutes",
    servings: "4",
  },
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Gulab Jamun",
    variety: "Saffron Gulab Jamun",
    image: "Explore Categories 5.jpeg",
    description: "Classic gulab jamun with a saffron twist and rich aroma.",
    ingredients: ["Milk powder", "Saffron", "Sugar", "Cardamom", "Milk"],
    instructions: [
      "Prepare dough and fry.",
      "Warm saffron syrup.",
      "Soak dumplings.",
      "Serve chilled or warm.",
    ],
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    servings: "4",
  },
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Kesari Bath",
    variety: "Kesari Bath",
    image: "Explore Categories 5.jpeg",
    description: "Semolina pudding flavored with saffron, nuts, and ghee.",
    ingredients: ["Semolina", "Sugar", "Ghee", "Saffron", "Cashews"],
    instructions: [
      "Roast semolina in ghee.",
      "Prepare sugar syrup.",
      "Combine and cook until glossy.",
      "Garnish with cashews.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    servings: "3",
  },
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Rasgulla",
    variety: "Rasgulla",
    image: "Explore Categories 5.jpeg",
    description: "Soft chenna dumplings in a light sugar syrup.",
    ingredients: ["Chenna", "Sugar", "Water", "Cardamom"],
    instructions: [
      "Prepare chenna and shape into balls.",
      "Cook in sugar syrup.",
      "Let them absorb syrup.",
      "Serve chilled.",
    ],
    preparationTime: "25 minutes",
    cookingTime: "25 minutes",
    servings: "3",
  },
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Ladoo",
    variety: "Motichoor Ladoo",
    image: "Explore Categories 5.jpeg",
    description: "Sweet pearl-like laddoos with a rich, nutty taste.",
    ingredients: ["Gram flour", "Sugar", "Ghee", "Saffron"],
    instructions: [
      "Roast gram flour pearls.",
      "Prepare sugar syrup.",
      "Combine and shape into ladoos.",
      "Cool before serving.",
    ],
    preparationTime: "25 minutes",
    cookingTime: "20 minutes",
    servings: "4",
  },
  {
    category: "Desserts",
    cuisine: "Indian",
    dish: "Halwa",
    variety: "Carrot Halwa",
    image: "Explore Categories 5.jpeg",
    description: "Warm carrot pudding prepared with milk and nuts.",
    ingredients: ["Carrot", "Milk", "Sugar", "Ghee", "Cashew"],
    instructions: [
      "Cook grated carrots in milk.",
      "Add sugar and ghee.",
      "Simmer until thick.",
      "Garnish with cashews.",
    ],
    preparationTime: "15 minutes",
    cookingTime: "30 minutes",
    servings: "3",
  },
  {
    category: "Desserts",
    cuisine: "Italian",
    dish: "Pudding",
    variety: "Vanilla Pudding",
    image: "Explore Categories 5.jpeg",
    description: "Smooth vanilla dessert with a creamy texture.",
    ingredients: ["Milk", "Cornflour", "Sugar", "Vanilla"],
    instructions: [
      "Cook milk with sugar and vanilla.",
      "Thicken with cornflour.",
      "Pour into moulds.",
      "Chill before serving.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    servings: "2",
  },

  // Drinks & Beverages
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Juice",
    variety: "Mango Smoothie",
    image: "Explore Categories 6.jpeg",
    description:
      "Smooth, creamy mango drink with tropical sweetness and freshness.",
    ingredients: ["Mango", "Yogurt", "Milk", "Honey", "Ice"],
    instructions: [
      "Blend ripe mango with yogurt and milk.",
      "Add honey and ice for extra sweetness.",
      "Blend until smooth and creamy.",
      "Serve chilled in a tall glass.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Juice",
    variety: "Pineapple Juice",
    image: "Explore Categories 6.jpeg",
    description:
      "Fresh pineapple juice with a bright and tangy tropical flavor.",
    ingredients: ["Pineapple", "Water", "Lime juice", "Sugar", "Ice"],
    instructions: [
      "Blend pineapple chunks with water.",
      "Strain if you prefer a smoother juice.",
      "Add lime juice and sugar to taste.",
      "Serve over ice.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Juice",
    variety: "Watermelon Cooler",
    image: "Explore Categories 6.jpeg",
    description: "Refreshing watermelon drink with lime and a cool finish.",
    ingredients: ["Watermelon", "Mint", "Lime", "Sugar", "Ice"],
    instructions: [
      "Blend watermelon cubes with a little water.",
      "Add mint leaves and lime juice.",
      "Sweeten slightly if needed.",
      "Serve chilled with ice.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Lassi",
    variety: "Sweet Lassi",
    image: "Explore Categories 6.jpeg",
    description: "Creamy yogurt drink with a sweet and refreshing taste.",
    ingredients: ["Yogurt", "Milk", "Sugar", "Cardamom"],
    instructions: [
      "Blend yogurt and milk until smooth.",
      "Add sugar and cardamom.",
      "Chill and serve.",
      "Add nuts if desired.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Tea",
    variety: "Masala Chai",
    image: "Explore Categories 6.jpeg",
    description: "Fragrant tea brewed with ginger, cardamom, and milk.",
    ingredients: ["Tea leaves", "Milk", "Ginger", "Cardamom", "Sugar"],
    instructions: [
      "Brew tea with spices.",
      "Add milk and sugar.",
      "Boil gently.",
      "Serve hot.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "10 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Tea",
    variety: "Ginger Tea",
    image: "Explore Categories 6.jpeg",
    description: "Warm ginger tea with a sharp, soothing aroma.",
    ingredients: ["Tea leaves", "Ginger", "Water", "Honey"],
    instructions: [
      "Boil water with ginger.",
      "Add tea leaves and steep.",
      "Strain and serve warm.",
      "Sweeten as needed.",
    ],
    preparationTime: "8 minutes",
    cookingTime: "10 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Tea",
    variety: "Elaichi Tea",
    image: "Explore Categories 6.jpeg",
    description: "Cardamom tea with a fragrant and delicate finish.",
    ingredients: ["Tea leaves", "Cardamom", "Milk", "Sugar"],
    instructions: [
      "Simmer tea with cardamom.",
      "Add milk and sugar.",
      "Boil gently and serve.",
      "Enjoy hot.",
    ],
    preparationTime: "8 minutes",
    cookingTime: "10 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Tea",
    variety: "Lemon Tea",
    image: "Explore Categories 6.jpeg",
    description: "A light tea with a fresh citrus lift.",
    ingredients: ["Tea leaves", "Lemon", "Sugar", "Water"],
    instructions: [
      "Brew tea and strain.",
      "Add lemon juice and sugar.",
      "Serve warm.",
      "Refresh with ice if desired.",
    ],
    preparationTime: "8 minutes",
    cookingTime: "10 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Tea",
    variety: "Green Tea",
    image: "Explore Categories 6.jpeg",
    description: "Smooth green tea with a clean herbal finish.",
    ingredients: ["Green tea", "Water", "Honey", "Mint"],
    instructions: [
      "Steep green tea in hot water.",
      "Let it infuse for a few minutes.",
      "Add honey and mint.",
      "Serve warm.",
    ],
    preparationTime: "7 minutes",
    cookingTime: "8 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Indian",
    dish: "Tea",
    variety: "Tulsi Tea",
    image: "Explore Categories 6.jpeg",
    description: "Herbal tulsi tea with a calming flavor.",
    ingredients: ["Tulsi leaves", "Tea leaves", "Water", "Honey"],
    instructions: [
      "Simmer tulsi and tea in water.",
      "Strain and sweeten lightly.",
      "Serve warm.",
      "Breathe in the aroma and sip.",
    ],
    preparationTime: "8 minutes",
    cookingTime: "10 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Italian",
    dish: "Coffee",
    variety: "Cold Coffee",
    image: "Explore Categories 6.jpeg",
    description: "Chilled coffee with milk and a creamy frothy finish.",
    ingredients: ["Coffee", "Milk", "Sugar", "Ice"],
    instructions: [
      "Brew coffee and cool it.",
      "Blend with milk and sugar.",
      "Add ice and shake.",
      "Serve in a chilled glass.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Mexican",
    dish: "Mocktail",
    variety: "Fruit Punch",
    image: "Explore Categories 6.jpeg",
    description: "Colorful fruit mocktail with delicious tropical flavors.",
    ingredients: ["Orange juice", "Pineapple juice", "Ginger ale", "Mint"],
    instructions: [
      "Mix fruit juices.",
      "Add ginger ale and mint.",
      "Serve with ice.",
      "Enjoy chilled.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
  {
    category: "Drinks & Beverages",
    cuisine: "Chinese",
    dish: "Beverage",
    variety: "Iced Tea",
    image: "Explore Categories 6.jpeg",
    description: "Light and refreshing iced tea with citrus notes.",
    ingredients: ["Tea", "Lemon", "Sugar", "Ice"],
    instructions: [
      "Brew tea and cool.",
      "Add lemon and sugar.",
      "Serve over ice.",
      "Garnish with mint.",
    ],
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    servings: "2",
  },
];

const allowedCuisines = [
  "Indian",
  "South Indian",
  "North Indian",
  "Italian",
  "Chinese",
  "Mexican",
];

const allDishNames = [...new Set(recipes.map((recipe) => recipe.dish))].sort();

const urlParams = new URLSearchParams(window.location.search);
const selectedCategory = urlParams.get("category") || "Vegetarian";
const selectedDishFromUrl = urlParams.get("dish") || "All";

const recipeGrid = document.getElementById("recipeGrid");
const selectedCategoryTitle = document.getElementById("selectedCategoryTitle");
const recipeModal = document.getElementById("recipeModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.querySelector(".modal-close");
const homeSearchInput = document.getElementById("recipeSearchInput");
const searchResults = document.getElementById("searchResults");
const favoritesKey = "flavornest-favourites";
const profileKey = "flavornest-profile";
const defaultUserPhone = "+91 8807873065";
const fallbackFoodImage =
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80";

function getDefaultProfile() {
  return {
    name: "",
    phone: "",
    email: "",
    course: "",
    photo: "",
    recentRecipes: [],
    history: [],
    favourites: [],
  };
}

function getProfile() {
  try {
    const existingProfile = JSON.parse(
      localStorage.getItem(profileKey) || "{}",
    );
    return {
      ...getDefaultProfile(),
      ...existingProfile,
      recentRecipes: Array.isArray(existingProfile.recentRecipes)
        ? existingProfile.recentRecipes
        : [],
      history: Array.isArray(existingProfile.history)
        ? existingProfile.history
        : [],
      favourites: Array.isArray(existingProfile.favourites)
        ? existingProfile.favourites
        : [],
    };
  } catch {
    return getDefaultProfile();
  }
}

function saveProfile(profile) {
  localStorage.setItem(profileKey, JSON.stringify(profile));
}

function deleteProfile() {
  const confirmed = window.confirm(
    "Are you sure you want to delete your profile and all personal recipe history?",
  );
  if (!confirmed) {
    return;
  }

  localStorage.removeItem(profileKey);
  renderProfileSummary();
  window.location.href = "profile.html";
}

function syncProfileFavourites() {
  const profile = getProfile();
  const favorites = getFavoriteRecipes().slice(0, 8);
  profile.favourites = favorites.map((recipe) => ({
    variety: recipe.variety,
    category: recipe.category,
    cuisine: recipe.cuisine,
    image: recipe.image,
  }));
  saveProfile(profile);
  renderProfileSummary();
}

function recordProfileRecipe(recipe) {
  const profile = getProfile();
  const entry = {
    variety: recipe.variety,
    category: recipe.category,
    cuisine: recipe.cuisine,
    image: recipe.image,
    visitedAt: new Date().toISOString(),
  };

  const recentRecipes = [
    entry,
    ...profile.recentRecipes.filter((item) => item.variety !== recipe.variety),
  ].slice(0, 5);

  const history = [
    entry,
    ...profile.history.filter((item) => item.variety !== recipe.variety),
  ].slice(0, 8);

  profile.recentRecipes = recentRecipes;
  profile.history = history;
  saveProfile(profile);
  renderProfileSummary();
}

function renderProfileSummary() {
  const profileSummary =
    document.getElementById("profileSummary") ||
    document.getElementById("profilePrivateSummary");
  const profileButton = document.getElementById("openProfileBtn");
  if (!profileSummary) {
    return;
  }

  const profile = getProfile();
  const hasProfile = Boolean(profile.name || profile.email || profile.course);

  if (!hasProfile) {
    profileSummary.innerHTML = `
      <div class="profile-empty">
        No profile created yet. Add your name and details to personalize your recipe experience.
      </div>
    `;
    if (profileButton) {
      profileButton.textContent = "Create Profile";
    }
    return;
  }

  const favorites = getFavoriteRecipes().slice(0, 3);
  const recentRecipes = profile.recentRecipes.length
    ? profile.recentRecipes
        .map(
          (recipe) => `
            <li>
              <span>${recipe.variety}</span>
              <small>${recipe.category}</small>
            </li>
          `,
        )
        .join("")
    : '<li class="empty-list">No recent recipes yet.</li>';

  const historyList = profile.history.length
    ? profile.history
        .map(
          (recipe) => `
            <li>
              <span>${recipe.variety}</span>
              <small>${recipe.category}</small>
            </li>
          `,
        )
        .join("")
    : '<li class="empty-list">No history yet.</li>';

  const favouriteList = favorites.length
    ? favorites
        .map(
          (recipe) => `
            <li>
              <span>${recipe.variety}</span>
              <small>${recipe.category}</small>
            </li>
          `,
        )
        .join("")
    : '<li class="empty-list">No favourite recipe yet.</li>';

  const profilePhoto = profile.photo
    ? `<img class="profile-avatar-image" src="${profile.photo}" alt="${profile.name || "Student"} profile photo" />`
    : `<div class="profile-avatar">${profile.name ? profile.name.charAt(0).toUpperCase() : "U"}</div>`;

  profileSummary.innerHTML = `
    <div class="profile-details">
      <div class="profile-overview">
        ${profilePhoto}
        <div>
          <h3>${profile.name || "Student User"}</h3>
          <p>${profile.email || "Email not added"}</p>
        </div>
      </div>
      <div class="profile-meta">
        <span>${profile.course || "No course added"}</span>
      </div>
    </div>
    <div class="profile-grid">
      <div class="profile-card">
        <h4>Recent Recipes</h4>
        <ul>${recentRecipes}</ul>
      </div>
      <div class="profile-card">
        <h4>History</h4>
        <ul>${historyList}</ul>
      </div>
      <div class="profile-card profile-card-wide">
        <h4>Favourites</h4>
        <ul>${favouriteList}</ul>
      </div>
    </div>
  `;

  if (profileButton) {
    profileButton.textContent = "Update Profile";
  }
}

function openProfileModal() {
  const profileModal = document.getElementById("profileModal");
  const profileForm = document.getElementById("profileForm");
  const profile = getProfile();

  if (!profileModal || !profileForm) {
    return;
  }

  document.getElementById("profileName").value = profile.name || "";
  document.getElementById("profilePhone").value = profile.phone || "";
  document.getElementById("profileEmail").value = profile.email || "";
  document.getElementById("profileCourse").value = profile.course || "";
  const photoInput = document.getElementById("profilePhoto");
  if (photoInput) {
    photoInput.value = "";
  }

  profileModal.classList.add("open");
  profileModal.setAttribute("aria-hidden", "false");
}

function closeProfileModal() {
  const profileModal = document.getElementById("profileModal");
  if (!profileModal) {
    return;
  }
  profileModal.classList.remove("open");
  profileModal.setAttribute("aria-hidden", "true");
}

function attachImageFallbacks(root = document) {
  if (!root || !root.querySelectorAll) {
    return;
  }

  root.querySelectorAll("img").forEach((image) => {
    if (image.dataset.fallbackBound === "true") {
      return;
    }

    image.dataset.fallbackBound = "true";
    image.addEventListener("error", () => {
      if (image.dataset.fallbackApplied === "true") {
        return;
      }

      image.dataset.fallbackApplied = "true";
      image.src = fallbackFoodImage;
    });
  });
}

function getFavoriteRecipes() {
  try {
    return JSON.parse(localStorage.getItem(favoritesKey) || "[]");
  } catch {
    return [];
  }
}

function saveFavoriteRecipes(favorites) {
  localStorage.setItem(favoritesKey, JSON.stringify(favorites));
}

function toggleFavorite(recipe) {
  const favorites = getFavoriteRecipes();
  const exists = favorites.some(
    (item) =>
      item.category === recipe.category && item.variety === recipe.variety,
  );

  const nextFavorites = exists
    ? favorites.filter(
        (item) =>
          !(
            item.category === recipe.category && item.variety === recipe.variety
          ),
      )
    : [
        ...favorites,
        {
          category: recipe.category,
          cuisine: recipe.cuisine,
          dish: recipe.dish,
          variety: recipe.variety,
          description: recipe.description,
          image: recipe.image,
        },
      ];

  saveFavoriteRecipes(nextFavorites);
  syncProfileFavourites();
  renderFavoriteSection();
  updateFavoriteButtons();
}

function renderFavoriteSection() {
  const favoriteContainer = document.getElementById("favoriteRecipesSection");
  if (!favoriteContainer) {
    return;
  }

  const favorites = getFavoriteRecipes();

  if (!favorites.length) {
    favoriteContainer.innerHTML =
      '<div class="favorites-empty">No favourites yet. Save a recipe you love.</div>';
    attachImageFallbacks(favoriteContainer);
    return;
  }

  favoriteContainer.innerHTML = favorites
    .map(
      (recipe) => `
        <article class="favorite-card">
          <img src="${recipe.image}" alt="${recipe.variety}" />
          <div class="favorite-card-content">
            <h3>${recipe.variety}</h3>
            <p>${recipe.category} â€¢ ${recipe.cuisine}</p>
            <button type="button" class="remove-favorite-btn" data-category="${recipe.category}" data-variety="${recipe.variety}">Remove</button>
          </div>
        </article>
      `,
    )
    .join("");

  favoriteContainer
    .querySelectorAll(".remove-favorite-btn")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const favoriteRecipe = getFavoriteRecipes().find(
          (item) =>
            item.category === button.dataset.category &&
            item.variety === button.dataset.variety,
        );

        if (favoriteRecipe) {
          const remaining = getFavoriteRecipes().filter(
            (item) =>
              !(
                item.category === favoriteRecipe.category &&
                item.variety === favoriteRecipe.variety
              ),
          );
          saveFavoriteRecipes(remaining);
          renderFavoriteSection();
          updateFavoriteButtons();
        }
      });
    });

  attachImageFallbacks(favoriteContainer);
}

function updateFavoriteButtons() {
  const favorites = getFavoriteRecipes();
  document.querySelectorAll(".favorite-btn").forEach((button) => {
    const category = button.dataset.category;
    const variety = button.dataset.variety;
    const isFavorite = favorites.some(
      (item) => item.category === category && item.variety === variety,
    );
    button.classList.toggle("active", isFavorite);
    button.textContent = isFavorite ? "â™¥ Saved" : "â™¡ Save";
  });
}

function getFilteredRecipes() {
  return recipes.filter((recipe) => recipe.category === selectedCategory);
}

function renderRecipeCards() {
  if (!recipeGrid || !selectedCategoryTitle) {
    return;
  }

  const filteredRecipes = getFilteredRecipes();
  selectedCategoryTitle.textContent = `${selectedCategory} Recipes`;

  if (filteredRecipes.length === 0) {
    recipeGrid.innerHTML =
      '<p class="no-results">No recipes found for this combination.</p>';
    updateFavoriteButtons();
    return;
  }

  recipeGrid.innerHTML = filteredRecipes
    .map(
      (recipe) => `
      <article class="recipe-card-item">
        <img src="${recipe.image}" alt="${recipe.variety}" />
        <div class="recipe-card-content">
          <h3>${recipe.variety}</h3>
          <p>${recipe.description}</p>
          <button class="view-recipe-btn" data-variety="${recipe.variety}">View Recipe</button>
          <button type="button" class="favorite-btn" data-category="${recipe.category}" data-variety="${recipe.variety}">â™¡ Save</button>
        </div>
      </article>
    `,
    )
    .join("");

  attachImageFallbacks(recipeGrid);

  document.querySelectorAll(".view-recipe-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const chosenRecipe = filteredRecipes.find(
        (item) => item.variety === button.dataset.variety,
      );
      if (chosenRecipe) {
        openRecipeModal(chosenRecipe);
      }
    });
  });

  document.querySelectorAll(".favorite-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const chosenRecipe = filteredRecipes.find(
        (item) =>
          item.category === button.dataset.category &&
          item.variety === button.dataset.variety,
      );
      if (chosenRecipe) {
        toggleFavorite(chosenRecipe);
      }
    });
  });

  updateFavoriteButtons();
}

function openRecipeModal(recipe) {
  if (!recipeModal || !modalBody) {
    return;
  }

  const ingredientsHtml = recipe.ingredients
    .map((ing) => {
      if (typeof ing === "object") {
        return (
          `<li><strong>${ing.name}</strong> â€” ${ing.quantity} ${ing.unit}`.trim() +
          "</li>"
        );
      }
      return `<li>${ing}</li>`;
    })
    .join("");

  const reviewsSection = renderReviewsSection(recipe.variety);
  const difficultyBadge = recipe.difficulty
    ? `<span class="meta-pill difficulty">${recipe.difficulty}</span>`
    : "";

  modalBody.innerHTML = `
    <div class="modal-hero">
      <img src="${recipe.image}" alt="${recipe.variety}" />
    </div>
    <div class="modal-info">
      <h2>${recipe.variety}</h2>
      <div class="meta-row">
        <span class="meta-pill">${recipe.category}</span>
        <span class="meta-pill">${recipe.cuisine}</span>
        <span class="meta-pill">${recipe.servings} servings</span>
        ${difficultyBadge}
      </div>
      <p>${recipe.description}</p>
      
      <div class="time-info">
        <div class="time-item">
          <span class="time-icon">â±ï¸</span>
          <div>
            <strong>Prep Time</strong>
            <p>${recipe.preparationTime}</p>
          </div>
        </div>
        <div class="time-item">
          <span class="time-icon">ðŸ”¥</span>
          <div>
            <strong>Cook Time</strong>
            <p>${recipe.cookingTime}</p>
          </div>
        </div>
      </div>

      <div class="recipe-detail-section">
        <h3>Ingredients</h3>
        <ul class="ingredient-list">
          ${ingredientsHtml}
        </ul>
      </div>

      <div class="recipe-detail-section">
        <h3>Instructions</h3>
        <ol class="step-list">
          ${recipe.instructions
            .map(
              (step, index) => `
              <li>
                <span class="step-index">${index + 1}</span>
                <span>${step}</span>
              </li>
            `,
            )
            .join("")}
        </ol>
      </div>

      ${reviewsSection}
    </div>
  `;

  recipeModal.classList.add("open");
  recipeModal.setAttribute("aria-hidden", "false");

  attachImageFallbacks(modalBody);

  const submitBtn = document.getElementById("submitReviewBtn");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const rating = document.getElementById("ratingSelect").value;
      const name = document.getElementById("reviewerName").value;
      const review = document.getElementById("reviewText").value;

      if (!rating) {
        alert("Please select a rating!");
        return;
      }
      if (!review.trim()) {
        alert("Please write a review!");
        return;
      }

      addRatingAndReview(recipe.variety, rating, review, name);
      alert("Thank you for your review! ðŸ™Œ");
      openRecipeModal(recipe);
    });
  }

  recordProfileRecipe(recipe);
}

function closeRecipeModal() {
  if (!recipeModal) {
    return;
  }
  recipeModal.classList.remove("open");
  recipeModal.setAttribute("aria-hidden", "true");
}

function handleSearchSuggestions() {
  if (!homeSearchInput || !searchResults) {
    return;
  }

  const query = homeSearchInput.value.trim().toLowerCase();

  if (!query) {
    searchResults.innerHTML = "";
    searchResults.classList.remove("show");
    return;
  }

  const matches = allDishNames.filter((dish) =>
    dish.toLowerCase().includes(query),
  );

  if (matches.length === 0) {
    searchResults.innerHTML =
      '<div class="search-result-item empty">No dish found</div>';
    searchResults.classList.add("show");
    return;
  }

  searchResults.innerHTML = matches
    .slice(0, 8)
    .map(
      (dish) => `
        <button type="button" class="search-result-item" data-dish="${dish}">
          ${dish}
        </button>
      `,
    )
    .join("");

  searchResults.classList.add("show");

  document.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      const dish = item.dataset.dish;
      const relatedRecipe = recipes.find((recipe) => recipe.dish === dish);
      const targetCategory = relatedRecipe
        ? relatedRecipe.category
        : "Vegetarian";
      window.location.href = `recipes.html?category=${encodeURIComponent(targetCategory)}&dish=${encodeURIComponent(dish)}`;
    });
  });
}

if (homeSearchInput && searchResults) {
  homeSearchInput.addEventListener("input", handleSearchSuggestions);

  const homeSearchForm = homeSearchInput.closest("form");
  if (homeSearchForm) {
    homeSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = homeSearchInput.value.trim();
      if (!query) {
        searchResults.innerHTML = "";
        searchResults.classList.remove("show");
        return;
      }

      const exactMatch = allDishNames.find(
        (dish) => dish.toLowerCase() === query.toLowerCase(),
      );

      if (exactMatch) {
        const relatedRecipe = recipes.find(
          (recipe) => recipe.dish === exactMatch,
        );
        const targetCategory = relatedRecipe
          ? relatedRecipe.category
          : "Vegetarian";
        window.location.href = `recipes.html?category=${encodeURIComponent(targetCategory)}&dish=${encodeURIComponent(exactMatch)}`;
        return;
      }

      const partialMatches = allDishNames.filter((dish) =>
        dish.toLowerCase().includes(query.toLowerCase()),
      );

      if (partialMatches.length > 0) {
        const firstDish = partialMatches[0];
        const relatedRecipe = recipes.find(
          (recipe) => recipe.dish === firstDish,
        );
        const targetCategory = relatedRecipe
          ? relatedRecipe.category
          : "Vegetarian";
        window.location.href = `recipes.html?category=${encodeURIComponent(targetCategory)}&dish=${encodeURIComponent(firstDish)}`;
      }
    });
  }

  document.addEventListener("click", (event) => {
    if (
      !event.target.closest(".search-result-item") &&
      !event.target.closest("#recipeSearchInput")
    ) {
      searchResults.innerHTML = "";
      searchResults.classList.remove("show");
    }
  });
}

const ratingsKey = "flavornest-ratings";
const feedbackKey = "flavornest-feedback";
const communityReviewsKey = "flavornest-community-reviews";

function getRatingsAndReviews(recipeVariety) {
  try {
    const allRatings = JSON.parse(localStorage.getItem(ratingsKey) || "{}");
    return allRatings[recipeVariety] || [];
  } catch {
    return [];
  }
}

function saveRatingsAndReviews(recipeVariety, ratings) {
  try {
    const allRatings = JSON.parse(localStorage.getItem(ratingsKey) || "{}");
    allRatings[recipeVariety] = ratings;
    localStorage.setItem(ratingsKey, JSON.stringify(allRatings));
  } catch {
    console.error("Failed to save ratings");
  }
}

function getAverageRating(ratings) {
  if (!ratings.length) return 0;
  const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
  return (sum / ratings.length).toFixed(1);
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let html = "";
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      html += '<span class="star active">â˜…</span>';
    } else if (i === fullStars && hasHalfStar) {
      html += '<span class="star half">â˜…</span>';
    } else {
      html += '<span class="star">â˜…</span>';
    }
  }
  return html;
}

function addRatingAndReview(recipeVariety, rating, review, studentName) {
  const ratings = getRatingsAndReviews(recipeVariety);
  const newReview = {
    rating: parseInt(rating),
    review: review.trim(),
    studentName: studentName.trim() || "Anonymous",
    date: new Date().toLocaleDateString(),
  };
  ratings.push(newReview);
  if (ratings.length > 50) ratings.shift();
  saveRatingsAndReviews(recipeVariety, ratings);
  return true;
}

function renderReviewsSection(recipeVariety) {
  const ratings = getRatingsAndReviews(recipeVariety);
  const avgRating = getAverageRating(ratings);

  if (!ratings.length) {
    return `
      <div class="rating-section">
        <h3>Student Reviews (0)</h3>
        <p class="no-reviews">Be the first to rate and review this recipe!</p>
        <div class="rating-form">
          <h4>Share Your Feedback</h4>
          <div class="rating-input">
            <label>Rating:</label>
            <select id="ratingSelect" class="rating-select">
              <option value="">Select rating</option>
              <option value="5">â­â­â­â­â­ Excellent</option>
              <option value="4">â­â­â­â­ Very Good</option>
              <option value="3">â­â­â­ Good</option>
              <option value="2">â­â­ Average</option>
              <option value="1">â­ Poor</option>
            </select>
          </div>
          <div class="rating-input">
            <label>Name (optional):</label>
            <input type="text" id="reviewerName" placeholder="Your name" maxlength="30" />
          </div>
          <div class="rating-input">
            <label>Review:</label>
            <textarea id="reviewText" placeholder="Share your experience..." maxlength="200" rows="3"></textarea>
          </div>
          <button id="submitReviewBtn" class="submit-review-btn">Submit Review</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="rating-section">
      <h3>Student Reviews (${ratings.length})</h3>
      <div class="avg-rating">
        <div class="star-display">${renderStars(avgRating)}</div>
        <span class="avg-score">${avgRating}/5 (${ratings.length} reviews)</span>
      </div>
      <div class="reviews-list">
        ${ratings
          .slice()
          .reverse()
          .map(
            (r) => `
          <div class="review-item">
            <div class="review-header">
              <span class="reviewer-name">${r.studentName}</span>
              <span class="review-date">${r.date}</span>
            </div>
            <div class="review-stars">${renderStars(r.rating)}</div>
            <p class="review-text">${r.review}</p>
          </div>
        `,
          )
          .join("")}
      </div>
      <div class="rating-form">
        <h4>Share Your Feedback</h4>
        <div class="rating-input">
          <label>Rating:</label>
          <select id="ratingSelect" class="rating-select">
            <option value="">Select rating</option>
            <option value="5">â­â­â­â­â­ Excellent</option>
            <option value="4">â­â­â­â­ Very Good</option>
            <option value="3">â­â­â­ Good</option>
            <option value="2">â­â­ Average</option>
            <option value="1">â­ Poor</option>
          </select>
        </div>
        <div class="rating-input">
          <label>Name (optional):</label>
          <input type="text" id="reviewerName" placeholder="Your name" maxlength="30" />
        </div>
        <div class="rating-input">
          <label>Review:</label>
          <textarea id="reviewText" placeholder="Share your experience..." maxlength="200" rows="3"></textarea>
        </div>
        <button id="submitReviewBtn" class="submit-review-btn">Submit Review</button>
      </div>
    </div>
  `;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function saveFeedback(feedback, photo = "") {
  try {
    const allFeedback = JSON.parse(localStorage.getItem(feedbackKey) || "[]");
    allFeedback.push({
      message: feedback.trim(),
      photo,
      date: new Date().toISOString(),
    });
    if (allFeedback.length > 100) allFeedback.shift();
    localStorage.setItem(feedbackKey, JSON.stringify(allFeedback));

    const communityReviews = JSON.parse(
      localStorage.getItem(communityReviewsKey) || "[]",
    );
    const match = /From: (.*) \| Phone: (.*)/i.exec(feedback.trim());
    const senderName = match ? match[1].trim() : "Anonymous";
    const senderPhone = match ? match[2].trim() : "Unknown";
    communityReviews.push({
      name: senderName,
      phone: senderPhone,
      message: feedback.trim(),
      photo,
      date: new Date().toISOString(),
    });
    if (communityReviews.length > 60) communityReviews.shift();
    localStorage.setItem(communityReviewsKey, JSON.stringify(communityReviews));
  } catch {
    console.error("Failed to save feedback");
  }
}
function renderCommunityReviews() {
  const communityBoard = document.getElementById("communityReviewsBoard");
  if (!communityBoard) {
    return;
  }

  const reviews = JSON.parse(localStorage.getItem(communityReviewsKey) || "[]");
  if (!reviews.length) {
    communityBoard.innerHTML =
      '<div class="profile-empty">No community reviews yet. Be the first to share feedback.</div>';
    return;
  }

  communityBoard.innerHTML = reviews
    .slice()
    .reverse()
    .map(
      (review) => `
        <article class="review-item community-review-item">
          <div class="review-header">
            <span class="reviewer-name">${review.name || "Anonymous"}</span>
            <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
          </div>
          ${
            review.photo
              ? `<img class="review-user-photo" src="${review.photo}" alt="${review.name || "User"} review photo" />`
              : ""
          }
          <p class="review-text">${review.message}</p>
          <small class="community-phone">Phone: ${review.phone || "Not shared"}</small>
        </article>
      `,
    )
    .join("");
}

modalClose?.addEventListener("click", closeRecipeModal);
recipeModal?.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeRecipeModal();
  }
});

const feedbackModal = document.getElementById("feedbackModal");
const openFeedbackBtn = document.getElementById("openFeedbackBtn");
const feedbackForm = document.getElementById("feedbackForm");
const feedbackSuccess = document.getElementById("feedbackSuccess");
const feedbackBackdrop = feedbackModal?.querySelector("[data-close-feedback]");
const feedbackModalClose = feedbackModal?.querySelector(
  ".feedback-modal-close",
);

function openFeedbackModal() {
  if (feedbackModal) {
    const profile = getProfile();
    feedbackModal.classList.add("open");
    feedbackModal.setAttribute("aria-hidden", "false");
    feedbackSuccess.style.display = "none";
    feedbackForm.reset();
    document.getElementById("feedbackPhone").value =
      profile.phone || defaultUserPhone;
  }
}

function closeFeedbackModal() {
  if (feedbackModal) {
    feedbackModal.classList.remove("open");
    feedbackModal.setAttribute("aria-hidden", "true");
  }
}

const profileModal = document.getElementById("profileModal");
const profileForm = document.getElementById("profileForm");
const openProfileBtn = document.getElementById("openProfileBtn");
const profileModalClose = profileModal?.querySelector(".feedback-modal-close");
const profileBackdrop = profileModal?.querySelector("[data-close-profile]");

if (openFeedbackBtn) {
  openFeedbackBtn.addEventListener("click", openFeedbackModal);
}

if (feedbackModalClose) {
  feedbackModalClose.addEventListener("click", closeFeedbackModal);
}

if (feedbackBackdrop) {
  feedbackBackdrop.addEventListener("click", closeFeedbackModal);
}

if (profileModalClose) {
  profileModalClose.addEventListener("click", closeProfileModal);
}

if (profileBackdrop) {
  profileBackdrop.addEventListener("click", closeProfileModal);
}

if (openProfileBtn) {
  openProfileBtn.addEventListener("click", openProfileModal);
}

if (profileForm) {
  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const profileName = document.getElementById("profileName").value.trim();
    const profilePhone = document.getElementById("profilePhone").value.trim();
    const profileEmail = document.getElementById("profileEmail").value.trim();
    const profileCourse = document.getElementById("profileCourse").value.trim();
    const profileFile = document.getElementById("profilePhoto")?.files?.[0];

    if (!profileName) {
      alert("Please enter your name.");
      return;
    }

    const profileImage = profileFile
      ? await readFileAsDataUrl(profileFile)
      : getProfile().photo || "";

    const nextProfile = {
      ...getProfile(),
      name: profileName,
      phone: profilePhone,
      email: profileEmail,
      course: profileCourse,
      photo: profileImage,
    };

    saveProfile(nextProfile);
    renderProfileSummary();
    closeProfileModal();
  });
}

if (feedbackForm) {
  feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name =
      document.getElementById("feedbackName").value.trim() || "Anonymous";
    const phone =
      document.getElementById("feedbackPhone").value.trim() || defaultUserPhone;
    const type = document.getElementById("feedbackType").value;
    const message = document.getElementById("feedbackMessage").value.trim();
    const photoFile = document.getElementById("feedbackPhoto")?.files?.[0];

    if (!type || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const profile = getProfile();
    profile.name = name || profile.name || "Anonymous";
    profile.phone = phone || profile.phone || "";
    if (photoFile) {
      profile.photo = await readFileAsDataUrl(photoFile);
    }
    saveProfile(profile);

    const feedbackText = `[${type.toUpperCase()}] ${message} - From: ${name} | Phone: ${phone}`;
    saveFeedback(feedbackText, profile.photo || "");
    feedbackForm.reset();
    feedbackSuccess.style.display = "block";
    renderCommunityReviews();
    setTimeout(() => {
      closeFeedbackModal();
    }, 2000);
  });
}

const deleteProfileBtn = document.getElementById("deleteProfileBtn");
if (deleteProfileBtn) {
  deleteProfileBtn.addEventListener("click", deleteProfile);
}

renderProfileSummary();
renderRecipeCards();
renderCommunityReviews();
