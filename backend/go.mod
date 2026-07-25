module github.com/sneat-co/trackus/backend

go 1.26.1

require (
	github.com/dal-go/dalgo v0.63.2
	github.com/sneat-co/sneat-core-modules v0.53.6
	github.com/sneat-co/sneat-go-core v0.60.4
	github.com/stretchr/testify v1.11.1
	github.com/strongo/decimal v0.1.2
	github.com/strongo/delaying v0.2.3
	github.com/strongo/logus v0.4.1
	github.com/strongo/random v0.0.1
	github.com/strongo/strongoapp v0.31.48
	github.com/strongo/validation v0.0.10
	go.uber.org/mock v0.6.0
)

require github.com/sneat-co/ext-contactus/backend v0.1.7 // indirect

require (
	github.com/RoaringBitmap/roaring/v2 v2.22.0 // indirect
	github.com/bits-and-blooms/bitset v1.24.6 // indirect
	github.com/crediterra/money v0.3.3 // indirect
	github.com/dal-go/record v0.1.0
	github.com/davecgh/go-spew v1.1.1 // indirect
	github.com/kr/text v0.2.0 // indirect
	github.com/mschoch/smat v0.2.0 // indirect
	github.com/pmezard/go-difflib v1.0.0 // indirect
	github.com/sneat-co/ext-trackus/backend v0.0.0-00010101000000-000000000000
	github.com/sneat-co/sneat-go-core/convospec v0.0.0 // indirect
	github.com/strongo/analytics v0.2.5 // indirect
	github.com/strongo/slice v0.3.5 // indirect
	gopkg.in/yaml.v3 v3.0.1 // indirect
)

replace github.com/sneat-co/ext-trackus/backend => ../../ext-trackus/backend

replace github.com/sneat-co/sneat-go-core/convospec => ../../sneat-go-core/convospec
