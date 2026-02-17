import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  safetySettings: [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_NONE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_NONE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_NONE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_NONE,
    },
  ]
});

interface UserData {
  username: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  topLanguage: string;
  commitMessages: string[];
  repos: { name: string; description: string | null; language: string | null | undefined }[];
  lastCommit: string;
}

export async function generateRoast(userData: UserData, fullRoast: boolean = false) {
  const displayRepos = fullRoast ? userData.repos : userData.repos.slice(0, 2);
  
  const repoList = displayRepos.map(r => 
    `- ${r.name}: ${r.description || "No description provided"} (Stack: ${r.language || "Unknown"})`
  ).join("\n");

  const prompt = `
    Act as an elite, high-context, and brutally cynical Software Architect. 
    You are known for provide devastatingly accurate audits of GitHub profiles.
    
    Audit this user: "${userData.username}".
    ${fullRoast ? "This is a COMPLETE deep-dive audit of all their projects." : "This is an INITIAL audit focusing on their top 2 projects for accuracy."}
    
    Data:
    - Primary Stack: ${userData.topLanguage}
    - Recent Commits: ${userData.commitMessages.join(", ") || "No recent activity."}
    - Bio: ${userData.bio || "None."}
    - Repositories:
    ${repoList}

    Format in this EXACT structure:
    [SUMMARY]: Devastating one-liner about their GitHub presence.
    [BURN_1]: Criticism of their overall stats.
    [BURN_2]: Critique of their commit messages.
    [REPO_DETAILS]: For EACH repository provided, give a 1-10 score and a sharp audit report. Format: "→ [RepoName] | [Score/10]: [Audit text]".
    [CONSTRUCTIVE_INSIGHT]: A surprisingly helpful and insightful piece of advice on how they can ACTUALLY improve their code or profile to be more attractive to top-tier companies. This should be a "tough love" moment.
    [SCORE]: Overall Spaghetti Score (1-100).
    
    Tone: Professional developer cynicism mixed with brief, high-value insight. No empty hate.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    if (!text) throw new Error("AI returned empty payload.");
    return text;
  } catch (error: unknown) {
    console.error("Gemini Error:", error);
    const fallbackRepos = displayRepos.map(r => `${r.name}: [5/10] AI analysis failed for this specific module.`).join("\n");
    return `[SUMMARY]: The AI engine encountered a fatal error processing this much technical debt.\n[BURN_1]: Error Log: API Failure\n[BURN_2]: Your code is literally breaking the laws of logic.\n[REPO_DETAILS]: ${fallbackRepos}\n[CONSTRUCTIVE_INSIGHT]: Try checking your API key or reducing data complexity. Also, maybe comment your code for once.\n[SCORE]: 99`;
  }
}
