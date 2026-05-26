"use client";

import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Residential Structural Engineering",
      desc: "Structural engineering solutions for custom homes, granny flats, duplexes, renovations, upper-storey additions and small residential developments across Sydney and NSW.",
    },
    {
      title: "Commercial Structural Design",
      desc: "Engineering consultancy for small commercial buildings, refurbishment works, retail upgrades and mixed-use projects where practical construction support is required.",
    },
    {
      title: "Structural Alterations",
      desc: "Beam design, wall removals, structural openings and engineering support for residential renovation and modification works.",
    },
    {
      title: "Retaining Wall Engineering",
      desc: "Residential retaining wall design, excavation support, structural assessments and drainage coordination services.",
    },
    {
      title: "Construction Support",
      desc: "Construction stage inspections, builder coordination, engineering certification and practical site support.",
    },
    {
      title: "Engineering Reports",
      desc: "Structural inspections, dilapidation reports, engineer certifications and council compliance documentation.",
    },
  ];

  const projects = [
    {
      title: "Blacktown Hospital Works Support",
      image: "https://fv.com.au/hubfs/Blacktown%20Hospital%20compressed.jpg",
      location: "Blacktown, NSW",
      type: "Healthcare Refurbishment & Construction Support",
      desc: "Construction-stage engineering support for healthcare facility works, with a focus on staged access, existing structure coordination, services penetrations, builder queries and compliance-focused site delivery.",
    },
    {
      title: "Sydney Uni Building G04 Bathroom Refurbishment",
      image: "https://www.sydney.edu.au/content/dam/campus-facilities-and-amenities/buildings/wilkinson-building.jpg",
      location: "Camperdown, NSW",
      type: "Internal Refurbishment Support",
      desc: "Structural review and refurbishment support associated with internal bathroom upgrade works, including wall modification checks, wet-area coordination, floor support considerations and practical construction sequencing within an occupied education facility.",
    },
    {
      title: "Bondi Pavilion Full Refurbishment",
      image: "https://media4.architecturemedia.net/site_media/media/cache/a6/26/a6264a2aaa10eeb4dca381f58c764529.jpg",
      location: "Bondi, NSW",
      type: "Heritage Refurbishment Support",
      desc: "Refurbishment-oriented engineering and construction support involving existing structure coordination, remedial considerations, building services integration and staged works within a high-profile public facility environment.",
    },
    {
      title: "Villawood Detention Centre Stage 2",
      image: "https://lirp.cdn-website.com/83ecb7e2/dms3rep/multi/opt/img01-453x292-1920w.jpg",
      location: "Villawood, NSW",
      type: "Staged Facility Upgrade Support",
      desc: "Construction support for staged facility upgrade works, including contractor coordination, structural review support, access sequencing and compliance-focused delivery considerations for secure operating environments.",
    },
    {
      title: "Residential House Extension Engineering",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop",
      location: "Rouse Hill, NSW",
      type: "Residential Structural Engineering",
      desc: "Structural engineering design and construction support for a residential house extension including beam design, footing upgrades, wall removal engineering and council documentation.",
    },
    {
      title: "Granny Flat Structural Design",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1800&auto=format&fit=crop",
      location: "Kellyville, NSW",
      type: "Small Residential Development",
      desc: "Engineering documentation and practical design support for a small-scale granny flat project including footing, slab and structural framing considerations.",
    },
  ];

  const referrals = [
    {
      name: "Residential Builder",
      text: "AHC INTERIOR provided practical engineering support with fast turnaround times and clear communication throughout construction.",
    },
    {
      name: "Refurbishment Contractor",
      text: "The team understood construction sequencing and provided practical advice for working around existing structures and site conditions.",
    },
    {
      name: "Architectural Designer",
      text: "The engineering team worked closely with our design consultants and builders to deliver practical outcomes.",
    },
  ];

  const process = [
    {
      title: "Initial Consultation & Project Review",
      desc: "Reviewing architectural plans, residential construction requirements, refurbishment scope, site conditions and project objectives to determine the most suitable engineering approach.",
    },
    {
      title: "Structural Concept Development",
      desc: "Developing practical structural systems including footing layouts, slab design, framing systems, retaining wall concepts, beam coordination and existing-structure integration.",
    },
    {
      title: "Engineering Calculations & Documentation",
      desc: "Preparing structural calculations, engineering drawings and documentation aligned with Australian Standards and construction requirements.",
    },
    {
      title: "Consultant & Builder Coordination",
      desc: "Working closely with architects, certifiers, builders and contractors to streamline approvals, resolve construction queries and support project delivery.",
    },
    {
      title: "Construction Stage Inspections",
      desc: "Undertaking site inspections during footing, slab, reinforcement, steel, framing and refurbishment stages to verify construction compliance and structural integrity.",
    },
    {
      title: "Final Certification & Completion",
      desc: "Providing engineering certification, compliance documentation and practical support to assist project completion and council requirements.",
    },
  ];

  const SectionHeading = ({ eyebrow, title, desc, light = false }) => (
    <div className="max-w-4xl mb-14">
      <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.28em] ${light ? "text-slate-300" : "text-slate-500"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-4xl md:text-5xl font-black leading-[1.12] tracking-[-0.035em] ${light ? "text-white" : "text-slate-950"}`}>
        {title}
      </h2>
      {desc && (
        <p className={`mt-6 text-lg leading-8 ${light ? "text-slate-300" : "text-slate-600"}`}>
          {desc}
        </p>
      )}
    </div>
  );

  return (
    <main className="bg-white text-slate-950 font-sans antialiased scroll-smooth selection:bg-slate-900 selection:text-white">
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/75 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-white leading-none">
            <h1 className="text-2xl font-black tracking-[0.03em]">AHC INTERIOR</h1>
            <p className="mt-2 text-[11px] text-slate-300 tracking-[0.25em] uppercase">
              Engineering & Construction Support
            </p>
          </div>
          <nav className="hidden lg:flex items-center gap-7 text-white text-[12px] font-semibold uppercase tracking-[0.08em]">
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#about">About Us</a>
            <a href="#projects">Projects</a>
            <a href="#referrals">Customer Referrals</a>
            <a href="#process">Engineering Process</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="relative min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2200&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-40 text-white">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <p className="uppercase tracking-[0.3em] text-xs md:text-sm mb-6 text-slate-200 font-semibold">
              Residential Engineering & Construction Support Company
            </p>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.06] tracking-[-0.055em] mb-8 max-w-5xl">
              Structural Engineering Solutions Designed Around Real Construction Outcomes
            </h1>
            <p className="text-lg md:text-xl leading-8 text-slate-200 max-w-3xl mb-10">
              AHC INTERIOR provides residential engineering consultancy and practical construction support services for homeowners, builders and developers across Sydney and New South Wales.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-white text-black px-7 py-4 rounded-2xl font-bold shadow-xl hover:bg-slate-100 transition">
                Discuss Your Project
              </a>
              <a href="#projects" className="border border-white/80 px-7 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition">
                View Projects
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
          {[
            ["300+", "Residential & Refurbishment Projects Delivered"],
            ["12+", "Years Combined Industry Experience"],
            ["24hr", "Typical Response Time"],
            ["NSW", "Engineering + Construction Support"],
          ].map((item) => (
            <div key={item[1]} className="bg-white rounded-[1.75rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-4xl md:text-5xl font-black tracking-[-0.04em] mb-3 text-slate-950">{item[0]}</h3>
              <p className="text-slate-600 text-base leading-7 font-medium">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Engineering Services"
            title="Engineering & Construction Support Services"
            desc="Practical engineering and construction support for residential building projects, refurbishment works, granny flats, renovations, retaining walls and structural alteration works."
          />
          <div className="grid lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <div key={service.title} className="bg-slate-50 rounded-[1.75rem] p-8 shadow-sm border border-slate-100 hover:-translate-y-1 transition">
                <div className="w-14 h-14 rounded-2xl bg-slate-950 mb-7" />
                <h3 className="text-2xl font-black tracking-[-0.025em] leading-tight mb-4 text-slate-950">{service.title}</h3>
                <p className="text-slate-600 leading-7 text-[15px]">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-28 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <SectionHeading
                eyebrow="About AHC INTERIOR"
                title="Engineering Capability Backed By Practical Construction Knowledge"
                light
              />
              <div className="space-y-6 text-slate-300 text-lg leading-8">
                <p>AHC INTERIOR provides both residential engineering consultancy and practical construction support services for homeowners, builders, developers and refurbishment contractors across Sydney and New South Wales.</p>
                <p>Our experience across residential and refurbishment construction environments allows us to support projects from early design coordination through to construction stage inspections and practical site support.</p>
                <p>We focus on practical, buildable and cost-effective engineering outcomes aligned with Australian Standards and real construction conditions.</p>
              </div>
            </div>
            <div className="rounded-[2rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop"
                alt="Residential construction support"
                className="w-full h-[520px] object-cover"
              />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {["Residential Structural Design", "Refurbishment Support", "Construction Stage Inspections"].map((item) => (
              <div key={item} className="bg-white/5 rounded-[1.75rem] p-8 border border-white/10">
                <h3 className="text-2xl font-black tracking-[-0.025em] mb-4">{item}</h3>
                <p className="text-slate-300 leading-7">Practical engineering support designed for real construction and refurbishment projects.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-28 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Projects"
            title="Residential, Refurbishment & Construction Support Experience"
            desc="Our project experience includes residential house extensions, granny flats, retaining walls, bathroom refurbishments, public facility refurbishment support, healthcare works coordination and staged facility upgrade support."
          />
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.title} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-200 hover:-translate-y-1 transition">
                <div className="h-[300px] overflow-hidden bg-slate-200">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                </div>
                <div className="p-8">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500 mb-2 font-semibold">{project.location}</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-4 font-semibold">{project.type}</p>
                  <h3 className="text-2xl font-black leading-tight tracking-[-0.025em] mb-4 text-slate-950">{project.title}</h3>
                  <p className="text-slate-600 leading-7 text-[15px] mb-5">{project.desc}</p>
                  <div className="space-y-2 text-slate-600 text-sm leading-6 border-t border-slate-100 pt-5">
                    <p>• Structural review and documentation</p>
                    <p>• Builder and consultant coordination</p>
                    <p>• Construction-stage support</p>
                    <p>• Australian Standards compliance focus</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="referrals" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading eyebrow="Customer Referrals" title="Trusted By Builders, Designers & Property Owners" />
          <div className="grid lg:grid-cols-3 gap-7">
            {referrals.map((item) => (
              <div key={item.name} className="bg-slate-50 rounded-[1.75rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-2xl font-black tracking-[-0.025em] mb-4">{item.name}</h3>
                <p className="text-slate-600 leading-8 text-lg mb-6">“{item.text}”</p>
                <div className="text-yellow-500 text-xl">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-28 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeading eyebrow="Engineering Process" title="A Structured Approach To Project Delivery" />
            <div className="space-y-8">
              {process.map((step, index) => (
                <div key={step.title} className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-lg">{index + 1}</div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black tracking-[-0.025em] mb-2">{step.title}</h3>
                    <p className="text-slate-600 leading-7 text-[15px]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8 lg:pt-24">
            <div className="rounded-[2rem] overflow-hidden shadow-sm border border-slate-200 bg-white p-5">
              <img src="https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1800&auto=format&fit=crop" alt="Engineering process" className="w-full h-[320px] object-cover rounded-[1.5rem]" />
            </div>
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200">
              <h3 className="text-3xl font-black tracking-[-0.035em] leading-tight mb-5">Practical Support From Design Through Construction</h3>
              <p className="text-slate-600 leading-8 text-lg">Our team understands that successful engineering outcomes require more than calculations and drawings. We focus on delivering practical solutions that integrate efficiently with real residential and refurbishment construction environments.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-28">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.28em] text-xs font-semibold text-slate-500 mb-4">Contact Us</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-[-0.04em] leading-tight mb-8">Discuss Your Next Engineering Or Construction Support Project</h2>
          <div className="grid md:grid-cols-3 gap-7 text-left mt-14">
            <div className="bg-slate-50 rounded-[1.75rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-2xl font-black mb-4">Phone</h3>
              <p className="text-slate-600 leading-7">0402766466</p>
            </div>
            <div className="bg-slate-50 rounded-[1.75rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-2xl font-black mb-4">Email</h3>
              <p className="text-slate-600 leading-7">office@ahcinterior.com.au</p>
            </div>
            <div className="bg-slate-50 rounded-[1.75rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-2xl font-black mb-4">Office</h3>
              <p className="text-slate-600 leading-7">Unit G01, 5 Money Close<br />Rouse Hill NSW 2155</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
