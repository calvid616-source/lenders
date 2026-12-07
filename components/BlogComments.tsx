"use client";

import React, { useState, useSyncExternalStore } from "react";

interface StoredComment {
  id: string;
  name: string;
  comment: string;
  createdAt: string;
}

interface BlogCommentsProps {
  slug: string;
}

const PROFILE_STORAGE_KEY = "lenders_commenter_profile";
const COMMENTS_EVENT = "lenders-comments-change";

let commentCounter = 0;
function nextCommentId() {
  commentCounter += 1;
  return `comment-${commentCounter}-${Math.floor(Math.random() * 1e6)}`;
}

function subscribeToComments(callback: () => void) {
  window.addEventListener(COMMENTS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(COMMENTS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function BlogComments({ slug }: BlogCommentsProps) {
  const commentsKey = `lenders_comments_${slug}`;

  const rawComments = useSyncExternalStore(
    subscribeToComments,
    () => {
      try {
        return window.localStorage.getItem(commentsKey) ?? "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]"
  );

  let comments: StoredComment[] = [];
  try {
    comments = JSON.parse(rawComments) as StoredComment[];
  } catch {
    comments = [];
  }

  const savedProfileRaw = useSyncExternalStore(
    subscribeToComments,
    () => {
      try {
        return window.localStorage.getItem(PROFILE_STORAGE_KEY) ?? "";
      } catch {
        return "";
      }
    },
    () => ""
  );

  let savedProfile: { name?: string; email?: string } = {};
  if (savedProfileRaw) {
    try {
      savedProfile = JSON.parse(savedProfileRaw) as {
        name?: string;
        email?: string;
      };
    } catch {
      savedProfile = {};
    }
  }

  const [commentText, setCommentText] = useState("");
  const [nameInput, setNameInput] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState<string | null>(null);
  const [saveInfoInput, setSaveInfoInput] = useState<boolean | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const name = nameInput ?? savedProfile.name ?? "";
  const email = emailInput ?? savedProfile.email ?? "";
  const saveInfo = saveInfoInput ?? Boolean(savedProfile.name || savedProfile.email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !name.trim() || !email.trim()) return;

    const newComment: StoredComment = {
      id: nextCommentId(),
      name: name.trim(),
      comment: commentText.trim(),
      createdAt: "Just now",
    };

    const nextComments = [newComment, ...comments];
    setCommentText("");
    setSubmittedNotice(true);

    try {
      window.localStorage.setItem(commentsKey, JSON.stringify(nextComments));
      if (saveInfo) {
        window.localStorage.setItem(
          PROFILE_STORAGE_KEY,
          JSON.stringify({ name: name.trim(), email: email.trim() })
        );
      } else {
        window.localStorage.removeItem(PROFILE_STORAGE_KEY);
      }
      window.dispatchEvent(new Event(COMMENTS_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <div id="comments">
      {comments.length > 0 && (
        <div className="mb-10">
          <h3 className="text-[20px] font-bold text-[#141b24] mb-4">
            {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
          </h3>
          <div className="space-y-4">
            {comments.map((item) => (
              <div
                key={item.id}
                className="rounded-[4px] border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[15px] text-[#141b24]">
                    {item.name}
                  </span>
                  <span className="text-[12px] text-slate-400">
                    {item.createdAt}
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5b6573]">
                  {item.comment}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <h3 className="text-[24px] sm:text-[28px] font-bold text-[#141b24] tracking-[-0.01em]">
        Leave A Comment
      </h3>

      <form
        onSubmit={handleSubmit}
        className="mt-5 rounded-[4px] bg-[#edf1f5] p-6 sm:p-8"
      >
        <p className="text-[14px] text-[#5b6573]">
          Your email address will not be published. Required fields are marked *
        </p>

        {submittedNotice && (
          <div className="mt-4 rounded-[4px] bg-[#21b2bb]/15 border border-[#21b2bb]/40 px-4 py-2.5 text-[13.5px] text-[#116970] font-medium">
            Thank you! Your comment has been posted.
          </div>
        )}

        <div className="mt-5 relative">
          <textarea
            required
            rows={5}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write Your Comment *"
            className="w-full rounded-[3px] border border-slate-200 bg-white px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
          />
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-4 top-4 w-4 h-4 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter Your Name *"
              className="w-full rounded-[3px] border border-slate-200 bg-white px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
            </svg>
          </div>

          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter E-mail Address *"
              className="w-full rounded-[3px] border border-slate-200 bg-white px-4 py-3.5 pr-11 text-[14px] text-[#141b24] placeholder:text-slate-500 focus:outline-none focus:border-[#21b2bb] transition-colors"
            />
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </div>
        </div>

        <label className="mt-4 flex items-center gap-2.5 text-[13.5px] text-[#1e293b] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={saveInfo}
            onChange={(e) => setSaveInfoInput(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-[#21b2bb]"
          />
          <span>
            Save my name, email, and website in this browser for the next time I
            comment.
          </span>
        </label>

        <button
          type="submit"
          className="mt-6 w-full inline-flex items-center justify-center gap-2.5 bg-[#21b2bb] hover:bg-[#1998a0] text-white text-[12.5px] font-semibold uppercase tracking-[0.06em] py-4 px-8 rounded-[4px] transition-colors cursor-pointer shadow-sm"
        >
          <span>POST COMMENT</span>
          <svg
            viewBox="0 0 20 14"
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1 7h17" />
            <path d="M12 1l6 6-6 6" />
          </svg>
        </button>
      </form>
    </div>
  );
}
