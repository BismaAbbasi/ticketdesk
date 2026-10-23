import { Navigate } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";
import { useAuthStore } from "../store/authstore";

export default function LoginPage() {
  const token = useAuthStore((state) => state.token);

  if (token) return <Navigate to="/tickets" replace />;

  return (
 <div className="login-wrapper">
  <div className="login-card">
        <h1>TicketDesk</h1>
 <p className="muted">Sign in to continue</p>
        <LoginForm />
        <div className="demo-box">
 <strong>Demo accounts</strong> (password: 123456)
         <div>user@test.com</div>
     <div>agent@test.com</div>
          <div>admin@test.com</div>
          <div>bisma@test.com</div>
        </div>
      </div>
    </div>
  );
}