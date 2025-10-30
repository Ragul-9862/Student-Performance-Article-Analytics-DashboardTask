// src/components/analytics/StudentProgressDashboard.jsx
import { useEffect, useState } from "react";
import { getStudentProgress } from "../../api/apiService";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import Spinner from "react-bootstrap/Spinner";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// ✅ Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

const StudentProgressDashboard = () => {
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProgress = async () => {
    try {
      const res = await getStudentProgress();

      console.log("📊 Raw API Response (Student Progress):", res.data); // 👈 Log full API response

      setProgressData(res.data || []);
    } catch (err) {
      console.error("❌ Error fetching student progress:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <Spinner animation="border" variant="primary" />
        <span className="ms-2 text-gray-600">Loading Student Progress...</span>
      </div>
    );

  // ✅ Transform data for charts
  const studentNames = progressData.map((s) => s.studentName || "Unknown");

  const averageProgress = progressData.map((s) => Number(s.avgProgress || 0));
  const totalViews = progressData.map((s) => Number(s.totalViews || 0));
const totalDuration = progressData.map((s) => {
  const duration = Number(s.totalDuration || 0);
  return (duration / 60).toFixed(1); // convert seconds → minutes
});


  console.log("✅ Processed Chart Data:");
  console.log("Student Names:", studentNames);
  console.log("Average Progress (%):", averageProgress);
  console.log("Total Views:", totalViews);
  console.log("Total Duration (mins):", totalDuration);

  // 🎨 Color palette
  const COLORS = [
    "#6366F1",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#3B82F6",
    "#8B5CF6",
  ];

  const barData = {
    labels: studentNames,
    datasets: [
      {
        label: "Average Progress (%)",
        data: averageProgress,
        backgroundColor: COLORS,
        borderRadius: 8,
      },
    ],
  };

  const durationData = {
    labels: studentNames,
    datasets: [
      {
        label: "Total Reading Time (mins)",
        data: totalDuration,
        backgroundColor: COLORS,
        borderRadius: 8,
      },
    ],
  };

  const viewsData = {
    labels: studentNames,
    datasets: [
      {
        label: "Total Article Views",
        data: totalViews,
        backgroundColor: COLORS,
        borderRadius: 8,
      },
    ],
  };

  return (
    <Container className="py-5 bg-gray-50 min-h-screen">
      <h3 className="text-2xl font-bold mb-5 text-center text-gray-800">
        Student-Wise Article Reading Progress
      </h3>

      <Row xs={1} md={2} lg={2} className="g-4">
        {/* Average Reading Progress */}
     

        {/* Total Reading Time */}
        <Col>
          <div className="bg-white p-4 rounded-3xl shadow-md h-full flex flex-col">
            <h4 className="text-gray-700 text-lg font-semibold mb-3 text-center">
              Total Reading Time (Minutes)
            </h4>
            <Bar
              data={durationData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    beginAtZero: true,
                    title: { display: true, text: "Minutes" },
                  },
                },
              }}
            />
          </div>
        </Col>

        {/* Total Views */}
        <Col>
          <div className="bg-white p-4 rounded-3xl shadow-md h-full flex flex-col">
            <h4 className="text-gray-700 text-lg font-semibold mb-3 text-center">
              Total Article Views
            </h4>
            <Bar
              data={viewsData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    beginAtZero: true,
                    title: { display: true, text: "Views" },
                  },
                },
              }}
            />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentProgressDashboard;
