# Backend coverage floor

The extracted Trackus backend has an aggregate Go statement-coverage floor of
**84.3%**. It was measured with:

```shell
cd backend
go test ./... -coverprofile=coverage.out
go tool cover -func=coverage.out
```

`backend-ci.yml` enforces the floor before Standard Go CI (lint, test, build,
and `backend/v*` auto-tagging). The floor is non-decreasing: raise it when
coverage improves, never lower it to admit a regression.
