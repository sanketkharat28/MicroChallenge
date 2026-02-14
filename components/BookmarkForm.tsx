"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function BookmarkForm({ user, refresh }: any) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidUrl = (urlString: string) => {
    try {
      const newUrl = new URL(urlString);
      return newUrl.protocol === "http:" || newUrl.protocol === "https:";
    } catch (err) {
      return false;
    }
  };

  const handleUrlChange = (e: any) => {
    const value = e.target.value;
    setUrl(value);

    if (value && !isValidUrl(value)) {
      setUrlError("Please enter a valid URL (e.g., https://...)");
    } else {
      setUrlError("");
    }
  };

  const addBookmark = async (e: any) => {
    e.preventDefault();
    if (!title || !url || urlError) return;

    setIsSubmitting(true);
    
    const { error } = await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: user.id,
    });

    if (!error) {
      setTitle("");
      setUrl("");
      setUrlError("");
      refresh();
    }
    
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={addBookmark} className="flex flex-col gap-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider ml-1">
          Bookmark Title
        </label>
        <input
          className="w-full bg-stone-50 border border-stone-200 p-3 rounded-xl focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all placeholder:text-stone-400 text-stone-800"
          placeholder="e.g. Design Inspiration"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider ml-1">
          Website URL
        </label>
        <input
          className={`w-full bg-stone-50 border p-3 rounded-xl focus:ring-2 outline-none transition-all placeholder:text-stone-400 text-stone-800 ${
            urlError 
              ? "border-red-300 focus:ring-red-100 focus:border-red-400" 
              : "border-stone-200 focus:ring-amber-200 focus:border-amber-400"
          }`}
          placeholder="https://..."
          value={url}
          onChange={handleUrlChange}
        />
        {urlError && (
          <p className="text-red-500 text-xs mt-1 ml-1 animate-pulse">
            {urlError}
          </p>
        )}
      </div>

      <button 
        type="submit"
        disabled={isSubmitting || !title || !url || !!urlError}
        className="mt-2 w-full bg-amber-500 hover:bg-amber-600 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl shadow-md shadow-amber-200 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          "Save to Collection"
        )}
      </button>
      
      <p className="text-[10px] text-center text-stone-400 italic">
        Tip: Use clear titles to find links faster later.
      </p>
    </form>
  );
}
