import { createClient } from "redis";

// Create Redis client
const client = createClient({
  url: "redis://localhost:6379",
});

// Connect Redis
client.connect();

export default client;

import redis from "@/lib/redis";

export default async function Home() {
  
  // Increase visitor count
  await redis.incr("visitors");

  // Get current count
  const visitors = await redis.get("visitors");

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      
      <div className="bg-zinc-900 p-10 rounded-3xl border border-zinc-800 text-center">
        
        <h1 className="text-5xl font-bold mb-6">
          Redis Visitor Counter
        </h1>

        <p className="text-zinc-400 text-lg mb-8">
          Real-time visitors stored in Redis
        </p>

        <div className="text-7xl font-bold text-cyan-400">
          {visitors}
        </div>
      </div>
    </div>
  );
}