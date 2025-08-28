import express from "express";
import { handlegenshortid, handlegetanalytics } from "../controllers/url.controller.js";
const router = express.Router();

router.post("/",handlegenshortid)
router.get("/analytics/:shortId",handlegetanalytics)
export default(router);