import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Globe, Leaf, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Newsletter } from "@/components/Newsletter";

const stats = [
  { value: "25+", label: "Years of Excellence" },
  { value: "50K+", label: "Happy Customers" },
  { value: "150+", label: "Design Awards" },
  { value: "35", label: "Countries Served" },
];

const values = [
  {
    icon: Award,
    title: "Craftsmanship",
    description: "Every piece is meticulously crafted by skilled artisans using time-honored techniques passed down through generations.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "We believe in building lasting relationships, providing personalized service and support at every step of your journey.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "From our workshops to your doorstep, we deliver excellence across continents with care and precision.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Committed to responsible sourcing and eco-friendly practices, creating furniture that's kind to our planet.",
  },
];

const team = [
  {
    name: "Alexandra Chen",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Marcus Williams",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Sofia Martinez",
    role: "Master Craftsman",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "James Thompson",
    role: "Sustainability Lead",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
];

const About = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={0} onCartClick={() => {}} />

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-[80vh] overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=80"
            alt="Luxury workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-background" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 h-full flex items-center justify-center text-center px-6"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block text-primary-foreground/80 text-sm uppercase tracking-[0.3em] mb-6"
            >
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-primary-foreground mb-6"
            >
              Crafting
              <br />
              <span className="text-gradient">Timeless</span> Beauty
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
            >
              For over two decades, we've been transforming spaces with furniture
              that tells stories of exceptional craftsmanship.
            </motion.p>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-luxury">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    delay: 0.3 + index * 0.1,
                  }}
                  viewport={{ once: true }}
                  className="block font-serif text-4xl md:text-5xl font-semibold text-accent mb-2"
                >
                  {stat.value}
                </motion.span>
                <span className="text-muted-foreground text-sm">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section with Staggered Animation */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4">
                Our Heritage
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
                A Legacy of
                <br />
                <span className="text-gradient">Excellence</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 1998, LUXE began as a small workshop in Copenhagen,
                  driven by a passion for creating furniture that transcends trends
                  and stands the test of time.
                </p>
                <p>
                  Today, we've grown into a global brand, but our commitment to
                  artisanal quality and sustainable practices remains unchanged.
                  Each piece that leaves our workshop carries the same dedication
                  to excellence that defined our first creation.
                </p>
                <p>
                  Our designs are born from a deep respect for materials, a love
                  for functional beauty, and an understanding that furniture isn't
                  just about filling spaces—it's about creating experiences.
                </p>
              </div>
              <motion.a
                href="#"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 mt-8 font-medium text-foreground hover:text-accent transition-colors"
              >
                Read our full story
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </motion.div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80"
                  alt="Our workshop"
                  className="rounded-3xl shadow-medium w-full"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50, y: 50 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -left-8 w-48 h-48 md:w-64 md:h-64 z-20"
              >
                <img
                  src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80"
                  alt="Craftsmanship detail"
                  className="rounded-2xl shadow-medium w-full h-full object-cover border-4 border-background"
                />
              </motion.div>
              <motion.div
                className="absolute -top-8 -right-8 w-32 h-32 bg-accent/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4"
            >
              What Drives Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl font-semibold"
            >
              Our Core Values
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="glass-card p-8 text-center group"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors"
                >
                  <value.icon className="h-8 w-8 text-accent" />
                </motion.div>
                <h3 className="font-serif text-xl font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-medium text-accent uppercase tracking-wider mb-4"
            >
              The People Behind LUXE
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl font-semibold"
            >
              Meet Our Team
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative mb-6 overflow-hidden rounded-3xl aspect-square"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
                <h3 className="font-serif text-xl font-semibold mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default About;
