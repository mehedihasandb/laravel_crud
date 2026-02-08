<?php

return [

    'paths' => ['api/*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [
          'http://192.168.0.225:3000',
          'http://127.0.0.1:3000',
          'http://127.0.0.1:8000',
          'http://localhost:3000',
    ],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,
];