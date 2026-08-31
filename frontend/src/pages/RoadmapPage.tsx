import { useRoadmaps, useGenerateRoadmap } from '../hooks/useRoadmap';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Loader2, Compass, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const RoadmapPage = () => {
  const { data: roadmaps, isLoading } = useRoadmaps();
  const generateMutation = useGenerateRoadmap();

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeRoadmap = roadmaps?.[0];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Learning Roadmap</h1>
          <p className="text-muted-foreground">Your personalized path to mastery.</p>
        </div>
        {!activeRoadmap && (
          <Button 
            onClick={() => generateMutation.mutate()} 
            isLoading={generateMutation.isPending}
          >
            Generate Roadmap
          </Button>
        )}
      </div>

      {!activeRoadmap ? (
        <Card className="glass-card text-center py-12">
          <CardContent>
            <Compass className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No active roadmap</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              We haven't generated a roadmap for you yet. Make sure your profile goal is set and click the button to generate one.
            </p>
            <Button 
              onClick={() => generateMutation.mutate()} 
              isLoading={generateMutation.isPending}
              size="lg"
            >
              Generate My Roadmap
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="glass-card bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">{activeRoadmap.title}</CardTitle>
              <CardDescription className="text-base">{activeRoadmap.goal}</CardDescription>
            </CardHeader>
          </Card>
          
          <div className="relative pl-8 space-y-8 before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {activeRoadmap.milestones.map((milestone: any, index: number) => (
              <motion.div 
                key={milestone.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-card text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-[.is-active]:bg-primary group-[.is-active]:text-primary-foreground group-[.is-active]:border-primary/30 z-10">
                  {milestone.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : (
                    <span className="font-bold text-sm">{index + 1}</span>
                  )}
                </div>
                
                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card transition-all hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex flex-col gap-1 mb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {milestone.skill_name}
                      </span>
                      <h4 className="text-lg font-bold">{milestone.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {milestone.description || 'Master the fundamentals and core concepts.'}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary" 
                          style={{ width: `${milestone.progress_percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground w-8">
                        {milestone.progress_percentage}%
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapPage;
