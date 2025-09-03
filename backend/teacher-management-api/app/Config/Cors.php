<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

class Cors extends BaseConfig
{
    /**
     * Allowed Origin(s)
     *
     * @var array|string|false
     */
    public $allowedOrigins = ['*'];

    /**
     * Allowed HTTP Methods
     *
     * @var array|string
     */
    public $allowedMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'];

    /**
     * Allowed HTTP Request Headers
     *
     * @var array|string
     */
    public $allowedHeaders = ['Content-Type', 'Authorization', 'X-Requested-With'];

    /**
     * Allowed HTTP Response Headers
     *
     * @var array|string
     */
    public $allowedHeadersExposed = ['Authorization'];

    /**
     * Time to cache preflight responses
     *
     * @var int
     */
    public $maxAge = 7200;

    /**
     * Allow Credentials
     *
     * @var bool
     */
    public $supportsCredentials = false;
}
