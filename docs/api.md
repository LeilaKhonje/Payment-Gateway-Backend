# API Documentation

> Status: Planned. Endpoints not implemented yet.
> This file will be updated with real request/response examples
> after controllers are developed and tested in Swagger/Postman.

Base URL: `http://localhost:8080`

| Method | Endpoint | Auth | Purpose | Status |
| --- | --- | --- | --- | --- |
| POST | /api/auth/register | None | Register merchant account | Planned |
| POST | /api/auth/login | None | Login, return JWT | Planned |
| GET | /api/merchants/me | JWT | Get merchant profile and API key | Planned |
| POST | /api/payments | API key | Create payment, status PENDING | Planned |
| GET | /api/payments | JWT | List merchant payments | Planned |
| GET | /api/payments/{id} | JWT | Get one payment | Planned |
| POST | /api/payments/{id}/checkout | Checkout token | Customer pays via mobile money simulator | Planned |
| POST | /api/webhooks/mobile-money | Provider | Receive SUCCESS/FAILED result | Planned |

## Payment statuses
PENDING, SUCCESS, FAILED, CANCELLED