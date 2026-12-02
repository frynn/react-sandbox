import { useState } from "react";

export type CommentNode = {
  id: string;
  author: string;
  text: string;
  replies?: CommentNode[];
};

type CommentItemProps = {
  comment: CommentNode;
};

export default function NestedComments({ comment }: CommentItemProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const hasReplies = Boolean(comment.replies && comment.replies.length > 0);

  return (
    <div style={{ marginTop: "12px" }}>
      <div
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
        }}
      >
        <div>
          <strong>{comment.author}</strong>
        </div>

        <p style={{ margin: "6px 0" }}>{comment.text}</p>

        {hasReplies && (
          <button onClick={() => setIsExpanded((prev) => !prev)}>
            {isExpanded
              ? "Скрыть ответы"
              : `Показать ответы (${comment.replies!.length})`}
          </button>
        )}
      </div>
      {isExpanded && comment.replies && comment.replies.length > 0 && (
        <div
          style={{
            marginLeft: "24px",
            paddingLeft: "12px",
            borderLeft: "2px solid #e0e0e0",
          }}
        >
          {comment.replies.map((item) => (
            <NestedComments key={item.id} comment={item} />
          ))}
        </div>
      )}
    </div>
  );
}
