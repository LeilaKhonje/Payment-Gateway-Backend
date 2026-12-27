# System Architecture

![System Architecture](architecture.png)

## Overview
Merchant uses dashboard, customer uses checkout page, and merchant
server can call API using API key. All requests go to Spring Boot API.

## Layers

| Layer | Responsibility |
| --- | --- |
| Merchant Dashboard | React frontend, merchant login |
| Customer Checkout | React page, customer pays using one-time token |
| Merchant Server | External system calling API with API key |
| Spring Boot API | Java backend, receives all requests |
| Spring Security | JWT filter, API key filter, Bean Validation (@Valid) |
| REST Controllers | AuthController, MerchantController, PaymentController |
| Service Layer | Payment logic, PENDING to SUCCESS/FAILED, expiry, prevent double payment |
| Repository Layer | Spring Data JPA |
| PostgreSQL Database | Stores users, merchants, payments, transactions, webhooks |
| Mobile Money Simulator | Simulates Airtel Money and TNM Mpamba |
| Webhook Service | Notifies merchant SUCCESS or FAILED |

## Main flow
1. Merchant creates payment
2. Backend saves payment as PENDING
3. Customer pays on checkout page
4. Mobile money simulator returns result
5. Backend updates payment to SUCCESS or FAILED
6. Webhook service notifies merchant server