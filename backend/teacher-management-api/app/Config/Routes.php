<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->setDefaultNamespace('App\Controllers');
$routes->setDefaultController('Home');
$routes->setDefaultMethod('index');

$routes->get('/', 'Home::index');

$routes->group('api', static function ($routes) {
 
    $routes->get('test', function() {
        return service('response')->setJSON(['message' => 'API is working!']);
    });

    $routes->get('debug', function() {
        return service('response')->setJSON(['message' => 'Debug endpoint']);
    });

    $routes->get('debug/users', function() {
        try {
            $db = \Config\Database::connect();
            $query = $db->query('SELECT id, email, first_name, last_name FROM auth_user');
            $users = $query->getResultArray();
            return service('response')->setJSON(['users' => $users, 'count' => count($users)]);
        } catch (\Exception $e) {
            return service('response')->setJSON(['error' => $e->getMessage()]);
        }
    });
    
  
    $routes->options('auth/register', 'AuthController::options');
    $routes->options('auth/register-teacher', 'AuthController::options');
    $routes->options('auth/login', 'AuthController::options');
    $routes->options('auth/me', 'AuthController::options');
    $routes->options('users', 'UsersController::options');
    $routes->options('teachers', 'TeachersController::options');
    
   
    $routes->post('auth/register', 'AuthController::register');
    $routes->post('auth/register-teacher', 'AuthController::registerTeacher');
    $routes->post('auth/login', 'AuthController::login');
    $routes->get('auth/me', 'AuthController::me', ['filter' => 'auth']);


    $routes->get('users', 'UsersController::index');
    $routes->get('teachers', 'TeachersController::index');
});