// src/pages/LoginPage.jsx
import AuthLoginForm from '../../../sections/auth/AuthLogin';
import { AuthProvider } from '../../../context/AuthContext'; 
export default function LoginPage() {
  return (
    <AuthProvider>
      <div className="auth-main">
        <div className="auth-wrapper v1">
          <div className="auth-form">
            <div className="position-relative">
              <div className="auth-bg">
                <span className="r"></span>
                <span className="r s"></span>
                <span className="r s"></span>
                <span className="r"></span>
              </div>
              <AuthLoginForm link="/register" />
            </div>
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}
