"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Domain Driven Design API',
            version: '1.0.0',
            description: 'API documentation for Users and Todos',
        },
        servers: [
            {
                url: 'http://localhost:3013/api/v1',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        email: { type: 'string' },
                        password: { type: 'string' }
                    }
                },
                Todo: {
                    type: 'object',
                    properties: {
                        id: { type: 'string' },
                        title: { type: 'string' },
                        isCompleted: { type: 'boolean' }
                    }
                }
            }
        },
        paths: {
            '/users': {
                post: {
                    tags: ['Users'],
                    summary: 'Create a new user',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['email', 'password'],
                                    properties: {
                                        email: { type: 'string' },
                                        password: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'User created' },
                        400: { description: 'User already exists or invalid data' }
                    }
                }
            },
            '/users/login': {
                post: {
                    tags: ['Users'],
                    summary: 'Login user',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['email', 'password'],
                                    properties: {
                                        email: { type: 'string' },
                                        password: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        200: {
                            description: 'Login successful',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            token: { type: 'string' }
                                        }
                                    }
                                }
                            }
                        },
                        400: { description: 'Invalid credentials' }
                    }
                }
            },
            '/todos': {
                get: {
                    tags: ['Todos'],
                    summary: 'List todos',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: { description: 'List of todos' }
                    }
                },
                post: {
                    tags: ['Todos'],
                    summary: 'Create todo',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['title'],
                                    properties: {
                                        title: { type: 'string' }
                                    }
                                }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Todo created' }
                    }
                }
            },
            '/todos/{id}': {
                delete: {
                    tags: ['Todos'],
                    summary: 'Delete todo',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Todo deleted' },
                        404: { description: 'Todo not found' }
                    }
                }
            }
        }
    },
    apis: [], // We defined paths manually for simplicity/control
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
