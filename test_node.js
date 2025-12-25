console.log("Hello from Node");
import { createServer } from 'http';
try {
  const server = createServer((req, res) => {
    res.writeHead(200);
    res.end('ok');
  });
  server.listen(5174, () => {
    console.log("Server listening on 5174");
    // Keep it running for a second then exit
    setTimeout(() => process.exit(0), 1000);
  });
} catch (e) {
  console.error(e);
}
