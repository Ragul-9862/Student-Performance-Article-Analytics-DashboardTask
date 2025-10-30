// src/components/student/StudentArticlesList.jsx
import React, { useEffect, useState } from "react";
import { listArticles, getCategoriesList } from "../../api/apiService";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { Link } from "react-router-dom";

const StudentArticlesList = () => {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [pageLimit] = useState(20);

  const fetch = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category) params.category = category;
      if (q) params.q = q;
      params.limit = pageLimit;
      const res = await listArticles(params);
      setArticles(res.data || []);
    } catch (err) {
      console.error("Error fetching articles", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await getCategoriesList();
      setCategories(res.data || []);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]); // refetch on category change

  const handleSearch = (e) => {
    e.preventDefault();
    fetch();
  };

  return (
    <Container className="py-4">
      <h3 className="mb-4">Articles</h3>

      <Form onSubmit={handleSearch} className="mb-3">
        <Row className="g-2">
          <Col xs={12} md={6}>
            <Form.Control
              placeholder="Search by title or keyword"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </Col>
          <Col xs={12} md={3}>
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
              <Button type="submit">Search</Button>
              <Button variant="secondary" onClick={() => { setQ(""); setCategory(""); fetch(); }}>
                Reset
              </Button>
            </div>
          </Col>
        </Row>
      </Form>

      {loading ? (
        <div className="d-flex justify-content-center align-items-center py-5">
          <Spinner animation="border" />
        </div>
      ) : articles.length === 0 ? (
        <p>No articles found.</p>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-3">
          {articles.map((a) => (
            <Col key={a._id}>
              <Card className="h-100">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="mb-2">{a.title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{a.category}</Card.Subtitle>
                  <Card.Text className="text-truncate" style={{ maxHeight: "4.5rem" }}>
                    {a.excerpt || a.summary || (a.description || "").slice(0, 150)}
                  </Card.Text>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <small className="text-muted">{new Date(a.createdAt).toLocaleDateString()}</small>
                    <Link to={`/student/articles/${a._id}`} className="btn btn-primary btn-sm">
                      Open
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default StudentArticlesList;
