import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(200).json({ status: "ok" });
});

const fetchWithTimeout = async (url, options = {}, timeoutMs = 3000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(id);
  }
};

app.get("/me", async (_req, res) => {
  res.set("Content-Type", "application/json; charset=utf-8");
  res.set("Cache-Control", "no-store");

  const nowUtcIso = new Date().toISOString();
  const email = "adegneus07@gmail.com";
  const name = "Bunday";
  const stack = "Node.js/Express";
  const catUrl = "https://catfact.ninja/fact";
  const timeoutMs = 3000;

  let fact = null;
  let factError = null;

  try {
    const response = await fetchWithTimeout(
      catUrl,
      { headers: { Accept: "application/json" } },
      timeoutMs,
    );

    if (!response.ok) {
      factError = `Cat Facts API responded with status ${response.status}`;
    } else {
      const data = await response.json();
      fact = typeof data?.fact === "string" ? data.fact : null;
      if (!fact) {
        factError = "Cat Facts API did not include a 'fact' string.";
      }
    }
  } catch (error) {
    factError =
      error?.name === "AbortError"
        ? "Cat Facts API request timed out."
        : error?.message || "Unknown error fetching cat fact.";
  }

  const responseBody = {
    status: "success",
    user: {
      email,
      name,
      stack,
    },
    timestamp: nowUtcIso,
    fact:
      fact || "Cat facts service is currently unavailable. Please try again.",
  };

  if (factError) {
    res.set("X-CatFact-Error", factError);
    console.warn(`[WARN] /me cat fact error: ${factError}`);
  }

  return res.status(200).json(responseBody);
});

app.use((_req, res) => {
  res.status(404).json({ status: "error", message: "Not found" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ status: "error", message: "Internal Server Error" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
