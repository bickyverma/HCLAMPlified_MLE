import { useEffect } from 'react';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Loader2 } from 'lucide-react';

const profileSchema = z.object({
  goal: z.string().min(2, 'Goal must be at least 2 characters').optional().or(z.literal('')),
  experience_level: z.string().optional().or(z.literal('')),
  interests: z.string().optional().or(z.literal('')),
  available_hours_per_day: z.string().optional().or(z.literal('')),
});

type ProfileForm = z.infer<typeof profileSchema>;

export const Profile = () => {
  const { user } = useAuth();
  const { data: profile, isLoading } = useProfile();
  const updateProfileMutation = useUpdateProfile();

  const { register, handleSubmit, reset, formState: { errors } } = useRHForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    if (profile) {
      reset({
        goal: profile.goal || '',
        experience_level: profile.experience_level || '',
        interests: profile.interests || '',
        available_hours_per_day: profile.available_hours_per_day ? String(profile.available_hours_per_day) : '',
      });
    }
  }, [profile, reset]);

  const onSubmit = (data: ProfileForm) => {
    updateProfileMutation.mutate({
      ...data,
      available_hours_per_day: data.available_hours_per_day ? Number(data.available_hours_per_day) : undefined,
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Profile</h1>
        <p className="text-muted-foreground">Manage your account and learning preferences.</p>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Basic info about your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Name</label>
            <p className="text-lg">{user?.name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <p className="text-lg">{user?.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Learning Preferences</CardTitle>
          <CardDescription>Update your goals to get better recommendations.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <Input
              label="Learning Goal"
              placeholder="e.g. Become a Full Stack Developer"
              {...register('goal')}
              error={errors.goal?.message}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Experience Level"
                placeholder="e.g. Beginner, Intermediate"
                {...register('experience_level')}
                error={errors.experience_level?.message}
              />
              <Input
                label="Available Hours / Day"
                type="number"
                placeholder="2"
                {...register('available_hours_per_day')}
                error={errors.available_hours_per_day?.message}
              />
            </div>
            <Input
              label="Interests"
              placeholder="e.g. React, Python, Machine Learning"
              {...register('interests')}
              error={errors.interests?.message}
            />
          </CardContent>
          <CardFooter>
            <Button 
              type="submit" 
              isLoading={updateProfileMutation.isPending}
            >
              Save Changes
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Profile;
