import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Leaf, 
  Hammer, 
  Sprout, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight,
  Star,
  Clock,
  ShieldCheck
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 p-2 rounded-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-stone-800 tracking-tight">
              Lanka Paving & Gardening
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-stone-600 hover:text-green-600 font-medium transition-colors">Home</a>
            <a href="#services" className="text-stone-600 hover:text-green-600 font-medium transition-colors">Services</a>
            <a href="#gallery" className="text-stone-600 hover:text-green-600 font-medium transition-colors">Gallery</a>
            <a href="#about" className="text-stone-600 hover:text-green-600 font-medium transition-colors">About</a>
            <a href="#contact" className="text-stone-600 hover:text-green-600 font-medium transition-colors">Contact</a>
            <a href="#contact" className="bg-green-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-green-700 transition-colors shadow-sm">
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-stone-600 font-medium">Home</a>
            <a href="#services" className="block px-3 py-2 text-stone-600 font-medium">Services</a>
            <a href="#gallery" className="block px-3 py-2 text-stone-600 font-medium">Gallery</a>
            <a href="#about" className="block px-3 py-2 text-stone-600 font-medium">About</a>
            <a href="#contact" className="block px-3 py-2 text-stone-600 font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-20 pb-32 lg:pt-48 lg:pb-48 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
          alt="Beautiful garden and paving" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-4 block">
            Expert Landscaping & Paving
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            Transform Your <br />
            <span className="text-green-400">Outdoor Space</span>
          </h1>
          <p className="mt-4 text-xl text-stone-200 max-w-2xl mx-auto mb-10">
            Professional paving, landscaping, and gardening services tailored to bring your vision to life. Quality craftsmanship guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-500 transition-colors flex items-center justify-center gap-2">
              Get Your Free Quote <ChevronRight className="w-5 h-5" />
            </a>
            <a href="#services" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors flex items-center justify-center">
              Our Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeaturesBar = () => {
  return (
    <div className="bg-stone-800 border-t border-stone-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="bg-green-900/50 p-3 rounded-full">
              <Leaf className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">Eco-Friendly</h3>
              <p className="text-stone-400 text-sm">Sustainable practices</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="bg-green-900/50 p-3 rounded-full">
              <ShieldCheck className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">Guaranteed</h3>
              <p className="text-stone-400 text-sm">Quality service</p>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="bg-green-900/50 p-3 rounded-full">
              <Clock className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">24/7 Support</h3>
              <p className="text-stone-400 text-sm">Always available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Hammer className="w-8 h-8 text-green-600" />,
      title: "Block Paving",
      description: "Durable and stunning block paving for driveways, patios, and pathways. Available in various styles and colors."
    },
    {
      icon: <Sprout className="w-8 h-8 text-green-600" />,
      title: "Landscaping",
      description: "Complete garden transformations from design to execution. Turf laying, planting, and garden features."
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: "Garden Maintenance",
      description: "Regular upkeep to keep your garden looking pristine year-round. Pruning, weeding, and lawn care."
    },
    {
      icon: <Hammer className="w-8 h-8 text-green-600" />,
      title: "Fencing & Decking",
      description: "High-quality timber fencing and custom decking solutions to enhance privacy and outdoor living areas."
    }
  ];

  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Our Services</h2>
          <p className="text-lg text-stone-600">
            We offer a comprehensive range of paving and gardening services to meet all your outdoor needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <div className="bg-green-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{service.title}</h3>
              <p className="text-stone-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/651713977_964298102933766_1467871794269037226_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHEq1nUhpGZS6irHd7qA5ut7QUQ9EaX--3tBRD0Rpf77RXy_cbYGSHYvujATQTOR4eorulSSLcabGkfyG7_oEPS&_nc_ohc=ptcP1WAvyCoQ7kNvwG3lhCD&_nc_oc=AdoblZp44W8hUkWEvchf0lW3yiiX-y6tIzvdGBLeW9rtow8HJvM96u_c_tOC_-oWRrI&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=uiRlB4M0aGkDxa6tFnWUQg&_nc_ss=7a32e&oh=00_AfwOwKZo3UyCXWp8ASXRXbxnPe2qZvi2an6M9dkRXdiAcg&oe=69CA7AE7",
    "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/651787817_964297892933787_2431110550198690362_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHEPH9nEnRrOD_VQF7DUE-ICJh8-BPQ9wwImHz4E9D3DMHoizOr3ztI7QpGSbFUyebaYQO5TJJIpnviZjAfRl2F&_nc_ohc=3Tzj1HagSggQ7kNvwHwbtHV&_nc_oc=AdodxkmhhJlZ5rhXV38jJexE0Yq1B1FAvLrwLlhqCDgfUs-w5yjr68-3lcORh2ypJgs&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=EJ8ZLF4Epp8k272akUI3eg&_nc_ss=7a32e&oh=00_Afw6WTDCwiQhCJ3FwqMM7JN8YSuCLT-EbFAdvw6lWDoPsQ&oe=69CA9658",
    "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/652308491_964297829600460_6881770273571342488_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEY2nlayED0esopIMbQpV6w2LiAbg_N7AnYuIBuD83sCb8ApT8MUz3JkytLAK3h5kEm_XyIa0_UOpxcVAdr6D-u&_nc_ohc=Zka5VPpdyW0Q7kNvwELLK1W&_nc_oc=Adq0PATdxOZztGKUyY4J5iWNCQdXosF0uIBqZE4cdRVlj7vHRelmbcfxQNzTXtb4GJE&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=IDIoRyEGXrVuiiwgYjpNhQ&_nc_ss=7a32e&oh=00_AfwCUVo9cxItmg0za3ATVZR5h4kWop_ljwnHpB75-9wy8w&oe=69CA9514",
    "https://z-p3-scontent.fcmb9-1.fna.fbcdn.net/v/t39.30808-6/652311922_964297786267131_3052039045597487403_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHLTtT73j5BstfXnTWhfATu-eKUBIf8c0f54pQEh_xzR_2a-fF5Sr6I5-kzlAdzHTeATwwToLRAl0rg0Uvf2mpL&_nc_ohc=ElBO6xc14s4Q7kNvwEJvfdM&_nc_oc=AdooSzWXYszeNi3QEBVOCOgIy15obDrIo0_tXX3UKDDrM636DsQadVS-Q9ezGSg5JvM&_nc_zt=23&_nc_ht=z-p3-scontent.fcmb9-1.fna&_nc_gid=rn_H0XynlXbZenIilvvZeA&_nc_ss=7a32e&oh=00_AfybAVzts7rQ7S979-CSOXqhWx3KW0y0iaHue5iy9sZK6Q&oe=69CA701D"
  ];

  return (
    <section id="gallery" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Recent Work</h2>
          <p className="text-lg text-stone-400">
            Take a look at some of our latest paving and gardening projects.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="overflow-hidden rounded-2xl shadow-lg aspect-[4/3] bg-stone-800"
            >
              <img 
                src={img} 
                alt={`Gallery project ${index + 1}`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1558904541-efa843a96f09?q=80&w=2072&auto=format&fit=crop" 
              alt="Landscaping work" 
              className="rounded-2xl shadow-lg"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Why Choose Lanka Paving & Gardening?
            </h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              With years of experience in the industry, we pride ourselves on delivering exceptional quality and reliable service. Whether it's a small garden tidy-up or a complete driveway installation, we treat every project with the same level of care and attention to detail.
            </p>
            
            <div className="space-y-4">
              {[
                "Experienced & Professional Team",
                "High-Quality Materials Used",
                "Competitive & Transparent Pricing",
                "Fully Insured & Guaranteed Work"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-stone-800 font-medium">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-10 p-6 bg-stone-50 rounded-2xl border border-stone-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <span className="font-bold text-stone-900">5.0 Average Rating</span>
              </div>
              <p className="text-stone-600 italic">
                "Absolutely thrilled with our new patio. The team was professional, tidy, and the finish is perfect. Highly recommended!"
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Paving & Driveways',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Quote Request from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nPhone: ${formData.phone}\nService Required: ${formData.service}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:lkrgservices@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your project?</h2>
            <p className="text-stone-400 text-lg mb-10">
              Contact us today for a free, no-obligation quote. We're here to answer any questions and help you plan your perfect outdoor space.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-stone-800 p-4 rounded-full">
                  <Phone className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-sm">Call Us</p>
                  <p className="text-xl font-semibold">077 5648998</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-stone-800 p-4 rounded-full">
                  <Mail className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-sm">Email Us</p>
                  <p className="text-xl font-semibold">lkrgservices@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-stone-800 p-4 rounded-full">
                  <MapPin className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-sm">Location</p>
                  <p className="text-xl font-semibold">70, Kolonnawa, Sri Lanka, 00100</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-stone-800 p-4 rounded-full">
                  <Clock className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-sm">Working Hours</p>
                  <p className="text-xl font-semibold">Always Open</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-stone-800 p-4 rounded-full">
                  <MapPin className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-stone-400 text-sm">Service Area</p>
                  <p className="text-xl font-semibold">All island in Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 text-stone-900">
            <h3 className="text-2xl font-bold mb-6">Request a Quote</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Phone</label>
                <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all" placeholder="Your phone number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Service Required</label>
                <select name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all bg-white">
                  <option>Paving & Driveways</option>
                  <option>Landscaping</option>
                  <option>Garden Maintenance</option>
                  <option>Fencing & Decking</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition-all resize-none" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="submit" className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-green-600" />
          <span className="font-bold text-xl text-white tracking-tight">
            Lanka Paving & Gardening
          </span>
        </div>
        <p>© {new Date().getFullYear()} Lanka Paving & Gardening Services. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-green-200 selection:text-green-900">
      <Navbar />
      <main>
        <Hero />
        <FeaturesBar />
        <Services />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
