import dns from "node:dns";
import mongoose from "mongoose";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (process.env.NODE_ENV !== "production") {
  global.mongooseCache = cached;
}

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error("MONGODB_URI is missing from .env.local");
  }

  return uri;
}

function isSrvDnsError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;

  const code = (error as NodeJS.ErrnoException).code;
  const message = error.message.toLowerCase();

  return (
    message.includes("querysrv") &&
    (code === "ECONNREFUSED" ||
      code === "ETIMEOUT" ||
      code === "ENOTFOUND" ||
      message.includes("econnrefused") ||
      message.includes("etimeout") ||
      message.includes("enotfound"))
  );
}

function configureFallbackDns(): void {
  const configuredServers = process.env.MONGODB_DNS_SERVERS
    ?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  const servers = configuredServers?.length
    ? configuredServers
    : ["1.1.1.1", "8.8.8.8"];

  try {
    dns.setServers(servers);
  } catch (error) {
    console.warn("Unable to configure fallback DNS servers:", error);
  }
}

async function createConnection(uri: string): Promise<typeof mongoose> {
  return mongoose.connect(uri, {
    bufferCommands: false,
    serverSelectionTimeoutMS: 15_000,
    connectTimeoutMS: 15_000,
    socketTimeoutMS: 45_000,
    maxPoolSize: 10,
    minPoolSize: 0,
    family: 4,
  });
}

export async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;

  const uri = getMongoUri();

  if (!cached.promise) {
    cached.promise = createConnection(uri).catch(async (error: unknown) => {
      // Some Windows/ISP DNS resolvers refuse MongoDB Atlas SRV lookups.
      // Retry once using Cloudflare/Google DNS before failing the request.
      if (uri.startsWith("mongodb+srv://") && isSrvDnsError(error)) {
        console.warn(
          "MongoDB SRV DNS lookup failed. Retrying with fallback DNS servers.",
        );
        configureFallbackDns();
        return createConnection(uri);
      }

      throw error;
    });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;

    if (isSrvDnsError(error)) {
      throw new Error(
        "MongoDB DNS connection failed. Restart the app and try again. If it continues, set Windows DNS to 1.1.1.1 or use a mobile hotspot.",
      );
    }

    throw error;
  }
}
