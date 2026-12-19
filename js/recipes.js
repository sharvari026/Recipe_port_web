/**
 * Recipe Pot — Recipe Data
 * ---------------------------------------------------------------------------
 * All recipe content lives in this single file so you can easily add, edit,
 * or remove recipes without touching the page layout (index.html) or logic
 * (js/app.js).
 *
 * Every recipe uses the same consistent fields:
 * - id: Unique URL-friendly identifier (no spaces, use hyphens)
 * - name: Display title
 * - shortDescription: 1–2 sentence preview shown on recipe cards
 * - description: Full introduction shown on the recipe detail page
 * - category: One of "Breakfast", "Lunch", "Dinner", "Snacks", "Desserts"
 * - image: Path to the local image file in the images/ folder
 * - imageAlt: Helpful alternative text for screen readers and accessibility
 * - prepTimeMinutes: Preparation time in minutes (number)
 * - cookTimeMinutes: Active cooking/baking time in minutes (number)
 * - servings: Number of servings (number)
 * - difficulty: "Easy", "Medium", or "Hard"
 * - featured: true if the recipe should appear in the Featured Recipes section
 * - tags: Short helpful keywords used to improve search matching
 * - ingredients: Array of ingredient strings with clear quantities
 * - instructions: Array of clear, numbered cooking steps (without leading numbers)
 * - tip: Optional beginner-friendly cooking tip shown on the detail page
 */

const RECIPE_CATEGORIES = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snacks",
  "Desserts"
];

const RECIPES = [
  {
    id: "fluffy-blueberry-pancakes",
    name: "Fluffy Blueberry Pancakes",
    shortDescription:
      "Golden, tender buttermilk pancakes bursting with juicy blueberries and finished with warm maple syrup.",
    description:
      "These weekend-worthy pancakes stay soft and airy inside with lightly crisp edges. Resting the batter for five minutes lets the flour hydrate so every pancake rises tall and fluffy in the skillet.",
    category: "Breakfast",
    image: "images/blueberry-pancakes.jpg",
    imageAlt:
      "A tall stack of fluffy golden blueberry pancakes drizzled with amber maple syrup and topped with fresh blueberries and melting butter on a cream ceramic plate.",
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: "Easy",
    featured: true,
    tags: ["sweet", "brunch", "vegetarian", "family favorite", "berries"],
    ingredients: [
      "1 1/2 cups (190 g) all-purpose flour",
      "2 tablespoons granulated sugar",
      "2 teaspoons baking powder",
      "1/2 teaspoon baking soda",
      "1/2 teaspoon fine sea salt",
      "1 1/4 cups (300 ml) buttermilk (or milk plus 1 tbsp lemon juice)",
      "1 large egg, lightly beaten",
      "3 tablespoons unsalted butter, melted and slightly cooled (plus extra for the pan)",
      "1 teaspoon pure vanilla extract",
      "1 cup (150 g) fresh blueberries (or frozen, unthawed)",
      "Warm maple syrup, for serving"
    ],
    instructions: [
      "In a large mixing bowl, whisk together the flour, sugar, baking powder, baking soda, and salt until evenly combined.",
      "In a separate bowl or measuring jug, whisk the buttermilk, egg, melted butter, and vanilla extract.",
      "Pour the wet ingredients into the dry ingredients and gently fold with a spatula until just combined. A few small lumps are completely fine—do not overmix.",
      "Let the batter rest for 5 minutes while you heat a large nonstick skillet or griddle over medium-low heat.",
      "Lightly grease the pan with a small pat of butter. Scoop about 1/4 cup of batter per pancake onto the skillet, leaving space between each.",
      "Scatter 8 to 10 blueberries evenly over the top of each pancake.",
      "Cook for 2 to 3 minutes, until bubbles form across the surface and the edges look set and golden underneath. Gently flip and cook for another 1 to 2 minutes until cooked through.",
      "Transfer to a warm plate and repeat with the remaining batter, adding a dab of butter between batches. Serve warm with maple syrup and extra blueberries."
    ],
    tip: "If the pancakes brown too quickly before the center cooks, lower the heat slightly—medium-low gives you an even golden finish."
  },
  {
    id: "avocado-egg-toast",
    name: "Crispy Garlic Avocado Toast & Jammy Eggs",
    shortDescription:
      "Crunchy toasted sourdough rubbed with fresh garlic, creamy lemon avocado, and soft-boiled jammy eggs.",
    description:
      "A quick, satisfying savory breakfast that feels cafe-special with minimal effort. Rubbing warm sourdough with a raw garlic clove adds subtle aroma without overpowering the buttery avocado and rich yolks.",
    category: "Breakfast",
    image: "images/avocado-egg-toast.svg",
    imageAlt:
      "Two slices of thick toasted sourdough bread topped with mashed bright green avocado, sliced jammy soft-boiled eggs, flaky salt, and red pepper flakes.",
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: "Easy",
    featured: false,
    tags: ["quick", "savory", "vegetarian", "high protein", "healthy"],
    ingredients: [
      "2 thick slices sourdough bread",
      "2 large eggs, cold from the fridge",
      "1 ripe avocado, halved and pitted",
      "1 tablespoon fresh lemon juice",
      "1 small garlic clove, peeled and halved",
      "1 teaspoon extra-virgin olive oil",
      "Flaky sea salt and freshly cracked black pepper, to taste",
      "1/4 teaspoon crushed red pepper flakes"
    ],
    instructions: [
      "Bring a small saucepan of water to a gentle boil over medium-high heat. Carefully lower the cold eggs in with a spoon and simmer for exactly 7 minutes for jammy yolks.",
      "While the eggs cook, prepare a bowl of cold water with a handful of ice cubes. When the timer ends, transfer the eggs immediately to the ice bath for 3 minutes to stop the cooking.",
      "Toast the sourdough slices until deeply golden and crisp on the outside.",
      "Lightly rub the cut side of the garlic clove across the warm surface of each toast slice for a gentle garlicky scent.",
      "Scoop the avocado into a small bowl, add the lemon juice and a pinch of salt, and mash with a fork until mostly smooth with a few chunky bits left.",
      "Peel the cooled eggs gently under water and slice them in half lengthwise.",
      "Spread the mashed avocado generously over the sourdough, top each slice with two egg halves, drizzle with olive oil, and finish with flaky sea salt, black pepper, and red pepper flakes."
    ],
    tip: "Choose an avocado that yields slightly to gentle thumb pressure near the stem—if it feels mushy, it is overripe."
  },
  {
    id: "roasted-tomato-basil-soup",
    name: "Creamy Tomato Basil Soup & Grilled Cheese",
    shortDescription:
      "Velvety simmered tomato soup with fragrant basil paired with crisp, melty cheddar grilled cheese.",
    description:
      "Nothing beats classic tomato soup and grilled cheese on a cozy afternoon. Simmering sweet onion, garlic, and crushed tomatoes with a splash of cream creates a smooth, comforting bowl in one pot.",
    category: "Lunch",
    image: "images/tomato-basil-soup.jpg",
    imageAlt:
      "A warm bowl of creamy red tomato basil soup swirled with cream and topped with fresh basil leaves beside a golden diagonally sliced grilled cheese sandwich.",
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: "Easy",
    featured: true,
    tags: ["comfort food", "vegetarian", "soup", "cozy", "one pot"],
    ingredients: [
      "2 tablespoons olive oil",
      "1 medium yellow onion, finely diced",
      "3 cloves garlic, minced",
      "2 cans (28 oz / 800 g total) whole peeled or crushed San Marzano tomatoes",
      "2 cups (480 ml) vegetable broth",
      "1/2 cup fresh basil leaves, torn (plus extra for garnish)",
      "1/3 cup (80 ml) heavy cream (or coconut milk)",
      "1 teaspoon brown sugar or honey (optional, balances acidity)",
      "3/4 teaspoon fine sea salt and 1/4 teaspoon black pepper",
      "For grilled cheese: 8 slices sourdough or sandwich bread, 3 tbsp softened butter, 2 cups (200 g) shredded sharp cheddar"
    ],
    instructions: [
      "Warm the olive oil in a large heavy pot over medium heat. Add the diced onion and cook for 5 to 6 minutes until soft and translucent.",
      "Stir in the minced garlic and cook for 1 minute until fragrant, taking care not to let it brown.",
      "Pour in the canned tomatoes (with their juices) and vegetable broth. Stir in the salt, pepper, and brown sugar if using.",
      "Bring the soup to a gentle boil, then reduce the heat to low and simmer uncovered for 15 minutes so the flavors meld.",
      "Remove the pot from heat, add the torn basil leaves, and blend until silky smooth using an immersion blender (or carefully in batches in a countertop blender).",
      "Stir in the heavy cream over low heat for 2 minutes until warmed through. Taste and adjust salt or pepper if needed.",
      "For the grilled cheese sandwiches, butter one side of each bread slice. Layer cheddar cheese between the unbuttered sides and cook in a skillet over medium-low heat for 3 to 4 minutes per side until deeply golden and melted.",
      "Ladle the hot soup into bowls, top with a fresh basil leaf and black pepper, and serve alongside diagonally sliced grilled cheese."
    ],
    tip: "When blending hot soup in a regular blender, remove the center cap of the lid and cover it with a folded kitchen towel so steam can escape safely."
  },
  {
    id: "mediterranean-chickpea-bowl",
    name: "Mediterranean Chickpea Grain Bowl",
    shortDescription:
      "Crispy spiced chickpeas, fluffy quinoa, crisp veggies, olives, and feta drizzled with lemon tahini sauce.",
    description:
      "Bright, fresh, and endlessly customizable, this nourishing lunch bowl packs plenty of crunch and flavor. It also holds up beautifully in the fridge, making it ideal for weekday meal prep.",
    category: "Lunch",
    image: "images/chickpea-bowl.svg",
    imageAlt:
      "A stoneware bowl filled with golden roasted chickpeas, fluffy quinoa, diced cucumber, cherry tomatoes, kalamata olives, crumbled feta, parsley, and creamy tahini dressing.",
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: "Easy",
    featured: false,
    tags: ["healthy", "vegetarian", "meal prep", "gluten-free", "salad"],
    ingredients: [
      "1 can (15 oz / 425 g) chickpeas, drained, rinsed, and patted dry",
      "1 tablespoon olive oil",
      "1/2 teaspoon ground cumin",
      "1/2 teaspoon smoked paprika",
      "1 1/2 cups cooked quinoa (warm or room temperature)",
      "1/2 English cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "1/3 cup pitted Kalamata olives, halved",
      "1/3 cup (50 g) crumbled feta cheese",
      "2 tablespoons chopped fresh parsley",
      "For dressing: 3 tbsp tahini, 2 tbsp lemon juice, 2–3 tbsp cold water, 1 small grated garlic clove, pinch of salt"
    ],
    instructions: [
      "In a small bowl, whisk together the tahini, lemon juice, grated garlic, and salt. Whisk in cold water one tablespoon at a time until smooth and pourable. Set aside.",
      "Heat the olive oil in a skillet over medium heat. Add the dried chickpeas, cumin, smoked paprika, and a pinch of salt.",
      "Cook the chickpeas for 7 to 9 minutes, tossing occasionally, until golden, fragrant, and lightly crispy around the edges.",
      "Divide the cooked quinoa evenly between two wide serving bowls.",
      "Arrange the diced cucumber, halved cherry tomatoes, Kalamata olives, and warm spiced chickpeas in neat sections over the quinoa.",
      "Sprinkle crumbled feta and chopped fresh parsley over each bowl.",
      "Drizzle generously with the lemon tahini dressing right before serving and toss gently as you eat."
    ],
    tip: "Patting the chickpeas dry with a clean kitchen towel before cooking helps them brown nicely instead of steaming in the pan."
  },
  {
    id: "lemon-garlic-herb-chicken",
    name: "One-Pan Lemon Garlic Chicken & Potatoes",
    shortDescription:
      "Juicy seared chicken thighs roasted in one skillet with crispy baby potatoes, lemon, garlic, and rosemary.",
    description:
      "A reliable weeknight dinner with big comforting flavor and very little cleanup. Searing the chicken first builds golden crisp skin, then roasting everything together lets the potatoes soak up the savory lemon-herb pan juices.",
    category: "Dinner",
    image: "images/lemon-herb-chicken.svg",
    imageAlt:
      "A cast-iron skillet filled with golden seared chicken thighs, crispy roasted baby potatoes, lemon slices, roasted garlic cloves, and sprigs of fresh rosemary.",
    prepTimeMinutes: 10,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: "Medium",
    featured: false,
    tags: ["one pan", "gluten-free", "high protein", "weeknight", "roasted"],
    ingredients: [
      "4 bone-in, skin-on chicken thighs (about 1.5 lb / 680 g)",
      "1 lb (450 g) baby yellow potatoes, halved",
      "2 tablespoons olive oil",
      "4 cloves garlic, smashed and peeled",
      "1 large lemon, thinly sliced into rounds (plus 2 tbsp juice)",
      "3 sprigs fresh rosemary (or 1 tsp dried rosemary)",
      "1 teaspoon fine sea salt, divided",
      "1/2 teaspoon freshly cracked black pepper",
      "1/2 teaspoon dried oregano",
      "1/2 cup (120 ml) low-sodium chicken broth"
    ],
    instructions: [
      "Preheat your oven to 425°F (220°C). Pat the chicken thighs completely dry with paper towels and season both sides with 3/4 teaspoon salt, black pepper, and oregano.",
      "Heat the olive oil in a large oven-safe skillet (such as cast iron) over medium-high heat. Place the chicken thighs skin-side down and sear undisturbed for 5 to 6 minutes until deeply golden and crisp.",
      "Transfer the chicken temporarily to a plate (it will finish cooking in the oven).",
      "Add the halved baby potatoes to the skillet cut-side down with the remaining 1/4 teaspoon salt. Toss to coat in the savory drippings and cook for 3 minutes.",
      "Scatter the smashed garlic cloves, lemon slices, and fresh rosemary sprigs around the potatoes. Pour in the chicken broth and lemon juice.",
      "Nestle the chicken thighs back into the skillet skin-side up on top of the potatoes.",
      "Transfer the skillet to the oven and roast for 22 to 25 minutes, until the potatoes are fork-tender and the chicken reaches an internal temperature of 165°F (74°C).",
      "Let rest for 5 minutes before serving, spooning the warm lemon-herb pan juices over the chicken and potatoes."
    ],
    tip: "Resist the urge to move the chicken while it sears—when the skin is properly browned, it naturally releases from the skillet."
  },
  {
    id: "creamy-tuscan-pasta",
    name: "Creamy Tuscan Spinach Pasta",
    shortDescription:
      "Tender rigatoni coated in a rich garlic parmesan sauce with sweet sun-dried tomatoes and baby spinach.",
    description:
      "This comforting 30-minute pasta delivers restaurant-style richness using everyday pantry staples. A splash of starchy pasta water binds the parmesan cream sauce so it clings silkily to every noodle.",
    category: "Dinner",
    image: "images/tuscan-pasta.jpg",
    imageAlt:
      "A shallow ceramic bowl of rigatoni pasta coated in creamy garlic parmesan sauce with red sun-dried tomatoes, bright green baby spinach, and cracked black pepper.",
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: "Easy",
    featured: true,
    tags: ["pasta", "vegetarian", "quick", "comfort food", "weeknight"],
    ingredients: [
      "12 oz (340 g) rigatoni or penne pasta",
      "1 tablespoon olive oil (or oil from the sun-dried tomato jar)",
      "1 tablespoon unsalted butter",
      "4 cloves garlic, finely minced",
      "1/2 cup oil-packed sun-dried tomatoes, drained and chopped",
      "1/2 teaspoon Italian seasoning",
      "1 cup (240 ml) heavy cream (or half-and-half)",
      "3/4 cup (75 g) freshly grated Parmesan cheese, plus more for serving",
      "3 cups (90 g) fresh baby spinach",
      "1/2 teaspoon fine sea salt and 1/4 teaspoon black pepper",
      "Pinch of red pepper flakes (optional)"
    ],
    instructions: [
      "Bring a large pot of generously salted water to a boil. Cook the pasta according to package directions until al dente. Before draining, scoop out and reserve 3/4 cup of the starchy pasta water.",
      "While the pasta cooks, heat the olive oil and butter in a large deep skillet over medium heat.",
      "Add the minced garlic, chopped sun-dried tomatoes, Italian seasoning, and red pepper flakes (if using). Sauté for 2 minutes until very fragrant.",
      "Lower the heat to medium-low and pour in the heavy cream. Bring to a very gentle simmer for 3 minutes, stirring occasionally.",
      "Gradually whisk in the freshly grated Parmesan cheese until melted and smooth. Season with salt and black pepper.",
      "Add the baby spinach by the handful and stir for 1 to 2 minutes until just wilted and bright green.",
      "Toss the drained pasta directly into the skillet with the sauce. Add splashes of the reserved pasta water until the sauce becomes glossy and coats every piece nicely.",
      "Serve immediately topped with extra Parmesan and freshly cracked black pepper."
    ],
    tip: "Freshly grated Parmesan melts smoothly into cream sauces, while pre-shredded bags often contain anti-caking powders that can make sauces grainy."
  },
  {
    id: "crispy-garlic-hummus-dip",
    name: "Silky Roasted Garlic Hummus & Pita",
    shortDescription:
      "Ultra-creamy homemade hummus blended with sweet roasted garlic, tahini, lemon, and warm olive oil.",
    description:
      "Roasting a whole head of garlic mellows its sharp bite into something buttery, sweet, and deeply savory. Whipped with chickpeas and tahini, this snack dip tastes far brighter and silkier than store-bought versions.",
    category: "Snacks",
    image: "images/roasted-garlic-hummus.svg",
    imageAlt:
      "A stoneware bowl of silky smooth roasted garlic hummus swirled with golden olive oil, paprika, toasted pine nuts, and whole chickpeas beside warm pita wedges and fresh carrot and cucumber sticks.",
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: "Easy",
    featured: false,
    tags: ["vegan", "dip", "party", "make ahead", "healthy"],
    ingredients: [
      "1 whole head of garlic",
      "1 tablespoon extra-virgin olive oil (plus extra for drizzling)",
      "1 can (15 oz / 425 g) chickpeas, drained and rinsed (save a few for garnish)",
      "1/3 cup (80 ml) tahini, stirred well",
      "3 tablespoons fresh lemon juice",
      "2 to 4 tablespoons ice-cold water",
      "1/2 teaspoon ground cumin",
      "1/2 teaspoon fine sea salt",
      "Pinch of sweet paprika and toasted pine nuts (for garnish)",
      "Warm pita wedges, carrot sticks, and cucumber slices, for serving"
    ],
    instructions: [
      "Preheat your oven to 400°F (200°C). Slice about 1/4 inch off the top of the garlic head to expose the cloves.",
      "Place the garlic on a piece of foil, drizzle with 1 teaspoon olive oil, wrap tightly, and roast for 25 minutes until the cloves are soft, golden, and spreadable. Let cool for 5 minutes.",
      "Squeeze the soft roasted garlic cloves out of their papery skins into the bowl of a food processor.",
      "Add the tahini, lemon juice, cumin, and salt. Blend for 1 minute until whipped, pale, and creamy—this secret step makes hummus extra light.",
      "Add the rinsed chickpeas and remaining olive oil. Process for 2 minutes, scraping down the sides halfway through.",
      "With the processor running, drizzle in ice-cold water one tablespoon at a time until the hummus looks velvety and smooth.",
      "Spoon into a shallow serving bowl and use the back of a spoon to make a gentle swirl. Drizzle with olive oil, sprinkle with paprika, reserved chickpeas, and toasted pine nuts, and serve with warm pita and crisp veggies."
    ],
    tip: "Keep hummus covered in the refrigerator for up to 5 days. Let it sit out for 10 minutes before serving so the olive oil softens back up."
  },
  {
    id: "honey-oat-energy-bites",
    name: "No-Bake Peanut Butter Oat Bites",
    shortDescription:
      "Chewy five-minute snack bites made with rolled oats, creamy peanut butter, honey, and dark chocolate chips.",
    description:
      "No oven needed—just stir everything in one bowl, chill briefly, and roll into bite-sized snacks. They are naturally filling, kid-friendly, and great for packing in lunchboxes or keeping on hand for busy afternoons.",
    category: "Snacks",
    image: "images/oat-energy-bites.jpg",
    imageAlt:
      "A small speckled ceramic plate stacked with golden no-bake peanut butter oat energy bites dotted with mini dark chocolate chips and flaxseed.",
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 12,
    difficulty: "Easy",
    featured: false,
    tags: ["no-bake", "quick", "kid-friendly", "make ahead", "vegetarian"],
    ingredients: [
      "1 cup (90 g) old-fashioned rolled oats",
      "1/2 cup (125 g) creamy peanut butter (stirred well)",
      "1/3 cup (110 g) honey or maple syrup",
      "1/4 cup (30 g) ground flaxseed (or extra rolled oats)",
      "1/3 cup (60 g) mini dark chocolate chips",
      "1 teaspoon pure vanilla extract",
      "1/4 teaspoon fine sea salt"
    ],
    instructions: [
      "Line a small baking sheet or plate with parchment paper so the bites do not stick.",
      "In a medium bowl, stir together the peanut butter, honey, vanilla extract, and salt until smooth.",
      "Add the rolled oats, ground flaxseed, and mini chocolate chips. Stir firmly with a wooden spoon or spatula until everything is evenly coated.",
      "Cover the bowl and chill in the refrigerator for 15 to 20 minutes. Chilling makes the mixture much easier to roll without sticking to your hands.",
      "Scoop about 1 generous tablespoon of mixture at a time and roll between clean palms into 12 firm, smooth balls.",
      "Place the bites on the parchment-lined plate. Enjoy immediately or store in an airtight container in the refrigerator for up to 1 week."
    ],
    tip: "If the mixture feels too crumbly, add 1 extra tablespoon of honey or peanut butter; if it feels too sticky, fold in 1 to 2 tablespoons of rolled oats."
  },
  {
    id: "warm-apple-cinnamon-crumble",
    name: "Warm Apple Cinnamon Crumble",
    shortDescription:
      "Tender spiced baked apples bubbling beneath a buttery, crisp golden brown sugar oat streusel.",
    description:
      "Easier than pie and every bit as cozy, this classic apple crumble fills your kitchen with warm cinnamon and toasted butter aromas. Serve straight from the oven with a scoop of vanilla ice cream melting into the fruit.",
    category: "Desserts",
    image: "images/apple-crumble.svg",
    imageAlt:
      "A rustic stoneware baking dish filled with warm apple cinnamon crumble topped with golden oat streusel and a slightly melted scoop of vanilla ice cream.",
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: "Easy",
    featured: false,
    tags: ["baking", "comfort food", "cozy", "fruit", "vegetarian"],
    ingredients: [
      "For filling: 5 medium apples (such as Honeycrisp or Granny Smith), peeled, cored, and sliced 1/4-inch thick",
      "2 tablespoons light brown sugar",
      "1 tablespoon fresh lemon juice",
      "1 tablespoon all-purpose flour (or cornstarch)",
      "1 teaspoon ground cinnamon",
      "1/4 teaspoon ground nutmeg",
      "For topping: 3/4 cup (95 g) all-purpose flour",
      "3/4 cup (70 g) old-fashioned rolled oats",
      "1/2 cup (100 g) packed light brown sugar",
      "1/2 teaspoon ground cinnamon and 1/4 teaspoon fine sea salt",
      "6 tablespoons (85 g) cold unsalted butter, cut into small cubes"
    ],
    instructions: [
      "Preheat your oven to 350°F (175°C) and lightly butter an 8-inch square or 9-inch round baking dish.",
      "In a large bowl, toss the sliced apples with 2 tablespoons brown sugar, lemon juice, 1 tablespoon flour, 1 teaspoon cinnamon, and nutmeg until coated. Spread evenly into the baking dish.",
      "In a second bowl, whisk together the topping flour, rolled oats, 1/2 cup brown sugar, 1/2 teaspoon cinnamon, and salt.",
      "Add the cold butter cubes and rub them into the oat mixture using your fingertips (or a fork) until it looks like coarse, pebbly crumbs with a few pea-sized clumps.",
      "Scatter the oat crumble topping evenly over the spiced apples without pressing it down too firmly.",
      "Bake for 32 to 38 minutes, until the fruit juices bubble around the edges and the oat topping turns crisp and deep golden brown.",
      "Let the crumble cool for 10 minutes so the juices thicken slightly, then scoop into bowls and enjoy warm with vanilla ice cream if desired."
    ],
    tip: "Mixing one sweet apple variety (like Honeycrisp) with one tart variety (like Granny Smith) gives the best balance of flavor and texture."
  },
  {
    id: "brown-butter-chocolate-cookies",
    name: "Chewy Brown Butter Chocolate Chip Cookies",
    shortDescription:
      "Bakery-style cookies with caramelized nutty butter, crisp golden edges, gooey centers, and dark chocolate pools.",
    description:
      "Taking five extra minutes to brown the butter transforms ordinary chocolate chip cookies into something deeply toasty and caramel-like. Chilling the dough briefly helps keep the centers soft and chewy.",
    category: "Desserts",
    image: "images/chocolate-chip-cookies.jpg",
    imageAlt:
      "A stack of freshly baked chewy brown butter chocolate chip cookies studded with pools of melted dark chocolate and flaky sea salt on a cream ceramic plate.",
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 12,
    difficulty: "Medium",
    featured: true,
    tags: ["baking", "chocolate", "cookies", "sweet", "vegetarian"],
    ingredients: [
      "1/2 cup (115 g) unsalted butter",
      "3/4 cup (150 g) packed dark or light brown sugar",
      "1/4 cup (50 g) granulated sugar",
      "1 large egg, at room temperature",
      "1 1/2 teaspoons pure vanilla extract",
      "1 1/4 cups (155 g) all-purpose flour",
      "1/2 teaspoon baking soda",
      "1/2 teaspoon fine sea salt",
      "1 cup (170 g) dark chocolate chunks or chips",
      "Flaky sea salt, for finishing"
    ],
    instructions: [
      "Melt the butter in a light-colored saucepan over medium heat, swirling frequently. Continue cooking for 4 to 5 minutes until it foams, smells nutty, and golden-brown specks settle on the bottom. Immediately pour into a large heatproof bowl and let cool for 10 minutes.",
      "Whisk both sugars into the cooled brown butter until combined. Add the egg and vanilla extract, whisking vigorously for about 1 minute until glossy and slightly thickened.",
      "Add the flour, baking soda, and fine sea salt. Fold gently with a spatula until just a few streaks of flour remain.",
      "Fold in the dark chocolate chunks, saving a small handful to press on top later. Chill the dough in the refrigerator for 20 minutes (or up to 24 hours).",
      "Preheat your oven to 350°F (175°C) and line a baking sheet with parchment paper.",
      "Scoop 12 rounded balls of dough (about 2 tablespoons each) onto the sheet, spacing them at least 2 inches apart. Press a few reserved chocolate chunks onto the tops.",
      "Bake for 10 to 12 minutes, until the edges are set and golden while the centers still look slightly soft.",
      "Sprinkle lightly with flaky sea salt right out of the oven. Let the cookies rest on the baking sheet for 5 minutes to firm up, then transfer to a wire rack to cool slightly."
    ],
    tip: "Pull the cookies from the oven while the centers still look a little pale—they will finish setting on the hot baking sheet for the chewiest texture."
  }
];
