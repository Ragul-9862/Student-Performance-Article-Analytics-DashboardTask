import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';
import axios from 'axios';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import ArticleList from './ArticleList';

// Register Chart.js components
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

//  Axios setup
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Dashboard Header Component
const DashboardHeader = ({ title }) => (
  <div className="bg-white shadow-sm py-3 px-4 rounded-3 mb-4 d-flex flex-column flex-md-row justify-content-between align-items-center">
    <h2 className="fs-4 fw-bold text-dark mb-2 mb-md-0">{title}</h2>
    <Button
      variant="danger"
      size="sm"
      onClick={() => {
        localStorage.removeItem('token');
        window.location.replace('/');
        window.history.pushState(null, '', window.location.href);
        window.addEventListener('popstate', function () {
          window.history.pushState(null, '', window.location.href);
        });
      }}
    >
      Logout
    </Button>
  </div>
);

const StudentDashboard = () => {
  const [summary, setSummary] = useState({
    totalArticles: 0,
    totalTime: 0,
    categories: {}
  });
  const [highlights, setHighlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  //  Fetch overall data
  const fetchData = async () => {
    await Promise.all([fetchProgress(), fetchHighlights()]);
    setLoading(false);
  };

  // Fetch student progress analytics
 const fetchProgress = async () => {
  try {
    const res = await API.get('/analytics/student-progress');
    const articles = res.data || [];

    let totalArticles = articles.length;
    let totalTime = 0;
    const categoryData = {};

    articles.forEach((a) => {
      const title = a.title || 'Untitled Article';
      const duration = Number(a.duration) || 0;
      totalTime += duration;
      categoryData[title] = (categoryData[title] || 0) + duration;
    });

    setSummary({ totalArticles, totalTime, categories: categoryData });
  } catch (err) {
    console.error('❌ Error fetching progress:', err);
  }
};


  //  Fetch highlights
  const fetchHighlights = async () => {
    try {
      const res = await API.get('/student/highlights');
      setHighlights(res.data || []);
    } catch (err) {
      console.error('❌ Error fetching highlights:', err);
    }
  };

  //  Chart data
 const chartData = {
  labels: Object.keys(summary.categories),
  datasets: [
    {
      label: 'Reading Time (mins)',
      data: Object.values(summary.categories).map(
        (sec) => (sec / 60).toFixed(2)
      ),
      backgroundColor: '#0d6efd',
      borderRadius: 6
    }
  ]
};


  //  Chart options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'top' },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y} mins`
        }
      }
    },
    scales: {
      x: {
        ticks: { color: '#333', font: { size: 12 } }
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#333', font: { size: 12 } },
        title: {
          display: true,
          text: 'Reading Time (minutes)',
          color: '#555'
        }
      }
    }
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner animation="border" variant="primary" />
        <span className="ms-2 text-secondary">Loading Dashboard...</span>
      </div>
    );

  return (
    <Container className="py-4 min-vh-100">
      <DashboardHeader title="Student Dashboard" />

      {/* ✅ Summary Cards */}
      <Row className="g-4 mb-5">
        <Col xs={12} sm={6} lg={4}>
          <Card className="text-center shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-secondary small">
                Total Articles Read
              </Card.Title>
              <h3 className="fw-bold text-primary mb-0">
                {summary.totalArticles}
              </h3>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={4}>
          <Card className="text-center shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-secondary small">
                Total Reading Time (mins)
              </Card.Title>
              <h3 className="fw-bold text-success mb-0">
                {(summary.totalTime / 60).toFixed(1)}
              </h3>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={4}>
          <Card className="text-center shadow-sm border-0">
            <Card.Body>
              <Card.Title className="text-secondary small">
                Articles Engaged
              </Card.Title>
              <h3 className="fw-bold text-warning mb-0">
                {Object.keys(summary.categories).length}
              </h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* ✅ Bar Chart */}
      <Card className="shadow-sm border-0 mb-5">
        <Card.Body>
          <Card.Title className="fw-semibold text-dark mb-3">
            Reading Time per Article
          </Card.Title>
          {Object.keys(summary.categories).length ? (
            <div className="d-flex justify-content-center">
              <div style={{ width: '100%', maxWidth: '800px' }}>
                <Bar data={chartData} options={chartOptions} />
              </div>
            </div>
          ) : (
            <p className="text-center text-secondary py-3">
              No reading data available.
            </p>
          )}
        </Card.Body>
      </Card>

      {/* ✅ Highlights Section */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <Card.Title className="fw-semibold text-dark mb-3">
            Your Highlights
          </Card.Title>
          {highlights.length ? (
            <div className="table-responsive">
              <Table hover bordered className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Article</th>
                    <th>Category</th>
                    <th>Highlight</th>
                    <th>Note</th>
                  </tr>
                </thead>
                <tbody>
                  {highlights.map((h) => (
                    <tr key={h._id}>
                      <td>{h.articleId?.title || 'N/A'}</td>
                      <td>{h.articleId?.category || '—'}</td>
                      <td
                        className="fst-italic text-muted text-truncate"
                        style={{ maxWidth: '200px' }}
                      >
                        “{h.text}”
                      </td>
                      <td>{h.note || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          ) : (
            <p className="text-center text-secondary py-3">
              No highlights added yet.
            </p>
          )}
        </Card.Body>
      </Card>

      {/* ✅ Articles Section */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Body>
          <ArticleList />
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StudentDashboard;
