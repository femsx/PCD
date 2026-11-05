import React, { useState } from 'react';
import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';

interface LoginProps {
  setUser: (loggedIn: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ setUser }) => {
  const [name, setName] = useState(localStorage.getItem('pcd_pilot_user') || '');
  const [email, setEmail] = useState(localStorage.getItem('pcd_pilot_email') || '');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || 'pilot-participant';
    localStorage.setItem('pcd_pilot_user', cleanName);
    localStorage.setItem('pcd_pilot_email', email.trim() || `${cleanName}@pilot.pcd`);
    setUser(true);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
      <Card sx={{ maxWidth: 480, width: '100%', bgcolor: '#2D0041', color: '#fff', border: '1px solid #6A0594' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="overline" sx={{ color: '#FDD700', fontWeight: 700 }}>
            PCD Pilot Access • Cloud-Native Career App
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Career Blueprint & Guidance Portal
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mb: 3 }}>
            Sign in to access your 6 Career Curriculum Modules, Vocational Assessment Survey, 1-to-3 Year Roadmap Tasks, and Notes Journal.
          </Typography>
          <form onSubmit={handleSignIn}>
            <TextField
              fullWidth
              label="Your Name or Pilot ID"
              variant="outlined"
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#ccc' } }}
            />
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 3, input: { color: '#fff' }, label: { color: '#ccc' } }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 700, py: 1.5, '&:hover': { bgcolor: '#E0BE00' } }}
            >
              Enter Career Workspace
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
