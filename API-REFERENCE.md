# Oracle Fusion PPM API Reference

Complete API reference for the Oracle Fusion Cloud Project Portfolio Management REST API integration.

## 📚 Table of Contents

1. [API Endpoints](#api-endpoints)
2. [Authentication](#authentication)
3. [Request Headers](#request-headers)
4. [Query Parameters](#query-parameters)
5. [Response Format](#response-format)
6. [Error Codes](#error-codes)
7. [Field Definitions](#field-definitions)
8. [Example Requests](#example-requests)

## 🔗 API Endpoints

### Base URL
```
https://<your-instance>.oraclecloud.com
```

### 1. Projects API
**Endpoint**: `/fscmRestApi/resources/11.13.18.05/projects`

**Purpose**: Search for projects by name or number

**Method**: `GET`

**Query Parameters**:
- `q`: Filter expression (e.g., `ProjectName="Project A"`)
- `fields`: Comma-separated list of fields to return
- `limit`: Maximum number of records (default: 25, max: 500)
- `offset`: Starting position for pagination

### 2. Project Budgets API
**Endpoint**: `/fscmRestApi/resources/11.13.18.05/projectBudgets`

**Purpose**: Retrieve project budget versions

**Method**: `GET`

**Query Parameters**:
- `q`: Filter expression (e.g., `ProjectId=300000046731247`)
- `fields`: Comma-separated list of fields to return
- `totalResults`: Set to `true` to include total count
- `limit`: Maximum number of records (default: 25, max: 500)
- `offset`: Starting position for pagination
- `orderBy`: Sort order (e.g., `PlanVersionNumber:desc`)

### 3. Project Resources API
**Endpoint**: `/fscmRestApi/resources/11.13.18.05/projectResources`

**Purpose**: Retrieve project team members

**Method**: `GET`

**Query Parameters**:
- `q`: Filter expression (e.g., `ProjectNumber="PRJ-001"`)
- `fields`: Comma-separated list of fields to return
- `limit`: Maximum number of records

## 🔐 Authentication

### Basic Authentication
```http
Authorization: Basic <base64-encoded-credentials>
```

**Format**: `username:password` encoded in Base64

**Example**:
```javascript
const credentials = btoa('john.doe@company.com:password123');
const authHeader = 'Basic ' + credentials;
```

### OAuth 2.0 Bearer Token (Alternative)
```http
Authorization: Bearer <access-token>
```

**Note**: For IBM BOB integration, Bearer tokens are recommended.

## 📋 Request Headers

### Required Headers
```http
Authorization: Basic <credentials>
Content-Type: application/json
Accept: application/json
```

### Optional Headers
```http
REST-Framework-Version: 1
```

**Note**: `REST-Framework-Version: 1` is recommended for consistent behavior.

## 🔍 Query Parameters

### Filter Expressions (`q` parameter)

#### Exact Match
```
q=ProjectName="Construction Project 2024"
q=ProjectNumber="PRJ-2024-001"
q=ProjectId=300000046731247
```

#### Operators
- `=`: Equals
- `!=`: Not equals
- `>`: Greater than
- `<`: Less than
- `>=`: Greater than or equal
- `<=`: Less than or equal
- `LIKE`: Pattern matching (use `*` as wildcard)

#### Logical Operators
- `AND`: Combine conditions
- `OR`: Alternative conditions

**Examples**:
```
q=ProjectId=300000046731247 AND PlanVersionStatus="Approved"
q=ProjectName LIKE "*Construction*"
```

### Field Selection (`fields` parameter)

**Format**: Comma-separated list of field names

**Example**:
```
fields=ProjectId,ProjectName,ProjectNumber,TotalCost
```

**Benefits**:
- Reduces response size
- Improves performance
- Returns only needed data

### Pagination

**Limit**: Maximum records per request
```
limit=50
```

**Offset**: Starting position
```
offset=0   (first page)
offset=50  (second page if limit=50)
offset=100 (third page if limit=50)
```

### Sorting (`orderBy` parameter)

**Format**: `field:direction`

**Directions**:
- `asc`: Ascending
- `desc`: Descending

**Examples**:
```
orderBy=PlanVersionNumber:desc
orderBy=ProjectName:asc
orderBy=TotalCost:desc
```

## 📊 Response Format

### Success Response Structure

```json
{
  "items": [
    {
      "field1": "value1",
      "field2": "value2"
    }
  ],
  "count": 1,
  "hasMore": false,
  "limit": 25,
  "offset": 0,
  "links": [
    {
      "rel": "self",
      "href": "https://..."
    }
  ]
}
```

### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `items` | Array | Array of result objects |
| `count` | Number | Number of items in current response |
| `hasMore` | Boolean | True if more results available |
| `limit` | Number | Maximum items per page |
| `offset` | Number | Starting position |
| `links` | Array | HATEOAS links for navigation |

## ❌ Error Codes

### HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Invalid query syntax or parameters |
| 401 | Unauthorized | Authentication failed |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |
| 503 | Service Unavailable | Service temporarily unavailable |

### Error Response Format

```json
{
  "type": "http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html",
  "title": "Unauthorized",
  "status": 401,
  "detail": "The user is not authenticated.",
  "o:errorCode": "UNAUTHORIZED"
}
```

### Common Error Messages

#### 401 Unauthorized
```json
{
  "title": "Unauthorized",
  "status": 401,
  "detail": "The user is not authenticated."
}
```

**Causes**:
- Invalid credentials
- Expired session
- Missing Authorization header

**Solution**: Verify username and password

#### 403 Forbidden
```json
{
  "title": "Forbidden",
  "status": 403,
  "detail": "The user does not have the required privileges."
}
```

**Causes**:
- Missing required roles
- Data security restrictions
- Project access denied

**Solution**: Request appropriate roles from administrator

#### 400 Bad Request
```json
{
  "title": "Bad Request",
  "status": 400,
  "detail": "Invalid query syntax."
}
```

**Causes**:
- Malformed query expression
- Invalid field names
- Syntax errors

**Solution**: Check query syntax and field names

## 📝 Field Definitions

### Project Fields

| Field | Type | Description |
|-------|------|-------------|
| `ProjectId` | Number | Unique project identifier |
| `ProjectName` | String | Project name |
| `ProjectNumber` | String | Project number |
| `BusinessUnit` | String | Business unit name |
| `LegalEntityName` | String | Legal entity name |
| `OwningProjectManager` | String | Project manager name |

### Budget Version Fields

| Field | Type | Description |
|-------|------|-------------|
| `PlanVersionId` | Number | Unique budget version ID |
| `PlanVersionName` | String | Budget version name |
| `PlanVersionNumber` | Number | Version number |
| `PlanVersionStatus` | String | Status (Approved, Working, Submitted) |
| `FinancialPlanType` | String | Plan type (e.g., Cost Budget) |
| `LockedFlag` | Boolean | True if version is locked |
| `LockedBy` | String | User who locked the version |
| `TotalCost` | Number | Total cost amount |
| `CurrencyCode` | String | Currency code (USD, EUR, etc.) |
| `PlanningAmounts` | Object | Detailed planning amounts |

### Resource Fields

| Field | Type | Description |
|-------|------|-------------|
| `ResourceName` | String | Team member name |
| `ResourceRole` | String | Role (e.g., Project Manager) |
| `ResourceType` | String | Resource type |
| `PrimaryFlag` | Boolean | True if primary resource |

## 🔧 Example Requests

### Example 1: Search Project by Name

**Request**:
```http
GET /fscmRestApi/resources/11.13.18.05/projects?q=ProjectName="Construction Project 2024"&fields=ProjectId,ProjectName,ProjectNumber&limit=1
Authorization: Basic <credentials>
Content-Type: application/json
Accept: application/json
```

**Response**:
```json
{
  "items": [
    {
      "ProjectId": 300000046731247,
      "ProjectName": "Construction Project 2024",
      "ProjectNumber": "PRJ-2024-001"
    }
  ],
  "count": 1,
  "hasMore": false
}
```

### Example 2: Get Budget Versions

**Request**:
```http
GET /fscmRestApi/resources/11.13.18.05/projectBudgets?q=ProjectId=300000046731247&fields=PlanVersionId,PlanVersionName,PlanVersionNumber,PlanVersionStatus,TotalCost,CurrencyCode&totalResults=true&limit=50&orderBy=PlanVersionNumber:desc
Authorization: Basic <credentials>
Content-Type: application/json
Accept: application/json
REST-Framework-Version: 1
```

**Response**:
```json
{
  "items": [
    {
      "PlanVersionId": 300000123456789,
      "PlanVersionName": "Budget V2",
      "PlanVersionNumber": 2,
      "PlanVersionStatus": "Approved",
      "TotalCost": 1500000.00,
      "CurrencyCode": "USD"
    },
    {
      "PlanVersionId": 300000123456788,
      "PlanVersionName": "Budget V1",
      "PlanVersionNumber": 1,
      "PlanVersionStatus": "Working",
      "TotalCost": 1250000.00,
      "CurrencyCode": "USD"
    }
  ],
  "count": 2,
  "hasMore": false,
  "limit": 50,
  "offset": 0
}
```

### Example 3: Get Team Members

**Request**:
```http
GET /fscmRestApi/resources/11.13.18.05/projectResources?q=ProjectNumber="PRJ-2024-001"&fields=ResourceName,ResourceRole,PrimaryFlag&limit=100
Authorization: Basic <credentials>
Content-Type: application/json
Accept: application/json
```

**Response**:
```json
{
  "items": [
    {
      "ResourceName": "John Doe",
      "ResourceRole": "Project Manager",
      "PrimaryFlag": true
    },
    {
      "ResourceName": "Jane Smith",
      "ResourceRole": "Budget Analyst",
      "PrimaryFlag": false
    }
  ],
  "count": 2,
  "hasMore": false
}
```

### Example 4: Baseline Budget Finder

**Request**:
```http
GET /fscmRestApi/resources/11.13.18.05/projectBudgets?finder=CurrentBaselineProjectBudgetFinder;ProjectId=300000046731247,FinancialPlanType=Cost Budget
Authorization: Basic <credentials>
Content-Type: application/json
Accept: application/json
```

**Use Case**: Get only the current baseline budget version

## 🔄 Pagination Example

### Page 1 (First 25 records)
```http
GET /fscmRestApi/resources/11.13.18.05/projectBudgets?limit=25&offset=0
```

### Page 2 (Next 25 records)
```http
GET /fscmRestApi/resources/11.13.18.05/projectBudgets?limit=25&offset=25
```

### Page 3 (Next 25 records)
```http
GET /fscmRestApi/resources/11.13.18.05/projectBudgets?limit=25&offset=50
```

## 🎯 Best Practices

### 1. Use Field Selection
Always specify `fields` parameter to reduce response size:
```
fields=ProjectId,ProjectName,TotalCost
```

### 2. Implement Pagination
For large datasets, use pagination:
```
limit=50&offset=0
```

### 3. Sort Results
Use `orderBy` for consistent ordering:
```
orderBy=PlanVersionNumber:desc
```

### 4. Handle Errors Gracefully
Always check HTTP status codes and parse error responses.

### 5. Use HTTPS
Always use HTTPS URLs for secure communication.

### 6. Cache Responses
Cache responses when appropriate to reduce API calls.

### 7. Rate Limiting
Implement rate limiting to avoid overwhelming the API.

## 📚 Additional Resources

- [Oracle Fusion Cloud REST API Documentation](https://docs.oracle.com/en/cloud/saas/project-management/25d/fapap/)
- [Oracle REST API Best Practices](https://docs.oracle.com/en/cloud/saas/project-management/25d/fapap/rest-api-best-practices.html)
- [Oracle Cloud Security Guide](https://docs.oracle.com/en/cloud/saas/project-management/security/)

---

**Last Updated**: 2026-05-17  
**API Version**: 11.13.18.05  
**Built for IBM BOB | Oracle Fusion Cloud PPM Integration**