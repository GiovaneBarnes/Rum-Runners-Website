export const siteConfig = {
  name: "Rum Runners St. Croix",
  description: "Waterfront dining in the heart of Christiansted",
  location: "Caravelle Hotel & Casino, Christiansted, St. Croix, USVI",
  phone: "(340) 773-6585",
  email: "rumrunnersstcroix@gmail.com",
  hours: {
    monday: "Closed",
    tuesday: "11:00 AM - 10:00 PM",
    wednesday: "11:00 AM - 10:00 PM",
    thursday: "11:00 AM - 10:00 PM",
    friday: "11:00 AM - 11:00 PM",
    saturday: "11:00 AM - 11:00 PM",
    sunday: "10:00 AM - 10:00 PM"
  },
  social: {
    // Add social links if available
  }
};

export const menuData = {
  breakfast: {
    name: "Breakfast",
    categories: [
      {
        name: "Breakfast Items",
        items: [
          {
            name: "French Toast",
            price: 12,
            description: "Texas toast dipped in cinnamon-egg batter, and served with butter and syrup"
          },
          {
            name: "Pancakes",
            price: 12,
            description: "Three fluffy buttermilk pancakes, served with butter and syrup"
          },
          {
            name: "2 x 2 x 2",
            price: 17,
            description: "Two eggs any style, two pancakes and two slices of bacon"
          },
          {
            name: "American Breakfast",
            price: 16,
            description: "Two eggs any style, served with a hash brown, toast and choice of bacon, sausage or ham"
          },
          {
            name: "Breakfast Sandwich",
            price: 14,
            description: "Two scrambled eggs, American cheese and your choice of bacon, ham or sausage on a croissant."
          }
        ]
      },
      {
        name: "Breakfast Sides",
        items: [
          {
            name: "Add 1 egg",
            price: 2,
            description: ""
          },
          {
            name: "Croissant",
            price: 4,
            description: ""
          },
          {
            name: "Toast",
            price: 2,
            description: ""
          },
          {
            name: "English Muffin",
            price: 3,
            description: ""
          },
          {
            name: "Ham, Bacon or Sausage",
            price: 4,
            description: ""
          },
          {
            name: "Hash Brown",
            price: 3,
            description: ""
          }
        ]
      }
    ]
  },
  lunch: {
    name: "Lunch",
    categories: [
      {
        name: "Appetizers",
        items: [
          {
            name: "Conch Fritters",
            price: 19,
            description: "Tender conch and fresh vegetables, fried crispy and served with chipotle remoulade"
          },
          {
            name: "Chicken Wings",
            price: 16,
            description: "Ten crispy wings served Bare, BBQ, Sweet Thai Chili, Buffalo, Teriyaki, or S.C.U.B.A. (XXX Hot)"
          },
          {
            name: "Peel-N-Eat Shrimp",
            price: 18,
            description: "A half-pound, boiled in island spices and served with tequila-lime cocktail sauce"
          },
          {
            name: "Cheese Quesadilla",
            price: 10,
            description: "A crispy tortilla stuffed with onions, peppers and cheddar/jack cheese, served with salsa and seasoned sour cream",
            addOns: ["add chicken $8", "add shrimp $12"]
          },
          {
            name: "Chicken Fingers",
            price: 16,
            description: "Four golden fried chicken strips with shoestring French fries"
          },
          {
            name: "Calamari",
            price: 19,
            description: "Tender deep-fried rings and tentacles served with marinara"
          }
        ]
      },
      {
        name: "Salads",
        items: [
          {
            name: "House Salad",
            price: 13,
            description: "Crisp mixed greens with tomatoes, cucumbers, red onions, and carrots with your choice of dressing"
          },
          {
            name: "Caesar Salad",
            price: 14,
            description: "Traditional romaine lettuce tossed in our creamy Caesar dressing with parmesan cheese and crispy croutons"
          },
          {
            name: "Cobb Salad",
            price: 22,
            description: "Crisp greens topped with grilled chicken, cheddar/jack cheese, bacon, hard-boiled eggs, tomatoes, and onions, with your choice of dressing"
          },
          {
            name: "Salad Tropique",
            price: 17,
            description: "Crisp greens, spiced walnuts, ripe mango and Gorgonzola cheese with our sweet Balsamic Vinaigrette"
          },
          {
            name: "Apple Pecan Salad",
            price: 17,
            description: "Crisp mixed greens, diced apples, cranberries, cherry tomatoes, cucumbers, red onions, crunchy pecans, and crumbled feta cheese with your choice of dressing"
          }
        ],
        notes: "Choice of dressing: Ranch, Bleu Cheese, Honey Mustard, Asian Dressing, Lemon Vinaigrette, Balsamic Vinaigrette",
        addOns: ["chicken $8", "shrimp $12", "fish $10", "extra dressing $1"]
      },
      {
        name: "Other Good Stuff",
        items: [
          {
            name: "Fish-N-Chips or Shrimp-N-Chips",
            price: 19,
            description: "Fresh catch of the day or 5 shrimp seasoned and fried golden brown in our Red Stripe beer batter, with a side of tartar or chipotle remoulade"
          },
          {
            name: "Fish Tacos",
            price: 14,
            description: "Two crisp corn tortilla shells filled with seasoned fresh fish, pineapple, and Manchego cheese, served with lettuce, salsa, and seasoned sour cream",
            addOns: ["add another taco $5"]
          },
          {
            name: "Fettuccine Alfredo",
            price: 20,
            description: "Fettuccine tossed in a rich herb cream sauce with parmesan cheese",
            addOns: ["add vegetables $7", "add chicken $8", "add shrimp $12"]
          }
        ]
      },
      {
        name: "Sandwiches / Wraps",
        items: [
          {
            name: "Fish Sandwich",
            price: 18,
            description: "Beer battered or grilled catch of the day, with lettuce, tomato, onion, and pickles, served on a toasted bun"
          },
          {
            name: "BBQ Chicken Sandwich",
            price: 17,
            description: "BBQ chicken breast topped with cheddar cheese and smoked bacon, served on a toasted bun"
          },
          {
            name: "Club Sandwich",
            price: 18,
            description: "Three layers tall with roast turkey, ham, Swiss, crisp bacon, mayo, tomato, and lettuce"
          },
          {
            name: "Rueben",
            price: 17,
            description: "Choice of corned beef or turkey, with sauerkraut, Swiss, and Russian dressing on grilled rye"
          },
          {
            name: "Hamburger",
            price: 17,
            description: "A 1/2 pound burger, charbroiled, and served with lettuce, tomato, and onion",
            addOns: ["add American, Swiss, cheddar, bleu cheese, bacon, sautéed mushrooms or onions for $1 each"]
          },
          {
            name: "BBQ Pork Sandwich",
            price: 18,
            description: "Slow roasted pulled pork in a sweet BBQ sauce topped with coleslaw, served on a toasted bun"
          },
          {
            name: "Crispy Chicken Wrap",
            price: 16,
            description: "Crispy chicken and cheddar cheese, tomatoes and lettuce with chipolte aioli in a spinach wrap"
          }
        ]
      }
    ]
  },
  midDay: {
    name: "Mid Day",
    categories: [
      {
        name: "Mid Day Items",
        items: [
          {
            name: "Chicken Wings",
            price: 16,
            description: "Ten crispy wings served Bare, BBQ, Sweet Thai Chili, Buffalo, Teriyaki or S.C.U.B.A. (XXX hot)"
          },
          {
            name: "Peel-N-Eat Shrimp",
            price: 18,
            description: "A half-pound boiled in island spices and served with tequila-lime cocktail sauce"
          },
          {
            name: "Chicken Fingers and French Fries",
            price: 16,
            description: "Four golden fried chicken strips with shoestring French fries"
          },
          {
            name: "Caesar Salad",
            price: 14,
            description: "Romaine lettuce tossed in creamy Caesar dressing, parmesan and crispy croutons",
            addOns: ["add chicken $8", "add shrimp $12", "add fish $10"]
          },
          {
            name: "House Salad",
            price: 13,
            description: "Crisp mixed greens with cucumbers, carrots, onions, and tomatoes with your choice of dressing",
            notes: "Dressing choices: Ranch, Bleu Cheese, Honey Mustard, Asian Dressing, Lemon Vinaigrette, Balsamic Vinaigrette",
            addOns: ["extra dressing $1", "chicken $8", "shrimp $12", "fish $10"]
          },
          {
            name: "Cheese Quesadilla",
            price: 10,
            description: "A crispy tortilla stuffed with onions, peppers and cheddar/jack cheese, served with salsa and seasoned sour cream",
            addOns: ["add chicken $8", "add shrimp $12"]
          },
          {
            name: "Mozzarella Sticks",
            price: 10,
            description: "Crispy, cheesy and served with marinara"
          }
        ]
      }
    ]
  },
  dinner: {
    name: "Dinner",
    categories: [
      {
        name: "Appetizers",
        items: [
          {
            name: "Dinner Rolls",
            price: null,
            description: "",
            variants: ["3 pieces $4", "6 pieces $8"]
          },
          {
            name: "Calamari",
            price: 19,
            description: "Tender deep-fried rings and tentacles served with a locally inspired Creole sauce"
          },
          {
            name: "Peel-N-Eat Shrimp",
            price: 18,
            description: "A half-pound, boiled in island spices and served with our house-made tequila-lime cocktail sauce."
          },
          {
            name: "Cheese Quesadilla",
            price: 12,
            description: "A crispy tortilla stuffed with onions, peppers, and cheddar-jack cheese, served with salsa and seasoned sour cream",
            addOns: ["add chicken $10", "add shrimp $12"]
          },
          {
            name: "Chicken Wings",
            price: 16,
            description: "Ten crispy wings served Bare, BBQ, Sweet Thai Chili, Buffalo, Teriyaki or S.C.U.B.A. (XXX Hot)"
          },
          {
            name: "Conch Fritters",
            price: 21,
            description: "Tender conch and fresh vegetables, fried crispy and served with chipolte remoulade"
          },
          {
            name: "Spinach Artichoke Dip",
            price: 17,
            description: "Served warm with crostinis"
          }
        ]
      },
      {
        name: "Salads",
        items: [
          {
            name: "Cobb Salad",
            price: 22,
            description: "Crisp greens topped with grilled chicken, cheddar/jack cheese, bacon, hard-boiled eggs, tomatoes, and onions, with your choice of dressing"
          },
          {
            name: "House Salad",
            price: 13,
            description: "Crisp mixed greens with tomatoes, cucumbers, and carrots. Choice of dressing: Ranch, Bleu Cheese, Honey Mustard, Asian Dressing, Lemon Vinaigrette, Balsamic Vinaigrette, Feta Cheese Vinaigrette"
          },
          {
            name: "Caesar Salad",
            price: 16,
            description: "Traditional romaine lettuce tossed in our creamy Caesar dressing with parmesan cheese and crispy croutons"
          },
          {
            name: "Salad Tropique",
            price: 18,
            description: "Crisp greens, spiced walnuts, ripe mango and Gorgonzola cheese with our sweet Balsamic Vinaigrette"
          }
        ],
        addOns: ["chicken $8", "shrimp $12", "fish $10", "extra dressing $1"]
      },
      {
        name: "Pub Grub",
        items: [
          {
            name: "BBQ Chicken Sandwich",
            price: 17,
            description: "BBQ chicken breast topped with cheddar cheese and smoked bacon, served on a toasted bun"
          },
          {
            name: "Hamburger",
            price: 17,
            description: "A 1/2 pound burger, charbroiled, and served with lettuce, tomato, and onion",
            addOns: ["add American, Swiss, cheddar, bleu cheese, bacon, sautéed mushrooms or onions for $1 each"]
          },
          {
            name: "Fish Tacos",
            price: 16,
            description: "Two crisp corn tortilla shells filled with seasoned fresh fish, pineapple, and Manchego cheese, served with lettuce, salsa, and seasoned sour cream",
            addOns: ["add another taco $8"]
          },
          {
            name: "Fish-N-Chips or Shrimp-N-Chips",
            price: 21,
            description: "Mahi or 5 shrimp seasoned and fried golden brown in our Red Stripe beer batter, with a side of tartar or chipotle remoulade"
          }
        ]
      },
      {
        name: "Entrées",
        items: [
          {
            name: "12 oz. NY Strip",
            price: 43,
            description: "Char-grilled with a red wine demi-glace and topped with crispy onion strings, served with mashed potatoes and vegetables"
          },
          {
            name: "7 oz. Filet of Beef Tenderloin",
            price: 46,
            description: "Char-grilled with red wine demi-glace or peppercorn sauce, your choice of gorgonzola truffle butter or bacon and caramelized onion butter, served with mashed potatoes and vegetables"
          },
          {
            name: "Flat Iron Steak",
            price: 37,
            description: "Marinated flat iron steak topped with chimichurri sauce and served with spiced, oven roasted potatoes with mild chorizo sausage and vegetables"
          },
          {
            name: "Pan Seared Chicken Breast",
            price: 31,
            description: "Topped with smoked gouda cheese and crispy prosciutto (pork) with a cracked black pepper pan sauce over mashed potatoes and asparagus"
          },
          {
            name: "Chicken Parmesan",
            price: 30,
            description: "Breaded, fried chicken breast with marinara, fresh mozzarella, and parmesan cheese served over spaghetti"
          },
          {
            name: "St. Louis Ribs",
            price: 32,
            description: "Slow-cooked in island spices, served with sweet, tangy baked beans and mashed potatoes"
          },
          {
            name: "Shrimp and Crab Spaghetti",
            price: 34,
            description: "Chili and lime shrimp sauteed with crab and crispy bacon, with sun-dried tomatoes and spinach tossed with olive oil"
          },
          {
            name: "Fettuccine Alfredo",
            price: 22,
            description: "Flat noodles tossed in a rich herb cream sauce with parmesan cheese",
            addOns: ["add vegetables $7", "add chicken $10", "add shrimp $12"]
          }
        ]
      }
    ]
  },
  brunch: {
    name: "Brunch",
    categories: [
      {
        name: "Appetizers",
        items: [
          {
            name: "Conch Fritters",
            price: 19,
            description: "Tender conch and fresh vegetables, fried crispy and served with chipotle remoulade"
          },
          {
            name: "Chicken Wings",
            price: 16,
            description: "Ten crispy wings served Bare, BBQ, Sweet Thai Chili, Buffalo, Teriyaki or S.C.U.B.A. (XXX Hot)"
          },
          {
            name: "Peel-N-Eat Shrimp",
            price: 18,
            description: "A half-pound, boiled in island spices and served with tequila-lime cocktail sauce"
          },
          {
            name: "Cheese Quesadilla",
            price: 10,
            description: "A crispy tortilla stuffed with onions, peppers and cheddar/jack cheese, served with salsa and seasoned sour cream",
            addOns: ["add chicken $8", "add shrimp $12"]
          }
        ]
      },
      {
        name: "Salads",
        items: [
          {
            name: "Cobb Salad",
            price: 22,
            description: "Crisp greens topped with grilled chicken, cheddar/jack cheese, bacon, hard-boiled eggs, tomatoes, and red onions, with your choice of dressing"
          },
          {
            name: "House Salad",
            price: 13,
            description: "Crisp mixed greens with tomatoes, cucumbers, onions, and carrots, with your choice of dressing."
          },
          {
            name: "Caesar Salad",
            price: 14,
            description: "Traditional romaine lettuce tossed in our creamy Caesar dressing with parmesan cheese and crispy croutons"
          },
          {
            name: "Salad Tropique",
            price: 17,
            description: "Crisp greens, spiced walnuts, ripe mango and gorgonzola cheese with our sweet Balsamic Vinaigrette"
          }
        ],
        notes: "Choice of dressing: Ranch, Bleu Cheese, Honey Mustard, Asian Dressing, Lemon Vinaigrette, Balsamic Vinaigrette",
        addOns: ["chicken $8", "shrimp $12", "fish $10", "extra dressing $1"]
      },
      {
        name: "Breakfast Items",
        items: [
          {
            name: "Breakfast Sandwich",
            price: 14,
            description: "Two scrambled eggs, American cheese and your choice of bacon, ham or sausage on a croissant"
          },
          {
            name: "Eggs Benedict",
            price: 16,
            description: "Two poached eggs served on a toasted English muffin with ham and topped with hollandaise, served with a hash brown"
          },
          {
            name: "American Breakfast",
            price: 16,
            description: "Two eggs any style, served with a hash brown, toast and choice of bacon, sausage or ham"
          },
          {
            name: "Build-Your-Own Omelet",
            price: 15,
            description: "A three-egg cheese omelet, served with a hash brown and toast",
            addOns: ["add tomatoes, onions, mushrooms, peppers, bacon, ham or sausage for $1 each"]
          },
          {
            name: "2 x 2 x 2",
            price: 17,
            description: "Two eggs any style, two pancakes and two slices of bacon"
          },
          {
            name: "Steak-N-Eggs",
            price: 29,
            description: "Two eggs any style, served with an 8 oz NY Strip steak, a hash brown and toast"
          },
          {
            name: "Pancakes",
            price: 12,
            description: "Three fluffy buttermilk pancakes, served with butter and syrup"
          },
          {
            name: "French Toast",
            price: 12,
            description: "Texas toast dipped in cinnamon-egg batter, served with butter and syrup"
          }
        ]
      },
      {
        name: "Lunch Items",
        items: [
          {
            name: "BBQ Chicken Sandwich",
            price: 17,
            description: "BBQ chicken breast topped with cheddar cheese and smoked bacon, served on a toasted bun"
          },
          {
            name: "Fish-N-Chips or Shrimp-N-Chips",
            price: 19,
            description: "The catch of the day or 5 shrimp seasoned and fried golden brown in our special beer batter, with a side of tartar or chipotle remoulade"
          },
          {
            name: "Hamburger",
            price: 17,
            description: "A 1/2 pound burger, charbroiled, and served with lettuce, tomato, and onion",
            addOns: ["add American, Swiss, cheddar, bleu cheese, bacon, sautéed mushrooms or onions for $1 each"]
          }
        ]
      },
      {
        name: "Kids Menu",
        items: [
          {
            name: "3 Chicken Fingers with French Fries",
            price: 13,
            description: ""
          },
          {
            name: "Hot Dog with French Fries",
            price: 13,
            description: ""
          },
          {
            name: "Grilled Cheese with French Fries",
            price: 10,
            description: ""
          },
          {
            name: "Short Stack of Pancakes",
            price: 8,
            description: ""
          }
        ]
      }
    ]
  },
  kids: {
    name: "Kids Menu",
    categories: [
      {
        name: "Kids Items",
        items: [
          {
            name: "3 Chicken Fingers with French Fries",
            price: 13,
            description: ""
          },
          {
            name: "Hot Dog with French Fries",
            price: 13,
            description: ""
          },
          {
            name: "Grilled Cheese with French Fries",
            price: 10,
            description: ""
          },
          {
            name: "Pasta with Marinara",
            price: 10,
            description: ""
          }
        ]
      }
    ]
  },
  desserts: {
    name: "Desserts",
    categories: [
      {
        name: "Desserts",
        items: [
          {
            name: "Rum Cake",
            price: 11,
            description: "This island favorite is made with traditional golden yellow cake, soaked in our local Cruzan Rum and topped with walnuts. If you've never had rum cake before, this is the standard you'll keep!"
          },
          {
            name: "Frozen Key Lime Chiffon Pie",
            price: 11,
            description: "This is a refreshing, frozen, citrus delight! Creamy, lime goodness in a graham cracker pie crust. It is wonderfully cool, sweet, and tart!"
          },
          {
            name: "Daily Cheesecake",
            price: 11,
            description: "Silky, smooth cheesecake baked in a homemade graham cracker crust. Flavors change daily so ask your server for today's selection!"
          },
          {
            name: "Frozen Twisted Pecan Pie",
            price: 11,
            description: "Crunchy pecans and coconut are toasted to perfection and layered with a smooth cream cheese filling and luscious caramel. A customer favorite!"
          },
          {
            name: "Frozen Peanut Butter Cup Pie",
            price: 11,
            description: "Luscious peanut butter cream topped with rich chocolate ganache in a graham cracker crust. This frozen pie will warm your heart!"
          },
          {
            name: "Chocolate Layer Cake",
            price: 11,
            description: "Decadent and rich chocolate cake with smooth, fudgy chocolate ganache frosting. Double chocolate = double delicious!"
          }
        ]
      }
    ]
  },
  drinks: {
    name: "Drink Menu",
    categories: [
      {
        name: "Bottles",
        items: [
          { name: "Budweiser", price: null, description: "" },
          { name: "Bud Light", price: null, description: "" },
          { name: "Miller Lite", price: null, description: "" },
          { name: "Coors Light", price: null, description: "" },
          { name: "Michelob Ultra", price: null, description: "" },
          { name: "Heineken", price: null, description: "" },
          { name: "Carib", price: null, description: "" },
          { name: "Red Stripe", price: null, description: "" },
          { name: "Corona", price: null, description: "" },
          { name: "Guinness Draught", price: null, description: "" },
          { name: "Heineken Zero", price: null, description: "" },
          { name: "Ting", price: null, description: "" },
          { name: "Lunetta Prosecco", price: null, description: "" },
          { name: "Perrier", price: null, description: "" }
        ]
      },
      {
        name: "Cans",
        items: [
          { name: "Leatherback Brewing: Reef Life India Pale Ale", price: null, description: "" },
          { name: "Leatherback Brewing: Island Life Lager", price: null, description: "" },
          { name: "Leatherback Brewing: Beach Life Blonde Ale", price: null, description: "" },
          { name: "Soca Hard Seltzer – Ginger Lime", price: null, description: "" },
          { name: "Pink Soca – Passionfruit and Sorrel", price: null, description: "" },
          { name: "Red Bull", price: null, description: "" },
          { name: "Root Beer", price: null, description: "" },
          { name: "Barritt's Ginger Beer", price: null, description: "" }
        ]
      },
      {
        name: "Specialty Drinks",
        items: [
          {
            name: "RumRunner",
            price: 12,
            description: "Our House Specialty! Cruzan Coconut and Banana rums blended with blackberry brandy, grenadine, sour mix, and pineapple juice, shaken, then topped with Black Strap rum and a cherry."
          },
          {
            name: "Cruzan Confusion",
            price: 12,
            description: "Four different Cruzan rums with pineapple, cranberry and orange juice."
          },
          {
            name: "Mai Tai",
            price: 12,
            description: "St. Croix Style! Cruzan Light rum, triple sec, orange and pineapple juice, all topped off with Black Strap rum and a cherry."
          },
          {
            name: "Painkiller",
            price: 12,
            description: "Cures what ails you! Cruzan Light and Cruzan Hurricane Proof rums, mixed with orange and pineapple juice, Coco Lopez, shaken and topped with nutmeg and a cherry."
          },
          {
            name: "Green Flash",
            price: 12,
            description: "Look to the horizon at sunset. Equal parts Cruzan Coconut rum and Midori mixed with banana liqueur and pineapple juice, topped with a cherry."
          },
          {
            name: "Caribbean Citrus Twist",
            price: 12,
            description: "Cruzan Citrus rum mixed with cranberry juice and pink lemonade with a cherry garnish."
          },
          {
            name: "Cruzan Breeze",
            price: 12,
            description: "Need something refreshing? Don't ask for Malibu here. St. Croix's own fine Cruzan Coconut and Pineapple rums are mixed with pineapple juice and a cherry garnish."
          },
          {
            name: "Cheers!",
            price: 12,
            description: "Equal parts Cruzan Pineapple rum and Absolut vodka with cranberry juice, pink lemonade, then topped with club soda and a cherry."
          },
          {
            name: "Blue Jumbie",
            price: 12,
            description: "Chase the blues away! Cruzan Light rum mixed with blue curacao, pineapple juice, and sour mix, topped with a cherry garnish."
          },
          {
            name: "Four Play",
            price: 12,
            description: "A Fan Favorite! Cruzan Coconut, Banana, Pineapple, and Guava rums all mixed with cranberry and pineapple juice and topped with a cherry."
          },
          {
            name: "St. Croix Cheesecake",
            price: 12,
            description: "Cruzan Vanilla rum mixed and pineapple juice with a splash of cranberry and a cherry on top."
          },
          {
            name: "Mango Nut",
            price: 12,
            description: "Cruzan Mango and Coconut rums mixed with mango and orange juices and topped with club soda and a cherry."
          },
          {
            name: "Tsunami",
            price: 12,
            description: "Captain Morgan's spiced rum, amaretto, peach schnapps, orange and pineapple juice and a cherry garnish."
          },
          {
            name: "Stoli Moscow Mule",
            price: 12,
            description: "Stoli vodka, ginger beer and lime. Try it with Stoli Razberi or Blueberi!"
          },
          {
            name: "Jack Honey & Tea",
            price: 12,
            description: "Jack Daniels Tennessee Honey Whisky and fresh brewed iced tea with a lemon."
          },
          {
            name: "Planter's Punch",
            price: 12,
            description: "Dark Cruzan Rum, cranberry, pineapple, oj, and a splash of bitters shaken, then topped with Black Strap Rum and nutmeg."
          },
          {
            name: "Milagro-Rita",
            price: 12,
            description: "Milagro Tequila, Grand Marnier, and lime juice shaken on the rocks with a salt rim and lime."
          },
          {
            name: "Mojito",
            price: 12,
            description: "Cruzan Light Rum, mint, lime, soda water. Try it with a flavored rum for some real Caribbean flair!"
          }
        ]
      },
      {
        name: "White Wine",
        items: [
          { name: "Josh Cellars Chardonnay", price: 36, description: "" },
          { name: "Starborough Sauvignon Blanc", price: 36, description: "" },
          { name: "Matua Sauvignon Blanc", price: 33, description: "" },
          { name: "Ruffino Pinot Grigio", price: 33, description: "" },
          { name: "Chateau Ste. Michelle Riesling", price: 36, description: "" },
          { name: "Batasiolo Moscato", price: 36, description: "" }
        ]
      },
      {
        name: "Champagne / Sparkling",
        items: [
          { name: "Lunetta Prosecco", price: 32, description: "" },
          { name: "Lunetta Prosecco Split 187 ml.", price: 10, description: "" },
          { name: "Lunetta Rosé", price: 32, description: "" }
        ]
      },
      {
        name: "Red Wine",
        items: [
          { name: "Mark West Pinot Noir", price: 31, description: "" },
          { name: "Josh Cellars Merlot", price: 36, description: "" },
          { name: "Montes Malbec", price: 33, description: "" },
          { name: "Gnarly Head \"Old Vine\" Zinfandel", price: 36, description: "" },
          { name: "14 Hands \"Hot to Trot\" Red Blend", price: 33, description: "" },
          { name: "Josh Cellars Cabernet Sauvignon", price: 36, description: "" },
          { name: "Ghost Pines Cabernet Sauvignon", price: 45, description: "" },
          { name: "Manon Rosé", price: 36, description: "" }
        ]
      }
    ]
  }
};

export const serviceNotes = [
  "20% service charge will be added for separate checks, parties of 5 or more, and room charges.",
  "$1.00 will be added for each TO GO order and $7.00 will be added for split plates.",
  "Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness."
];

export const galleryImages = [
  { src: "/images/571212483_1467995444737360_4802333528603271212_n.jpg" },
  { src: "/images/573403250_1475928117277426_3945879056382542583_n.jpg" },
  { src: "/images/577717530_1482279309975640_3269864430646265759_n.jpg" },
  { src: "/images/581403498_1485046139698957_7800099472406723782_n.jpg" },
  { src: "/images/583020466_1485986649604906_5129427776563130029_n.jpg" },
  { src: "/images/584925361_1491906969012874_7095766987743874870_n.jpg" },
  { src: "/images/585886994_1490732429130328_918331089870917673_n.jpg" },
  { src: "/images/587103467_1492558248947746_5895214718122110316_n.jpg" },
  { src: "/images/588461124_1493387965531441_2285402531188600845_n.jpg" },
  { src: "/images/603943018_1516893603180877_4295150099848814894_n.jpg" },
  { src: "/images/605101230_1517987203071517_2630124947981854597_n.jpg" },
  { src: "/images/Exterior+-+Boardwalk-1920w.jpg.webp" },
  { src: "/images/Tandoori-Chicken-Salad.jpg" },
  { src: "/images/caravellehotellogo.png" },
  { src: "/images/deck-bar-header.png" }
];