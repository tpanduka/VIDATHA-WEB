import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { vidathaCentres } from "./src/data/centresData";

// Mock Database (In-Memory)
const db = {
  news: [
    {
      id: 3, 
      title: "Modernizing Agriculture Through Indigenous Technology: The Kurukulawa Drone Technology Workshop", 
      summary: "As the Ministry of Science and Technology, we always encourage the utilization of indigenous technological knowledge for the development of the country. As a significant step forward, a special drone technology workshop aimed at modernizing the agricultural sector was held recently at the Kurukulawa paddy field premises in Wattala, under the patronage of the Minister of Science and Technology, Professor Krishantha Abeysena. During this event, I had the opportunity to observe a modern drone designed for sowing seeds and spreading solid fertilizer. Locally designed by CodeGen International (Pvt) Ltd, its controlling firmware and software were entirely developed in Sri Lanka. This technology serves as an ideal solution to the severe labor shortage currently faced by contemporary agriculture, while offering a highly efficient, time-saving methodology. Furthermore, introducing such advanced technological tools paves the way for creating a generation of \"young smart farmers\" who leverage technology across the country. These drones, which currently carry a 3–5 kg capacity, can be successfully utilized for seed planting in the dry zone's paddy cultivation during the upcoming Maha season, and for spreading solid fertilizer during the Yala season. Our discussions also focused on the potential to further scale this production by creating higher-capacity drones—capable of carrying 25 kg and 50 kg—in the near future to benefit farmers in the dry zone.", 
      date: "5th June 2026",
      type: "News"
    },
    { 
      id: 4, 
      title: "Success Story: Flourishing in Mushroom Farming", 
      summary: "After attending localized training sessions and receiving dedicated guidance from the Vidatha Centre, local entrepreneur Mrs. Silva successfully established a large-scale mushroom farming unit. She states that the technical knowledge about climate control and sterilization processes transformed her small backyard project into a profitable commercial venture.", 
      date: "12th May 2026",
      type: "Success Story"
    },
    { 
      id: 5, 
      title: "Success Story: Export-Quality Fruit Drink Manufacturing", 
      summary: "With technology transfer and business incubation support from Vidatha, a youth group in the Gampaha district launched a successful fruit drink manufacturing business. They utilized Vidatha's packaging and food preservation technologies to extend product shelf-life without harmful additives, enabling them to reach international markets.", 
      date: "28th April 2026",
      type: "Success Story"
    },
    {
      id: 6,
      title: "Success Story: Crafting Elegant Ladies Footwear",
      summary: "Empowered by the Vidatha Centre's vocational training and equipment support, a local female entrepreneur established a highly successful ladies' footwear manufacturing business. By applying the modern design concepts and quality control measures taught during the workshops, her business now produces durable and trendy footwear, creating numerous employment opportunities for other women in the community.",
      date: "15th March 2026",
      type: "Success Story"
    },
    { id: 1, title: "New Incubation Centre Opened in Gampaha", summary: "A new facility established to support local startups...", date: "2023-11-20", type: "News" },
    { id: 2, title: "Technology Transfer Program for Cinnamon Farmers", summary: "Workshop conducted on advanced cinnamon peeling machines...", date: "2023-11-15", type: "News" }
  ],
  centres: vidathaCentres,
  services: [
    { id: 1, title: "Technology Transfer", description: "Appropriate technology promotion and demonstration programmes." },
    { id: 2, title: "Entrepreneurship Development", description: "Business idea and market-readiness support." }
  ],
  stats: {
    centres: 260,
    districts: 25,
    entrepreneurs: 15400,
    technologies: 120
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  const apiRouter = express.Router();
  
  apiRouter.get("/home", (req, res) => {
    res.json({
      news: db.news.filter(n => n.type !== "Success Story"),
      services: db.services,
      stats: db.stats
    });
  });

  apiRouter.get("/success-stories", (req, res) => {
    res.json(db.news.filter(n => n.type === "Success Story"));
  });

  apiRouter.get("/centres", (req, res) => {
    res.json(db.centres);
  });

  apiRouter.get("/services", (req, res) => {
    res.json(db.services);
  });

  apiRouter.get("/search", (req, res) => {
    const query = (req.query.q as string || "").toLowerCase();
    
    if (!query) {
      return res.json({ results: [] });
    }

    const results = [];

    // Search News & Success Stories
    db.news.forEach(item => {
      if (item.title.toLowerCase().includes(query) || item.summary.toLowerCase().includes(query)) {
        results.push({
          id: `news-${item.id}`,
          title: item.title,
          description: item.summary.substring(0, 100) + "...",
          type: item.type,
          link: item.type === "Success Story" ? "/success-stories" : "/events" // Mock links
        });
      }
    });

    // Search Services
    db.services.forEach(item => {
      if (item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)) {
        results.push({
          id: `service-${item.id}`,
          title: item.title,
          description: item.description,
          type: "Service",
          link: `/services`
        });
      }
    });

    // Mock Resources
    const mockResources = [
      { id: 1, title: "Mushroom Farming Manual", description: "Complete guide to setting up a local mushroom farm.", type: "Publication" },
      { id: 2, title: "Entrepreneurship Funding Guidelines", description: "Rules and criteria for applying for Vidatha grants.", type: "Guideline" },
      { id: 3, title: "Technology Transfer Form", description: "Application form for technology transfer requests.", type: "Form" }
    ];

    mockResources.forEach(item => {
      if (item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)) {
        results.push({
          id: `resource-${item.id}`,
          title: item.title,
          description: item.description,
          type: "Resource",
          link: "/resources"
        });
      }
    });

    res.json({ results });
  });

  // Secure Online Forms and Workflow Endpoint
  apiRouter.post("/forms/submit", (req, res) => {
    const { formType, name, email, message, consent, requiredAction } = req.body;

    // Spam Protection check
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields.", code: "SPAM_CHECK_FAILED" });
    }

    if (!consent) {
       return res.status(400).json({ error: "Privacy consent is required.", code: "CONSENT_REQUIRED" });
    }

    // Role-based routing logic (mocked)
    let assignedRole = "GENERAL_ADMIN";
    if (formType === "service_request") assignedRole = "SERVICE_FACILITATOR";
    if (formType === "training_registration") assignedRole = "TRAINING_COORDINATOR";

    // Mock Email Notification Event
    console.log(`[EMAIL NOTIFICATION MOCK] -> Sending alert to ${assignedRole} for new ${formType} from ${name}`);

    // Analytics Tracking Hook (simulated)
    console.log(`[ANALYTICS EVENT] formType: ${formType}, action: ${requiredAction}`);

    res.json({ success: true, message: "Forewarded to assigned officers securely.", assignedRole });
  });

  app.use("/api", apiRouter);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Use express v4 syntax
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
