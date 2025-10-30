const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const analyticsController = require("../controllers/analyticsController");

// ================= ANALYTICS ROUTES =================

// Student Progress (used in charts & tables)
router.get("/student-progress", auth, analyticsController.studentWiseProgress);

// Total Views Per Article
router.get("/views-per-article", auth, analyticsController.totalViewsPerArticle);

// Most Viewed Categories
router.get("/categories", auth, analyticsController.mostViewedCategories);

// Teacher Dashboard
router.get("/teacher-dashboard", auth, analyticsController.dashboardForTeacher);

module.exports = router;
