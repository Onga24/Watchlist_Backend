import express from 'express';

const router = express.Router();


router.get("/",(req, res)=>{
  res.send("Hello, World!");
});

 router.get("/movies",(req, res)=>{
  res.send("Fetching all movies...");
});
export default router;