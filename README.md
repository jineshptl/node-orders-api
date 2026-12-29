# Node Orders API

[![Security](https://github.com/jineshptl/node-orders-api/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/jineshptl/node-orders-api/actions/workflows/security.yml)

Checked by [security-platform](https://github.com/jineshptl/security-platform).

Small Express app to test my security-platform. Fake data.

```bash
npm ci
npm start
curl http://127.0.0.1:3000/health
```

## How it works

    request -> index.js -> fake orders
    pull request -> scan -> merge

## Files

- `index.js`: the API, has `/health` and `/orders`
- `package.json`: packages it needs
- `package-lock.json`: exact versions, the scan reads this
- `.github/workflows/security.yml`: runs the security scan
