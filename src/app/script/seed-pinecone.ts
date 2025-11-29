import { InferenceClient } from "@huggingface/inference"
import { config } from "dotenv"
import path from "path"
import { getPineconeClient } from "../lib/pinecone"
config({ path: path.resolve(__dirname, "../../../.env") })
import products from "../data/product.json"


const seedPinecone = async () => {
    try {
        const indexName = process.env.PINECONE_INDEX || ""
        const pinecone = getPineconeClient()
        const index = pinecone.Index(indexName)
        const hf = new InferenceClient(process.env.HF_TOKEN)

        //batchWize Embbeding
        const batchSize = 10
        for (let i = 0; i < products.length; i += batchSize) {
            const batch = products.slice(i, i + batchSize)

            //generate Embedding
            const embeddings = await hf.featureExtraction({
                model: process.env.EMBEDDING_MODEL,
                inputs: batch.map((p) => `${p.name}: ${p.description}`)
            })

            //upsert to pineconeDb
            const upsertReq = batch.map((product, idx) => ({
                id: product.id,
                //the value should always a number 
                values: Array.isArray(embeddings[idx])
                    ? embeddings[idx].flat(Infinity) as number[]
                    : [embeddings[idx] as number],
                metadata: {
                    ...product,
                    colors: product.colors.join("|"),
                    features: product.features.join("|"),
                    sizes: product.sizes.join("|")
                }
            }))

            await index.upsert(upsertReq)

            console.log(`processedBatch: ${i / batchSize + 1}`)

        }

        console.log("db seeded Successfully")
    } catch (error) {
        console.error("Error while seeding the pinecone", error)
        process.exit()
    }
}

seedPinecone()