import { db } from "../src/lib/db";
import { summaries } from "../src/features/summaries/summary.model";

async function main() {
    const result = await db.select().from(summaries);
    console.log(result);
}

main().then(() => process.exit(0));
