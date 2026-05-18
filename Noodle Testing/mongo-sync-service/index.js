import { MongoClient } from "mongodb";

const SOURCE_DB_URI = process.env.SOURCE_DB_URI;
const SOURCE_DB_NAME = process.env.SOURCE_DB_NAME;

const TARGET_DB_URI = process.env.TARGET_DB_URI;
const TARGET_DB_NAME = process.env.TARGET_DB_NAME;

let SYNC_COLLECTIONS = process.env.SYNC_COLLECTIONS?.split(",") || [];

if (!SOURCE_DB_URI || !TARGET_DB_URI) {
    console.error("❌ Missing environment variables. Check docker-compose.");
    process.exit(1);
}

/* -----------------------------------------------------
   PRIORITY ORDER (highest → lowest)
------------------------------------------------------ */
const priorityOrder = [
    "v2-token",
    "v2-token-overview",
    "user",
    "ai_conversations",
    "token_favorite",
    "user_activity_logs",
    "v4_x_tweets",
    "v5_reddit_post_engagement",
    "v3_x_tweets",
    "v3_x_users",
    "v4_github_recent_commits",
    "v4_youtube_videos",
    "commodities",
    "stocks" // lowest priority,
];

// Apply priority sorting
SYNC_COLLECTIONS = SYNC_COLLECTIONS.sort(
    (a, b) => priorityOrder.indexOf(a) - priorityOrder.indexOf(b)
);

const BATCH_SIZE = 5000;
const WAIT_BETWEEN_RECONNECT = 5000;

/* -----------------------------------------------------
   Initial Sync (Stream + Batch Insert)
------------------------------------------------------ */
async function initialSync(sourceDb, targetDb, collectionName) {
    console.log(`\n🚀 Initial sync: ${collectionName}`);

    const sourceCol = sourceDb.collection(collectionName);
    const targetCol = targetDb.collection(collectionName);

    const cursor = sourceCol.find({});
    let batch = [];
    let total = 0;

    while (await cursor.hasNext()) {
        batch.push(await cursor.next());

        if (batch.length >= BATCH_SIZE) {
            await flushBatch(targetCol, batch);
            total += batch.length;
            console.log(`   → Batch synced: ${batch.length} | Total: ${total}`);
            batch = [];
        }
    }

    if (batch.length > 0) {
        await flushBatch(targetCol, batch);
        total += batch.length;
    }

    console.log(`✅ Done initial sync for ${collectionName} | ${total} docs`);
}

async function flushBatch(targetCol, batch) {
    await targetCol.bulkWrite(
        batch.map(doc => ({
            replaceOne: {
                filter: { _id: doc._id },
                replacement: doc,
                upsert: true
            }
        })),
        { ordered: false }
    );
}

/* -----------------------------------------------------
   Watch realtime changes
------------------------------------------------------ */
async function watchCollection(sourceDb, targetDb, collectionName) {
    console.log(`👀 Watching realtime changes: ${collectionName}`);

    const sourceCol = sourceDb.collection(collectionName);
    const targetCol = targetDb.collection(collectionName);

    const changeStream = sourceCol.watch([], { fullDocument: "updateLookup" });

    changeStream.on("change", async change => {
        try {
            if (["insert", "replace", "update"].includes(change.operationType)) {
                await targetCol.updateOne(
                    { _id: change.fullDocument._id },
                    { $set: change.fullDocument },
                    { upsert: true }
                );
            }
            if (change.operationType === "delete") {
                await targetCol.deleteOne({ _id: change.documentKey._id });
            }
        } catch (err) {
            console.error(`❌ Sync error [${collectionName}]:`, err.message);
        }
    });

    changeStream.on("error", err => {
        console.error(`❌ ChangeStream error (${collectionName}):`, err.message);
    });
}

/* -----------------------------------------------------
   MAIN STARTUP
------------------------------------------------------ */
async function startSync() {
    console.log("🔄 Starting Mongo Sync Service...");
    console.log("📌 SYNC_COLLECTIONS (sorted by priority):", SYNC_COLLECTIONS);

    let sourceClient, targetClient;

    while (true) {
        try {
            console.log("\n⏳ Connecting to SOURCE DB...");
            sourceClient = new MongoClient(SOURCE_DB_URI, { maxPoolSize: 20 });
            await sourceClient.connect();
            const sourceDb = sourceClient.db(SOURCE_DB_NAME);
            console.log("✅ SOURCE connected");

            console.log("⏳ Connecting to TARGET DB...");
            targetClient = new MongoClient(TARGET_DB_URI, { maxPoolSize: 20 });
            await targetClient.connect();
            const targetDb = targetClient.db(TARGET_DB_NAME);
            console.log("✅ TARGET connected");

            // Initial sync in priority order
            for (const col of SYNC_COLLECTIONS) {
                await initialSync(sourceDb, targetDb, col);
            }

            // Realtime watchers
            for (const col of SYNC_COLLECTIONS) {
                watchCollection(sourceDb, targetDb, col);
            }

            console.log("\n🎉 Realtime Sync Service running!");
            break;

        } catch (err) {
            console.error("❌ Connection failed, retrying in 5s...", err.message);
            await new Promise(r => setTimeout(r, WAIT_BETWEEN_RECONNECT));
        }
    }
}

startSync();