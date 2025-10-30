// src/components/Auth/AuthRegisterForm.jsx
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// react-bootstrap
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import Stack from 'react-bootstrap/Stack';

// third-party
import { useForm } from 'react-hook-form';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// project-imports
import MainCard from 'components/MainCard';
import {
  confirmPasswordSchema,
  emailSchema,
  firstNameSchema,
  lastNameSchema,
  passwordSchema
} from 'utils/validationSchema';
import { useAuth } from '../../context/AuthContext';

// ==============================|| AUTH REGISTER FORM ||============================== //

export default function AuthRegisterForm({ className, link }) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [role, setRole] = useState('student');

  const { register: authRegister } = useAuth() || {};
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
    clearErrors
  } = useForm();

  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState);
  };

  const onSubmit = async (data) => {
    setServerError(null);

    if (data.password !== data.confirmPassword) {
      setError('confirmPassword', {
        type: 'manual',
        message: 'Passwords must match!'
      });
      return;
    }

    clearErrors('confirmPassword');
    setLoading(true);

    try {
      const fullName = `${data.firstName} ${data.lastName}`;

      if (authRegister) {
        await authRegister(fullName, data.email, data.password, role);

        toast.success('🎉 Registration successful! Please log in.', {
          position: 'top-center',
          autoClose: 3000,
          theme: 'colored'
        });

        reset();
        setTimeout(() => navigate('/'), 3000);
      } else {
        throw new Error('Auth context not available. Wrap with <AuthProvider>.');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        'Registration failed. Please try again.';

      setServerError(errorMsg);
      toast.error(errorMsg, {
        position: 'top-center',
        autoClose: 3000,
        theme: 'colored'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainCard className="mb-0">
      <Form onSubmit={handleSubmit(onSubmit)}>
        <h4 className={`text-center f-w-500 mt-4 mb-3 ${className}`}>Sign up</h4>

        {serverError && <p className="text-danger text-center">{serverError}</p>}

        <Row>
          <Col sm={6}>
            <Form.Group className="mb-3" controlId="formFirstName">
              <Form.Control
                type="text"
                placeholder="First Name"
                {...register('firstName', firstNameSchema)}
                isInvalid={!!errors.firstName}
                className={
                  className &&
                  'bg-transparent border-white text-white border-opacity-25'
                }
              />
              <Form.Control.Feedback type="invalid">
                {errors.firstName?.message}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col sm={6}>
            <Form.Group className="mb-3" controlId="formLastName">
              <Form.Control
                type="text"
                placeholder="Last Name"
                {...register('lastName', lastNameSchema)}
                isInvalid={!!errors.lastName}
                className={
                  className &&
                  'bg-transparent border-white text-white border-opacity-25'
                }
              />
              <Form.Control.Feedback type="invalid">
                {errors.lastName?.message}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Control
            type="email"
            placeholder="Email Address"
            {...register('email', emailSchema)}
            isInvalid={!!errors.email}
            className={
              className &&
              'bg-transparent border-white text-white border-opacity-25'
            }
          />
          <Form.Control.Feedback type="invalid">
            {errors.email?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <InputGroup>
            <Form.Control
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              {...register('password', passwordSchema)}
              isInvalid={!!errors.password}
              className={
                className &&
                'bg-transparent border-white text-white border-opacity-25'
              }
            />
            <Button onClick={togglePasswordVisibility}>
              {showPassword ? (
                <i className="ti ti-eye" />
              ) : (
                <i className="ti ti-eye-off" />
              )}
            </Button>
          </InputGroup>
          <Form.Control.Feedback type="invalid">
            {errors.password?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formConfirmPassword">
          <Form.Control
            type="password"
            placeholder="Confirm Password"
            {...register('confirmPassword', confirmPasswordSchema)}
            isInvalid={!!errors.confirmPassword}
            className={
              className &&
              'bg-transparent border-white text-white border-opacity-25'
            }
          />
          <Form.Control.Feedback type="invalid">
            {errors.confirmPassword?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formRole">
          <Form.Label>I am a:</Form.Label>
          <Form.Select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={
              className &&
              'bg-transparent border-white text-white border-opacity-25'
            }
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </Form.Select>
        </Form.Group>

        <Stack direction="horizontal" className="mt-1 justify-content-between">
          <Form.Group controlId="customCheckc1">
            <Form.Check
              type="checkbox"
              label="I agree to all the Terms & Conditions"
              defaultChecked
              className={`input-primary ${className ? className : 'text-muted'}`}
            />
          </Form.Group>
        </Stack>

        <div className="text-center mt-4">
          <Button type="submit" className="shadow px-sm-4" disabled={loading}>
            {loading ? 'Signing up...' : 'Sign up'}
          </Button>
        </div>

        <Stack
          direction="horizontal"
          className="justify-content-between align-items-end mt-4"
        >
          <h6 className={`f-w-500 mb-0 ${className}`}>
            Already have an Account?
          </h6>
          <a href={link} className="link-primary">
            Login
          </a>
        </Stack>
      </Form>

      {/* ✅ Toastify Container */}
      <ToastContainer />
    </MainCard>
  );
}

AuthRegisterForm.propTypes = {
  className: PropTypes.string,
  link: PropTypes.string
};
