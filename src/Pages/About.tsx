import aboutImage from "../assets/about.png";

function About() {

  return (
    <section className="bg-white py-16 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-8 text-brand">
            Our Story
          </h1>

          <p className="text-gray-600 leading-8 mb-6">
            Launched in 2015, Exclusive is South Asia's premier online shopping
            marketplace with an active presence in Bangladesh. Supported by a
            wide range of tailored marketing, data, and service solutions,
            Exclusive has over 10,500 sellers and 300 brands, serving more than
            3 million customers across the region.
          </p>

          <p className="text-gray-600 leading-8 mb-8">
            Exclusive offers more than one million products and continues to
            grow rapidly. Our diverse product range includes consumer
            electronics, fashion, home essentials, beauty products, and much
            more, providing customers with a seamless online shopping
            experience.
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src={aboutImage}
            alt="About Us"
            className="rounded-2xl shadow-2xl w-full max-w-lg object-cover hover:scale-105 transition duration-500"
          />
        </div>
      </div>
    </section>
  );
}

export default About;