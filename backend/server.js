const dotenv = require("dotenv");
dotenv.config();


const dns = require("dns");

dns.setServers([
  "8.8.8.8",
  "1.1.1.1",
]);

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const { graphqlHTTP } = require("express-graphql");
const schema = require("./server/graphql/schema");
const root = require("./server/graphql/resolvers");

const billingRoutes = require("./routes/billingRoutes");
const taskRoutes = require("./routes/taskRoutes");
const aiRoutes = require("./routes/aiRoutes");

const connectDB = require("./config/db");

connectDB();

const app = express();

/* =========================
      MIDDLEWARE
========================= */
const CLIENT_URL =
  process.env.CLIENT_URL || "http://localhost:5173";
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

/* =========================
      HTTP SERVER
========================= */

const server = http.createServer(app);

/* =========================
      SOCKET.IO
========================= */

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  },
});

/* =========================
      SOCKET CONNECTION
========================= */

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  socket.on("joinTenant", (tenantId) => {
    if (!tenantId) return;

    socket.join(`tenant:${tenantId}`);

    console.log(
      `User ${socket.id} joined tenant:${tenantId}`
    );
  });

  socket.on("joinUser", (userId) => {
    if (!userId) return;

    socket.join(`user:${userId}`);

    console.log(
      `User ${socket.id} joined user:${userId}`
    );
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

/* =========================
      MAKE IO AVAILABLE
========================= */

app.set("io", io);

/* =========================
      ROUTES
========================= */

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/rbac", require("./routes/rbacRoutes"));
app.use("/api/leads", require("./routes/leadRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/test", require("./routes/emailTestRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/activities", require("./routes/activityRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/billing", billingRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);


/* =========================
      GRAPHQL
========================= */

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

/* =========================
      ROOT
========================= */

app.get("/", (req, res) => {
  res.send("CRM API Running");
});

/* =========================
      SERVER START
========================= */

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔌 Socket.IO running`);
});