<?php

namespace App\Controllers;

use App\Models\AuthUserModel;
use App\Models\TeacherModel;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthController extends BaseController
{
    public function register()
    {
        
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

        $rules = [
            'email'      => 'required|valid_email|is_unique[auth_user.email]',
            'first_name' => 'required|min_length[2]|max_length[50]',
            'last_name'  => 'required|min_length[2]|max_length[50]',
            'password'   => 'required|min_length[8]',
        ];

        $json = $this->request->getJSON(true);
        $data = $json ?: $this->request->getPost();

        if (! $this->validateData($data, $rules)) {
            return $this->response->setStatusCode(ResponseInterface::HTTP_BAD_REQUEST)
                ->setJSON(['errors' => $this->validator->getErrors()]);
        }

        $userModel = new AuthUserModel();

        $userData = [
            'email'         => $data['email'],
            'first_name'    => $data['first_name'],
            'last_name'     => $data['last_name'],
            'password_hash' => password_hash($data['password'], PASSWORD_DEFAULT),
            'created_at'    => date('Y-m-d H:i:s'),
            'updated_at'    => date('Y-m-d H:i:s'),
        ];

        if (! $userModel->insert($userData)) {
            return $this->response->setStatusCode(ResponseInterface::HTTP_INTERNAL_SERVER_ERROR)
                ->setJSON(['error' => 'Failed to create user.']);
        }

        return $this->response->setStatusCode(ResponseInterface::HTTP_CREATED)
            ->setJSON(['message' => 'User registered successfully.']);
    }

    public function login()
    {
        
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

        log_message('info', 'Login endpoint hit');
        log_message('info', 'Request method: ' . $this->request->getMethod());
        
        $rules = [
            'email'    => 'required|valid_email',
            'password' => 'required',
        ];

        $json = $this->request->getJSON(true);
        $data = $json ?: $this->request->getPost();
        
        log_message('info', 'Login data received: ' . json_encode($data));

        if (! $this->validateData($data, $rules)) {
            log_message('error', 'Login validation failed: ' . json_encode($this->validator->getErrors()));
            return $this->response->setStatusCode(ResponseInterface::HTTP_BAD_REQUEST)
                ->setJSON(['errors' => $this->validator->getErrors()]);
        }

        $userModel = new AuthUserModel();
        $user = $userModel->where('email', $data['email'])->first();

        if (! $user || ! password_verify($data['password'], $user['password_hash'])) {
            log_message('info', 'Login failed - invalid credentials for email: ' . $data['email']);
            return $this->response->setStatusCode(ResponseInterface::HTTP_UNAUTHORIZED)
                ->setJSON(['error' => 'Invalid email or password.']);
        }

        
        $key = getenv('JWT_SECRET_KEY') ?: 'your-secret-key';
        $payload = [
            'iss' => 'teacher-management-app',
            'sub' => $user['id'],
            'iat' => time(),
            'exp' => time() + (24 * 60 * 60),
        ];

        $token = JWT::encode($payload, $key, 'HS256');

        log_message('info', 'Login successful for user ID: ' . $user['id']);
        
        return $this->response->setJSON([
            'message' => 'Login successful.',
            'token'   => $token,
            'user'    => [
                'id'         => $user['id'],
                'email'      => $user['email'],
                'first_name' => $user['first_name'],
                'last_name'  => $user['last_name'],
            ],
        ]);
    }

    public function registerTeacher()
    {
    
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        $this->response->setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

        $rules = [
            'email'      => 'required|valid_email|is_unique[auth_user.email]',
            'first_name' => 'required|min_length[2]|max_length[50]',
            'last_name'  => 'required|min_length[2]|max_length[50]',
            'password'   => 'required|min_length[8]',
            'university_name' => 'required|min_length[2]|max_length[255]',
            'gender' => 'required|in_list[male,female,other]',
            'year_joined' => 'required|integer|greater_than[1900]',
        ];

        $json = $this->request->getJSON(true);
        $data = $json ?: $this->request->getPost();

        if (! $this->validateData($data, $rules)) {
            return $this->response->setStatusCode(ResponseInterface::HTTP_BAD_REQUEST)
                ->setJSON(['errors' => $this->validator->getErrors()]);
        }

        $db = \Config\Database::connect();
        $db->transStart();

        try {
            
            $userModel = new AuthUserModel();
            $userData = [
                'email'         => $data['email'],
                'first_name'    => $data['first_name'],
                'last_name'     => $data['last_name'],
                'password_hash' => password_hash($data['password'], PASSWORD_DEFAULT),
                'created_at'    => date('Y-m-d H:i:s'),
                'updated_at'    => date('Y-m-d H:i:s'),
            ];

            $userId = $userModel->insert($userData);
            if (!$userId) {
                throw new \Exception('Failed to create user');
            }

            
            $teacherModel = new TeacherModel();
            $teacherData = [
                'user_id' => $userId,
                'university_name' => $data['university_name'],
                'gender' => $data['gender'],
                'year_joined' => $data['year_joined'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ];

            $teacherId = $teacherModel->insert($teacherData);
            if (!$teacherId) {
                throw new \Exception('Failed to create teacher profile');
            }

            $db->transComplete();

            if ($db->transStatus() === false) {
                throw new \Exception('Transaction failed');
            }

            return $this->response->setStatusCode(ResponseInterface::HTTP_CREATED)
                ->setJSON([
                    'message' => 'Teacher registered successfully.',
                    'user_id' => $userId,
                    'teacher_id' => $teacherId
                ]);

        } catch (\Exception $e) {
            $db->transRollback();
            return $this->response->setStatusCode(ResponseInterface::HTTP_INTERNAL_SERVER_ERROR)
                ->setJSON(['error' => 'Failed to register teacher: ' . $e->getMessage()]);
        }
    }

    public function me()
    {
    
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        
        $user = $this->request->user;
        return $this->response->setJSON(['user' => $user]);
    }

    public function options()
    {
        return $this->response
            ->setHeader('Access-Control-Allow-Origin', '*')
            ->setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
            ->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
            ->setStatusCode(200)
            ->setBody('');
    }
} 