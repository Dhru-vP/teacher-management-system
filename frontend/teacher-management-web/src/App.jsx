import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { 
  AppBar, 
  Toolbar, 
  Button, 
  Container, 
  Box, 
  Typography,
  Avatar,
  Chip
} from '@mui/material'
import { 
  Home, 
  PersonAdd, 
  School, 
  Login, 
  Group, 
  Groups,
  Logout 
} from '@mui/icons-material'
import RegisterPage from './pages/RegisterPage.jsx'
import TeacherRegisterPage from './pages/TeacherRegisterPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import UsersTablePage from './pages/UsersTablePage.jsx'
import TeachersTablePage from './pages/TeachersTablePage.jsx'
import { useAuth } from './state/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App() {
  const { token, logout } = useAuth()

  return (
    <>
      <AppBar 
        position="static" 
        sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}
      >
        <Toolbar sx={{ gap: 2, py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
              🎓
            </Avatar>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold',
                textShadow: '0 2px 4px rgba(0,0,0,0.3)'
              }}
            >
              Teacher Management System
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Button 
              color="inherit" 
              component={Link} 
              to="/"
              startIcon={<Home />}
              sx={{ 
                borderRadius: 3,
                px: 3,
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              Home
            </Button>
            
            <Button 
              color="inherit" 
              component={Link} 
              to="/register"
              startIcon={<PersonAdd />}
              sx={{ 
                borderRadius: 3,
                px: 3,
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              Register
            </Button>
            
            <Button 
              color="inherit" 
              component={Link} 
              to="/register-teacher"
              startIcon={<School />}
              sx={{ 
                borderRadius: 3,
                px: 3,
                bgcolor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.3)',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.2)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              Register Teacher
            </Button>
            
            {!token ? (
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                startIcon={<Login />}
                sx={{ 
                  borderRadius: 3,
                  px: 3,
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                    transform: 'translateY(-2px)',
                  }
                }}
              >
                Login
              </Button>
            ) : (
              <>
                <Chip 
                  icon={<Group />}
                  label="Users" 
                  component={Link} 
                  to="/users"
                  clickable
                  sx={{ 
                    bgcolor: 'rgba(255,255,255,0.9)',
                    color: 'primary.main',
                    fontWeight: 'bold',
                    '&:hover': {
                      bgcolor: 'white',
                      transform: 'translateY(-2px)',
                    }
                  }}
                />
                <Chip 
                  icon={<Groups />}
                  label="Teachers" 
                  component={Link} 
                  to="/teachers"
                  clickable
                  sx={{ 
                    bgcolor: 'rgba(255,255,255,0.9)',
                    color: 'secondary.main',
                    fontWeight: 'bold',
                    '&:hover': {
                      bgcolor: 'white',
                      transform: 'translateY(-2px)',
                    }
                  }}
                />
                <Button 
                  color="inherit" 
                  onClick={logout}
                  startIcon={<Logout />}
                  sx={{ 
                    borderRadius: 3,
                    px: 3,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '&:hover': {
                      bgcolor: 'rgba(255,0,0,0.2)',
                      transform: 'translateY(-2px)',
                    }
                  }}
                >
                  Logout
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>
      
      <Box 
        sx={{ 
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          py: 0
        }}
      >
        <Container sx={{ py: 4 }}>
          <Routes>
            <Route 
              path="/" 
              element={
                <Box sx={{ 
                  textAlign: 'center', 
                  py: 8,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 4,
                  color: 'white',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                }}>
                  <Typography variant="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                    🎓 Welcome to Teacher Management
                  </Typography>
                  <Typography variant="h5" sx={{ opacity: 0.9 }}>
                    Manage your academic community with ease
                  </Typography>
                </Box>
              } 
            />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/register-teacher" element={<TeacherRegisterPage />} />
            <Route path="/login" element={token ? <Navigate to="/users" /> : <LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/users" element={<UsersTablePage />} />
              <Route path="/teachers" element={<TeachersTablePage />} />
            </Route>
          </Routes>
        </Container>
      </Box>
    </>
  )
}