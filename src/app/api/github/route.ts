import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_USERNAME = siteConfig.personal.githubUsername;

export async function GET() {
  if (!GITHUB_TOKEN) {
    return NextResponse.json(
      { error: "GITHUB_TOKEN environment variable is not set" },
      { status: 500 }
    );
  }

  const query = `
    query {
      user(login: "${GITHUB_USERNAME}") {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const data = await response.json();

    if (data.errors) {
      return NextResponse.json(
        {
          error: "GitHub API error",
          details: data.errors[0]?.message || "Unknown error",
        },
        { status: 500 }
      );
    }

    const contributionData =
      data.data?.user?.contributionsCollection?.contributionCalendar;

    if (!contributionData) {
      return NextResponse.json(
        { error: "No contribution data found" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      totalContributions: contributionData.totalContributions,
      weeks: contributionData.weeks,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch GitHub contributions", details: errorMessage },
      { status: 500 }
    );
  }
}
