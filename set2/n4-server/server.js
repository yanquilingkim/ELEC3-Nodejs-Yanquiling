
// Name: Kimber Yanquiling
// Section: IV-BSIT-B
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

// Import the http module
const http = require("http");

// Set the port number
const PORT = 8000;

// Create the server
const server = http.createServer((request, response) => {

  // Home route
  if (request.url === "/") {
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    response.end("<h1>Home</h1><p>Name: Kimber Yanquiling</p><p>Section: IV-BSIT B</p>");
  }

  // About route
  else if (request.url === "/about") {
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    response.end("<h1>About</h1><p>From IV BSIT-B at Pangasinan State University.</p>");
  }

  // Contact route
  else if (request.url === "/contact") {
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    response.end("<h1>Contact</h1><p>yanquiling@gmail.com.</p>");
  }

  // 404 route for unknown pages
  else {
    response.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8"
    });

    response.end("<h1>404 - Page Not Found</h1>");
  }

});

// Start the server
server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
