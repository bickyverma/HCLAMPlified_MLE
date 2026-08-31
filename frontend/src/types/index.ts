export interface User {
  id: number;
  name: string;
  email: string;
}

export interface LearnerProfile {
  id: number;
  user_id: number;
  goal?: string;
  experience_level?: string;
  interests?: string;
  completed_courses?: string;
  available_hours_per_day?: number;
  target_timeline?: string;
  learning_style?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface CourseRecommendation {
  id: number;
  title: string;
  description?: string;
  skill: string;
  level: string;
  duration_hours?: number;
  resource_url?: string;
  is_free: boolean;
  score: number;
}

export interface ProjectRecommendation {
  id: number;
  title: string;
  description?: string;
  domain: string;
  difficulty: string;
  required_skills: string;
  estimated_hours?: number;
  score: number;
}

export interface RecommendationResponse {
  goal: string;
  missing_skills: string[];
  courses: CourseRecommendation[];
  projects: ProjectRecommendation[];
}

export interface PersonalizedRecommendationResponse {
  answer: string;
  goal: string;
  missing_skills: string[];
  learning_order: string[];
}

export interface Milestone {
  id: number;
  title: string;
  description?: string;
  skill_name: string;
  order_number: number;
  progress_percentage: number;
  status: string;
}

export interface Roadmap {
  id: number;
  title: string;
  goal: string;
  description?: string;
  status: string;
  milestones: Milestone[];
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
}

export interface AssessmentStartResponse {
  assessment_id: number;
  skill_id: number;
  questions: AssessmentQuestion[];
}

export interface AssessmentResultResponse {
  assessment_id: number;
  skill_id: number;
  score: number;
  total_questions: number;
  proficiency: number;
}
