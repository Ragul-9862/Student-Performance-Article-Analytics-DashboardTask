import { Outlet } from 'react-router-dom';

// project-imports
import Breadcrumbs from 'components/Breadcrumbs';
import Drawer from './Drawer';
import Footer from './Footer';
import Header from './Header';
import ApexCharts from '../../views/charts/ApexChart';
import TeacherDashboard from '../../components/TeacherDashboard';

// ==============================|| MAIN LAYOUT ||============================== //

export default function MainLayout() {
  return (
    <div>
      <Drawer />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          <Breadcrumbs />
          <br />
          <TeacherDashboard/>
        </div>
      </div>
      <Footer />
    </div>
  );
}
