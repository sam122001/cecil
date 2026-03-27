import { Award, CheckCircle, FileCheck, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Certifications & Quality Standards
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Recognized globally for our commitment to quality, safety, and ethical practices
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Quality control"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Certified Excellence
              </h2>
              <p className="text-lg text-slate-600 mb-4">
                Our certifications are a testament to our unwavering commitment to quality, sustainability, and ethical business practices. Each certification represents rigorous audits, continuous improvement, and adherence to international standards.
              </p>
              <p className="text-lg text-slate-600 mb-4">
                We maintain the highest levels of compliance across all areas of our operations, from manufacturing processes to labor practices, environmental management, and product safety.
              </p>
              <p className="text-lg text-slate-600">
                These certifications provide our clients with the confidence that they're partnering with a responsible, reliable, and quality-focused manufacturer.
              </p>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Certifications</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Industry-recognized certifications that validate our standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg border border-blue-100">
              <div className="flex items-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mr-4 flex-shrink-0">
                  <Award className="text-blue-600" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">ISO 9001:2015</h3>
                  <p className="text-sm text-slate-500">Quality Management System</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our ISO 9001 certification demonstrates our commitment to consistently providing products that meet customer and regulatory requirements. It ensures systematic quality management across all processes.
              </p>
              <div className="flex items-center text-sm text-emerald-600">
                <CheckCircle size={16} className="mr-2" />
                <span className="font-medium">Certified Since 2010</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg border border-emerald-100">
              <div className="flex items-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mr-4 flex-shrink-0">
                  <Award className="text-emerald-600" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">ISO 14001:2015</h3>
                  <p className="text-sm text-slate-500">Environmental Management</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                This certification validates our environmental management system, ensuring we minimize our environmental impact, comply with regulations, and continuously improve our sustainability performance.
              </p>
              <div className="flex items-center text-sm text-emerald-600">
                <CheckCircle size={16} className="mr-2" />
                <span className="font-medium">Certified Since 2012</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl shadow-lg border border-purple-100">
              <div className="flex items-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mr-4 flex-shrink-0">
                  <ShieldCheck className="text-purple-600" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">OEKO-TEX Standard 100</h3>
                  <p className="text-sm text-slate-500">Textile Safety</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                OEKO-TEX certification ensures our textiles are free from harmful substances and safe for human health. Every component of our products undergoes rigorous testing for harmful chemicals.
              </p>
              <div className="flex items-center text-sm text-emerald-600">
                <CheckCircle size={16} className="mr-2" />
                <span className="font-medium">Certified Since 2014</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-xl shadow-lg border border-orange-100">
              <div className="flex items-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mr-4 flex-shrink-0">
                  <FileCheck className="text-orange-600" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">GOTS</h3>
                  <p className="text-sm text-slate-500">Global Organic Textile Standard</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                GOTS certification verifies the organic status of textiles from harvesting raw materials through environmentally and socially responsible manufacturing to final labeling.
              </p>
              <div className="flex items-center text-sm text-emerald-600">
                <CheckCircle size={16} className="mr-2" />
                <span className="font-medium">Certified Since 2016</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-white p-8 rounded-xl shadow-lg border border-rose-100">
              <div className="flex items-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mr-4 flex-shrink-0">
                  <Award className="text-rose-600" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">SA 8000</h3>
                  <p className="text-sm text-slate-500">Social Accountability</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                SA 8000 certification demonstrates our commitment to fair labor practices, safe working conditions, and respect for workers' rights across our entire supply chain.
              </p>
              <div className="flex items-center text-sm text-emerald-600">
                <CheckCircle size={16} className="mr-2" />
                <span className="font-medium">Certified Since 2015</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-white p-8 rounded-xl shadow-lg border border-cyan-100">
              <div className="flex items-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full mr-4 flex-shrink-0">
                  <ShieldCheck className="text-cyan-600" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">WRAP</h3>
                  <p className="text-sm text-slate-500">Worldwide Responsible Accredited Production</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                WRAP certification confirms our compliance with global social compliance standards for safe, lawful, humane, and ethical manufacturing throughout the supply chain.
              </p>
              <div className="flex items-center text-sm text-emerald-600">
                <CheckCircle size={16} className="mr-2" />
                <span className="font-medium">Certified Since 2013</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Quality Assurance Process
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Multi-stage quality control ensuring excellence in every product
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">1</div>
              <h3 className="font-semibold text-slate-900 mb-2">Raw Material Inspection</h3>
              <p className="text-sm text-slate-600">
                Rigorous testing of incoming materials for quality standards
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">2</div>
              <h3 className="font-semibold text-slate-900 mb-2">In-Process Quality Checks</h3>
              <p className="text-sm text-slate-600">
                Continuous monitoring throughout the production cycle
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">3</div>
              <h3 className="font-semibold text-slate-900 mb-2">Final Product Testing</h3>
              <p className="text-sm text-slate-600">
                Comprehensive inspection before packaging and shipping
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">4</div>
              <h3 className="font-semibold text-slate-900 mb-2">Documentation & Traceability</h3>
              <p className="text-sm text-slate-600">
                Complete record-keeping for full product traceability
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Commitment to Continuous Improvement</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
              We regularly undergo audits and assessments to maintain our certifications and identify opportunities for improvement. Our dedication to excellence drives us to exceed industry standards.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-lg opacity-90">Compliance Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">6+</div>
                <div className="text-lg opacity-90">Major Certifications</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">Annual</div>
                <div className="text-lg opacity-90">Audits & Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
