import { Router } from "express";
import { db } from "../../lib/db";
import { summaries } from "./summary.model";
import { generateSummary } from "./summary.service.ts";
import { eq } from "drizzle-orm";

const router = Router()

// GET /api/summaries -> fetch all summaries
router.get("/", async(_req, res, next) => {
    try {
        const result = await db.select().from(summaries);
        res.json(result);
    } catch (err) {
        next(err)
    }
})

// POST /api/summaries
router.post("/", async(req, res, next) => {
    try {
        const {userId, text} = req.body;
        if (!userId || !text) {
            return res.status(400).json({error: "userId and text are required"})
        }

        const { tlDr, actionItems, sentiment } = await generateSummary(text);

        const [newSummary] = await db.insert(summaries).values({
            userId,
            inputText: text,
            tlDr,
            actionItems,
            sentiment
        }).returning()

        res.status(201).json(newSummary)
    } catch (err) {
        next(err)
    }
})

router.get("/:id", async (req, res, next) => {
    try {
        const { id } = req.params
        const result = await db
            .select()
            .from(summaries)
            .where(eq(summaries.id, Number(id)))

        if (result.length == 0) {
            return res.status(404).json({error: "Summary not found"})
        }
        res.json(result[0]);
    } catch (err) {
        next(err)
    }
})

router.delete("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const [deleted] = await db
            .delete(summaries)
            .where(eq(summaries.id, Number(id)))
            .returning();

        if (!deleted) {
            return res.status(404).json({error: "Summary not found"})
        }

        res.json({message: "Summary deleted", deleted})
    } catch (err) {
        next(err)
    }
})

router.put("/:id", async (req, res, next) => {
    try {
        const { id } = req.params;
        const { tlDr, actionItems, sentiment } = req.body;

        if (!tlDr && !actionItems && !sentiment) {
            return res.status(400).json({error: "At least one field is require to update"});
        }
        const [updated] = await db
            .update(summaries)
            .set({
                ...(tlDr && { tlDr }),
                ...(actionItems && { actionItems}),
                ...(sentiment && {sentiment})
            })
            .where(eq(summaries.id, Number(id)))
            .returning()

        if (!updated) {
            res.status(404).json({error: "Summary not found"});
        }

        res.json(updated);
    } catch(err) {
        next(err);
    }
})

export default router
