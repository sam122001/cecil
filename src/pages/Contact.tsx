import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, Globe } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Get in touch with our team to discuss your garment export
              requirements
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-lg border border-emerald-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                <Phone className="text-emerald-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Phone</h3>
              <p className="text-slate-600 mb-2">+1 (555) 123-4567</p>
              <p className="text-slate-600">+1 (555) 987-6543</p>
              <p className="text-sm text-slate-500 mt-3">
                Mon-Fri, 9am-6pm EST
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg border border-blue-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Mail className="text-blue-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Email</h3>
              <p className="text-slate-600 mb-2">info@cecilexports.com</p>
              <p className="text-slate-600">sales@cecilexports.com</p>
              <p className="text-sm text-slate-500 mt-3">
                We'll respond within 24 hours
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl shadow-lg border border-purple-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <MapPin className="text-purple-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Address</h3>
              <p className="text-slate-600">123 Export Street</p>
              <p className="text-slate-600">Industrial Area, City</p>
              <p className="text-slate-600">Country - 12345</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Send Us a Message
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Fill out the form below and our team will get back to you as
                soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                    placeholder="john@company.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center"
                >
                  Send Message
                  <Send className="ml-2" size={20} />
                </button>
              </form>
            </div>

            <div>
              <div className="bg-slate-50 rounded-xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Business Hours
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Clock
                      className="text-emerald-600 mr-3 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Monday - Friday
                      </p>
                      <p className="text-slate-600">9:00 AM - 6:00 PM EST</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock
                      className="text-emerald-600 mr-3 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">Saturday</p>
                      <p className="text-slate-600">10:00 AM - 4:00 PM EST</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock
                      className="text-emerald-600 mr-3 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">Sunday</p>
                      <p className="text-slate-600">Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Global Presence
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Globe
                      className="text-emerald-600 mr-3 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Headquarters
                      </p>
                      <p className="text-slate-600">United States</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Globe
                      className="text-emerald-600 mr-3 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Manufacturing
                      </p>
                      <p className="text-slate-600">
                        India, Bangladesh, Vietnam
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Globe
                      className="text-emerald-600 mr-3 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Regional Offices
                      </p>
                      <p className="text-slate-600">
                        Europe, Asia, Middle East
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              Whether you're looking for a reliable partner for bulk orders or
              need custom solutions, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15551234567"
                className="px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-slate-50 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2" size={20} />
                Call Us Now
              </a>
              <a
                href="mailto:info@cecilexports.com"
                className="px-8 py-4 bg-emerald-700 text-white rounded-lg font-semibold hover:bg-emerald-800 transition-colors inline-flex items-center justify-center border-2 border-white"
              >
                <Mail className="mr-2" size={20} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
