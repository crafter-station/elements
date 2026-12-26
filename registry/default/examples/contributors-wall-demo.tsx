import { ContributorsWall } from "@/registry/default/blocks/github/contributors-wall/components/elements/contributors-wall";

export default function ContributorsWallDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <ContributorsWall
        owner="shadcn-ui"
        repo="ui"
        className="max-w-md justify-center"
      />
    </div>
  );
}
