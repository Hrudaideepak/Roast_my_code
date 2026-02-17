import { Octokit } from "octokit";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export async function getGitHubData(username: string) {
  try {
    // Fetch user profile
    const { data: user } = await octokit.rest.users.getByUsername({
      username,
    });

    // Fetch repositories
    const { data: repos } = await octokit.rest.repos.listForUser({
      username,
      sort: "updated",
      per_page: 10,
    });

    // Fetch recent events for commit messages
    const { data: events } = await octokit.rest.activity.listPublicEventsForUser({
      username,
      per_page: 20,
    });

    const pushEvents = events.filter(e => e.type === "PushEvent");
    const commitMessages = pushEvents
      .flatMap(e => {
        const payload = e.payload as { commits?: { message: string }[] };
        return payload.commits || [];
      })
      .map(c => c.message)
      .slice(0, 5);

    // Get languages
    const languagesMap: Record<string, number> = {};
    repos.forEach(repo => {
      if (repo.language) {
        languagesMap[repo.language] = (languagesMap[repo.language] || 0) + 1;
      }
    });

    const topLanguage = Object.entries(languagesMap)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || "Unknown";

    return {
      username: user.login,
      bio: user.bio,
      public_repos: user.public_repos,
      followers: user.followers,
      topLanguage,
      commitMessages,
      repos: repos.map(r => ({
        name: r.name,
        description: r.description,
        language: r.language
      })),
      lastCommit: repos[0]?.updated_at ? new Date(repos[0].updated_at).toLocaleDateString() : "Never",
    };
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'status' in error) {
      const status = (error as { status: number }).status;
      if (status === 404) {
        throw new Error("User not found on GitHub. Are they even a real dev?");
      }
      if (status === 401) {
        throw new Error("GitHub API Key invalid. The developer probably forgot to pay the bills.");
      }
      if (status === 403) {
        throw new Error("GitHub API Rate limit reached. You're searching too much shame for one day.");
      }
    }
    throw new Error("Failed to fetch GitHub data. The API is as tired as you are.");
  }
}
