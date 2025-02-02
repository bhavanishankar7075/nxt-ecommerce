/* import {Navigate, Route} from 'react-router-dom'
import Cookie from 'js-cookie'

const ProtectedRoute = props => {
  const token = Cookie.get('jwt_token')

  if (token === undefined) {
    return <Navigate to="/login" />
  }
  return <Route {...props} />
}

export default ProtectedRoute */



import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Replace with your actual authentication logic
  const isAuthenticated = true; // Example: check user login status here

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;

