import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, Trophy } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 h-16 flex items-center border-b border-border bg-card/50 backdrop-blur-md fixed w-full top-0 z-50">
        <div className="flex items-center gap-2 text-primary">
          <Compass className="h-6 w-6" />
          <span className="text-xl font-bold">PathFinder</span>
        </div>
        <div className="flex-1" />
        <div className="flex gap-4">
          <Link to="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center pt-24 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl text-center space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            AI-Powered Learning Paths
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
            Master Any Skill with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Precision</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            PathFinder analyzes your current knowledge and builds a personalized, step-by-step roadmap to achieve your ultimate career goals.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-lg group">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl w-full mt-24 mb-16">
          {[
            {
              icon: Compass,
              title: 'Personalized Roadmaps',
              desc: 'Dynamic learning paths tailored exactly to your goals and current skill level.'
            },
            {
              icon: BookOpen,
              title: 'Curated Resources',
              desc: 'We scour the web to find the absolute best free and premium courses for you.'
            },
            {
              icon: Trophy,
              title: 'Skill Assessments',
              desc: 'Validate your knowledge with AI-generated quizzes and track your proficiency.'
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border glass-card"
            >
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
