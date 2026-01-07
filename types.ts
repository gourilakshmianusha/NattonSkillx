
export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  instructor: string;
  price?: string; // Made optional to support removal from UI
  modules: string[];
  skills: string[];
  image: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface User {
  username: string;
  password?: string;
  isAdmin: boolean;
}
