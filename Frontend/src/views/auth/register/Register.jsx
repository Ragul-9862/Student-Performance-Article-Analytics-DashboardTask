// src/pages/RegisterPage.jsx
import AuthRegisterForm from '../../../sections/auth/AuthRegister';
import { AuthProvider } from '../../../context/AuthContext'; 

export default function RegisterPage() {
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
              <AuthRegisterForm link="/" />
            </div>
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}
