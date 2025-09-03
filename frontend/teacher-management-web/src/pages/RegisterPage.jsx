import React, { useState } from 'react'
import { Box, Button, Grid, MenuItem, TextField, Typography, Alert } from '@mui/material'
import api from '../api/client.js'

export default function RegisterPage() {
  const [form, setForm] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    university_name: '',
    gender: 'other',
    year_joined: new Date().getFullYear(),
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [errors, setErrors] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setMessage(null); setErrors(null)
    try {
      await api.post('/auth/register', form)
      setMessage('Registered successfully. You can now log in.')
    } catch (err) {
      setErrors(err.response?.data?.errors || { error: err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 700 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Register (User + Teacher)</Typography>
      {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
      {errors && <Alert severity="error" sx={{ mb: 2 }}>{JSON.stringify(errors)}</Alert>}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField label="Email" name="email" fullWidth value={form.email} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="First Name" name="first_name" fullWidth value={form.first_name} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="Last Name" name="last_name" fullWidth value={form.last_name} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField label="Password" name="password" type="password" fullWidth value={form.password} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField label="University Name" name="university_name" fullWidth value={form.university_name} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField select label="Gender" name="gender" fullWidth value={form.gender} onChange={handleChange}>
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField label="Year Joined" name="year_joined" type="number" fullWidth value={form.year_joined} onChange={handleChange} required />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Submitting...' : 'Register'}
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}