import { createBrowserRouter } from 'react-router';
import Root from './layouts/Root';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CategoriesPage from './pages/CategoriesPage';
import CategoryDetailPage from './pages/CategoryDetailPage';
import ContestantsPage from './pages/ContestantsPage';
import ContestantProfilePage from './pages/ContestantProfilePage';
import SubmitTalentPage from './pages/SubmitTalentPage';
import VotingPage from './pages/VotingPage';
import JudgesPage from './pages/JudgesPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import NewsPage from './pages/NewsPage';
import ArticlePage from './pages/ArticlePage';
import SponsorsPage from './pages/SponsorsPage';
import ContactPage from './pages/ContactPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import JudgingDashboard from './pages/admin/JudgingDashboard';
import NotFoundPage from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
      { path: 'categories', Component: CategoriesPage },
      { path: 'categories/:categoryId', Component: CategoryDetailPage },
      { path: 'contestants', Component: ContestantsPage },
      { path: 'contestants/:contestantId', Component: ContestantProfilePage },
      { path: 'submit', Component: SubmitTalentPage },
      { path: 'vote', Component: VotingPage },
      { path: 'judges', Component: JudgesPage },
      { path: 'events', Component: EventsPage },
      { path: 'events/:eventId', Component: EventDetailPage },
      { path: 'news', Component: NewsPage },
      { path: 'news/:articleId', Component: ArticlePage },
      { path: 'sponsors', Component: SponsorsPage },
      { path: 'contact', Component: ContactPage },
      { path: 'leaderboard', Component: LeaderboardPage },
      { path: 'admin', Component: AdminDashboard },
      { path: 'admin/judging', Component: JudgingDashboard },
      { path: '*', Component: NotFoundPage }
    ]
  }
]);
