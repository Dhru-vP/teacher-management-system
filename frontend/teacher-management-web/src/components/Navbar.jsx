import React from 'react'
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box 
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Teacher Management System
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            HOME
          </Button>
          
          {!user ? (
            <>
              <Button color="inherit" component={Link} to="/register">
                REGISTER
              </Button>
              <Button color="inherit" component={Link} to="/register-teacher">
                REGISTER TEACHER
              </Button>
              <Button color="inherit" component={Link} to="/login">
                LOGIN
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/users">
                USERS
              </Button>
              <Button color="inherit" component={Link} to="/teachers">
                TEACHERS
              </Button>
              <Button color="inherit" onClick={handleLogout}>
                LOGOUT
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}