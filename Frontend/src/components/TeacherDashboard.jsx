// src/components/TeacherDashboard.jsx
import { useEffect, useState } from 'react';
import { getTeacherDashboard } from '../api/apiService';
import ApexCharts from './../views/charts/ApexChart';
import CategoriesPieChart from './charts/CategoriesPieChart';
import Spinner from 'react-bootstrap/Spinner';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';

const TeacherDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await getTeacherDashboard();
        setDashboardData(data);
      } catch (err) {
        console.error('Error fetching dashboard:', err);
        setError('Unauthorized or failed to load data. Please log in again.');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Spinner animation="border" variant="primary" />
        <span className="ms-2 text-gray-600">Loading Dashboard...</span>
      </div>
    );

  if (error) return <div className="flex justify-center items-center min-h-screen text-red-600 text-lg font-semibold">{error}</div>;

  if (!dashboardData) return null;

  const { articlesCreated = 0, totalStudentsRead = 0, topCategories = [], articlesViews = [] } = dashboardData;

  return (
    <>
      <Container className="py-4 bg-gray-50 min-h-screen">
        {/* Summary Cards */}
        <Row xs={1} sm={2} md={2} lg={4} className="g-4 mb-5 d-flex justify-content-center">
          <Col>
            <Card className="rounded-3xl shadow-md border-0 text-center hover:shadow-lg transition-all">
              <Card.Body>
                <Card.Title className="text-gray-500 text-sm mb-2">Articles Created</Card.Title>
                <Card.Text className="text-3xl font-bold text-blue-600">{articlesCreated}</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="rounded-3xl shadow-md border-0 text-center hover:shadow-lg transition-all">
              <Card.Body>
                <Card.Title className="text-gray-500 text-sm mb-2">Total Students Read</Card.Title>
                <Card.Text className="text-3xl font-bold text-green-600">{totalStudentsRead}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Charts Section */}
        <Row xs={1} lg={2} className="g-4">
          <Col>
            <div className="p-4 bg-white rounded-3xl shadow-md h-full">
              <h3 className="text-gray-700 text-lg font-semibold mb-3">Articles Views</h3>
              <ApexCharts data={articlesViews} />
            </div>
          </Col>

          <Col>
            <div className="p-4 bg-white rounded-3xl shadow-md h-full">
              <h3 className="text-gray-700 text-lg font-semibold mb-3">Top Categories</h3>
              <CategoriesPieChart data={topCategories} />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TeacherDashboard;
