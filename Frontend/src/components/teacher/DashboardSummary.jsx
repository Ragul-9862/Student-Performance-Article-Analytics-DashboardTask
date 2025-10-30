import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CategoriesList from './CategoriesList';

const DashboardSummary = ({ data }) => {
  const { articlesCreated, totalStudentsRead } = data;

  return (
    <Row xs={1} sm={2} md={2} lg={4} className="g-4 mb-5 d-flex justify-content-center">
      <Col>
        <Card className="rounded-3xl shadow-md border-0 text-center hover:shadow-lg transition-all">
          <Card.Body>
            <Card.Title className="text-gray-500 text-sm mb-2">
              Articles Created
            </Card.Title>
            <Card.Text className="text-3xl font-bold text-blue-600">
              {articlesCreated}
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col>
        <Card className="rounded-3xl shadow-md border-0 text-center hover:shadow-lg transition-all">
          <Card.Body>
            <Card.Title className="text-gray-500 text-sm mb-2">
              Total Students Read
            </Card.Title>
            <Card.Text className="text-3xl font-bold text-green-600">
              {totalStudentsRead}
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
  
    </Row>
  );
};

export default DashboardSummary;
