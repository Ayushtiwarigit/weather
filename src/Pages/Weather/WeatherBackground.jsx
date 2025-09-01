import React, { useState, useEffect } from 'react';
import {
  Container, Card, Form, Button, InputGroup, Spinner, Alert,
} from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginUser, signupUser } from '../../redux/Slice/authSlice';
import './WeatherBackground.css';

const Auth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message, isAuthenticated } = useSelector(state => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [drops, setDrops] = useState([]);
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    const rainArray = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setDrops(rainArray);

    const snowArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 5 + 5,
    }));
    setFlakes(snowArray);
  }, []);

  useEffect(() => {
    if (message && !loading) {
      toast.success(message);

      if (isAuthenticated) {
        navigate('/dashboard');
      } else if (!isLogin) {
        setTimeout(() => {
          setIsLogin(true);
        }, 1500);
      }
    }
  }, [message, isAuthenticated, loading, isLogin, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      dispatch(loginUser({ email, password }));
    } else {
      dispatch(signupUser({ email, password, confirmPassword }));
    }
  };

  return (
    <div className="weather-background">
      {/* Sun */}
      <div className="sun" />

      {/* Rain */}
      <div className="rain">
        {drops.map(drop => (
          <div
            key={drop.id}
            className="drop"
            style={{
              left: `${drop.left}%`,
              animationDelay: `${drop.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Snow */}
      <div className="snow">
        {flakes.map(flake => (
          <div
            key={flake.id}
            className="flake"
            style={{
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: `${flake.size * 1.5}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Auth Form */}
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
        <Card className="glass-card p-4">
          <Card.Body>
            <h3 className="text-center mb-4">{isLogin ? 'Login' : 'Signup'}</h3>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <InputGroup.Text
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ cursor: 'pointer' }}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              {!isLogin && (
                <Form.Group className="mb-4">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </Form.Group>
              )}

              <Button variant="primary" type="submit" className="w-100 rounded-pill mb-3" disabled={loading}>
                {loading ? (
                  <Spinner animation="border" size="sm" />
                ) : isLogin ? 'Login' : 'Signup'}
              </Button>

              <div className="text-center">
                <span
                  className="text-primary"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin
                    ? "Don't have an account? Signup"
                    : 'Already have an account? Login'}
                </span>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default Auth;
