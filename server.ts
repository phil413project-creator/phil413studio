import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Notion client (lazy)
  let notionClient: Client | null = null;
  let n2m: NotionToMarkdown | null = null;
  function getNotion() {
    if (!notionClient) {
      if (!process.env.NOTION_API_KEY) {
        throw new Error("NOTION_API_KEY is not defined in environment variables. Please configure it in settings.");
      }
      notionClient = new Client({ auth: process.env.NOTION_API_KEY });
      n2m = new NotionToMarkdown({ notionClient: notionClient });
    }
    return { notionClient, n2m: n2m! };
  }

  // API routing
  app.get("/api/tutorials", async (req, res) => {
    try {
      if (!process.env.NOTION_DATABASE_ID) {
         return res.status(500).json({ error: "NOTION_DATABASE_ID is not defined in environment variables. Please configure it." });
      }

      const { notionClient: notion } = getNotion();
      
      let dbId = process.env.NOTION_DATABASE_ID;
      // If the user provided the parent page ID, fallback to the actual database we found
      if (!dbId || dbId.replace(/-/g, '') === 'c310fcf818a046968219af6b041f3d21') {
          dbId = '17a5e2bf13094f858602637c9e8a2509';
      }

      const response = await (notion as any).dataSources.query({
        data_source_id: dbId,
        sorts: [
          {
            timestamp: "created_time",
            direction: "descending",
          },
        ],
      });

      const tutorials = response.results.map((page: any) => {
        // Safe extract values depending on what the user configured
        const getPropValue = (prop: any) => {
          if (!prop) return "";
          if (prop.type === "title") return prop.title[0]?.plain_text || "Untitled";
          if (prop.type === "rich_text") return prop.rich_text[0]?.plain_text || "";
          if (prop.type === "date") return prop.date?.start || "";
          if (prop.type === "select") return prop.select?.name || "Uncategorized";
          if (prop.type === "url") return prop.url || "";
          if (prop.type === "files") return prop.files[0]?.file?.url || prop.files[0]?.external?.url || "";
          return "";
        };

        const properties = page.properties;
        
        let coverUrl = "";
        if (page.cover) {
          if (page.cover.type === 'external') coverUrl = page.cover.external.url;
          if (page.cover.type === 'file') coverUrl = page.cover.file.url;
        }
        
        return {
          id: page.id,
          title: getPropValue(properties["Name"] || properties["Title"] || properties["title"] || properties["이름"] || properties["제목"]),
          date: getPropValue(properties["Date"] || properties["date"] || properties["날짜"] || properties["작성일"]),
          category: getPropValue(properties["Category"] || properties["category"] || properties["Type"] || properties["카테고리"] || properties["분류"]),
          image: coverUrl || getPropValue(properties["Cover"] || properties["Image"] || properties["Thumbnail"] || properties["이미지"] || properties["커버"] || properties["썸네일"]) || "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2664&auto=format&fit=crop",
          link: getPropValue(properties["URL"] || properties["Link"] || properties["링크"] || properties["url"]) || page.public_url || page.url || "#",
        };
      });

      res.json(tutorials);
    } catch (error: any) {
      console.error("Error fetching Notion tutorials:", error);
      res.status(500).json({ error: error.message || "Failed to fetch tutorials from Notion" });
    }
  });

  app.get("/api/tutorials/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { n2m } = getNotion();
      const mdblocks = await n2m.pageToMarkdown(id);
      const mdString = n2m.toMarkdownString(mdblocks);
      res.json({ content: mdString.parent || "" });
    } catch (error: any) {
      console.error("Error fetching Notion page content:", error);
      res.status(500).json({ error: error.message || "Failed to fetch page content" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
