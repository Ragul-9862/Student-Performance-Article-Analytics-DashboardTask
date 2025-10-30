// src/components/student/ArticleView.jsx
import React, { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  getArticle,
  track,
  createHighlight,
  getHighlightsForArticle,
  STORAGE_URL,
} from "../../api/apiService";
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useParams } from "react-router-dom";

const ArticleView = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [highlights, setHighlights] = useState([]);

  const timerRef = useRef(null);
  const unsentRef = useRef(0);
  const viewSentKey = `viewed_article_${id}`;

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const res = await getArticle(id);
      setArticle(res.data);
    } catch (err) {
      console.error("Error fetching article", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchHighlights = async () => {
    try {
      const res = await getHighlightsForArticle(id);
      setHighlights(res.data || []);
    } catch (err) {
      console.error("Error fetching highlights", err);
    }
  };

  useEffect(() => {
    fetchArticle();
    fetchHighlights();
    startTimer();

    const alreadyViewed = sessionStorage.getItem(viewSentKey);
    if (!alreadyViewed) {
      track({ articleId: id, duration: 0, progress: 0, incrementView: true }).catch((e) =>
        console.warn("increment view failed", e)
      );
      sessionStorage.setItem(viewSentKey, "1");
    }

    const interval = setInterval(() => {
      flushDurationPartial();
    }, 15000);

    return () => {
      clearInterval(interval);
      stopTimer();
      flushDurationPartial(true);
    };
  }, [id]);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
      unsentRef.current += 1;
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const flushDurationPartial = async (final = false) => {
    const toSend = unsentRef.current;
    if (toSend <= 0) return;
    unsentRef.current = 0;
    setIsSending(true);
    try {
      await track({ articleId: id, duration: toSend, progress: 0, incrementView: false });
    } catch (err) {
      console.warn("Failed to send duration", err);
      unsentRef.current += toSend;
    } finally {
      setIsSending(false);
    }
  };

  // Highlight using SweetAlert2
  const handleHighlight = async () => {
    const selection = window.getSelection();
    const text = selection ? selection.toString().trim() : "";
    if (!text) {
      Swal.fire({
        icon: "warning",
        title: "No text selected",
        text: "Please select some text in the article to highlight first.",
      });
      return;
    }

    const { value: note } = await Swal.fire({
      title: "Add Note",
      input: "text",
      inputPlaceholder: "Add a short note (optional)",
      showCancelButton: true,
      confirmButtonText: "Save Highlight",
      confirmButtonColor: "#0d6efd",
    });

    if (note === undefined) return; // user canceled

    try {
      const payload = { articleId: id, text, note };
      const res = await createHighlight(payload);
      setHighlights((h) => [res.data, ...h]);
      selection.removeAllRanges();

      Swal.fire({
        icon: "success",
        title: "Highlight Saved!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      console.error("Failed to save highlight", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Unable to save highlight.",
      });
    }
  };

  if (loading || !article)
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-50">
        <Spinner animation="border" />
      </div>
    );

  const imageSrc = article.image
    ? `${STORAGE_URL}/${article.image}`
    : article.contentBlocks?.find((b) => b.type === "image")?.data?.url
    ? `${STORAGE_URL}/${article.contentBlocks.find((b) => b.type === "image").data.url}`
    : null;

  return (
    <Container className="py-4">
      <Card className="mb-3">
        {imageSrc && (
          <div style={{ height: 300, overflow: "hidden" }}>
            <img
              src={imageSrc}
              alt={article.title}
              className="w-100"
              style={{ objectFit: "cover", height: "100%" }}
            />
          </div>
        )}
        <Card.Body>
          <h2>{article.title}</h2>
          <div className="text-muted mb-2">
            {article.category} • {new Date(article.createdAt).toLocaleDateString()}
          </div>
          {article.description && (
            <p className="text-secondary">{article.description}</p>
          )}

    

          <div className="mt-3 d-flex gap-2 align-items-center">
            <Button variant="outline-primary" size="sm" onClick={handleHighlight}>
              Highlight selected text
            </Button>
            <small className="text-muted">
              Time spent on this article:{" "}
              <strong>
                {Math.floor(seconds / 60)}m {seconds % 60}s
              </strong>
            </small>
            {isSending && <small className="text-muted ms-2">Saving...</small>}
          </div>
        </Card.Body>
      </Card>

   
    </Container>
  );
};

export default ArticleView;
