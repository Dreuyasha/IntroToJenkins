const http = require('http');

const server = http.createServer((req, res) => {
  res.write("Hello from my CI/CD Pipeline!");
  res.end();
});

server.listen(3000);
