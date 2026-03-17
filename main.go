package main

import (
	"fmt"
	"io"
	"net/http"
)

var chatApi = "https://framework.dennisaldana.com"

func messagesHandler(w http.ResponseWriter, r *http.Request) {

	if r.Method == "GET" {
		resp, _ := http.Get(chatApi + "/api/messages")
		defer resp.Body.Close()

		io.Copy(w, resp.Body)

	} else if r.Method == "POST" {
		resp, _ := http.Post(chatApi+"/api/messages", "application/json", r.Body)
		defer resp.Body.Close()

		io.Copy(w, resp.Body)
	}

}

func main() {
	http.Handle("/", http.FileServer(http.Dir("static")))
	http.HandleFunc("/api/messages", messagesHandler)

	fmt.Println("Server running on port 8000")
	http.ListenAndServe(":8000", nil)
}