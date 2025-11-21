import blog1 from './assets/blog1.jpg'
import blog2 from './assets/blog2.jpg'
import blog3 from './assets/blog3.jpg'

export const blogs = [
    {
        id: crypto.randomUUID(),
        title: "10 Homemade Recipes to Try This Weekend",
        desc: "Discover simple yet delicious homemade recipes that bring comfort and flavor to your table.",
        author: "Chef Adeel",
        date: "Nov 1, 2025",
        image: blog1,
    },
    {
        id: crypto.randomUUID(),
        title: "Healthy Eating Made Simple",
        desc: "Learn how to make healthy meals that are both nutritious and easy to prepare for your busy lifestyle.",
        author: "Chef Bilal",
        date: "Oct 27, 2025",
        image: blog2,
    },
    {
        id: crypto.randomUUID(),
        title: "The Art of Food Presentation",
        desc: "Presentation is everything! Here’s how you can make your dishes look restaurant-worthy at home.",
        author: "Chef Ahsan",
        date: "Oct 15, 2025",
        image: blog3,
    },
]