# Wallet

Run `make up` or `docker compose up`. Both start PostgreSQL and two NestJS replicas behind nginx.
Open [GraphQL](http://localhost:3000/graphql) or set `WALLET_PORT` to change the port.

Use `make up background=yes` to run in the background, `make logs` to follow both replicas and `make down` to stop them. The database is preserved.

Run the tests with `npm ci` and `npm test` on Node.js 24.

## Account balances

```graphql
query {
  user(name: "Alice") {
    name
    accounts {
      id
      currency
      balance
      available
    }
  }
}
```

`balance` is the sum of completed credits minus completed debits.
`available` also deducts open outgoing holds.
A completed or failed payment linked to a hold releases the full hold.

## Results

### Alice

```json
{
  "data": {
    "user": {
      "name": "Alice",
      "accounts": [
        {
          "id": 101,
          "currency": "USD",
          "balance": 5723.68,
          "available": 5423.68
        },
        {
          "id": 102,
          "currency": "USD",
          "balance": 501.23,
          "available": 301.23
        },
        {
          "id": 103,
          "currency": "EUR",
          "balance": 972.62,
          "available": 972.62
        },
        {
          "id": 104,
          "currency": "GBP",
          "balance": 0,
          "available": 0
        }
      ]
    }
  }
}
```

### Bob

```json
{
  "data": {
    "user": {
      "name": "Bob",
      "accounts": [
        {
          "id": 201,
          "currency": "USD",
          "balance": 620.57,
          "available": 560.57
        },
        {
          "id": 202,
          "currency": "EUR",
          "balance": 309.4,
          "available": 309.4
        },
        {
          "id": 203,
          "currency": "EUR",
          "balance": 150,
          "available": 116.67
        }
      ]
    }
  }
}
```

### Charlie

```json
{
  "data": {
    "user": {
      "name": "Charlie",
      "accounts": [
        {
          "id": 301,
          "currency": "USD",
          "balance": 1047.23,
          "available": 1047.23
        },
        {
          "id": 302,
          "currency": "GBP",
          "balance": 0,
          "available": 0
        }
      ]
    }
  }
}
```
