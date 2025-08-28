import express from "express";
import urlroute from "./routes/url.router.js"
import connectmongodb from "./connect.js"
import URL from "./models/url.js";
const app=express();
const port = 5000

app.use(express.json())
app.use('/url',urlroute);

app.get("/:shortId", async (req, res) => {
  try {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: { visithistory: { timestamp: Date.now() } },
      },
      { new: true } // return updated doc
    );

    if (!entry) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    res.redirect(entry.redirecturl);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});




connectmongodb("mongodb://localhost:27017/short-url") //ifconnected
.then(()=>{
    console.log("Mongodb connected");
})

app.listen(port,()=>{
    console.log(`Server is running on ${port}`);
    
})