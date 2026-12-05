// A Go Route Handler (Next.js 16.5 experimental.goRoutes): GET /api/go
// answers from a compiled Go executable instead of Node.js.
// Try /api/go?name=Ada.
package route

import (
	"encoding/json"
	"net/http"
	"runtime"
)

func GET(w http.ResponseWriter, r *http.Request) {
	name := r.URL.Query().Get("name")
	if name == "" {
		name = "world"
	}
	if len(name) > 64 {
		name = name[:64]
	}

	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	json.NewEncoder(w).Encode(map[string]string{
		"message": "Hello, " + name + ", from Go!",
		"go":      runtime.Version(),
	})
}
