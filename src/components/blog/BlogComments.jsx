"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";

export default function BlogComments({ comments = [] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setNotice("Please enter your name and comment.");
      return;
    }
    setNotice(
      "Live comment submission is not connected in this static build."
    );
  };

  return (
    <section aria-labelledby="comments-heading" className="mt-12">
      {/* Existing historical comments if present */}
      <div className="mb-8">
        <h3
          id="comments-heading"
          className="flex items-center gap-2.5 font-serif text-2xl font-bold text-[#1A1215]"
        >
          <MessageSquare className="h-5 w-5 text-[#CC134E]" aria-hidden="true" />
          <span>
            {comments.length > 0
              ? `Comments (${comments.length})`
              : "Comments (0)"}
          </span>
        </h3>

        {comments.length > 0 ? (
          <ul className="mt-5 space-y-4">
            {comments.map((item, index) => (
              <li
                key={index}
                className="rounded-2xl border border-[#F0E4E6] bg-[#FFF9F8] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#1A1215]">
                    {item.author}
                  </span>
                  <span className="text-xs text-[#5C4D52]">{item.date}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#3A3035]">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-[#5C4D52]">
            No comments yet on this article.
          </p>
        )}
      </div>

      {/* Post comment form */}
      <div className="rounded-3xl border border-[#F0E4E6] bg-[#FFFBF9] p-6 sm:p-8">
        <h3 className="font-serif text-xl font-bold text-[#1A1215]">
          Post comment
        </h3>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="comment-name"
                className="mb-1.5 block text-xs font-semibold text-[#1A1215]"
              >
                Name *
              </label>
              <input
                id="comment-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="h-11 w-full rounded-xl border border-[#E7D5DA] bg-white px-4 text-sm text-[#1A1215] focus:border-[#CC134E] focus:outline-none focus:ring-2 focus:ring-[#CC134E]/15"
              />
            </div>

            <div>
              <label
                htmlFor="comment-email"
                className="mb-1.5 block text-xs font-semibold text-[#1A1215]"
              >
                Email
              </label>
              <input
                id="comment-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="h-11 w-full rounded-xl border border-[#E7D5DA] bg-white px-4 text-sm text-[#1A1215] focus:border-[#CC134E] focus:outline-none focus:ring-2 focus:ring-[#CC134E]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="comment-body"
              className="mb-1.5 block text-xs font-semibold text-[#1A1215]"
            >
              Comment *
            </label>
            <textarea
              id="comment-body"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your comment..."
              className="w-full rounded-xl border border-[#E7D5DA] bg-white p-4 text-sm text-[#1A1215] focus:border-[#CC134E] focus:outline-none focus:ring-2 focus:ring-[#CC134E]/15"
            />
          </div>

          <button
            type="submit"
            className="camrilla-gradient inline-flex items-center justify-center rounded-full px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            Post Comment
          </button>

          {notice && (
            <p role="status" className="text-xs font-medium text-[#CC134E]">
              {notice}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
