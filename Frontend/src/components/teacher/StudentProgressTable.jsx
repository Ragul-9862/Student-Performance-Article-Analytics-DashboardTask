import Table from 'react-bootstrap/Table';

const StudentProgressTable = ({ data }) => {
  if (!data || data.length === 0)
    return (
      <p className="text-gray-500 text-center py-4">
        No student progress data available.
      </p>
    );

  return (
    <div className="mt-4 overflow-x-auto">
      <Table striped bordered hover responsive>
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Average Progress (%)</th>
            <th>Total Views</th>
            <th>Total Reading Time (mins)</th>
          </tr>
        </thead>
        <tbody>
          {data.map((s, idx) => (
            <tr key={s._id || idx}>
              <td>{idx + 1}</td>
              <td className="fw-medium">{s.studentName || "Unknown"}</td>
              <td>{Number(s.avgProgress || 0).toFixed(1)}%</td>
              <td>{s.totalViews || 0}</td>
              <td>{(Number(s.totalDuration || 0) / 60).toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default StudentProgressTable;
