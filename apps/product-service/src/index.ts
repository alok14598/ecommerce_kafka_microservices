import express, { Request, Response} from "express";
import { clerkClient, clerkMiddleware, getAuth, requireAuth } from '@clerk/express'

const app = express()

app.use(clerkMiddleware())

app.get("/health",  (req:Request,res:Response) => {
    return res.status(200).json({
        status: "ok",
        uptime:process.uptime(),
        timestamp :  Date.now()
    })
})

app.get('/test',async (req: Request, res :  Response) => {
  const auth =  getAuth(req);
    console.log(auth)

  
    if(!auth.userId){
      return res.status(401).json({message:"user Not found"})
    }

  return res.json({ message: "Product Sevice Completed Successfully" })
})



const start = async () => {
  try {
    app.listen(8000, () => {
      console.log("Product service is running on 8000");
    });
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

start()