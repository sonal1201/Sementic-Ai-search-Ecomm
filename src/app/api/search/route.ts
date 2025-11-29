import { getPineconeClient } from "@/app/lib/pinecone";
import { InferenceClient } from "@huggingface/inference";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
    try {
        const hf = new InferenceClient(process.env.HF_TOKEN);
        const { query } = await req.json();

        // Prevent empty query from calling embeddings
        if (!query || query.trim() === "") {
            return NextResponse.json([]);
        }

        // ---- EMBEDDING MODEL ----
        const response = await hf.featureExtraction({
            model: process.env.EMBEDDING_MODEL,
            inputs: query,
        });

        const normalizeEmbedding = (embedding: any): number[] => {
            if (Array.isArray(embedding)) {
                return Array.isArray(embedding[0]) ? embedding[0] : embedding;
            }
            throw new Error("Invalid embedding format");
        };

        const embedding = normalizeEmbedding(response);

        // ---- PINECONE ----
        const indexName = process.env.PINECONE_INDEX!;
        const pinecone = getPineconeClient();
        const index = pinecone.index(indexName);

        const result = await index.query({
            vector: embedding,
            topK: 10,
            includeMetadata: true,
        });

        // ---- FORMAT RESULTS ----
        const products = result.matches.map((match: any) => {
            const meta = match.metadata ?? {};

            return {
                ...meta,
                colors: typeof meta.colors === "string" ? meta.colors.split("|") : [],
                features: typeof meta.features === "string" ? meta.features.split("|") : [],
                sizes: typeof meta.sizes === "string" ? meta.sizes.split("|") : [],
            };
        });

        return NextResponse.json(products);
    } catch (error: any) {
        console.error("Server Search Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
};
