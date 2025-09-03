# Detailed Setup Guide

## Environment Variables

### Backend (.env)
```
CI_ENVIRONMENT = development
app.baseURL = 'http://localhost:8080/'
app.indexPage = ''

DB_DATABASE = teacher_management
DB_USERNAME = root
DB_PASSWORD = your_password
DB_HOSTNAME = localhost

JWT_SECRET_KEY = your-jwt-secret-key-change-this-in-production
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure CORS headers are set in AuthController
2. **Database Connection**: Check MySQL credentials in .env
3. **JWT Errors**: Ensure JWT_SECRET_KEY is set
4. **Port Conflicts**: Use different ports if 8080/3000 are busy

### Testing API Endpoints

```bash
# Test API
curl http://localhost:8080/api/test

# Test registration
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","first_name":"Test","last_name":"User","password":"password123"}'
```
