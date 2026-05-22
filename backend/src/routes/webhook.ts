import { Request, Response, Router } from "express";

const router = Router();

router.post("/webhook/stripe", (req: Request, res: Response) => {
  const rawBody = req.body as Buffer;

  console.log("Webhook received, raw bytes:", rawBody.length);
  
  const payload = JSON.parse(rawBody.toString("utf8"));

  console.log("Webhook JSON Payload:", payload);

  res.status(200).json({ received: true });
});

export default router;
