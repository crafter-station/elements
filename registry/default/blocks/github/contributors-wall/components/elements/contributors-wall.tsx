import { cn } from "@/lib/utils";

interface Contributor {
  login: string;
  avatar_url: string;
  html_url: string;
}

interface ContributorsWallProps extends React.HTMLAttributes<HTMLDivElement> {
  owner: string;
  repo: string;
  max?: number;
}

async function fetchContributors(owner: string, repo: string, max: number) {
  try {
    const token = process.env.GITHUB_TOKEN;
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contributors?per_page=${Math.min(max, 100)}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return null;
    }

    const contributors: Contributor[] = await response.json();
    const hasMore = response.headers.get("link")?.includes('rel="next"');

    return { contributors, hasMore };
  } catch {
    return null;
  }
}

export async function ContributorsWall({
  owner,
  repo,
  max = 24,
  className,
  ...props
}: ContributorsWallProps) {
  const data = await fetchContributors(owner, repo, max);

  return (
    <div
      data-slot="contributors-wall"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    >
      {data?.contributors.map((contributor) => (
        <a
          key={contributor.login}
          href={contributor.html_url}
          target="_blank"
          rel="noopener noreferrer"
          title={contributor.login}
        >
          <img
            src={`${contributor.avatar_url}&s=80`}
            alt={contributor.login}
            width={40}
            height={40}
            loading="lazy"
            className="size-10 rounded-full border border-border transition-transform hover:scale-110"
          />
        </a>
      ))}
      {(!data || data.hasMore) && (
        <a
          href={`https://github.com/${owner}/${repo}/graphs/contributors`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {data ? "View all" : "View contributors on GitHub"}
        </a>
      )}
    </div>
  );
}
