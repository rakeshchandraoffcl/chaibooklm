import express from "express";
import "dotenv/config";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";

const app = express();

app.all("/api/auth/{*any}", toNodeHandler(auth));
app.use(express.json());
app.disable("x-powered-by");
const PORT = process.env.PORT || 8081;

app.get("/", (req, res) => {
	res.send("Hello World");
});

app.get("/health", (req, res) => {
	res.status(200).json({ message: "OK" });
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
