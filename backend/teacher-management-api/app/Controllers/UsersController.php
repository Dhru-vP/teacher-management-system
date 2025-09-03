<?php

namespace App\Controllers;

class UsersController extends BaseController
{
    public function index()
    {
      
        $this->response->setHeader('Access-Control-Allow-Origin', '*');
        
        log_message('info', 'UsersController::index called');
        
        try {
            $db = \Config\Database::connect();
            
            $query = $db->query('SELECT id, email, first_name, last_name, created_at FROM auth_user ORDER BY id DESC');
            $users = $query->getResultArray();
            
            log_message('info', 'Retrieved ' . count($users) . ' users from database');
            return $this->response->setJSON($users);

        } catch (\Exception $e) {
            log_message('error', 'UsersController error: ' . $e->getMessage());
            return $this->response->setStatusCode(500)->setJSON(['error' => $e->getMessage()]);
        }
    }

    public function options()
    {
        return $this->response
            ->setHeader('Access-Control-Allow-Origin', '*')
            ->setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
            ->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
            ->setStatusCode(200)
            ->setBody('');
    }
}