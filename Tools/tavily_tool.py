from tavily import TavilyClient
import os
from dotenv import load_dotenv

load_dotenv()

TAVILY_API_KEY = os.getenv("TAVILY_API_KEY")

client = TavilyClient(api_key=TAVILY_API_KEY) if TAVILY_API_KEY else None

def tavily_search(query):
    if not client:
        return (
            "Hotel search unavailable: TAVILY_API_KEY is missing.\n"
            "Please add it to your .env file:\n"
            "TAVILY_API_KEY=your_tavily_api_key_here"
        )
    try:
        response = client.search(query=query, max_results=5)
    except Exception as e:
        return (
            "Hotel search unavailable: Tavily API request failed.\n"
            f"Reason: {e}\n"
            "Please set a valid TAVILY_API_KEY in your .env file."
        )
    results = []

    for i, r in enumerate(response["results"]):
        title  = r.get("title", "Unknown")
        url = r.get("url", " ")
        snippet = r.get("content", "").strip()

        if len(snippet) > 300:
            snippet = snippet[:300].rsplit(" ", 1)[0] + "..."

        results.append(f"{i+1}. {title}\nURL: {url}\nSnippet: {snippet}\n")

    return "\n\n".join(results)
