import { Fragment } from "react";

function renderInlineNodes(nodes = []) {
  return nodes.map((node, index) => {
    if (node.type === "br") {
      return <br key={index} />;
    }
    if (node.type === "text") {
      return <Fragment key={index}>{node.text}</Fragment>;
    }
    if (node.type === "strong") {
      return (
        <strong key={index} className="font-semibold text-[#1A1215]">
          {renderInlineNodes(node.children)}
        </strong>
      );
    }
    if (node.type === "em") {
      return (
        <em key={index} className="italic">
          {renderInlineNodes(node.children)}
        </em>
      );
    }
    if (node.type === "link") {
      const isMail = node.href?.startsWith("mailto:");
      return (
        <a
          key={index}
          href={node.href}
          target={isMail ? undefined : "_blank"}
          rel={isMail ? undefined : "noopener noreferrer"}
          className="font-medium text-[#CC134E] underline decoration-[#FB6130]/70 underline-offset-4 transition-colors hover:text-[#A0044E]"
        >
          {node.text}
        </a>
      );
    }
    return null;
  });
}

export default function BlogArticleContent({ blocks = [] }) {
  return (
    <div className="space-y-5 font-poppins text-[15px] leading-[1.8] text-[#3A3035] sm:text-base">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          const Tag = block.level === "h2" ? "h2" : "h3";
          return (
            <Tag
              key={idx}
              className="pt-3 font-serif text-2xl font-bold text-[#1A1215] sm:text-[1.65rem]"
            >
              {renderInlineNodes(block.children)}
            </Tag>
          );
        }

        if (block.type === "list") {
          const ListTag = block.ordered ? "ol" : "ul";
          return (
            <ListTag
              key={idx}
              className={
                block.ordered
                  ? "list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-[#CC134E]"
                  : "list-disc space-y-2.5 pl-6 marker:text-[#CC134E]"
              }
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="pl-1">
                  {renderInlineNodes(item)}
                </li>
              ))}
            </ListTag>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={idx}
              className="rounded-r-2xl border-l-4 border-[#CC134E] bg-[#FFF8F6] px-5 py-4 italic text-[#1A1215]"
            >
              {renderInlineNodes(block.children)}
            </blockquote>
          );
        }

        return (
          <p key={idx} className="whitespace-pre-line">
            {renderInlineNodes(block.children)}
          </p>
        );
      })}
    </div>
  );
}
