function Login() {
  const isLoggedIn = true;

  if (isLoggedIn) {
    return <h1 className="welcome-message">Welcome User!</h1>;
  } else {
    return <h1 className="login-message">Please Login!</h1>;
  }
}

export default Login;
