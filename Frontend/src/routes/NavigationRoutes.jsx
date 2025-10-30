import LoginPage from '../views/auth/login/Login';

const NavigationRoutes = {
  path: '/',
  children: [
    {
      path: '/',
      element: <LoginPage />, 
    },
    {
      path: '*',
      element: <LoginPage />, // Redirect any unknown URL back to login
    },
  ],
};

export default NavigationRoutes;
