import express from "express";
import cors from "cors";
import summariesRouter from "./features/summaries/summary.routes";

const app = express()
app.use(express.json())
app.use(cors({origin: "http://localhost:5173"}))

// Feature routes
app.use("/api/summaries", summariesRouter)


export default app
