import { useEffect, useState } from 'react';
import {
  getTeacherDashboard,
  getViewsPerArticle,
  getStudentProgress,
  listArticles,
  getMostViewedCategories // ✅ new
} from '../../api/apiService';
import Spinner from 'react-bootstrap/Spinner';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import DashboardHeader from '../layout/DashboardHeader';
import DashboardSummary from './DashboardSummary';
import ArticlesBarChart from './charts/ArticlesBarChart';
import CategoriesPieChart from './charts/CategoriesPieChart';
import ViewsPerArticleTable from './ViewsPerArticleTable';
import StudentProgressChart from './charts/StudentProgressChart';
import StudentProgressTable from './StudentProgressTable';
import ArticlesList from './ArticlesList';
import CreateArticleModal from './CreateArticleModal';
import CategoriesList from './CategoriesList';
import StudentProgressDashboard from './StudentProgressDashboard';

const TeacherDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [viewsData, setViewsData] = useState([]);
  const [studentProgress, setStudentProgress] = useState([]);
  const [articles, setArticles] = useState([]);
  const [categoriesData, setCategoriesData] = useState([]); // ✅ new
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const fetchAll = async () => {
    try {
      const [dashRes, viewsRes, progressRes, articlesRes, categoriesRes] = await Promise.all([
        getTeacherDashboard(),
        getViewsPerArticle(),
        getStudentProgress(),
        listArticles({ limit: 50 }),
        getMostViewedCategories() // ✅ fetch categories
      ]);

      setDashboardData(dashRes.data);
      setViewsData(viewsRes.data);
      setStudentProgress(progressRes.data);
      setArticles(articlesRes.data);
      setCategoriesData(categoriesRes.data); // ✅ set chart data
    } catch (err) {
      console.error('Error fetching dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Spinner animation="border" variant="primary" />
        <span className="ms-2 text-gray-600">Loading Dashboard...</span>
      </div>
    );

  return (
    <>
      <DashboardHeader title="Teacher Dashboard" />
      <Container className="py-4 bg-gray-50 min-h-screen">
        <DashboardSummary data={dashboardData} />

        <Row xs={1} lg={2} className="g-4 mb-5">
          <Col>
            <div className="p-4 bg-white rounded-3xl shadow-md h-full">
              <h3 className="text-gray-700 text-lg font-semibold mb-3">Articles Views</h3>
              <ArticlesBarChart data={dashboardData.articlesViews} />
            </div>
          </Col>

          <Col>
            <div className="p-4 bg-white rounded-3xl shadow-md h-full">
              <h3 className="text-gray-700 text-lg font-semibold mb-3 text-center">Most Viewed Categories</h3>
              {categoriesData.length > 0 ? (
                <CategoriesPieChart data={categoriesData} />
              ) : (
                <p className="text-center text-gray-500">Loading chart...</p>
              )}
            </div>
          </Col>
        </Row>

        <Row xs={1} lg={2} className="g-4 mb-5">
          <Col className="d-flex flex-column">
            {/* Views per article table */}
            <div className="bg-white p-4 rounded-3xl shadow-md mb-5">
              <h4 className="mb-3">Total Views Per Article</h4>
              <ViewsPerArticleTable data={viewsData} />
            </div>

           
          </Col>
          <Col className="d-flex flex-column">
          <div className="p-4 bg-white rounded-3xl shadow-md h-full">
              <h3 className="text-gray-700 text-lg font-semibold mb-3 text-center">Categories List</h3>
              <CategoriesList />
            </div>

           
          </Col>
        </Row>
        <Row xs={1} lg={12} className="g-4 mb-5">
          <Col>
            {/* Student progress */}
            <div className="bg-white p-4 rounded-3xl shadow-md mb-5">
              <h4 className="mb-3"></h4>

              <StudentProgressTable data={studentProgress} />
            </div>
          </Col>
        </Row>

        {/* Articles list + CRUD */}
        <div className="bg-white p-2 rounded-3xl shadow-md">
          <h3 className="mb-3">Your Articles</h3>
          <ArticlesList articles={articles} onRefresh={fetchAll} />
        </div>

        <CreateArticleModal show={showCreateModal} onHide={() => setShowCreateModal(false)} onSaved={fetchAll} />

        {/* Progress bar */}
        <StudentProgressDashboard />
      </Container>
    </>
  );
};

export default TeacherDashboard;
