# API Documentation

## Overview

RESTful API for the Digital Governance Portal.

**Base URL:** `http://localhost:5000/api/v1`

## Authentication

Authentication mechanism will be documented here once implemented.

## Endpoints

### Health Check

**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-17T20:00:00.000Z"
}
```

## Modules

Documentation for specific modules will be added as they are developed:

- User Management
- Department Management
- Application Processing
- Document Management
- Notification System
- Reporting & Analytics

## Error Handling

Standard error response format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

Rate limiting details will be documented here once implemented.

