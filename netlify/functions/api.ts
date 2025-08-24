import express, { Router } from "express";
import serverless, { Handler } from "serverless-http";
// import { Handler } from "@netlify/functions";
const isServerless = () => {
  return process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NETLIFY;
};
const api = express();
api.use(express.json());
api.use(express.urlencoded({ extended: true }));
api.use((req, res, next) => {
  if (isServerless()) {
   if (req.body instanceof Buffer) {
      try {
        // Convert Buffer to string
        const bodyString = req.body.toString();

        // Check if it's JSON format
        if (bodyString.trim().startsWith("{")) {
          req.body = JSON.parse(bodyString);
          console.log("Parsed Body as JSON:", req.body);
        } else {
          // If not JSON, assume it's URL-encoded and parse it
          const urlEncodedData = new URLSearchParams(bodyString);
          const parsedData = Object.fromEntries(urlEncodedData.entries());
          req.body = parsedData;
          console.log("Parsed Body as URL-encoded:", req.body);
        }
      } catch (error) {
        console.error("Error parsing request body:", error);
    //   return res.status(401).json({ error: 'Invalid JSON data' });
    }
  }
  }
  console.log("Parsed Body:", req.body,);
  next();
});
const router = Router();
router.get("/hello", (req, res) =>
  res.send(`
        <html>
            <body>
                <h1>Send Data to Server</h1>
                <form action="/hello" method="POST">
                    <label for="name">Your Name:</label>
                    <input type="text" id="name" name="name" required />
                    <button type="submit">Submit</button>
                </form>
            </body>
        </html>
    `)
);
router.post("/hello", (req: any, res) => {
  console.log("raw body:", req.body, req?.apiGateway?.event?.body); // 👀 debug log
  res.json({
    message: "Hello World!",
    body: req.body,
    apiGateway: req?.apiGateway?.event?.body,
  });
});

api.use("/", router);

export const handler: Handler = serverless(api);
