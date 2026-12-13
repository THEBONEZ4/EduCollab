export type ScreenId =
  | 'landing'
  | 'login'
  | 'dashboard'
  | 'forum'
  | 'skill-sharing'
  | 'find-mentor'
  | 'study-group'
  | 'profile'
  | 'project-collab';

export type MajorType = 'PPLG' | 'TJKT' | 'DKV';

export interface StudentProfile {
  name: string;
  initials: string;
  sidebarClass: string;
  profileClass: string;
  major: MajorType;
  semester: string;
  skills: string[];
  discussionsAnswered: number;
  materialsWritten: number;
  studyGroupsCount: number;
  collabProjectsCount: number;
  portfolio: {
    id: string;
    title: string;
    role: string;
    description: string;
  }[];
}

export interface ForumReply {
  id: string;
  author: string;
  content: string;
}

export interface ForumThread {
  id: string;
  major: MajorType;
  topicTag: string;
  timeAgo: string;
  title: string;
  body: string;
  author: string;
  replies: ForumReply[];
  reported?: boolean;
}

export type SkillCategory = 'Programming' | 'UI/UX & Desain' | 'Jaringan & Server';

export interface SkillArticle {
  id: string;
  category: SkillCategory;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorClass: string;
  content: string[];
}

export interface Mentor {
  id: string;
  initials: string;
  name: string;
  classLabel: string;
  major: MajorType;
  bio: string;
  skills: string[];
  avatarVariant: 'cyan' | 'navy' | 'cobalt' | 'teal';
  requested?: boolean;
}

export interface StudyGroup {
  id: string;
  schedule: string;
  membersCurrent: number;
  membersMax: number;
  title: string;
  topic: string;
  joined: boolean;
}

export interface CollabProject {
  id: string;
  initiator: string;
  title: string;
  description: string;
  neededRoles: string[];
  requested: boolean;
}
