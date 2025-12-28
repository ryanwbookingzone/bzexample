import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowRight, 
  BookOpen, 
  ChevronRight,
  ExternalLink,
  Github,
  LucideIcon 
} from "lucide-react";
import { Link } from "wouter";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export interface DocSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface DocPageProps {
  // Header
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  icon: LucideIcon;
  
  // Content
  sections: DocSection[];
  
  // Sidebar navigation
  tableOfContents?: { id: string; title: string; level?: number }[];
  
  // Related docs
  relatedDocs?: { title: string; href: string; description: string }[];
  
  // Navigation
  prevDoc?: { name: string; href: string };
  nextDoc?: { name: string; href: string };
  
  // External links
  githubUrl?: string;
  apiDocsUrl?: string;
}

export default function DocPage({
  category,
  categoryColor,
  title,
  description,
  icon: Icon,
  sections,
  tableOfContents,
  relatedDocs,
  prevDoc,
  nextDoc,
  githubUrl,
  apiDocsUrl,
}: DocPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="py-12 md:py-16 border-b border-border/50">
          <div className="container">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-4xl"
            >
              {/* Breadcrumb */}
              <motion.div variants={fadeInUp} className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Link href="/docs" className="hover:text-foreground transition-colors">
                  Docs
                </Link>
                <ChevronRight className="w-4 h-4" />
                <span style={{ color: categoryColor }}>{category}</span>
                <ChevronRight className="w-4 h-4" />
                <span className="text-foreground">{title}</span>
              </motion.div>

              {/* Title */}
              <motion.div variants={fadeInUp} className="flex items-start gap-4 mb-4">
                <div 
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${categoryColor}15` }}
                >
                  <Icon className="w-8 h-8" style={{ color: categoryColor }} />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                    {title}
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    {description}
                  </p>
                </div>
              </motion.div>

              {/* External links */}
              {(githubUrl || apiDocsUrl) && (
                <motion.div variants={fadeInUp} className="flex gap-3 mt-6">
                  {githubUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        View on GitHub
                      </a>
                    </Button>
                  )}
                  {apiDocsUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={apiDocsUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        API Docs
                      </a>
                    </Button>
                  )}
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="container">
            <div className="flex gap-12">
              {/* Main content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="flex-1 max-w-4xl"
              >
                {sections.map((section, index) => (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    variants={fadeInUp}
                    className="mb-12 scroll-mt-24"
                  >
                    <h2 className="text-2xl font-bold text-foreground mb-4 pb-2 border-b border-border/50">
                      {section.title}
                    </h2>
                    <div className="prose prose-slate dark:prose-invert max-w-none">
                      {section.content}
                    </div>
                  </motion.div>
                ))}

                {/* Related docs */}
                {relatedDocs && relatedDocs.length > 0 && (
                  <motion.div variants={fadeInUp} className="mt-16 pt-8 border-t border-border/50">
                    <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      Related Documentation
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {relatedDocs.map((doc) => (
                        <Link
                          key={doc.href}
                          href={doc.href}
                          className="p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                        >
                          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {doc.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {doc.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Navigation */}
                <motion.div
                  variants={fadeInUp}
                  className="flex justify-between items-center mt-12 pt-8 border-t border-border/50"
                >
                  {prevDoc ? (
                    <Link href={prevDoc.href}>
                      <Button variant="ghost" className="gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        {prevDoc.name}
                      </Button>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {nextDoc && (
                    <Link href={nextDoc.href}>
                      <Button variant="ghost" className="gap-2">
                        {nextDoc.name}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                </motion.div>
              </motion.div>

              {/* Sidebar - Table of Contents */}
              {tableOfContents && tableOfContents.length > 0 && (
                <aside className="hidden lg:block w-64 shrink-0">
                  <div className="sticky top-24">
                    <h4 className="text-sm font-semibold text-foreground mb-4">
                      On this page
                    </h4>
                    <nav className="space-y-2">
                      {tableOfContents.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`block text-sm text-muted-foreground hover:text-foreground transition-colors ${
                            item.level === 2 ? "pl-4" : ""
                          }`}
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
