# Database ERD

Payment statuses: `pending`, `successful`, `failed`, `cancelled`

```mermaid
erDiagram
    users ||--|| merchants : "has"
    merchants ||--o{ payments : "creates"
    payments ||--o{ transactions : "has attempts"
    payments ||--o{ webhooks : "receives"

    users {
        bigint id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar role
        datetime created_at
    }

    merchants {
        bigint id PK
        bigint user_id FK
        varchar business_name
        varchar api_key UK
        datetime created_at
    }

    payments {
        bigint id PK
        bigint merchant_id FK
        decimal amount
        varchar currency
        varchar status
        varchar reference UK
        varchar description
        datetime created_at
    }

    transactions {
        bigint id PK
        bigint payment_id FK
        varchar provider_reference
        varchar method
        varchar status
        datetime paid_at
    }

    webhooks {
        bigint id PK
        bigint payment_id FK
        varchar event_type
        text payload
        datetime received_at
    }
```

## Tables

| Table | Purpose |
| --- | --- |
| Users | Login accounts for merchants/admin |
| Merchants | Business profile linked to a user, holds API key |
| Payments | Payment created by merchant, waiting for checkout |
| Transactions | Actual payment attempt via provider, e.g. mobile money/card |
| Webhooks | Events received from provider confirming success/fail |

## Relationships

- One user has one merchant profile
- One merchant creates many payments
- One payment can have many transaction attempts if first fails
- One payment can receive many webhook events
