import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, LucideIcon, Sparkles } from "lucide-react";
import { Link } from "wouter";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProductPageProps {
  // Header
  category: string;
  categoryColor: string;
  title: string;
  subtitle: string;
  description: string;
  
  // Hero media
  heroImage: string;
  heroImageAlt: string;
  heroVideo?: string;
  
  // Features
  features: Feature[];
  featuresImage?: string;
  
  // Benefits
  benefits: string[];
  
  // Integration info
  poweredBy?: string;
  integrations?: string[];
  
  // Navigation
  prevModule?: { name: string; href: string };
  nextModule?: { name: string; href: string };
  
  // CTA
  ctaTitle?: string;
  ctaDescription?: string;
}

export default function ProductPage({
  category,
  categoryColor,
  title,
  subtitle,
  description,
  heroImage,
  heroImageAlt,
  heroVideo,
  features,
  featuresImage,
  benefits,
  poweredBy,
  integrations,
  prevModule,
  nextModule,
  ctaTitle = "Ready to Get Started?",
  ctaDescription = "Experience the power of a unified platform.",
}: ProductPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 overflow-hidden">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.span
                  variants={fadeInUp}
                  className="inline-block px-3 py-1 text-sm font-medium rounded-full mb-4"
                  style={{
                    backgroundColor: `${categoryColor}15`,
                    color: categoryColor,
                  }}
                >
                  {category}
                </motion.span>
                <motion.h1
                  variants={fadeInUp}
                  className="text-foreground mb-4"
                >
                  {title}
                </motion.h1>
                <motion.p
                  variants={fadeInUp}
                  className="text-2xl text-primary font-semibold mb-4"
                >
                  {subtitle}
                </motion.p>
                <motion.p
                  variants={fadeInUp}
                  className="text-lg text-muted-foreground mb-8"
                >
                  {description}
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                  <Button size="lg">
                    Open {category}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline">
                    Watch Demo
                  </Button>
                </motion.div>
                {poweredBy && (
                  <motion.p
                    variants={fadeInUp}
                    className="mt-4 text-sm text-muted-foreground"
                  >
                    Powered by{" "}
                    <span className="font-medium text-foreground">
                      {poweredBy}
                    </span>
                  </motion.p>
                )}
              </motion.div>

              {/* Hero Media (Video or Image) */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={scaleIn}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/5 to-primary/10 p-1">
                  {heroVideo ? (
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-auto rounded-xl"
                      poster={heroImage}
                    >
                      <source src={heroVideo} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img
                      src={heroImage}
                      alt={heroImageAlt}
                      className="w-full h-auto rounded-xl"
                    />
                  )}
                  {/* Decorative overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/10 via-transparent to-transparent pointer-events-none rounded-xl" />
                </div>
                {heroVideo && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-center text-sm text-muted-foreground mt-4 flex items-center justify-center gap-2"
                  >
                    <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: categoryColor }} />
                    Live demo of {title}
                  </motion.p>
                )}
                {/* Decorative elements */}
                <div
                  className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full blur-3xl opacity-20"
                  style={{ backgroundColor: categoryColor }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-secondary/50">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <span className="section-label">Key Features</span>
              <h2 className="text-foreground">Everything You Need</h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Features List */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="space-y-6"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInLeft}
                    className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-300"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `${categoryColor}15`,
                        color: categoryColor,
                      }}
                    >
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Features Image */}
              {featuresImage && (
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInRight}
                  className="relative"
                >
                  <img
                    src={featuresImage}
                    alt="Features visualization"
                    className="w-full h-auto rounded-xl shadow-lg"
                  />
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-center mb-12"
            >
              <span className="section-label">Why Choose This Module</span>
              <h2 className="text-foreground">Built for Success</h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex items-start gap-3 p-4"
                >
                  <CheckCircle
                    className="h-6 w-6 shrink-0 mt-0.5"
                    style={{ color: categoryColor }}
                  />
                  <span className="text-foreground">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Integrations Section */}
        {integrations && integrations.length > 0 && (
          <section className="py-16 md:py-24 bg-secondary/50">
            <div className="container">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="text-center mb-12"
              >
                <span className="section-label">Seamless Integration</span>
                <h2 className="text-foreground">Works With Your Stack</h2>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="flex flex-wrap justify-center gap-4"
              >
                {integrations.map((integration, index) => (
                  <motion.div
                    key={index}
                    variants={scaleIn}
                    className="px-6 py-3 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-primary/30 transition-colors"
                  >
                    {integration}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section
          className="py-16 md:py-24"
          style={{ backgroundColor: categoryColor }}
        >
          <div className="container text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-2xl mx-auto"
            >
              <Sparkles className="h-12 w-12 mx-auto mb-6 text-white/80" />
              <h2 className="text-white mb-4">{ctaTitle}</h2>
              <p className="text-lg text-white/80 mb-8">{ctaDescription}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Get Started Free
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10"
                >
                  Contact Sales
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Navigation Section */}
        <section className="py-8 border-t border-border">
          <div className="container">
            <div className="flex justify-between items-center">
              {prevModule ? (
                <Link
                  href={prevModule.href}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="text-sm">Previous: {prevModule.name}</span>
                </Link>
              ) : (
                <div />
              )}
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Back to Home
              </Link>
              {nextModule ? (
                <Link
                  href={nextModule.href}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="text-sm">Next: {nextModule.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
