<?php

namespace App\Filters;

use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use CodeIgniter\Filters\FilterInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use App\Models\AuthUserModel;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        // Add CORS headers
        $response = service('response');
        $response->setHeader('Access-Control-Allow-Origin', '*');
        $response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        $response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept, Origin');

        // Handle preflight OPTIONS request
        if (strtolower($request->getMethod()) === 'options') {
            return $response->setStatusCode(200)->setBody('');
        }

        // Get the Authorization header
        $authHeader = $request->getHeaderLine('Authorization');
        
        log_message('info', 'AuthFilter - Authorization header: ' . $authHeader);

        if (!$authHeader || !str_starts_with($authHeader, 'Bearer ')) {
            log_message('error', 'AuthFilter - No valid Authorization header found');
            return $response->setStatusCode(401)->setJSON(['error' => 'Authorization token required']);
        }

        $token = substr($authHeader, 7); // Remove 'Bearer ' prefix
        
        try {
            $key = getenv('JWT_SECRET_KEY') ?: 'your-secret-key';
            $decoded = JWT::decode($token, new Key($key, 'HS256'));
            
            log_message('info', 'AuthFilter - Token decoded successfully for user ID: ' . $decoded->sub);

            // Get user data
            $userModel = new AuthUserModel();
            $user = $userModel->find($decoded->sub);
            
            if (!$user) {
                log_message('error', 'AuthFilter - User not found for ID: ' . $decoded->sub);
                return $response->setStatusCode(401)->setJSON(['error' => 'Invalid token: user not found']);
            }

            // Add user to request
            $request->user = $user;
            
        } catch (\Exception $e) {
            log_message('error', 'AuthFilter - JWT decode error: ' . $e->getMessage());
            return $response->setStatusCode(401)->setJSON(['error' => 'Invalid token']);
        }

        return null;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Ensure CORS headers are set
        $response->setHeader('Access-Control-Allow-Origin', '*');
        return $response;
    }
}