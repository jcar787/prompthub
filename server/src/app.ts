import express from "express";
import summariesRouter from "./features/summaries/summary.routes";

const app = express()
app.use(express.json())

// Feature routes
app.use("/api/summaries", summariesRouter)


export default app
