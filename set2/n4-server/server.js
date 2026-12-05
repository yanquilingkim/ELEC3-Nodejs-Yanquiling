
// Name: Kimber Yanquiling
// Section: IV-BSIT B
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

// Import the http module
const http = require("http");

// Set the port number
const PORT = 8000;

// Create the server
const server = http.createServer((request, response) => {

  // Check if the requested URL is the home page
  if (request.url === "/") {

    // Send status code and content type
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    // Send the response to the browser
    response.end("<h1>Home</h1><p>Name: Kimber Yanquiling</p><p>Section: IV-BSIT B</p>");
  }

});

// Start the server
server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
