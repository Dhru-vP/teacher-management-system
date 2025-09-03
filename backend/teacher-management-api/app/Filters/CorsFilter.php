<?php

namespace App\Filters;

use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use CodeIgniter\Filters\FilterInterface;

class CorsFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        // Log for debugging
        log_message('info', 'CORS Filter Before - Method: ' . $request->getMethod());
        log_message('info', 'CORS Filter Before - Origin: ' . $request->getHeaderLine('Origin'));
        
        $response = service('response');

        // Set CORS headers - be very permissive for testing
        $response->setHeader('Access-Control-Allow-Origin', '*');
        $response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        $response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept, Origin, Access-Control-Request-Method, Access-Control-Request-Headers');
        $response->setHeader('Access-Control-Max-Age', '86400');

        // Handle preflight OPTIONS request
        if (strtolower($request->getMethod()) === 'options') {
            log_message('info', 'CORS Filter - Handling OPTIONS request');
            // Return the response immediately for OPTIONS requests
            $response->setStatusCode(200);
            $response->setBody('');
            return $response;
        }

        return null;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        log_message('info', 'CORS Filter After - Status: ' . $response->getStatusCode());
        
        // Ensure CORS headers are set in response
        $response->setHeader('Access-Control-Allow-Origin', '*');
        $response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        $response->setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept, Origin');
        
        return $response;
    }
}