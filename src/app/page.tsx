"use client";
import React, { useState, useEffect } from 'react';
import { Building2, Wrench, Lightbulb, Phone, Mail, MapPin, Globe, ChevronRight, CheckCircle2, Award, Users, Target } from 'lucide-react';

export default function ImvunwaPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [counts, setCounts] = useState({ years: 0, projects: 0, clients: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

  const services = [
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Construction & Renovation",
      code: "CR",
      items: [
        "Building renovation (flooring, painting, wall finishing)",
        "Epoxy flooring solutions",
        "Partition wall removal & finishing",
        "External & internal painting",
        "Boundary wall construction"
      ]
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Manufacturing & Fabrication",
      code: "MF",
      items: [
        "Machine manufacturing & repair",
        "Metal works (trusses, gutters, fences)",
        "Custom furniture production",
        "Windows & doors fabrication",
        "Agricultural equipment"
      ]
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Engineering Services",
      code: "ES",
      items: [
        "Welding services",
        "Plumbing installations",
        "Electrical installation & repair",
        "Product design & prototyping",
        "Technical consulting"
      ]
    }
  ];

  // Portfolio categories and images (pulled from public/image folders)
  const categoryImages: Record<string, { label: string; images: string[]; description: string } > = {
    renovation: {
      label: 'Renovation & Interior Works',
      description: 'Apartments, hotels: flooring, painting, electrical, plumbing; partition wall removal & finishing',
      images: [
        '/image/interior/floor.jpg',
        '/image/interior/interior.jpg',
        '/image/interior/OIP.jpg',
       
      ],
    },
    furniture: {
      label: 'Furniture & Fixtures',
      description: 'Bedroom sets, wardrobes, sofas, desks, wall units',
      images: [
        '/image/furniture/bed3_oshfev.jpg',
        '/image/furniture/bed5_g4gve3.jpg',
        '/image/furniture/chair_h2mlzw.jpg',
        '/image/furniture/tv_ycqrfw.jpg',
        '/image/furniture/robe_ccbsb2.jpg',
        '/image/furniture/dish_uhzwyv.jpg',
        
        '/image/furniture/akantu2_hvymtk.jpg',
        '/image/furniture/testimoni_jthlk4.jpg',
        '/image/furniture/shoe_qgicpb.webp',
      ],
    },
    housing: {
      label: 'Housing Components & Metal Works',
      description: 'Roof trusses, gutters, windows, fences',
      images: [
        '/image/housing/fence_gqpcuu.jpg',
        '/image/housing/fence1_o0qhqa.jpg',
        '/image/housing/gate_mxs5mf.jpg',
        '/image/housing/gate1_za1lfj.jpg',
        '/image/housing/gutter_tebog5.jpg',
        '/image/housing/handrails_qtefxw.jpg',
        '/image/housing/igisenge_yqx9bo.webp',
        '/image/housing/igisenge1_vwresp.jpg',
        '/image/housing/igisenge2_obn37w.jpg',
        '/image/housing/urugi_eeirld.png',
        '/image/housing/urugi1_wfhunu.jpg',
      ],
    },
    machines: {
      label: 'Industrial Machines',
      description: 'Cassava leaf grinders, chicken processing machines, pig feeders, mixers',
      images: [
        // Order matters: chicken processing, pig feeder, electric stove+oven, grinder
        '/image/machines/imachini2_sqmkr7.jpg',
        '/image/machines/imachini_sbunsq.jpg',
        '/image/machines/imbabura_gcgs7q.jpg',
        '/image/machines/isombe_ek6jyo.jpg',
      ],
    },
  };

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'renovation', label: 'Renovation & Interior Works' },
    { id: 'furniture', label: 'Furniture & Fixtures' },
    { id: 'housing', label: 'Housing Components & Metal Works' },
    { id: 'machines', label: 'Industrial Machines' },
  ];

  const categoryOrder = ['renovation','furniture','housing','machines'] as const;
  const portfolioItems = (selectedCategory === 'all'
    ? categoryOrder.flatMap((id) => categoryImages[id].images.map((src) => ({ src, id })))
    : categoryImages[selectedCategory]?.images.map((src) => ({ src, id: selectedCategory })) || []);

  const team = [
    { name: "Niyonzima Pascal", role: "Co-Founder & CEO", image: "/image/rwogantambara.jpg" },
    { name: "Iradukunda Jean Michel", role: "Co-Founder & Stock Manager and marketing manager", image: "/image/IRADUKUNDA.jpg" },
    { name: "Muhire Gaspard", role: "Co-Founder & Production Manager", image: "/image/muhire.jpg" }
  ];

  const values = [
    { icon: <Award className="w-5 h-5" />, title: "Quality-First", desc: "Built to last with safety and precision" },
    { icon: <CheckCircle2 className="w-5 h-5" />, title: "On-Time Delivery", desc: "Efficient planning and execution" },
    { icon: <Target className="w-5 h-5" />, title: "Cost Control", desc: "Transparent pricing and value" },
    { icon: <Users className="w-5 h-5" />, title: "Client Focus", desc: "Collaborative from concept to completion" }
  ];

  // Sample testimonials kept for future use (unused)
  const testimonials = [] as const;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    const heroElement = document.querySelector('#hero-stats');
    if (heroElement) observer.observe(heroElement);

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const targets = { years: 3, projects: 30, clients: 30 };
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        years: Math.floor(targets.years * progress),
        projects: Math.floor(targets.projects * progress),
        clients: Math.floor(targets.clients * progress)
      });

      if (step >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, interval);
  };

  // WhatsApp contact state
  const [formName, setFormName] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formSubject, setFormSubject] = useState("");

  const handleWhatsApp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = "250787782226"; // IMVUNWA WhatsApp
    const message = `Hello IMVUNWA,\n\nName: ${formName}\nSubject: ${formSubject || "General Inquiry"}\nMessage: ${formMessage}`;
    const text = encodeURIComponent(message);
    const url = `https://wa.me/${phone}?text=${text}`;
    window.location.href = url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/image/logo.jpg" alt="IMVUNWA logo" className="w-10 h-10 rounded-lg object-cover" />
              <span className="text-xl font-bold text-gray-900">IMVUNWA</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <a href="#about" className="text-gray-600 hover:text-orange-600 transition-colors">About</a>
              <a href="#services" className="text-gray-600 hover:text-orange-600 transition-colors">Services</a>
              <a href="#portfolio" className="text-gray-600 hover:text-orange-600 transition-colors">Portfolio</a>
              <a href="#team" className="text-gray-600 hover:text-orange-600 transition-colors">Team</a>
              <a href="#contact" className="px-5 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Full Width with Background Image */}
      <section className="relative pt-0 min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/image/manu.jpg" alt="Manufacturing background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/60"></div>
        </div>
        
        <div className="relative z-10 w-full px-6 md:px-10 py-16 md:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-600/20 border border-orange-500/30 text-orange-400 text-sm mb-6">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                Based in Bugesera, Rwanda
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                Building Rwanda&apos;s Future with{' '}
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  Innovation
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Construction, renovation, manufacturing, and design solutions that blend local expertise with modern technology.
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-all hover:scale-105 shadow-lg shadow-orange-600/30">
                  Get Started <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#services" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all border border-white/20 backdrop-blur-sm">
                  Our Services
                </a>
              </div>

              {/* Animated Stats */}
              <div id="hero-stats" className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {counts.years}+
                  </div>
                  <div className="text-sm text-gray-300">Years of Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {counts.projects}+
                  </div>
                  <div className="text-sm text-gray-300">Successful Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {counts.clients}+
                  </div>
                  <div className="text-sm text-gray-300">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-600 font-semibold text-sm tracking-wider uppercase">About Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
                Our Construction & Engineering Journey
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Founded with a belief in the power of innovation, IMVUNWA blends local expertise with modern technology to deliver quality, affordable and sustainable solutions across manufacturing, construction, and renovation in Rwanda.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {values.map((value, idx) => (
                  <div key={idx} className="group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        {value.icon}
                      </div>
                      <h3 className="font-semibold text-gray-900">{value.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 ml-13">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="/image/delivering.jpg" alt="Team collaborating" className="w-full h-full object-cover aspect-square" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm tracking-wider uppercase">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We deliver reliable, well-crafted solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-orange-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <ul className="space-y-3">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <ChevronRight className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section with Filters */}
      <section id="portfolio" className="py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-orange-600 font-semibold text-sm tracking-wider uppercase">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4">Portfolio</h2>
            <p className="text-lg text-gray-600">Explore our recent projects by category</p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-orange-500'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, idx) => {
              const perMachineDescriptions = [
                'Chicken Processing Machine: Automates the removal of feathers from poultry after slaughter, streamlining the preparation process.',
                'Pig Feeder: Provides food to pigs in an efficient, hygienic, and controlled manner, supporting optimal growth.',
                'Electric Stove integrated with oven: Combined cooking and baking solution for efficient food preparation.',
                'Cassava Leaf Grinder: Grinds cassava leaves for dishes like isombe.',
              ];
              const isMachine = item.id === 'machines';
              const machineIndex = isMachine ? categoryImages.machines.images.indexOf(item.src) : -1;
              const overlayDesc = isMachine && machineIndex >= 0
                ? perMachineDescriptions[machineIndex] || categoryImages[item.id].description
                : categoryImages[item.id].description;
              return (
              <div key={idx} className="group relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.src} 
                    alt={categoryImages[item.id].label} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-sm">{overlayDesc}</p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full mb-2">
                    {categoryImages[item.id].label}
                  </div>
                  {/* Intentionally no project numbering */}
                </div>
              </div>
            );})}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm tracking-wider uppercase">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">Our Team</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {team.map((person, idx) => {
              const facePositions: Record<string, string> = {
                'Niyonzima Pascal': '50% 10%',
                'Iradukunda Jean Michel': '50% 15%',
                'Muhire Gaspard': '50% 15%',
              };
              const objectPosition = facePositions[person.name] || '50% 20%';
              return (
                <div key={idx} className="group">
                  <div className="relative rounded-xl overflow-hidden h-52 md:h-60 mb-3 shadow hover:shadow-xl transition-all max-w-xs mx-auto">
                    <img src={person.image} alt={person.name} className="w-full h-full object-cover" style={{ objectPosition }} />
                  </div>
                  <div className="text-center px-2">
                    <h3 className="text-base font-semibold text-gray-900 mb-0.5">{person.name}</h3>
                    <p className="text-xs text-gray-600">{person.role}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section - 3 Testimonials */}
      <section className="py-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-sm tracking-wider uppercase">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[ 
              { text: "Imvunwa delivered beautiful and durable furniture for our home. Excellent service and finishing!", author: "Ishimwe Diane", role: "Home Furniture Client" },
              { text: "They supported St Mary Montessori Rubavu with outstanding metal fabrication during our school build.", author: "St Mary Montessori Rubavu", role: "School Construction" },
              { text: "Reliable supply of classroom chairs and metal works for GS Muhaza/TSS. Strong quality and on-time.", author: "GS Muhaza/TSS", role: "Education Procurement" }
            ].map((testimonial, idx) => (
              <div key={idx} className="relative rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="absolute top-6 left-6 text-white/20 text-6xl font-serif">&quot;</div>
                <div className="relative z-10">
                  <p className="text-white leading-relaxed italic mb-6 text-sm">
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/20">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{testimonial.author}</p>
                      <p className="text-sm text-white/80">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-orange-600 font-semibold text-sm tracking-wider uppercase">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
                Let&apos;s Build Something Great Together
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Ready to start your project? Contact us today and let&apos;s discuss how we can bring your vision to life.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
                    <p className="text-gray-600">Bugesera, Rwanda</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <a href="mailto:imvunwabusinessgroup@gmail.com" className="text-orange-600 hover:underline">
                      imvunwabusinessgroup@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+250 787 782 226</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Website</h3>
                    <a href="https://imvunwa.com" target="_blank" rel="noreferrer" className="text-orange-600 hover:underline">
                      www.imvunwa.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-200 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a message on WhatsApp</h3>
              <form onSubmit={handleWhatsApp} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input value={formName} onChange={(e) => setFormName(e.target.value)} required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input value={formSubject} onChange={(e) => setFormSubject(e.target.value)} required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="Subject (e.g., Renovation quote)" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea value={formMessage} onChange={(e) => setFormMessage(e.target.value)} required rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none" placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium shadow-lg shadow-orange-600/30">
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-none mx-0">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <img src="/image/logo.jpg" alt="IMVUNWA logo" className="w-10 h-10 rounded-lg object-cover" />
                <span className="text-2xl font-bold">IMVUNWA</span>
              </div>
              <p className="text-gray-400">Building Rwanda&apos;s Future with Innovation</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-3">Navigate</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#about" className="hover:text-white">About</a></li>
                  <li><a href="#services" className="hover:text-white">Services</a></li>
                  <li><a href="#portfolio" className="hover:text-white">Portfolio</a></li>
                  <li><a href="#team" className="hover:text-white">Team</a></li>
                  <li><a href="#contact" className="hover:text-white">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Construction & Renovation</li>
                  <li>Manufacturing & Fabrication</li>
                  <li>Engineering Services</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Contact</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Bugesera, Rwanda</li>
                  <li><a href="mailto:imvunwabusinessgroup@gmail.com" className="hover:text-white">imvunwabusinessgroup@gmail.com</a></li>
                  <li>+250 787 782 226</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Website</h4>
                <a href="https://imvunwa.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white">www.imvunwa.com</a>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-gray-500">© 2025 IMVUNWA Business Group Limited. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}