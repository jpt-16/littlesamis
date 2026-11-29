// Little Sami's menu — transcribed from the printed menu photos on the old site.
// Prices are numbers; `featured: true` marks items that were boxed/highlighted on the print menu.
// Optional: add `photos: [{ src: 'assets/food/smokey.jpg', alt: '…', caption: '…', w: 1200, h: 900 }]` to a category
// and the photos appear above its list. Edit this file, then run `node build.mjs` to regenerate menu.html.

const allCategories = [
  {
    id: 'signature',
    title: "Sami's signature sandwiches",
    nav: 'Signature sandwiches',
    groups: [
      {
        items: [
          { name: 'Pepper Jack Turkey', desc: 'Hand pulled turkey, crispy bacon, lettuce, tomato, pepper jack cheese, cranberry sauce on sourdough bread', prices: [11.5] },
          { name: 'Sweet Italian Sausage', desc: 'On ciabatta roll with grilled peppers, onion, cheddar cheese & special sauce', prices: [11.0], featured: true },
          { name: 'Chipotle Pastrami', desc: 'Swiss cheese, coleslaw & chipotle mayo on ciabatta', prices: [11.25] },
          { name: 'Mahi Jack', desc: 'Grilled mahi, lettuce, tomato, special sauce, asparagus, with pepper jack on a bulky roll', prices: [16.5] },
          { name: 'Chicken Parm with Meatball Sandwich', desc: 'Our fresh baked chicken parm topped with meatballs & provolone on sourdough bread', prices: [12.0] },
          { name: 'BBQ Pulled Pork', desc: 'We slow cook our pork for 5 hours & top it with caramelized onions, American cheese & Sweet Baby Ray’s BBQ', prices: [11.35] },
          { name: 'The Rocky', desc: 'Roast beef, caramelized onion, American and provolone cheeses, horseradish sauce on focaccia cheese square', prices: [11.75] },
          { name: 'Buffalo Chicken', desc: 'Buffalo chicken with lettuce, tomato, guacamole, on a rustic ciabatta roll with blue cheese dressing on the side', prices: [11.0] },
          { name: 'The #12', desc: 'All white meat chunky chicken salad with grapes on ciabatta roll. Add fresh strawberries: extra $0.75', prices: [10.0], featured: true },
          { name: 'Reuben', desc: 'Turkey, Swiss cheese, sauerkraut, and our special sauce on thick sliced marble rye', prices: [11.0] },
          { name: 'Green Apple Turkey', desc: 'Green apple, turkey, bacon, lettuce, tomato and mayo on a whole grain bread', prices: [11.0] },
          { name: 'Four Cheese Grilled Cheese', desc: 'White American, cheddar, pepper jack and provolone all melted on white bread with bacon and tomato', prices: [8.75] },
          { name: 'Chicken Caprese', desc: 'Grilled chicken breast with fresh mozzarella cheese, basil, sliced tomatoes, red sweet onions and Greek dressing', prices: [11.0] },
          { name: 'El Diablo', desc: 'Grilled chicken breast with lettuce, tomato, bacon, housemade sweet chipotle dressing and pepper jack cheese on a rustic ciabatta roll', prices: [11.45] },
          { name: 'Next Day Turkey Sandwich', desc: 'Fresh cooked turkey, lettuce, tomato, cran-mayo, stuffing and bacon on sourdough bread', prices: [11.7] },
          { name: 'BBQ Chicken', desc: 'Lettuce, tomato, cheddar and bacon', prices: [10.95] },
          { name: 'Skyhawk', desc: 'Chicken salad, romaine, cranberry sauce and walnuts on ciabatta bread', prices: [10.95] },
        ],
      },
    ],
  },
  {
    id: 'burgers',
    title: 'House burgers',
    nav: 'Burgers',
    note: 'All served on a grilled bun with fries on the side. Substitute a veggie or turkey burger at no additional charge.',
    groups: [
      {
        items: [
          { name: 'Classic American', desc: 'Lettuce, tomato, onion, pickle, American cheese', prices: [13.25] },
          { name: 'West Sider', desc: 'Mushroom, onion, pepper, BBQ sauce, American cheese', prices: [14.5] },
          { name: 'Sami', desc: 'Pineapple, bacon, BBQ sauce, American cheese', prices: [14.5] },
          { name: 'Wyatt', desc: 'Fried onion, blue cheese dressing', prices: [13.45] },
          { name: 'Cheeseburger in Paradise', desc: 'Pineapple, ham, Swiss cheese', prices: [13.5] },
          { name: 'Double Cheese Burger', desc: 'Lettuce, tomato, onion, pickle', prices: [17.75] },
          { name: 'Cape Cod Burger', desc: 'Lettuce, tomato, cheddar cheese, Cape Cod chips, finished with Sweet Baby Ray’s', prices: [13.75] },
          { name: 'Green Eggs and Ham Burger', desc: 'Fried eggs with Italian ham, bacon and American cheese', prices: [15.5] },
          { name: 'Mac Burger', desc: 'Sautéed fresh mac & cheese, pretzel bun & American cheese', prices: [14.5] },
          { name: 'Devil’s Advocate Burger', desc: 'Lettuce, tomatoes, bacon, chipotle sauce, pepper jack cheese', prices: [14.5] },
          { name: 'Cowboy', desc: 'Topped with pepper jack cheese, chipotle sauce, Sweet Baby Ray’s BBQ, caramelized onions & our slow cooked pulled pork', prices: [15.75] },
          { name: 'Cali Turkey Burger', desc: 'Lettuce, tomato, avocado mash, bacon, pineapple, cheddar cheese on a pretzel bun', prices: [12.75] },
          { name: 'Shredded Burger', desc: 'Shredded pastrami, Swiss cheese & pickles on top of our homemade cole slaw', prices: [16.0] },
          { name: 'The Kong', desc: '3 burgers, American cheese, bacon, lettuce, tomato, onion and pickle', prices: [21.25] },
          { name: 'Italian Burger', desc: 'Provolone cheese, marinara, roasted red peppers and caramelized onions served on a grilled focaccia parmesan square', prices: [15.75] },
          { name: 'Smokey', desc: 'Topped with our slow cooked pulled pork and blue cheese dressing, shredded lettuce and diced tomatoes', prices: [15.75], featured: true },
        ],
      },
    ],
  },
  {
    id: 'subs',
    title: 'Subs',
    nav: 'Subs',
    groups: [
      {
        labels: ['Small', 'Large'],
        items: [
          { name: 'Cheese Steak', prices: [9.0, 12.25] },
          { name: 'Meatball Sub', prices: [9.25, 12.0] },
          { name: 'Ham & Cheese', desc: 'Maplewood smoked', prices: [8.55, 12.75] },
          { name: 'Eggplant Parmesan', prices: [9.0, 11.75] },
          { name: 'Tuna Salad', prices: [9.25, 12.5] },
          { name: 'Roast Beef', desc: 'Cooked fresh daily', prices: [8.75, 12.25] },
          { name: 'Turkey Breast', desc: 'Cooked fresh daily', prices: [8.75, 12.25] },
          { name: 'Baked Chicken Parmesan', prices: [8.75, 12.25] },
          { name: 'BLT', desc: 'Applewood smoked', prices: [8.75, 12.25] },
          { name: 'Cheeseburger', prices: [9.0, 12.25] },
          { name: 'Veggie', desc: 'Lettuce, tomato, onions, green pepper, pickles, cheese', prices: [6.25, 8.0] },
          { name: 'Homemade Chicken Salad', prices: [8.75, 10.25] },
          { name: 'Italian', desc: 'Salami, capicola, provolone, mortadella', prices: [8.25, 11.95] },
          { name: 'Turkey Pastrami', prices: [10.0, 11.75] },
          { name: 'Grilled Chicken', prices: [9.0, 12.25] },
        ],
      },
    ],
    extras: ['Additional charge for grilled vegetables: $0.50 small / $0.75 large'],
  },
  {
    id: 'rollups',
    title: 'Chicken roll ups',
    nav: 'Roll ups',
    note: 'Substitute steak for $2.50 more. Gluten free wraps available. All roll ups available in wrap bread for $0.50 more.',
    groups: [
      {
        items: [
          { name: 'Caesar', prices: [10.25] },
          { name: 'Greek', prices: [10.25] },
          { name: 'Broccoli and Cheddar', prices: [10.25] },
          { name: 'Mediterranean', desc: 'Lettuce, tomato, onion, feta, Greek dressing', prices: [10.25] },
          { name: 'Fajita', desc: 'Grilled onion & peppers, lettuce, tomato, cheddar & guacamole', prices: [11.75] },
          { name: 'Buffalo', desc: 'Lettuce, tomato, blue cheese dressing', prices: [11.0] },
          { name: 'Rancho', desc: 'Lettuce, tomato, bacon, cheddar & ranch dressing', prices: [11.0] },
          { name: 'Traditional Greek Gyro', desc: 'Chicken, tomatoes, cucumbers, onions, tzatziki sauce, & fries rolled up in one. Substitute carnitas: add $1.00', prices: [11.0] },
          { name: 'Strawberry Passion Roll Up', desc: 'Romaine, tomatoes, onion, garnished with goat cheese, fresh strawberries, glazed walnuts & white zinfandel dressing', prices: [12.0] },
        ],
      },
    ],
  },
  {
    id: 'pizza',
    title: 'Pizza',
    nav: 'Pizza',
    groups: [
      {
        title: 'Pizza by the slice',
        items: [
          { name: 'X-Large slice, cheese', prices: [5.0] },
          { name: 'X-Large slice with a topping', prices: [5.5] },
        ],
      },
      {
        title: 'Whole pizzas',
        labels: ['Medium 12"', 'Half sheet'],
        items: [
          { name: 'Cheese', prices: [10.99, 17.24] },
          { name: 'Each topping', prices: [1.75, 2.5] },
          { name: 'Greek', desc: 'Tomato, feta, oregano', prices: [14.25, 21.0], featured: true },
          { name: 'Mac & Cheese', prices: [15.25, 21.0] },
          { name: 'Buffalo or BBQ Chicken', prices: [14.25, 21.0] },
          { name: 'Sami’s Special', desc: 'BBQ pulled pork, chicken, pineapple, jalapeños and caramelized onions', prices: [16.99, 23.0] },
          { name: 'Chicken Parm', prices: [14.25, 21.0] },
        ],
      },
      {
        title: 'Deal',
        items: [
          { name: 'Stimulus Package', desc: '3 medium 12" cheese pizzas (toppings additional), 1 large Greek or Caesar salad, 1 two-liter soda', prices: [32.95] },
        ],
      },
    ],
    extras: ['Toppings: extra cheese, pepperoni, onion, green pepper, sausage, hamburger, chicken, ham, salami, caramelized onion, spinach, linguiça, bacon, jalapeño, eggplant, roasted red pepper, calamata olive, tomato, pineapple, mushroom, BBQ pork'],
  },
  {
    id: 'mac',
    title: 'Mac & cheese',
    nav: 'Mac & cheese',
    groups: [
      {
        items: [
          { name: 'Traditional Mac', desc: 'Bread crumbs and a sprinkling of feta cheese', prices: [12.0] },
          { name: 'Original & World Famous Steak and Mac', desc: 'Steak, tomatoes, breadcrumbs and feta', prices: [18.25] },
          { name: 'Greek Mac', desc: 'Chicken, tomato, spinach, feta and breadcrumbs', prices: [15.75] },
          { name: 'Chicken Buffalo Mac', desc: 'Breadcrumbs', prices: [15.0] },
          { name: 'Chicken and Broccoli Mac', desc: 'Breadcrumbs', prices: [15.5] },
          { name: 'Cheeseburger Mac', desc: 'Angus beef, tomato, pickles, breadcrumbs, bacon and fries all in one', prices: [16.25] },
          { name: 'BBQ Chicken Mac', desc: 'Sautéed peppers, onions, breadcrumbs, marinara sauce & provolone cheese', prices: [15.75] },
          { name: 'Mexican Mac', desc: 'Grilled chicken, pico de gallo, sour cream and guacamole. Topped with tortilla chips, Monterey Jack cheese and jalapeño', prices: [16.25] },
          { name: 'Chicken Parm Mac', desc: 'Baked chicken cutlet, breadcrumbs, marinara sauce & provolone cheese', prices: [15.75] },
          { name: 'Santa Fe Mac', desc: 'Grilled chicken, bacon, chipotle sauce, breadcrumbs, topped with Monterey Jack cheese', prices: [16.75] },
          { name: 'Yippie-Kay-Yay', desc: 'Layer of mac & cheese, BBQ pulled pork, more mac & cheese, caramelized onions, topped with Cape Cod BBQ chips', prices: [15.75], featured: true },
        ],
      },
    ],
  },
  {
    id: 'dinners',
    title: 'Dinners',
    nav: 'Dinners',
    note: 'All dinners are served with your choice of two sides: Greek or garden salad, mac & cheese, grilled asparagus, rice, broccoli, fresh fries, sweet potato fries, onion rings or tater tots.',
    groups: [
      {
        items: [
          { name: 'Grilled Mahi Mahi', prices: [19.0] },
          { name: 'Grilled Chicken Kebob', prices: [19.25] },
          { name: 'Surf & Turf', desc: 'Mahi & sirloin steak tip', prices: [23.5] },
          { name: 'Buffalo BBQ Chicken Kebob', prices: [19.5] },
          { name: 'Gyro Dinner', prices: [16.49] },
          { name: 'BBQ Hand Pulled Pork', prices: [15.0], featured: true },
          { name: 'Grilled Chicken Breast', prices: [16.75] },
          { name: 'Marinated Steak Tips', prices: [22.25] },
          { name: 'Balsamic BBQ Steak Tips', prices: [23.0] },
          { name: 'Grilled Salmon', prices: [19.0], featured: true },
        ],
      },
    ],
  },
  {
    id: 'salads',
    title: 'Salads',
    nav: 'Salads',
    note: 'Dressings: Greek, honey mustard, Caesar, blue cheese, balsamic, fat free ranch, zinfandel, Italian, our signature Greek.',
    groups: [
      {
        items: [
          { name: 'Caesar', prices: [9.5] },
          { name: 'Garden', prices: [9.75] },
          { name: 'Greek', prices: [10.0] },
          { name: 'Strawberry Passion', desc: 'Romaine, roma tomato, red onion, garnished with goat cheese, fresh strawberries and glazed walnuts', prices: [11.75] },
          { name: 'BLT Salad', prices: [12.0] },
          { name: 'Antipasto', prices: [12.25] },
          { name: 'Chef', prices: [12.75] },
          { name: 'Candy Apple', prices: [11.75], featured: true },
        ],
      },
      {
        title: 'Add on',
        items: [
          { name: 'Grilled chicken', prices: [6.0] },
          { name: 'Grilled buffalo or BBQ chicken', prices: [6.25] },
          { name: 'Chicken salad', prices: [4.0] },
          { name: 'Chicken & broccoli', prices: [6.0] },
          { name: 'Marinated steak tips', prices: [8.5] },
          { name: 'Wet or dry tuna', prices: [4.0] },
        ],
      },
    ],
  },
  {
    id: 'soups',
    title: 'Soups',
    nav: 'Soups',
    groups: [
      {
        labels: ['Cup', 'Bowl', 'Quart'],
        items: [
          { name: 'Chicken Lemon', prices: [5.0, 7.75, 12.2] },
          { name: 'Clam Chowder', prices: [6.25, 8.0, 12.2] },
        ],
      },
    ],
  },
  {
    id: 'wraps',
    title: 'Burritos & quesadillas',
    nav: 'Burritos & quesadillas',
    groups: [
      {
        title: 'Cali Burrito',
        desc: 'Red rice, Monterey Jack cheese, jalapeño ranch sauce, bacon, fries. Your choice of chicken, carnitas or pulled turkey.',
        items: [{ name: 'Cali Burrito', prices: [12.25] }, { name: 'Add sirloin steak', prices: [2.5] }],
      },
      {
        title: 'Burrito',
        desc: 'Grilled chicken, carnitas, pulled turkey or grilled vegetables. In a tortilla or a bowl, with red rice, black beans, pico de gallo, lettuce, tomato and Monterey Jack.',
        items: [
          { name: 'Burrito', prices: [12.0] },
          { name: 'Add sirloin steak', prices: [2.5] },
          { name: 'Add sour cream', prices: [0.5] },
          { name: 'Add guacamole', prices: [0.75] },
        ],
      },
      {
        title: 'Quesadilla',
        desc: 'Grilled chicken, carnitas, pulled turkey or buffalo chicken. Comes with grilled onions & peppers, Monterey Jack cheese, lettuce, tomato, sour cream and pico de gallo.',
        items: [{ name: 'Quesadilla', prices: [11.75] }, { name: 'Add sirloin steak', prices: [2.5] }],
      },
    ],
  },
  {
    id: 'pasta',
    title: 'Pasta & stir fry',
    nav: 'Pasta & stir fry',
    groups: [
      {
        title: 'Pasta',
        items: [
          { name: 'Penne with Marinara', prices: [8.0] },
          { name: 'Four Cheese Ravioli with Marinara', prices: [9.5] },
          { name: 'Add meatballs, chicken or eggplant', prices: [4.5] },
        ],
      },
      {
        title: 'Stir fry',
        desc: 'All stir fry dishes include peppers, mushrooms, onions, broccoli and stir fry sauce, served over your choice of penne or rice.',
        items: [
          { name: 'Stir fry with chicken', prices: [16.0] },
          { name: 'Stir fry with steak', prices: [18.5] },
        ],
      },
    ],
  },
  {
    id: 'sides',
    title: 'Starters & sides',
    nav: 'Starters & sides',
    groups: [
      {
        title: 'Starters',
        items: [
          { name: 'Buffalo Wings', desc: 'Mild or hot', prices: [11.5] },
          { name: 'Chicken Fingers', prices: [11.0] },
          { name: 'Boneless Buffalo', prices: [10.25] },
          { name: 'Mozzarella Sticks', prices: [8.25] },
          { name: 'Fried Pickles', desc: 'With special sauce', prices: [8.25] },
          { name: 'Mac & Cheese Triangles', desc: 'With chipotle dipping sauce', prices: [8.25] },
        ],
      },
      {
        title: 'Sides',
        items: [
          { name: 'Crinkle Cut Fries', prices: [6.25] },
          { name: 'Cheese French Fries', prices: [8.0] },
          { name: 'Sweet Potato', desc: 'With sugar & cinnamon', prices: [7.25] },
          { name: 'Tater Tots', prices: [7.25] },
          { name: 'Onion Rings', prices: [7.25] },
          { name: 'Mac & Cheese', prices: [6.0] },
          { name: 'Asparagus', prices: [5.0] },
          { name: 'Broccoli', prices: [4.75] },
          { name: 'Rice', prices: [4.0] },
          { name: 'Cole Slaw', prices: [3.5] },
          { name: 'Chicken Breast', prices: [8.5] },
          { name: 'Chicken Kebob', prices: [6.0] },
          { name: 'Marinated Steak Tip (each)', prices: [3.0] },
          { name: 'Meatballs (each)', prices: [2.75] },
        ],
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    nav: 'Desserts',
    groups: [
      {
        items: [
          { name: 'Chocolate Cake', prices: [5.75] },
          { name: 'Oreo Pie', prices: [5.75] },
          { name: 'Carrot Cake', prices: [5.75] },
        ],
      },
    ],
  },
];

// Order on the page: the food they're known for first.
const ORDER = ['signature', 'burgers', 'mac', 'pizza', 'subs', 'rollups', 'dinners', 'salads', 'soups', 'wraps', 'pasta', 'sides', 'desserts'];
export const categories = ORDER.map((id) => allCategories.find((c) => c.id === id));

export const menuNotices = [
  'Consumer advisory: eating raw or undercooked meat, poultry or seafood poses a risk to your health.',
  'Before placing an order, please tell your server if anyone in your party has a food allergy.',
  'State meal tax is added to all prices. Prices, items and offers are subject to change without notice.',
];

// Photos shown in a strip between the hero and the hours on the home page. Empty until the owner sends food photos.
// Example: { src: 'assets/food/smokey.jpg', alt: 'The Smokey burger with pulled pork', caption: 'The Smokey', w: 1200, h: 900 }
export const homePhotos = [];
