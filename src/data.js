import dish from './assets/dish.png'
import dish1 from './assets/dish1.png'
import dish2 from './assets/dish2.png'
import dish3 from './assets/dish3.png'
import dish4 from './assets/dish4.png'
import dish5 from './assets/dish5.png'
import dish6 from './assets/dish6.png'
import dish7 from './assets/dish7.png'
import dish8 from './assets/dish8.png'
import dish9 from './assets/dish9.png'
import dish10 from './assets/dish10.png'
import dish11 from './assets/dish11.png'

export const dishes = [
    {
        id: crypto.randomUUID(),
        name: "Chicken Biryani",
        category: "Rice",
        price: 520,
        image: dish3,
        description: "Aromatic basmati rice cooked with tender chicken, spices, and saffron for rich traditional flavor.",
        isPopular: true,
        rating: 4.8,
    },
    {
        id: crypto.randomUUID(),
        name: "Papri Chat",
        category: "Chat",
        price: 250,
        image: dish4,
        description: "Crispy papri topped with yogurt, chickpeas, potatoes, chutneys, and aromatic masalas.",
        isPopular: true,
        rating: 4.6,
    },
    {
        id: crypto.randomUUID(),
        name: "Spicy Nimko",
        category: "Snacks",
        price: 180,
        image: dish5,
        description: "Crispy and crunchy spicy nimko mix perfect for tea-time snacking.",
        isPopular: false,
        rating: 4.3,
    },
    {
        id: crypto.randomUUID(),
        name: "Vegetable Rice",
        category: "Rice",
        price: 400,
        image: dish10,
        description: "Stir-fried rice with colorful vegetables and soy seasoning, served hot and fresh.",
        isPopular: false,
        rating: 4.5,
    },
    {
        id: crypto.randomUUID(),
        name: "Cheese Burst Pizza",
        category: "Pizza",
        price: 980,
        image: dish6,
        description: "Soft crust pizza filled with melted cheese, loaded with toppings and herbs.",
        isPopular: true,
        rating: 4.9,
    },
    {
        id: crypto.randomUUID(),
        name: "Spicy Megi Noodles",
        category: "Noodles",
        price: 300,
        image: dish7,
        description: "Hot and spicy Megi noodles tossed with vegetables and house-made sauces.",
        isPopular: false,
        rating: 4.4,
    },
    {
        id: crypto.randomUUID(),
        name: "Grilled Fish",
        category: "Seafood",
        price: 850,
        image: dish8,
        description: "Perfectly grilled fish fillet seasoned with lemon and herbs, served with salad.",
        isPopular: true,
        rating: 4.7,
    },
    {
        id: crypto.randomUUID(),
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 1050,
        image: dish9,
        description: "Classic pepperoni pizza with mozzarella cheese and a crispy golden crust.",
        isPopular: true,
        rating: 4.9,
    },
    {
        id: crypto.randomUUID(),
        name: "Egg Megi Bowl",
        category: "Noodles",
        price: 320,
        image: dish11,
        description: "Megi noodles topped with fried egg and spicy sauce — a quick comfort meal.",
        isPopular: false,
        rating: 4.5,
    },
    {
        id: crypto.randomUUID(),
        name: "Chicken with Salad",
        category: "Chicken",
        price: 780,
        image: dish,
        description: "Juicy grilled chicken served with fresh greens and creamy dressing.",
        isPopular: true,
        rating: 4.8,
    },
    {
        id: crypto.randomUUID(),
        name: "Roast Chicken",
        category: "Chicken",
        price: 890,
        image: dish1,
        description: "Slow-roasted chicken marinated in special spices for rich and smoky taste.",
        isPopular: true,
        rating: 4.7,
    },
    {
        id: crypto.randomUUID(),
        name: "Crispy Fried Chicken",
        category: "Chicken",
        price: 750,
        image: dish2,
        description: "Golden fried chicken coated in crispy batter with tender juicy meat inside.",
        isPopular: true,
        rating: 4.8,
    },
]
