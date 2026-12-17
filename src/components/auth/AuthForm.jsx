import LoginForm from './LoginForm.jsx'
import SignupForm from './SignupForm.jsx'
import './AuthForm.css'

function AuthForm() {
  return (
    <div className="auth-form">
      <LoginForm />
      <SignupForm />
    </div>
  )
}

export default AuthForm
