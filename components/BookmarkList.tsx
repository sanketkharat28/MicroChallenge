'use client'

import { supabase } from '@/lib/supabaseClient'

export default function BookmarkList({ bookmarks, refresh }: any) {
  const deleteBookmark = async (id: string) => {
    const { error } = await supabase.from('bookmarks').delete().eq('id', id)
    if (!error) refresh()
  }

  if (!bookmarks.length) {
    return (
      <div className="text-center py-16 border-2 border-dashed border-stone-200 rounded-2xl bg-stone-50/50">
        <p className="text-stone-500 font-medium">No bookmarks saved yet.</p>
        <p className="text-stone-400 text-sm mt-1">Your collection starts here.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {bookmarks.map((bm: any) => (
        <div
          key={bm.id}
          className="bg-white border border-stone-200 p-4 rounded-xl flex justify-between items-center hover:border-amber-300 hover:shadow-sm transition-all duration-200"
        >
          <div className="flex flex-col overflow-hidden mr-4">
            <h3 className="font-bold text-stone-800 truncate leading-tight">
              {bm.title}
            </h3>
            <a
              href={bm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-amber-600 hover:text-amber-700 truncate mt-1 hover:underline underline-offset-4 decoration-amber-300"
            >
              {bm.url}
            </a>
          </div>

          <button
            onClick={() => deleteBookmark(bm.id)}
            className="p-2.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
            aria-label="Delete bookmark"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="18" height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}