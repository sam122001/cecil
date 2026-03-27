import { Leaf, Droplet, Recycle, Wind, Sun, Users } from "lucide-react";

export default function Sustainability() {
  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Our Commitment to Sustainability
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Building a greener future through responsible manufacturing and
              ethical practices
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Sustainable by Design
              </h2>
              <p className="text-lg text-slate-600 mb-4">
                At Cecil Exports, sustainability isn't just a buzzword—it's
                woven into the fabric of our operations. From sourcing raw
                materials to delivering finished products, every step of our
                process is designed to minimize environmental impact while
                maximizing social responsibility.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                We believe that profitability and sustainability go hand in
                hand. By investing in green technologies, renewable energy, and
                ethical labor practices, we're not only protecting the planet
                but also building a stronger, more resilient business.
              </p>
              <p className="text-lg text-slate-600">
                Our goal is to achieve carbon neutrality by 2030 while
                continuing to deliver the highest quality products to our
                clients worldwide.
              </p>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6620884/pexels-photo-6620884.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Sustainable manufacturing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-emerald-50 p-8 rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-200 rounded-full mb-6">
                <Leaf className="text-emerald-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Organic Materials
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We prioritize organic cotton and sustainable fabrics, sourced
                from certified suppliers who share our commitment to
                environmental stewardship and fair labor practices.
              </p>
            </div>

            <div className="bg-blue-50 p-8 rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-200 rounded-full mb-6">
                <Droplet className="text-blue-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Water Conservation
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our advanced water recycling systems reduce water consumption by
                60%, and we've implemented zero liquid discharge technology to
                eliminate wastewater pollution.
              </p>
            </div>

            <div className="bg-green-50 p-8 rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-200 rounded-full mb-6">
                <Recycle className="text-green-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Zero Waste Goal
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We're committed to achieving zero waste in our operations
                through comprehensive recycling programs and innovative fabric
                waste reduction techniques.
              </p>
            </div>

            <div className="bg-cyan-50 p-8 rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-200 rounded-full mb-6">
                <Wind className="text-cyan-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Clean Energy
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our facilities are powered by renewable energy sources,
                including solar and wind power, reducing our carbon footprint by
                50% over the past five years.
              </p>
            </div>

            <div className="bg-amber-50 p-8 rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-200 rounded-full mb-6">
                <Sun className="text-amber-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Solar Initiative
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our state-of-the-art solar panel installations generate 70% of
                our electricity needs, demonstrating our commitment to renewable
                energy adoption.
              </p>
            </div>

            <div className="bg-rose-50 p-8 rounded-xl">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-200 rounded-full mb-6">
                <Users className="text-rose-700" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Fair Labor
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We ensure fair wages, safe working conditions, and equal
                opportunities for all employees, with comprehensive training and
                development programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Our Sustainability Goals
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Measurable targets driving our journey towards a sustainable
              future
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                By 2025
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Reduce carbon emissions by 40%
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Source 80% of materials from sustainable suppliers
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Implement circular economy principles in all operations
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Achieve 90% water recycling rate
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                By 2030
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Achieve carbon neutrality across all operations
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    100% renewable energy powered facilities
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Zero waste to landfill certification
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-slate-700">
                    Lead industry sustainability standards
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Join Our Green Journey
              </h2>
              <p className="text-lg opacity-90 mb-8">
                Partner with us to make a positive impact on the environment.
                Together, we can create a sustainable future for the textile
                industry while delivering exceptional products that meet your
                business needs.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white bg-opacity-10 p-6 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">60%</div>
                <div className="text-sm opacity-90">Water Reduction</div>
              </div>
              <div className="bg-white bg-opacity-10 p-6 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">50%</div>
                <div className="text-sm opacity-90">Carbon Reduction</div>
              </div>
              <div className="bg-white bg-opacity-10 p-6 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">70%</div>
                <div className="text-sm opacity-90">Solar Energy</div>
              </div>
              <div className="bg-white bg-opacity-10 p-6 rounded-xl backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm opacity-90">Fair Trade</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
