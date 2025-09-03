import React, { useState } from 'react'
import { 
  Container, 
  Paper, 
  TextField, 
  Button, 
  Typography, 
  Alert, 
  Grid, 
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Avatar,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Chip,
  IconButton,
  Fade,
  Zoom
} from '@mui/material'
import { 
  School, 
  Person, 
  Email, 
  Lock, 
  LocationCity, 
  CalendarToday,
  ArrowBack,
  ArrowForward,
  CheckCircle
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import api from '../api/client.js'

const steps = ['Personal Info', 'Professional Info', 'Review & Submit']

export default function TeacherRegisterPage() {
  const navigate = useNavigate()
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    university_name: '',
    gender: '',
    year_joined: new Date().getFullYear()
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate personal info
      const personalErrors = {}
      if (!formData.first_name) personalErrors.first_name = 'First name is required'
      if (!formData.last_name) personalErrors.last_name = 'Last name is required'
      if (!formData.email) personalErrors.email = 'Email is required'
      if (!formData.password) personalErrors.password = 'Password is required'
      
      if (Object.keys(personalErrors).length > 0) {
        setErrors(personalErrors)
        return
      }
    }
    
    if (activeStep === 1) {
      // Validate professional info
      const professionalErrors = {}
      if (!formData.university_name) professionalErrors.university_name = 'University is required'
      if (!formData.gender) professionalErrors.gender = 'Gender is required'
      if (!formData.year_joined) professionalErrors.year_joined = 'Year joined is required'
      
      if (Object.keys(professionalErrors).length > 0) {
        setErrors(professionalErrors)
        return
      }
    }
    
    setErrors({})
    setActiveStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setActiveStep((prev) => prev - 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    setErrors({})

    try {
      console.log('Submitting teacher registration:', formData)
      const response = await api.post('/auth/register-teacher', formData)
      console.log('Teacher registration successful:', response.data)
      
      // Show success animation
      setTimeout(() => {
        navigate('/teachers')
      }, 2000)
      
    } catch (error) {
      console.error('Teacher registration error:', error)
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors)
      } else {
        setErrors({ general: error.response?.data?.error || 'Registration failed.' })
      }
    } finally {
      setLoading(false)
    }
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({length: currentYear - 1950 + 1}, (_, i) => 1950 + i).reverse()

  const renderPersonalInfo = () => (
    <Fade in={activeStep === 0} timeout={600}>
      <Box>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 80, height: 80, mx: 'auto', mb: 2 }}>
            <Person sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h5" color="primary" gutterBottom>
            Personal Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Let's start with your basic information
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              name="first_name"
              label="First Name"
              value={formData.first_name}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.first_name}
              helperText={errors.first_name}
              InputProps={{
                startAdornment: <Person sx={{ color: 'action.active', mr: 1 }} />
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  }
                }
              }}
            />
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <TextField
              name="last_name"
              label="Last Name"
              value={formData.last_name}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.last_name}
              helperText={errors.last_name}
              InputProps={{
                startAdornment: <Person sx={{ color: 'action.active', mr: 1 }} />
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  }
                }
              }}
            />
          </Grid>
          
          <Grid item xs={12}>
            <TextField
              name="email"
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.email}
              helperText={errors.email}
              InputProps={{
                startAdornment: <Email sx={{ color: 'action.active', mr: 1 }} />
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  }
                }
              }}
            />
          </Grid>
          
          <Grid item xs={12}>
            <TextField
              name="password"
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.password}
              helperText={errors.password || 'Minimum 8 characters'}
              InputProps={{
                startAdornment: <Lock sx={{ color: 'action.active', mr: 1 }} />
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  }
                }
              }}
            />
          </Grid>
        </Grid>
      </Box>
    </Fade>
  )

  const renderProfessionalInfo = () => (
    <Fade in={activeStep === 1} timeout={600}>
      <Box>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Avatar sx={{ bgcolor: 'secondary.main', width: 80, height: 80, mx: 'auto', mb: 2 }}>
            <School sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h5" color="secondary" gutterBottom>
            Professional Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Tell us about your academic background
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              name="university_name"
              label="University Name"
              value={formData.university_name}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.university_name}
              helperText={errors.university_name}
              InputProps={{
                startAdornment: <LocationCity sx={{ color: 'action.active', mr: 1 }} />
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'secondary.main',
                  }
                }
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required error={!!errors.gender}>
              <InputLabel>Gender</InputLabel>
              <Select
                name="gender"
                value={formData.gender}
                label="Gender"
                onChange={handleChange}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="male">👨 Male</MenuItem>
                <MenuItem value="female">👩 Female</MenuItem>
                <MenuItem value="other">🏳️‍⚧️ Other</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required error={!!errors.year_joined}>
              <InputLabel>Year Joined</InputLabel>
              <Select
                name="year_joined"
                value={formData.year_joined}
                label="Year Joined"
                onChange={handleChange}
                sx={{ borderRadius: 2 }}
                startAdornment={<CalendarToday sx={{ color: 'action.active', mr: 1 }} />}
              >
                {years.slice(0, 20).map(year => (
                  <MenuItem key={year} value={year}>{year}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>
    </Fade>
  )

  const renderReview = () => (
    <Fade in={activeStep === 2} timeout={600}>
      <Box>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Avatar sx={{ bgcolor: 'success.main', width: 80, height: 80, mx: 'auto', mb: 2 }}>
            <CheckCircle sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h5" color="success.main" gutterBottom>
            Review Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please review your information before submitting
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ borderRadius: 3, border: '2px solid', borderColor: 'primary.main' }}>
              <CardContent>
                <Typography variant="h6" color="primary" gutterBottom>
                  Personal Information
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Name:</Typography>
                    <Typography variant="body2" fontWeight="bold">
                      {formData.first_name} {formData.last_name}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Email:</Typography>
                    <Typography variant="body2" fontWeight="bold">{formData.email}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Gender:</Typography>
                    <Chip 
                      label={formData.gender} 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                    />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ borderRadius: 3, border: '2px solid', borderColor: 'secondary.main' }}>
              <CardContent>
                <Typography variant="h6" color="secondary" gutterBottom>
                  Professional Information
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">University:</Typography>
                    <Typography variant="body2" fontWeight="bold">{formData.university_name}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Year Joined:</Typography>
                    <Chip 
                      label={formData.year_joined} 
                      size="small" 
                      color="secondary" 
                      variant="outlined"
                    />
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {errors.general && (
          <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
            {errors.general}
          </Alert>
        )}
      </Box>
    </Fade>
  )

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Zoom in timeout={800}>
        <Paper 
          elevation={8} 
          sx={{ 
            p: 5, 
            borderRadius: 4,
            background: 'linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '6px',
              background: 'linear-gradient(90deg, #1976d2 0%, #dc004e 50%, #4caf50 100%)',
            }
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4, mt: 2 }}>
            <Typography 
              variant="h3" 
              component="h1" 
              gutterBottom 
              sx={{ 
                background: 'linear-gradient(45deg, #1976d2 30%, #dc004e 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 'bold'
              }}
            >
              🎓 Teacher Registration
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Join our academic community today!
            </Typography>
          </Box>

          <Stepper activeStep={activeStep} sx={{ mb: 5 }}>
            {steps.map((label, index) => (
              <Step key={label}>
                <StepLabel 
                  sx={{
                    '& .MuiStepLabel-label': {
                      fontSize: '1.1rem',
                      fontWeight: activeStep === index ? 'bold' : 'normal'
                    }
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          <Box sx={{ minHeight: 400 }}>
            {activeStep === 0 && renderPersonalInfo()}
            {activeStep === 1 && renderProfessionalInfo()}
            {activeStep === 2 && renderReview()}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              startIcon={<ArrowBack />}
              onClick={handleBack}
              disabled={activeStep === 0}
              variant="outlined"
              size="large"
              sx={{ borderRadius: 3, px: 4 }}
            >
              Back
            </Button>

            {activeStep === steps.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={loading}
                variant="contained"
                size="large"
                sx={{ 
                  borderRadius: 3, 
                  px: 6,
                  background: 'linear-gradient(45deg, #4caf50 30%, #66bb6a 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #388e3c 30%, #4caf50 90%)',
                  }
                }}
                startIcon={loading ? null : <CheckCircle />}
              >
                {loading ? '🎉 Registering...' : '🚀 Complete Registration'}
              </Button>
            ) : (
              <Button
                endIcon={<ArrowForward />}
                onClick={handleNext}
                variant="contained"
                size="large"
                sx={{ borderRadius: 3, px: 4 }}
              >
                Next
              </Button>
            )}
          </Box>

          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button 
              variant="text" 
              onClick={() => navigate('/login')}
              color="primary"
              sx={{ borderRadius: 3 }}
            >
              Already have an account? Login here 👋
            </Button>
          </Box>
        </Paper>
      </Zoom>
    </Container>
  )
}