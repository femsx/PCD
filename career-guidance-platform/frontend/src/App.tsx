import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material';
import SurveyPage from './pages/SurveyPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

const App: React.FC = () => {
  // Placeholder auth state – replace with Firebase Auth hook later
  const [user, setUser] = React.useState<boolean>(false);

  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Career Guidance Platform
          </Typography>
          {user ? (
            <Button color="inherit" onClick={() => setUser(false)}>
              Logout
            </Button>
          ) : (
            <Button color="inherit" onClick={() => setUser(true)}>
              Mock Login
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} />
          <Route path="/survey" element={user ? <SurveyPage /> : <Navigate to="/" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
        </Routes>
      </Container>
    </Router>
  );
};

export default App;
