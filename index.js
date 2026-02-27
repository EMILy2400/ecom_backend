import express from "express";
import cors from "cors";
import {
  userRouter,
  productRouter,
  orderRouter,
  
} from "./src/routes/indexRouter.js";
import authRouter from "./src/routes/authRoute.js";
import categoryRoutes from "./src/routes/categoriesRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";

const app = express();
app.use(express.json());

app.use(cors());

const PORT = 5000;

app.use("/api/v1", userRouter);
app.use("/api/v1", productRouter);
app.use("/api/v1", orderRouter);
app.use("/api/v1", authRouter);
app.use("/api/v1", categoryRoutes);
app.use("/api/v1", cartRoutes);

app.listen(PORT, () => {
  console.log("Server is runing // localhost:5000");
});
