# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require:
```
Authorization: Bearer <token>
```

## Endpoints

### Properties

#### List All Properties
```
GET /api/properties?search=&sort=newest&page=1&limit=12
```

Response:
```json
{
  "data": [
    {
      "id": "prop_123",
      "title": "Modern Apartment",
      "price": 1500,
      "category": "rent"
    }
  ],
  "total": 100,
  "page": 1,
  "limit": 12
}
```

#### Get Property Details
```
GET /api/properties/:id
```

#### Create Property (Protected)
```
POST /api/properties
Content-Type: application/json

{
  "title": "New Property",
  "description": "Description",
  "price": 1000,
  "category": "rent",
  "bedrooms": 2,
  "bathrooms": 1,
  "address": "123 Main St"
}
```

#### Update Property (Protected)
```
PUT /api/properties/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "title": "Updated Title",
  "price": 1200
}
```

#### Delete Property (Protected)
```
DELETE /api/properties/:id
Authorization: Bearer <token>
```

### Reviews

#### Get Property Reviews
```
GET /api/reviews/property/:propertyId
```

#### Create Review (Protected)
```
POST /api/reviews
Content-Type: application/json
Authorization: Bearer <token>

{
  "propertyId": "prop_123",
  "rating": 5,
  "comment": "Great place!"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "status": 400,
  "message": "Invalid request",
  "errors": {
    "title": "Title is required"
  }
}
```

### 401 Unauthorized
```json
{
  "status": 401,
  "message": "Unauthorized"
}
```

### 404 Not Found
```json
{
  "status": 404,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "status": 500,
  "message": "Internal server error"
}
```

## Rate Limiting

All endpoints are rate limited to 100 requests per minute per IP.

Headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1234567890
```
