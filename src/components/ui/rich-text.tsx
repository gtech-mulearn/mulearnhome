import type { ElementType, ReactNode } from "react";
import { MuLink } from "@/components/layouts/mu-link";

const TOKENS =
  /\*\*(.+?)\*\*|\*(.+?)\*|<em>(.+?)<\/em>|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

function format(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let end = 0;

  for (const match of text.matchAll(TOKENS)) {
    const [token, bold, starItalic, tagItalic, email] = match;
    const italic = starItalic ?? tagItalic;
    const key = `${match.index}-${token}`;

    nodes.push(text.slice(end, match.index));
    if (bold) nodes.push(<strong key={key}>{format(bold)}</strong>);
    else if (italic) nodes.push(<em key={key}>{format(italic)}</em>);
    else {
      nodes.push(
        <MuLink
          key={key}
          href={`mailto:${email}`}
          className="font-medium text-brand-blue underline underline-offset-4 hover:text-brand-purple"
        >
          {email}
        </MuLink>,
      );
    }
    end = match.index + token.length;
  }

  nodes.push(text.slice(end));
  return nodes;
}

export function RichText({
  as: Tag = "span",
  text,
  className,
}: {
  as?: ElementType;
  text: string;
  className?: string;
}) {
  return <Tag className={className}>{format(text)}</Tag>;
}
