import { MDXRemote } from "next-mdx-remote/rsc";

type MDXContentProps = {
  source: string;
};

export function MDXContent({ source }: MDXContentProps) {
  return (
    <div className="mdx-content">
      <MDXRemote source={source} />
    </div>
  );
}
