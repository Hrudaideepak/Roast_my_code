import { NextRequest, NextResponse } from "next/server";
import { getGitHubData } from "@/lib/github";
import { generateRoast } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { username, full } = await req.json();

    if (!username) {
      return NextResponse.json(
        { error: "Username is required. Even a bad dev has a username." },
        { status: 400 }
      );
    }

    // 1. Fetch data from GitHub
    const userData = await getGitHubData(username);

    // 2. Generate roast using AI
    const roast = await generateRoast(userData, !!full);

    // 3. Return combined data
    return NextResponse.json({
      username: userData.username,
      roast: roast,
      stats: {
        repoCount: userData.public_repos,
        lastCommit: userData.lastCommit,
        topLanguage: userData.topLanguage,
        confusionLevel: userData.public_repos > 50 ? "Infinite" : "High", // Dynamic joke
      },
    });
  } catch (error: unknown) {
    console.error("API Error:", error);
    const message = error instanceof Error ? error.message : "Something went wrong. Probably your fault.";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
