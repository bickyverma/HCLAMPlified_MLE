import { useProfile } from '../hooks/useProfile';
import { useRoadmaps } from '../hooks/useRoadmap';
import { useRecommendations } from '../hooks/useRecommendations';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Loader2, BookOpen, Compass, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  const { data: profile, isLoading: isLoadingProfile } = useProfile();
  const { data: roadmaps, isLoading: isLoadingRoadmaps } = useRoadmaps();
  const { data: recommendations, isLoading: isLoadingRecs } = useRecommendations();

  if (isLoadingProfile || isLoadingRoadmaps || isLoadingRecs) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeRoadmap = roadmaps?.[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your learning journey.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Learning Goal</CardTitle>
            <Trophy className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{profile?.goal || 'Not set'}</div>
            <p className="text-xs text-muted-foreground mt-1">Your ultimate objective</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Roadmap</CardTitle>
            <Compass className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {activeRoadmap ? `${activeRoadmap.milestones.length} Milestones` : 'None'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeRoadmap ? activeRoadmap.status : 'Generate a roadmap to start'}
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Recommended Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recommendations?.courses.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Tailored to your skill gap</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Roadmap</CardTitle>
            <CardDescription>Your step-by-step path to success.</CardDescription>
          </CardHeader>
          <CardContent>
            {activeRoadmap ? (
              <div className="space-y-4">
                {activeRoadmap.milestones.map((m: any, i: number) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={m.id} 
                    className="flex items-center gap-4 p-3 rounded-lg border border-border bg-accent/50"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                      {m.order_number}
                    </div>
                    <div>
                      <h4 className="font-semibold">{m.title}</h4>
                      <p className="text-sm text-muted-foreground">{m.skill_name} • {m.progress_percentage}%</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Compass className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>No roadmap generated yet.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Recommendations</CardTitle>
            <CardDescription>Courses and projects for your missing skills.</CardDescription>
          </CardHeader>
          <CardContent>
            {recommendations?.courses && recommendations.courses.length > 0 ? (
              <div className="space-y-4">
                {recommendations.courses.slice(0, 4).map((c: any, i: number) => (
                  <div key={i} className="flex flex-col gap-1 pb-3 border-b border-border last:border-0 last:pb-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-sm">{c.title}</h4>
                      {c.is_free && <span className="text-[10px] uppercase bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full font-bold">Free</span>}
                    </div>
                    <p className="text-xs text-muted-foreground">{c.skill} • {c.level}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>No recommendations available.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
