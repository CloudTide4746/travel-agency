const endpoint = process.env.VITE_APPWRITE_PROJECT_ENDPOINT || "";
const projectId = process.env.VITE_APPWRITE_ID || "";
const databaseId = process.env.VITE_APPWRITE_DATABASEID || "";
const apiKey = process.env.VITE_APPWRITE_SECRET || "";
const collectionId = "trips";

if (!endpoint || !projectId || !databaseId || !apiKey) {
    throw new Error("缺少 Appwrite 环境变量，请检查 .env.local 中的 VITE_APPWRITE_* 配置");
}

const headers = {
    "X-Appwrite-Project": projectId,
    "X-Appwrite-Key": apiKey,
    "Content-Type": "application/json",
};

async function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(path, options = {}) {
    const response = await fetch(`${endpoint}${path}`, {
        ...options,
        headers: {
            ...headers,
            ...(options.headers || {}),
        },
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
        const error = new Error(data?.message || `Request failed: ${response.status}`);
        error.status = response.status;
        error.payload = data;
        throw error;
    }

    return data;
}

async function ensureCollection() {
    try {
        const existing = await request(`/databases/${databaseId}/collections/${collectionId}`, {
            method: "GET",
        });
        console.log(`集合已存在: ${existing.name} (${existing.$id})`);
        return existing;
    } catch (error) {
        if (error.status !== 404) throw error;
    }

    const created = await request(`/databases/${databaseId}/collections`, {
        method: "POST",
        body: JSON.stringify({
            collectionId,
            name: "Trips",
            permissions: [
                'read("any")',
                'create("users")',
                'update("users")',
                'delete("users")'
            ],
            documentSecurity: false,
            enabled: true,
        }),
    });

    console.log(`集合创建成功: ${created.name} (${created.$id})`);
    return created;
}

async function createAttribute(type, key, payload) {
    try {
        const result = await request(`/databases/${databaseId}/collections/${collectionId}/attributes/${type}`, {
            method: "POST",
            body: JSON.stringify(payload),
        });
        console.log(`属性创建请求已提交: ${key}`);
        await sleep(500);
        return result;
    } catch (error) {
        if ((error.payload?.message || "").includes("already exists")) {
            console.log(`属性已存在，跳过: ${key}`);
            return null;
        }
        throw error;
    }
}

async function ensureAttributes() {
    await createAttribute("string", "name", {key: "name", size: 255, required: true});
    await createAttribute("string", "description", {key: "description", size: 5000, required: true});
    await createAttribute("string", "estimatedPrice", {key: "estimatedPrice", size: 255, required: true});
    await createAttribute("integer", "duration", {key: "duration", required: true, min: 1});
    await createAttribute("string", "budget", {key: "budget", size: 100, required: true});
    await createAttribute("string", "travelStyle", {key: "travelStyle", size: 100, required: true});
    await createAttribute("string", "interests", {key: "interests", size: 255, required: true});
    await createAttribute("string", "groupType", {key: "groupType", size: 100, required: true});
    await createAttribute("string", "country", {key: "country", size: 100, required: true});
    await createAttribute("string", "imageUrls", {key: "imageUrls", size: 2000, required: true, array: true});
    await createAttribute("string", "bestTimeToVisit", {key: "bestTimeToVisit", size: 100, required: false, array: true});
    await createAttribute("string", "weatherInfo", {key: "weatherInfo", size: 255, required: false, array: true});
    await createAttribute("string", "locationCity", {key: "locationCity", size: 120, required: true});
    await createAttribute("string", "locationCoordinates", {key: "locationCoordinates", size: 120, required: true});
    await createAttribute("string", "locationOpenStreetMap", {key: "locationOpenStreetMap", size: 2000, required: false});
    await createAttribute("string", "payment_link", {key: "payment_link", size: 2000, required: false});
    await createAttribute("string", "itineraryJson", {key: "itineraryJson", size: 20000, required: false});
    await createAttribute("float", "rating", {key: "rating", required: false, min: 0, max: 5});
    await createAttribute("integer", "reviewCount", {key: "reviewCount", required: false, min: 0});
    await createAttribute("integer", "bookmarks", {key: "bookmarks", required: false, min: 0});
    await createAttribute("string", "includedServices", {key: "includedServices", size: 255, required: false, array: true});
    await createAttribute("string", "excludedServices", {key: "excludedServices", size: 255, required: false, array: true});
    await createAttribute("string", "travelTips", {key: "travelTips", size: 255, required: false, array: true});
    await createAttribute("string", "creatorName", {key: "creatorName", size: 120, required: false});
    await createAttribute("string", "creatorAvatar", {key: "creatorAvatar", size: 2000, required: false});
    await createAttribute("datetime", "tripCreatedAt", {key: "tripCreatedAt", required: false});
    await createAttribute("datetime", "tripUpdatedAt", {key: "tripUpdatedAt", required: false});
    await createAttribute("string", "status", {key: "status", size: 40, required: false});
}

async function createIndex(key, payload) {
    try {
        const result = await request(`/databases/${databaseId}/collections/${collectionId}/indexes`, {
            method: "POST",
            body: JSON.stringify(payload),
        });
        console.log(`索引创建请求已提交: ${key}`);
        await sleep(500);
        return result;
    } catch (error) {
        if ((error.payload?.message || "").includes("already exists")) {
            console.log(`索引已存在，跳过: ${key}`);
            return null;
        }
        throw error;
    }
}

async function ensureIndexes() {
    await createIndex("idx_trip_name", {key: "idx_trip_name", type: "key", attributes: ["name"]});
    await createIndex("idx_trip_country", {key: "idx_trip_country", type: "key", attributes: ["country"]});
    await createIndex("idx_trip_budget", {key: "idx_trip_budget", type: "key", attributes: ["budget"]});
    await createIndex("idx_trip_travel_style", {key: "idx_trip_travel_style", type: "key", attributes: ["travelStyle"]});
    await createIndex("idx_trip_status", {key: "idx_trip_status", type: "key", attributes: ["status"]});
}

async function main() {
    await ensureCollection();
    await ensureAttributes();
    await ensureIndexes();
    console.log("Trip 集合初始化完成");
}

main().catch((error) => {
    console.error("Trip 集合初始化失败:", error.payload || error);
    process.exit(1);
});
