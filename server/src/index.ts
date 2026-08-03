import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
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
