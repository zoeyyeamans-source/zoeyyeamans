import { motion } from "framer-motion";
import { 
  ArrowDown, 
  Download, 
  Mail, 
  Phone, 
  Linkedin, 
  ExternalLink,
  Wind,
  Droplets,
  BarChart3,
  Globe,
  TrendingUp,
  CheckCircle2,
  Camera,
  Users,
  ClipboardList,
  Layout
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import heroBg from "@/assets/hero-bg.png";
import profileImg from "@/assets/profile-real.png";
import recoveryImg from "@/assets/money-recovery.png";
import bridgeImg from "@/assets/fredericton-bridge.jpg";
import photo1 from "@/assets/photography/photo-1.jpg";
import photo2 from "@/assets/photography/photo-2.jpg";
import photo3 from "@/assets/photography/photo-3.jpg";
import photo4 from "@/assets/photography/photo-4.jpg";
import photo5 from "@/assets/photography/photo-5.jpg";
import photo6 from "@/assets/photography/photo-6.jpg";
import photo7 from "@/assets/photography/photo-7-new.jpg";
import photo8 from "@/assets/photography/photo-8.jpg";
import photo9 from "@/assets/photography/photo-9.jpg";
import photo10 from "@/assets/photography/photo-10.jpg";
import photoFeature from "@/assets/photography/photo-feature.jpg";
import photo11 from "@/assets/photography/photo-11.jpg";
import resumePdf from "@/assets/resume.pdf";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-display font-bold text-xl tracking-tight">ZSY.</div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-primary transition-colors">Projects</button>
            <button onClick={() => scrollToSection('experience')} className="hover:text-primary transition-colors">Experience</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-primary transition-colors">Skills</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-primary transition-colors">Contact</button>
          </div>
          <Button variant="outline" size="sm" className="hidden sm:flex gap-2" asChild>
            <a href={resumePdf} download="Zoey_Yeamans_Resume.pdf">
              <Download className="w-4 h-4" /> Resume
            </a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
             <img src={heroBg} alt="Background" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-b from-background/0 to-background" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="flex-1 max-w-2xl"
            >
              <motion.h2 variants={fadeInUp} className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">Business Analyst & Data Specialist</motion.h2>
              <motion.h1 variants={fadeInUp} className="font-display text-5xl md:text-7xl font-bold leading-tight mb-8">
                From data to <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">structured solutions.</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
                Hi, I'm Zoey Sun Yeamans. I transitioned from a non-technical background to independently design and build web-based BA prototypes. With expertise in regulatory data validation, operational analytics, and requirements gathering—delivering measurable outcomes like ¥100,000+ fee recovery and supporting 500,000+ tonnes of verified CO₂e projects.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-none text-base px-8" onClick={() => scrollToSection('contact')}>
                  Get in Touch
                </Button>
                <Button size="lg" variant="outline" className="rounded-none text-base px-8 group" onClick={() => scrollToSection('projects')}>
                  View Projects 
                  <ArrowDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-64 h-64 md:w-80 md:h-80 shrink-0"
            >
              <div className="absolute inset-0 border-2 border-primary/20 -m-4 translate-x-2 translate-y-2 z-0" />
              <div className="relative z-10 w-full h-full overflow-hidden bg-muted">
                <img src={profileImg} alt="Zoey Sun Yeamans" className="w-full h-full object-cover object-top transition-all duration-500" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl">
              Showcasing my work in carbon accounting, data analysis, and cross-functional project coordination.
            </p>
          </div>

          <div className="space-y-12">
            {/* NBCC Project */}
            <Card className="border border-border rounded-none bg-card overflow-hidden">
              <div className="flex flex-col lg:flex-row-reverse">
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-primary font-mono text-sm mb-4">
                    <Users className="w-4 h-4" /> Academic Collaboration @ NBCC
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-6">
                    IT Student Collaboration: Project Tracker
                  </h3>
                  <div className="space-y-6 text-muted-foreground leading-relaxed">
                    <p>
                      Collaborated with IT students to develop a comprehensive project management solution. I contributed to the business analysis phase, ensuring technical deliverables aligned with user needs.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3 p-4 bg-muted/50">
                        <ClipboardList className="w-5 h-5 text-primary shrink-0 mt-1" />
                        <div>
                          <div className="font-bold text-foreground text-sm uppercase tracking-wider">Requirements</div>
                          <div className="text-sm">Elicited user needs and documented detailed user stories.</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 bg-muted/50">
                        <Layout className="w-5 h-5 text-primary shrink-0 mt-1" />
                        <div>
                          <div className="font-bold text-foreground text-sm uppercase tracking-wider">Solution Design</div>
                          <div className="text-sm">Defined features for the integrated Project Tracker tool.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                    <Badge variant="outline" className="rounded-none border-primary/30 text-primary bg-primary/5 px-3 py-1 animate-pulse">
                      Launching in 20 Days
                    </Badge>
                  </div>
                </div>
                <div className="lg:w-1/2 bg-muted flex items-center justify-center p-12 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <img src={heroBg} alt="Background pattern" className="w-full h-full object-cover" />
                  </div>
                  <div className="relative z-10 w-full max-w-md bg-background border border-border shadow-2xl p-6">
                    <div className="flex items-center gap-4 mb-6 border-b pb-4">
                      <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                        <Users className="text-primary" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">Project Tracker</div>
                        <div className="text-xs text-muted-foreground">Collaborative Platform</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 w-3/4 bg-muted rounded-full" />
                      <div className="h-2 w-1/2 bg-muted rounded-full" />
                      <div className="h-2 w-2/3 bg-muted rounded-full" />
                      <div className="pt-4 grid grid-cols-4 gap-2">
                        <div className="h-8 bg-primary/20" />
                        <div className="h-8 bg-primary/40" />
                        <div className="h-8 bg-primary/20" />
                        <div className="h-8 bg-primary/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* CDM Project */}
            <Card className="border border-border rounded-none bg-card overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-primary font-mono text-sm mb-4">
                    <Globe className="w-4 h-4" /> UNFCCC Registered Project
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-6">
                    Shuanghekou 120MW Hydro Power Project
                  </h3>
                  <div className="space-y-6 text-muted-foreground leading-relaxed">
                    <p>
                      Managed the validation and carbon accounting for this massive renewable energy project in Guizhou Province, China.
                    </p>
                    <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border">
                      <div>
                        <div className="text-foreground font-bold text-xl flex items-center gap-2">
                          <Droplets className="w-5 h-5 text-primary" /> 120MW
                        </div>
                        <div className="text-xs uppercase tracking-wider">Capacity</div>
                      </div>
                      <div>
                        <div className="text-foreground font-bold text-xl flex items-center gap-2">
                          <Wind className="w-5 h-5 text-primary" /> 319,368t
                        </div>
                        <div className="text-xs uppercase tracking-wider">CO₂ Reductions/Yr</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 bg-muted flex items-center justify-center p-12 relative overflow-hidden group">
                  <div className="absolute inset-0 opacity-20 grayscale scale-110 group-hover:scale-100 transition-transform duration-1000">
                    <img src={heroBg} alt="Background pattern" className="w-full h-full object-cover" />
                  </div>
                  <div className="relative z-10 bg-card p-8 border border-border shadow-2xl max-w-sm">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <BarChart3 className="w-6 h-6 text-primary" />
                      </div>
                      <div className="font-display font-bold">Registry Metrics</div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Registration Date</span>
                        <span className="font-medium">27 Nov 2012</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Verified Reductions</span>
                        <span className="font-medium">1,388,505 CERs</span>
                      </div>
                      <div className="pt-4 mt-4 border-t border-border">
                        <Button variant="outline" className="w-full rounded-none" asChild>
                          <a href="https://cdm.unfccc.int/Projects/DB/TUEV-RHEIN1353579058.88/view" target="_blank" rel="noopener noreferrer">
                            View Official Documentation
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* High Impact Recovery Section */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="relative bg-primary/5 border border-primary/20 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <TrendingUp className="w-64 h-64 text-primary" />
            </div>
            
            <div className="md:w-1/2 relative z-10">
              <div className="flex items-center gap-3 text-primary font-bold text-sm uppercase tracking-widest mb-6">
                <CheckCircle2 className="w-5 h-5" /> Data Recovery Success
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Recovered <span className="text-primary">¥100,000+</span> through advanced data analysis.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                During my tenure as Admissions Officer, I conducted a deep-dive analysis of enrollment and tuition datasets. By identifying critical discrepancies, I successfully recovered significant unpaid fees, directly impacting the organization's bottom line.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold font-display">100%</div>
                  <div className="text-xs uppercase text-muted-foreground tracking-wider">Accuracy in Audit</div>
                </div>
                <div>
                  <div className="text-3xl font-bold font-display">30+</div>
                  <div className="text-xs uppercase text-muted-foreground tracking-wider">Countries Managed</div>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-10 p-4"
              >
                <img 
                  src={recoveryImg} 
                  alt="Recovery Illustration" 
                  className="w-full h-auto drop-shadow-2xl" 
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Photography & Location Spotlight */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 text-primary font-mono text-sm mb-4">
              <Camera className="w-4 h-4" /> Creative Portfolio
            </div>
            <h2 className="font-display text-4xl font-bold mb-6">Beyond Analysis: A Visual Perspective</h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              My work in admissions and marketing often required a professional eye for visual storytelling. These photographs represent my ability to blend technical precision with creative vision through the lens.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
            {[
              { src: photoFeature, span: "md:col-span-2 md:row-span-2" },
              { src: photo11, span: "md:row-span-2" },
              { src: photo2, span: "" },
              { src: photo4, span: "md:col-span-2" },
              { src: photo5, span: "" },
              { src: photo6, span: "" },
              { src: photo7, span: "" },
              { src: photo3, span: "md:col-span-2" },
              { src: photo9, span: "" },
            ].map((photo, index) => (
              <div key={index} className={`relative group overflow-hidden ${photo.span}`}>
                <img 
                  src={photo.src} 
                  alt={`Portfolio photograph ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
          
          <div className="mt-12">
            <Card className="rounded-none border border-slate-200 bg-background overflow-hidden shadow-sm group hover:border-primary transition-colors">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/2 p-8 md:p-12">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-primary/10 text-primary">
                      <Layout size={28} />
                    </div>
                    <Badge variant="secondary" className="rounded-none font-bold text-xs uppercase tracking-widest px-3 py-1">Featured AI Project</Badge>
                  </div>
                  
                  <h4 className="font-display text-4xl font-bold mb-6 group-hover:text-primary transition-colors">OfferCome</h4>
                  
                  <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                    A job application tracker designed to help candidates monitor and visualize their entire job search journey. Track applications, rejections, interviews, and offers in one intuitive dashboard with zero friction — no sign-up required. Use instantly as an anonymous user, then bind your data to an account anytime.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {[
                      "No sign-up required",
                      "Daily calendar tracking",
                      "Detailed application records",
                      "Smart auto-sync statistics",
                      "Custom calendar view",
                      "Data analytics & charts"
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-sm font-medium">
                        <CheckCircle2 size={18} className="text-primary shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" className="rounded-none px-8 h-14 text-base font-bold uppercase tracking-widest" asChild>
                      <a href="https://offercome.replit.app/" target="_blank" rel="noopener noreferrer">
                        Launch Live App <ExternalLink className="ml-2 w-5 h-5" />
                      </a>
                    </Button>
                  </div>
                </div>
                
                <div className="lg:w-1/2 bg-muted/50 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden group-hover:bg-primary/5 transition-colors border-t lg:border-t-0 lg:border-l border-border/50">
                  <div className="relative w-full aspect-[4/3] bg-background border border-border shadow-2xl flex flex-col overflow-hidden">
                    {/* Mock Browser Header */}
                    <div className="h-8 bg-muted border-b border-border flex items-center px-4 gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400/20" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/20" />
                      <div className="ml-4 h-4 w-40 bg-background rounded-sm" />
                    </div>
                    
                  <div className="flex-1 p-6 flex flex-col gap-4 text-left">
                    <div className="space-y-2">
                      <div className="text-xs uppercase text-muted-foreground tracking-widest font-bold">Applications</div>
                      <div className="flex items-baseline gap-2">
                        <div className="text-4xl font-bold text-primary">24</div>
                        <div className="text-xs text-muted-foreground">submitted this month</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-muted/50 p-3 border border-border/50">
                        <div className="text-xs uppercase text-muted-foreground tracking-wider font-bold mb-1">Interviews</div>
                        <div className="text-2xl font-bold">3</div>
                      </div>
                      <div className="bg-muted/50 p-3 border border-border/50">
                        <div className="text-xs uppercase text-muted-foreground tracking-wider font-bold mb-1">Offers</div>
                        <div className="text-2xl font-bold text-primary">1</div>
                      </div>
                    </div>
                    
                    <div className="bg-muted/30 p-3 border border-border/50 space-y-2">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Recent Activity</div>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div>✓ Added: TechCorp (Applied)</div>
                        <div>✓ Updated: DataHub (Interview)</div>
                        <div>✓ Sync: Daily stats updated</div>
                      </div>
                    </div>
                  </div>
                    
                    <div className="absolute bottom-6 right-6 font-mono text-[10px] text-muted-foreground/40 tracking-tighter">
                      SYSTEM_ACCESS_GRANTED // V1.0.4
                    </div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                  <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                </div>
              </div>
            </Card>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="rounded-none border-none bg-background p-8 shadow-sm">
                <h4 className="font-display text-xl font-bold mb-4">Original Assets</h4>
                <p className="text-muted-foreground">Created website imagery for school marketing campaigns and institutional storytelling.</p>
              </Card>
              <Card className="rounded-none border-none bg-background p-8 shadow-sm">
                <h4 className="font-display text-xl font-bold mb-4">Brand Vision</h4>
                <p className="text-muted-foreground">Strengthened brand consistency and emotional resonance through custom visual content.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <h2 className="font-display text-3xl font-bold mb-4">Technical & <br/>Analytical Skills</h2>
              <p className="text-muted-foreground">
                A comprehensive toolkit for bridging the gap between business needs and technical solutions.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <Card className="border-none shadow-sm bg-muted/50 rounded-none">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Analysis & Documentation</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {['Requirements Gathering', 'User Stories', 'Acceptance Criteria', 'SDLC Support', 'Process Mapping (BPMN, DFD)'].map((skill) => (
                    <Badge key={skill} variant="secondary" className="rounded-none px-3 py-1 font-normal text-sm hover:bg-primary/10 hover:text-primary transition-colors cursor-default">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm bg-muted/50 rounded-none">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Data & Tools</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {['Data Analysis', 'Data Validation', 'Advanced Excel', 'Power BI', 'SQL for Data Querying', 'Data Modeling & ERD', 'Data Visualization'].map((skill) => (
                    <Badge key={skill} variant="secondary" className="rounded-none px-3 py-1 font-normal text-sm hover:bg-primary/10 hover:text-primary transition-colors cursor-default">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl font-bold mb-16">Occupational Experience</h2>
          
          <div className="relative border-l border-border ml-3 md:ml-6 space-y-12 pb-12">
            {[
              {
                role: "Admissions Officer",
                company: "Canadian International School of Hefei, China",
                period: "08/2022 — 07/2023",
                description: [
                  "Analyzed admissions, enrollment, and tuition datasets to identify discrepancies, recovering ¥100,000+ in unpaid fees.",
                  "Consolidated enrollment records to improve reporting accuracy and data consistency.",
                  "Coordinated cross-functional stakeholders in a multicultural K–12 environment to support operational alignment."
                ]
              },
              {
                role: "School Affairs & Foreign Affairs Officer",
                company: "Concord Colleges of Sino-Canada, China",
                period: "04/2014 — 10/2018",
                description: [
                  "Served as primary liaison for 20+ international teachers from 5–6 countries, coordinating onboarding logistics and documentation.",
                  "Facilitated weekly cross-department meetings, documenting discussion points and tracking follow-up actions to support operational coordination.",
                  "Coordinated Canada–China summer camp programs involving 100+ participants, managing accommodation, transportation, and logistics.",
                  "Supported administration of operational budgets totaling approximately $100K annually, coordinating purchasing activities and expense reconciliation."
                ]
              },
              {
                role: "Project Analyst",
                company: "Guizhou Hengyuan Carbon Assets, China",
                period: "07/2012 — 03/2014",
                description: [
                  "Collected, validated, and analyzed operational data for multiple UNFCCC CDM projects that collectively delivered over 500,000 tonnes of verified CO₂e emissions reductions.",
                  "Interpreted UNFCCC regulatory requirements and applied approved CDM methodologies to ensure audit-ready project documentation.",
                  "Supported carbon accounting, compliant documentation, and Executive Board review for successful project registration and third-party verification."
                ]
              }
            ].map((job, index) => (
              <div key={index} className="relative pl-8 md:pl-12">
                <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-primary rounded-full ring-4 ring-background" />
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                  <h3 className="font-display text-xl font-bold text-foreground">{job.role}</h3>
                  <span className="text-sm font-mono text-muted-foreground">{job.period}</span>
                </div>
                <div className="text-primary font-medium mb-4">{job.company}</div>
                <ul className="space-y-2 text-muted-foreground list-disc list-outside ml-4">
                  {job.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl font-bold mb-12">Education</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm rounded-none hover:shadow-md transition-shadow bg-muted/50">
              <CardContent className="p-8">
                <div className="text-sm font-mono text-primary mb-2">04/2026 (Expected)</div>
                <h3 className="font-display text-xl font-bold mb-2">Certificate in Business Analysis (Information Technology)</h3>
                <p className="text-muted-foreground">New Brunswick Community College, Canada</p>
                <div className="mt-4 text-sm text-muted-foreground">Focus: Information Technology Business Analyst</div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm rounded-none hover:shadow-md transition-shadow bg-muted/50">
              <CardContent className="p-8">
                <div className="text-sm font-mono text-primary mb-2">12/2012</div>
                <h3 className="font-display text-xl font-bold mb-2">Bachelor of International Trade</h3>
                <p className="text-muted-foreground">Guizhou University of Finance and Economics, China</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold mb-8">Let's Connect</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            I'm currently open to new opportunities in Business Analysis. Feel free to reach out to discuss how I can contribute to your team.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a href="mailto:zoeyeamans@gmail.com" className="flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
              <Mail className="w-5 h-5" />
              zoeyeamans@gmail.com
            </a>
            <a href="tel:548-394-1027" className="flex items-center justify-center gap-3 px-8 py-4 border border-border hover:bg-muted transition-colors font-medium">
              <Phone className="w-5 h-5" />
              548-394-1027
            </a>
          </div>
          
          <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div>&copy; {new Date().getFullYear()} Zoey Sun Yeamans. All rights reserved.</div>
            <div className="mt-4 md:mt-0">Designed with Swiss Precision.</div>
          </div>
        </div>
      </section>
    </div>
  );
}
