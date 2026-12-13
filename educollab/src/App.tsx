import React, { useEffect, useState } from 'react';
import {
  INITIAL_FORUM_THREADS,
  INITIAL_MENTORS,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SKILL_ARTICLES,
  INITIAL_STUDY_GROUPS,
} from './data/mockData';
import {
  CollabProject,
  ForumThread,
  Mentor,
  ScreenId,
  SkillArticle,
  StudentProfile,
  StudyGroup,
} from './types';
import { LandingScreen } from './screens/LandingScreen';
import { LoginScreen } from './screens/LoginScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { ForumScreen } from './screens/ForumScreen';
import { SkillSharingScreen } from './screens/SkillSharingScreen';
import { FindMentorScreen } from './screens/FindMentorScreen';
import { StudyGroupScreen } from './screens/StudyGroupScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ProjectCollabScreen } from './screens/ProjectCollabScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('landing');
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [threads, setThreads] = useState<ForumThread[]>(INITIAL_FORUM_THREADS);
  const [articles, setArticles] = useState<SkillArticle[]>(INITIAL_SKILL_ARTICLES);
  const [mentors, setMentors] = useState<Mentor[]>(INITIAL_MENTORS);
  const [studyGroups, setStudyGroups] = useState<StudyGroup[]>(INITIAL_STUDY_GROUPS);
  const [projects, setProjects] = useState<CollabProject[]>(INITIAL_PROJECTS);

  const navigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const titles: Record<ScreenId, string> = {
      landing: 'EduCollab — Learn Together. Create Together.',
      login: 'Masuk — EduCollab',
      dashboard: 'Dashboard Siswa — EduCollab',
      forum: 'Forum Diskusi — EduCollab',
      'skill-sharing': 'Skill Sharing — EduCollab',
      'find-mentor': 'Find a Mentor — EduCollab',
      'study-group': 'Study Group — EduCollab',
      profile: 'Profil Siswa — EduCollab',
      'project-collab': 'Project Collaboration — EduCollab',
    };
    document.title = titles[currentScreen];
  }, [currentScreen]);

  const handleUpdateProfile = (updates?: Partial<StudentProfile>) => {
    if (!updates) return;
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const handleAddThread = (
    thread: Omit<ForumThread, 'id' | 'timeAgo' | 'replies'>
  ) => {
    setThreads((prev) => [
      {
        ...thread,
        id: `forum-${Date.now()}`,
        timeAgo: 'Baru saja',
        replies: [],
      },
      ...prev,
    ]);
  };

  const handleAddReply = (threadId: string, content: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: [
                ...t.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: `${profile.name} (${profile.profileClass})`,
                  content,
                },
              ],
            }
          : t
      )
    );
    setProfile((prev) => ({
      ...prev,
      discussionsAnswered: prev.discussionsAnswered + 1,
    }));
  };

  const handleToggleReport = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId ? { ...t, reported: !t.reported } : t
      )
    );
  };

  const handleAddArticle = (article: Omit<SkillArticle, 'id'>) => {
    setArticles((prev) => [
      {
        ...article,
        id: `skill-${Date.now()}`,
      },
      ...prev,
    ]);
    setProfile((prev) => ({
      ...prev,
      materialsWritten: prev.materialsWritten + 1,
    }));
  };

  const handleToggleMentorRequest = (mentorId: string) => {
    setMentors((prev) =>
      prev.map((m) =>
        m.id === mentorId ? { ...m, requested: !m.requested } : m
      )
    );
  };

  const handleToggleStudyGroupJoin = (groupId: string) => {
    setStudyGroups((prev) =>
      prev.map((g) => {
        if (g.id !== groupId) return g;
        const nextJoined = !g.joined;
        return {
          ...g,
          joined: nextJoined,
          membersCurrent: nextJoined
            ? Math.min(g.membersMax, g.membersCurrent + 1)
            : Math.max(0, g.membersCurrent - 1),
        };
      })
    );
  };

  const handleAddGroup = (group: Omit<StudyGroup, 'id' | 'joined'>) => {
    setStudyGroups((prev) => [
      {
        ...group,
        id: `sg-${Date.now()}`,
        joined: true,
      },
      ...prev,
    ]);
  };

  const handleToggleProjectRequest = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, requested: !p.requested } : p
      )
    );
  };

  const handleAddProject = (
    project: Omit<CollabProject, 'id' | 'requested'>
  ) => {
    setProjects((prev) => [
      {
        ...project,
        id: `proj-${Date.now()}`,
        requested: false,
      },
      ...prev,
    ]);
    setProfile((prev) => ({
      ...prev,
      collabProjectsCount: prev.collabProjectsCount + 1,
    }));
  };

  switch (currentScreen) {
    case 'landing':
      return <LandingScreen onNavigate={navigate} />;
    case 'login':
      return (
        <LoginScreen
          onNavigate={navigate}
          onLoginSuccess={handleUpdateProfile}
        />
      );
    case 'dashboard':
      return (
        <DashboardScreen
          onNavigate={navigate}
          profile={profile}
          mentors={mentors}
          onToggleMentorRequest={handleToggleMentorRequest}
          studyGroups={studyGroups}
          onToggleStudyGroupJoin={handleToggleStudyGroupJoin}
          projects={projects}
          onToggleProjectRequest={handleToggleProjectRequest}
          threads={threads}
        />
      );
    case 'forum':
      return (
        <ForumScreen
          onNavigate={navigate}
          profile={profile}
          threads={threads}
          onAddThread={handleAddThread}
          onAddReply={handleAddReply}
          onToggleReport={handleToggleReport}
        />
      );
    case 'skill-sharing':
      return (
        <SkillSharingScreen
          onNavigate={navigate}
          profile={profile}
          articles={articles}
          onAddArticle={handleAddArticle}
        />
      );
    case 'find-mentor':
      return (
        <FindMentorScreen
          onNavigate={navigate}
          profile={profile}
          mentors={mentors}
          onToggleMentorRequest={handleToggleMentorRequest}
        />
      );
    case 'study-group':
      return (
        <StudyGroupScreen
          onNavigate={navigate}
          profile={profile}
          groups={studyGroups}
          onToggleJoin={handleToggleStudyGroupJoin}
          onAddGroup={handleAddGroup}
        />
      );
    case 'profile':
      return (
        <ProfileScreen
          onNavigate={navigate}
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
        />
      );
    case 'project-collab':
      return (
        <ProjectCollabScreen
          onNavigate={navigate}
          profile={profile}
          projects={projects}
          onToggleRequest={handleToggleProjectRequest}
          onAddProject={handleAddProject}
        />
      );
  }
}
