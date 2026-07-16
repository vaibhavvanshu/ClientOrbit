# CRM Platform API Documentation

## Authentication APIs

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /auth/register | Register a new user | ❌ |
| POST | /auth/login | Login and receive JWT | ❌ |
| GET | /auth/me | Get logged-in user details | ✅ |
| POST | /auth/logout | Logout (client removes token) | ✅ |

---

## User APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | Get all users |
| GET | /users/{id} | Get user by ID |
| POST | /users | Create user |
| PUT | /users/{id} | Update user |
| DELETE | /users/{id} | Delete user |

---

## Customer APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /customers | Get all customers |
| GET | /customers/{id} | Get customer by ID |
| POST | /customers | Create customer |
| PUT | /customers/{id} | Update customer |
| DELETE | /customers/{id} | Delete customer |

---

## Contact APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /contacts | Get all contacts |
| GET | /contacts/{id} | Get contact by ID |
| POST | /contacts | Create contact |
| PUT | /contacts/{id} | Update contact |
| DELETE | /contacts/{id} | Delete contact |

---

## Lead APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /leads | Get all leads |
| GET | /leads/{id} | Get lead by ID |
| POST | /leads | Create lead |
| PUT | /leads/{id} | Update lead |
| DELETE | /leads/{id} | Delete lead |
| POST | /leads/{id}/convert | Convert lead to customer |

---

## Deal APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /deals | Get all deals |
| GET | /deals/{id} | Get deal by ID |
| POST | /deals | Create deal |
| PUT | /deals/{id} | Update deal |
| DELETE | /deals/{id} | Delete deal |

---

## Task APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /tasks | Get all tasks |
| GET | /tasks/{id} | Get task by ID |
| POST | /tasks | Create task |
| PUT | /tasks/{id} | Update task |
| DELETE | /tasks/{id} | Delete task |

---

## Activity APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /activities | Get all activities |
| POST | /activities | Add activity |
| GET | /activities/{id} | Get activity by ID |

---

## Document APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /documents/upload | Upload document |
| GET | /documents/{id} | Download document |
| DELETE | /documents/{id} | Delete document |

---

## Dashboard APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /dashboard | Dashboard summary |
| GET | /dashboard/stats | CRM statistics |
| GET | /dashboard/recent | Recent activities |

---

## Audit Log APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /audit-logs | View audit logs |
| GET | /audit-logs/{id} | View a specific audit log |

---

# Authorization Plan

| Role | Permissions |
|------|-------------|
| ADMIN | Full access to all APIs |
| MANAGER | Manage customers, leads, deals, tasks, and view dashboard |
| SALES | Manage assigned customers, leads, deals, and tasks |

---

# Standard HTTP Response Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Resource Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |