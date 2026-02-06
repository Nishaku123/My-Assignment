'use client';

import { Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-white">
      <header className="border-b border-primary/10 sticky top-0 z-50 bg-white/95 backdrop-blur">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-playfair text-2xl font-bold text-primary">
            Dr. Maya Reynolds
          </div>
          <div className="hidden sm:flex gap-8 items-center">
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#office" className="text-foreground hover:text-primary transition-colors">
              Office
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="w-full aspect-square rounded-3xl overflow-hidden bg-secondary">
              <img
                src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Calm therapy office space"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-6">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Therapy for anxiety and beyond
            </h1>
            <p className="text-xl text-muted-foreground font-lora">
              You don't have to navigate overwhelming feelings alone. In Santa Monica, I offer evidence-based therapy for adults dealing with anxiety, trauma, burnout, and stress.
            </p>
            <button className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 text-lg hover:bg-primary hover:text-white transition-all duration-300">
              Schedule a consultation
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
                A warm, collaborative approach to healing
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I work with high-achieving, thoughtful people who feel exhausted and stuck in overthinking. You might feel functional on the outside while quietly struggling with constant worry, body tension, or difficulty sleeping.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My approach is grounded, warm, and evidence-based. I integrate CBT, EMDR, mindfulness-based practices, and body-oriented techniques to help you understand both the emotional and physiological sides of what you're experiencing.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Learn more about my approach
                <ChevronRight size={20} />
              </a>
            </div>
            <div className="relative h-96 md:h-full">
              <img
                src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
                alt="Peaceful moment of reflection"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
            Areas I specialize in
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            I work with adults facing a range of challenges. Here are three areas where I focus much of my practice.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="border border-primary/20 p-8 rounded-xl hover:border-primary/50 transition-colors">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-secondary">
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773"
                alt="Anxiety therapy"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 text-center">
              Anxiety & Panic
            </h3>
            <p className="text-muted-foreground text-center leading-relaxed">
              If constant worry, racing thoughts, or panic attacks are affecting your daily life, we'll work together to understand what's driving these patterns and develop practical tools to calm your nervous system and regain control.
            </p>
          </div>

          <div className="border border-primary/20 p-8 rounded-xl hover:border-primary/50 transition-colors">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-secondary">
              <img
                src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
                alt="Trauma therapy"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 text-center">
              Trauma & Recovery
            </h3>
            <p className="text-muted-foreground text-center leading-relaxed">
              Whether you've experienced a single incident or patterns stemming from childhood or relationships, trauma work can help you process these experiences safely and rebuild a stronger sense of safety and resilience.
            </p>
          </div>

          <div className="border border-primary/20 p-8 rounded-xl hover:border-primary/50 transition-colors">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-secondary">
              <img
                src="https://images.pexels.com/photos/3807518/pexels-photo-3807518.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Burnout therapy"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 text-center">
              Burnout & Perfectionism
            </h3>
            <p className="text-muted-foreground text-center leading-relaxed">
              If you're feeling disconnected from yourself after years of pushing through stress—whether as an entrepreneur, creative, or professional—therapy can be a space to slow down, reconnect, and develop sustainable ways of living.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
                alt="Person in moments of strength"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="space-y-6 text-white">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold leading-tight">
                You don't have to do this alone
              </h2>
              <p className="text-lg opacity-95 leading-relaxed">
                If you're experiencing any of these, there's hope:
              </p>
              <ul className="space-y-3">
                {[
                  'Persistent worry or overwhelming anxiety',
                  'Trouble focusing or making decisions',
                  'Difficulty feeling safe in relationships',
                  'Feeling constantly exhausted or unmotivated',
                  'A pervasive sense of being overwhelmed',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg opacity-95 leading-relaxed pt-4">
                With empathy and guidance, we'll work together to navigate the challenges life throws your way. Therapy can become a space where you feel truly understood and supported.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="office" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Office
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A calm, grounded space designed for healing
          </p>
        </div>

        <div className="space-y-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="font-playfair text-3xl font-bold text-foreground">
                Welcome to my practice
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My Santa Monica office is thoughtfully designed to feel calm, private, and welcoming. Natural light, comfortable seating, and an uncluttered environment help you feel at ease from the moment you arrive.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                This space is dedicated entirely to your comfort and healing. Everything from the furniture to the acoustics has been chosen to support a sense of safety and groundedness during our sessions.
              </p>
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-foreground">123th Street 45 W</p>
                    <p className="text-muted-foreground">Santa Monica, CA 90401</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-primary mt-1 flex-shrink-0" size={24} />
                  <p className="text-muted-foreground">(310) 555-0123</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3807512/pexels-photo-3807512.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Therapy office space"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3807511/pexels-photo-3807511.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Peaceful office environment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3807510/pexels-photo-3807510.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Comfortable therapy space"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="bg-secondary border border-primary/20 p-8 rounded-xl">
            <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
              Flexible session options
            </h3>
            <p className="text-muted-foreground mb-4">
              I offer both in-person therapy from my Santa Monica office and secure telehealth sessions for clients located in California. Whether you prefer to meet in person or connect remotely, I'm here to support you.
            </p>
            <p className="text-muted-foreground">
              Your comfort and accessibility matter. Choose the format that works best for your life and circumstances.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-secondary py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Reaching out is the first step. Let's explore whether working together is a good fit for where you are right now.
          </p>
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-center gap-3">
              <Mail className="text-primary" size={24} />
              <a
                href="mailto:maya.reynolds@example.com"
                className="text-lg hover:text-primary transition-colors"
              >
                maya.reynolds@example.com
              </a>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Phone className="text-primary" size={24} />
              <a
                href="tel:+13105550123"
                className="text-lg hover:text-primary transition-colors"
              >
                (310) 555-0123
              </a>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-lg rounded-lg hover:bg-primary/90 transition-colors duration-300">
            Schedule Consultation
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <footer className="bg-foreground text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="font-playfair text-xl font-bold mb-2">Dr. Maya Reynolds, PsyD</p>
              <p className="text-white/70">Licensed Clinical Psychologist</p>
              <p className="text-white/70 mt-2">123th Street 45 W</p>
              <p className="text-white/70">Santa Monica, CA 90401</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hours</h4>
              <p className="text-white/70">Monday – Friday</p>
              <p className="text-white/70">9am – 6pm</p>
              <p className="text-white/70 mt-4">Telehealth available</p>
              <p className="text-white/70">By appointment</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#office" className="hover:text-white transition-colors">
                    Office
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/70">
            <p>
              &copy; {new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.
            </p>
            <p className="text-sm mt-2">
              This is a fictional therapist profile created for an internship assignment.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
