import chef1 from '../../assets/chef2.jpg'
import chef2 from '../../assets/chef3.avif'
import chef3 from '../../assets/chef4.jpg'
import NewsLetter from '../../Components/NewsLetter/NewsLetter'
import TeamCard from '../../Components/TeamCard/TeamCard'

function About() {
  return (
    <section className="w-full min-h-screen py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center">
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 max-w-6xl">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-green">Food Gala</span>
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Welcome to Food Gala — where every dish is crafted with love, passion, and a touch of home.  
            From delicious homemade recipes to unique restaurant-style meals, our goal is to bring flavor and warmth to your table.
          </p>
          <p className="text-gray-700 mt-4 leading-relaxed">
            Our chefs take pride in using fresh ingredients and traditional techniques to create dishes that tell a story.  
            Whether it’s a family dinner or a friendly get-together, we make every meal memorable.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-lg border border-white/20">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80"
            alt="Restaurant Interior"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Our Mission & Vision */}
      <div className="w-full max-w-6xl bg-white/70 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-white/20 mb-20">
        <h3 className="text-3xl font-semibold text-center text-gray-900 mb-8">
          Our <span className="text-green">Mission</span> & <span className="text-green">Vision</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-gray-700 leading-relaxed">
          <div>
            <h4 className="text-xl font-semibold mb-2 text-gray-900">Our Mission</h4>
            <p>
              To create a dining experience that feels like home — warm, welcoming, and full of flavor.  
              We aim to serve meals that connect people and spread happiness through every bite.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-2 text-gray-900">Our Vision</h4>
            <p>
              To become a trusted name in homemade-style dining, known for our commitment to quality, taste, and customer satisfaction.  
              We envision a world where every meal feels special and every customer feels valued.
            </p>
          </div>
        </div>
      </div>

      {/* Our Chefs / Team */}
      <div className="text-center mb-14">
        <h3 className="text-3xl font-semibold text-gray-900 mb-3">
          Meet Our <span className="text-green">Chefs</span>
        </h3>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Our talented chefs bring creativity and experience to every dish, making Food Gala a true celebration of taste.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        {[
          {
            name: "Israr Afridi",
            role: "Head Chef",
            image: chef1,
          },
          {
            name: "Janzaid",
            role: "Sous Chef",
            image: chef2,
          },
          {
            name: "Faheem",
            role: "Pastry Chef",
            image: chef3,
          },
        ].map((chef, i) => (
          <div
            key={i}
            className="bg-white/70 backdrop-blur-md border border-white/20 rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 transition-all duration-300"
          >
            <img
              src={chef.image}
              alt={chef.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="text-xl font-semibold text-gray-900 mb-1">
                {chef.name}
              </h4>
              <p className="text-gray-600">{chef.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About
