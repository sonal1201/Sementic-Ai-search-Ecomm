
---

# 🛍️ AI Ecommerce Search

**Next.js + Pinecone + HuggingFace Semantic Search Engine**

This project is a modern ecommerce frontend that uses **AI embeddings** to power product search. Instead of traditional keyword matching, the system understands meaning — so searching for `"running shoes"` also finds `"Pegasus Nike sneakers"` or `"lightweight athletic footwear"`.

Built with:

* **Next.js (App Router + Server Actions)**
* **HuggingFace Inference API (Embeddings)**
* **Pinecone Vector Database**
* **TypeScript**
* **TailwindCSS**
* **React Server Components**

---

## 🚀 Features

* 🔍 **Semantic AI Search** (not just keyword filtering)
* ⚡ **Instant product grid updates**
* 🧠 HuggingFace embeddings for natural language similarity
* 📦 Vector similarity ranking with Pinecone
* 🖼️ Product cards with price, rating, stock status & images
* 🧩 Clean modular architecture
* 🎯 Fully typed using TypeScript
* 🔧 Easy to extend with filters, cart, auth, or backend CMS

---

## 🧠 How It Works

1. A product dataset is stored in Pinecone with embeddings generated from the product name + description.
2. When the user types a query, the backend generates an embedding using HuggingFace.
3. Pinecone performs a **vector similarity search**, returning the most relevant matches.
4. The UI displays results sorted by similarity score — even if the words don’t match exactly.

Example:

```
search: "winter jacket for women"

→ returns: "Zara Puffer Coat", "Nike Thermal Parka", "Uniqlo Heat Vest"
```

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repo

```sh
git clone <repo-url>
cd ai-ecommerce
```

### 2️⃣ Install dependencies

```sh
npm install
```

### 3️⃣ Create an `.env.local`

```env
HF_TOKEN=your_huggingface_api_key
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2
PINECONE_INDEX=products-index
PINECONE_API_KEY=your_pinecone_key
PINECONE_ENVIRONMENT=your_region
```

> Make sure the Pinecone index uses the same dimensionality as the embedding model you're using.

---

## 🧩 API Route

File: `src/app/api/search/route.ts`

This endpoint:

* Receives the search term
* Generates an embedding using HuggingFace
* Queries Pinecone
* Normalizes metadata
* Returns ranked products

---

## 📁 Project Structure

```
src/
 ├─ app/
 │   ├─ api/search/route.ts   → Semantic search endpoint
 │   ├─ page.tsx              → Homepage + result layout
 │   └─ components/
 │        ├─ SearchFilter.tsx → Search input UI
 │        ├─ ProductGrid.tsx  → Product results container
 │        └─ ProductCard.tsx  → Individual product card
 ├─ types/                    → TypeScript models
 └─ lib/                      → Pinecone client + utils
```

---

## 🧪 Example Query

```
/api/search (POST)

{
  "query": "shoes for running"
}
```

Example Response:

```json
[
  {
    "id": "shoe_001",
    "name": "Nike Pegasus 40",
    "price": 129.99,
    "brand": "Nike",
    "rating": 4.8,
    "colors": ["black", "blue"],
    "inStock": true,
    "description": "High-performance running trainer..."
  }
]
```

---

## 🧭 Next Improvements

| Feature                                | Difficulty | Notes                          |
| -------------------------------------- | ---------- | ------------------------------ |
| 🛒 Cart & Checkout                     | ⭐⭐         | Local storage or Supabase      |
| ❤️ Wishlist                            | ⭐          | Heart button + stored session  |
| 🎚️ Filters (brand, size, gender)      | ⭐⭐         | UI + query re-ranking          |
| 🗣️ Autocomplete + instant suggestions | ⭐⭐⭐        | Debounced Pinecone querying    |
| 🔥 AI Reranking (OpenAI / Cohere)      | ⭐⭐⭐⭐       | Improve result quality further |

### 🧲 Summary

This project demonstrates how traditional ecommerce search can be replaced with AI-powered semantic search. The result is more human-like, intuitive, and conversion-friendly product discovery.

---
