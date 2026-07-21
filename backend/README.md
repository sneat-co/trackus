# Trackus backend

Trackus domain, API, storage, and application module. Module path:
`github.com/sneat-co/trackus/backend`.

This module owns Trackus DBOs, DAL, DTOs, HTTP handlers, and facades. It has no
dependency on `sneat-go` or a sibling product backend. Cross-extension data is
accessed through Trackus-owned ports; the executable composition in
`sneat-go/pkg/modules/trackus` supplies concrete bindings. Bot delivery belongs
to `sneat-bots/extensions/trackus`.

`bot4trackus` is the bot-facing application and presentation boundary. Its
service owns Trackus persistence queries and maps Contactus data through the
Trackus-owned contact port; Sneat-Go supplies the concrete Contactus binding.

Run `go test ./...` and `go vet ./...` from this directory.
