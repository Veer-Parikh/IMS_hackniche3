import express from "express";
import session from "express-session";
import passport from "passport";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./modules/user/userRoutes.js";
import warehouseRoutes from "./modules/warehouse/warehouseRoutes.js";
import clientRoutes from './modules/client/clientRoutes.js';
import clientProductRoutes from './modules/clientProduct/clientProductRoutes.js';
import productRoutes from './modules/product/productRoutes.js';
import warehouseProductRoutes from './modules/warehouseProduct/warehouseProductRoutes.js';
import orderRoutes from './modules/order/orderRoutes.js'
import analyticsRoutes from "./modules/analytics/analyticsRoutes.js";
import "./utils/auth.js"; // Import OAuth setup
import prisma from "./utils/prisma.js";

dotenv.config();

const app = express();
app.use(express.json());
app.set("trust proxy", 1);
// app.use(cors({
//   origin: "http://localhost:5173",
//   credentials: true
// }));
const allowedOrigins = (process.env.CLIENT_ORIGINS ||
  "http://localhost:5173,https://codeblooded-hackniche3.vercel.app")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// app.use(
//   session({
//     secret: process.env.SESSION_SECRET,
//     resave: false,
//     saveUninitialized: true,
//     cookie:{
//       maxAge: 24 * 60 * 60 * 1000,
//       httpOnly: true
//     }
//   })
// );
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET,
//     resave: false,
//     saveUninitialized: true,
//     cookie: {
//       maxAge: 24 * 60 * 60 * 1000, // 1 day
//       httpOnly: true, // Protects from XSS
//       secure: true, // Required for HTTPS
//       // sameSite: "none", // Allows cross-origin cookies
//     }
//   })
// );
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false, // Set to false to avoid storing empty sessions
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Enable only in production
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    }
  })
);


app.use(passport.initialize());
app.use(passport.session());

app.get("/health", async (_req, res) => {
  try {
    await prisma.user.findFirst({ select: { id: true } });
    res.status(200).json({
      status: "ok",
      service: "stockpilot-api",
      database: "ok",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check database failure:", error);
    res.status(503).json({
      status: "degraded",
      service: "stockpilot-api",
      database: "unavailable",
      timestamp: new Date().toISOString(),
    });
  }
});

app.use(async (req, res, next) => {
  if (req.session?.passport?.user && !req.user) {
    try {
      const user = await prisma.user.findUnique({ where: { id: req.session.passport.user } });
      if (user) {
        req.user = user;
      }
    } catch (error) {
      console.error("Session user restore failed:", error);
    }
  }
  next();
});

app.use("/api/users", userRoutes);
app.use("/api/warehouses", warehouseRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/clientProducts", clientProductRoutes);
app.use("/api/warehouseProducts", warehouseProductRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);


const PORT = Number(process.env.PORT || 5000);
const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const shutdown = async (signal) => {
  console.log(`${signal} received, shutting down gracefully`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
};

process.once("SIGTERM", () => shutdown("SIGTERM"));
process.once("SIGINT", () => shutdown("SIGINT"));
