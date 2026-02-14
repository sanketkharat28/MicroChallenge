'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import AuthButton from '@/components/AuthButton'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [bookmarks, setBookmarks] = useState<any[]>([])

  useEffect(() => {
    getUser()
    fetchBookmarks()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_, session) => {
        setUser(session?.user ?? null)
        fetchBookmarks()
      }
    )

    const channel = supabase
      .channel('realtime-bookmarks')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookmarks' },
        () => fetchBookmarks()
      )
      .subscribe()

    return () => {
      listener.subscription.unsubscribe()
      supabase.removeChannel(channel)
    }
  }, [])

  const getUser = async () => {
    const { data } = await supabase.auth.getUser()
    setUser(data.user)
  }

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    setBookmarks(data || [])
  }

  // Landing Page for Non-Authenticated Users
  if (!user) {
    return (
      <div className="min-h-screen bg-[#FDFCF0] flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-2xl">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-amber-800 uppercase bg-amber-100 rounded-full">
            Your Digital Library
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-800 mb-6 leading-tight">
            Save what matters, <br />
            <span className="text-amber-600">forget the clutter.</span>
          </h1>
          <p className="text-lg text-stone-600 mb-10 max-w-lg mx-auto leading-relaxed">
            A minimalist space to store your favorite URLs and organize your online world. 
            Clean, fast, and always accessible.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="transform transition-all hover:scale-105 active:scale-95">
                <AuthButton user={null} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Dashboard for Authenticated Users
  return (
    <div className="min-h-screen bg-[#FDFCF0] text-stone-800">
      <nav className="border-b border-stone-200 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold shadow-sm shadow-amber-200">S</div>
            <span className="text-xl font-serif font-bold tracking-tight">Smart Bookmarks</span>
          </div>
          <AuthButton user={user} />
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 sticky top-24">
              <h2 className="text-lg font-bold mb-4 text-stone-700">Add New Link</h2>
              <BookmarkForm user={user} refresh={fetchBookmarks} />
            </div>
          </div>

          {/* Right Column: List */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif font-bold">Your Collection</h2>
              <span className="text-xs font-semibold text-stone-500 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
                {bookmarks.length} {bookmarks.length === 1 ? 'bookmark' : 'bookmarks'}
              </span>
            </div>
            
            <div className="space-y-4">
              <BookmarkList
                bookmarks={bookmarks}
                refresh={fetchBookmarks}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}