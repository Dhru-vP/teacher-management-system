import React, { useState } from 'react'
import { Box, Button, Grid, TextField, Typography, Alert } from '@mui/material'
import api from '../api/client.js'
import { useAuth } from '../state/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError(null)
    try {
      const { data } = await api.post('/auth/login', form)
      login(data.token)
      navigate('/users')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 500 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Login</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField label="Email" name="email" fullWidth value={form.email} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12}>
          <TextField label="Password" name="password" type="password" fullWidth value={form.password} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}