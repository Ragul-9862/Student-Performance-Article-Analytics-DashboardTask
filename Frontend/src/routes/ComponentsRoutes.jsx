// src/routes/ComponentsRoutes.jsx
import TeacherDashboard from '../components/teacher/TeacherDashboard';
import StudentDashboard from '../components/student/StudentDashboard';
import StudentArticlesList from '../components/student/StudentArticlesList';
import ArticleView from '../components/student/ArticleView';

// ==============================|| COMPONENT ROUTING ||============================== //

const ComponentsRoutes = {
  path: '/',
  children: [
    // ✅ Teacher Routes
    {
      path: 'teacher-dashboard',
      element: <TeacherDashboard />,
    },

    // ✅ Student Routes
    {
      path: 'student-dashboard',
      element: <StudentDashboard />,
    },
    {
      path: 'student-dashboard/articles',
      element: <StudentArticlesList />,
    },
    {
      path: 'student-dashboard/articles/:id',
      element: <ArticleView />,
    },
  ],
};

export default ComponentsRoutes;
