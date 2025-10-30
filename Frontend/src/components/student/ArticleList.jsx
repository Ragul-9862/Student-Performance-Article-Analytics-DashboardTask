import { useEffect, useState } from "react";
import { listArticles, STORAGE_URL } from "../../api/apiService";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Spinner from "react-bootstrap/Spinner";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

// 🔹 Article Card Component
const ArticleCard = ({ article }) => {
  // Prefer main image field, fallback to first image in contentBlocks
  const imageSrc = article.image
    ? `${STORAGE_URL}/${article.image}`
    : article.contentBlocks?.find((b) => b.type === "image")?.data?.url
    ? `${STORAGE_URL}/${article.contentBlocks.find((b) => b.type === "image").data.url}`
    : null;

  // Use description or first text block as preview
  const description =
    article.description ||
    article.contentBlocks?.find((b) => b.type === "text")?.data?.slice(0, 100) ||
    "No description available.";

  return (
    <Card className="h-100 shadow-sm">
      {imageSrc && (
        <div style={{ height: 200, overflow: "hidden" }}>
          <img
            src={imageSrc}
            alt={article.title}
            className="w-100"
            style={{ objectFit: "cover", height: "100%" }}
          />
        </div>
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-2" style={{ fontSize: 18 }}>
          {article.title}
        </Card.Title>
        <Card.Text className="text-muted mb-2" style={{ fontSize: 14 }}>
          {article.category}
        </Card.Text>
        <Card.Text style={{ fontSize: 14, flexGrow: 1 }}>
          {description.length > 100 ? description.slice(0, 100) + "..." : description}
        </Card.Text>
        <div className="mt-auto">
          <Link
            to={`/student-dashboard/articles/${article._id}`}
            className="btn btn-primary btn-sm"
          >
            Read More
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

// 🔹 Article List Component
const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  const fetch = async () => {
    try {
      setLoading(true);
      const params = {};
      if (q) params.q = q;
      if (category) params.category = category;
      const res = await listArticles(params);
      setArticles(res.data);

      // derive categories locally
      const cats = Array.from(new Set(res.data.map((a) => a.category).filter(Boolean)));
      setCategories(cats);
    } catch (err) {
      console.error("Failed to fetch articles", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    await fetch();
  };

  return (
    <div className="p-4">
      {/* 🔸 Search and Filter Section */}
      <Form className="mb-4" onSubmit={handleSearch}>
        <Card.Title className="fw-semibold text-dark mb-3">Your Article</Card.Title>
        <Row className="g-2">
          <Col xs={12} md={5}>
            <Form.Control
              placeholder="Search by title..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </Col>
          <Col xs={12} md={4}>
            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col xs={12} md={3}>
            <div className="d-flex gap-2">
              <Button type="submit" variant="primary">
                Search
              </Button>
              <Button
                variant="outline-secondary"
                onClick={() => {
                  setQ("");
                  setCategory("");
                  fetch();
                }}
              >
                Reset
              </Button>
            </div>
          </Col>
        </Row>
      </Form>

      {/* 🔸 Article Grid */}
      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <Spinner animation="border" />
        </div>
      ) : articles.length > 0 ? (
        <Row xs={1} sm={2} md={3} lg={3} className="g-4">
          {articles.map((a) => (
            <Col key={a._id}>
              <ArticleCard article={a} />
            </Col>
          ))}
        </Row>
      ) : (
        <p className="text-center text-muted">No articles found.</p>
      )}
    </div>
  );
};

export default ArticleList;
