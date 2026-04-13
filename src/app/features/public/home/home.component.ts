import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- ═══════════════════════════════════════════
         HERO — full-screen with gradient orb bg
    ═══════════════════════════════════════════ -->
    <section class="relative min-h-[calc(100vh-3.5rem)] flex flex-col justify-center overflow-hidden">

      <!-- Ambient gradient blobs -->
      <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div class="absolute -top-40 -left-40 w-150 h-150 rounded-full bg-sky-400/20 dark:bg-sky-500/10 blur-[120px]"></div>
        <div class="absolute -bottom-40 -right-20 w-125 h-125 rounded-full bg-indigo-500/20 dark:bg-indigo-600/10 blur-[120px]"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 rounded-full bg-violet-400/10 dark:bg-violet-500/5 blur-[100px]"></div>
      </div>

      <div class="max-w-6xl mx-auto px-4 w-full py-20 sm:py-28 fade-up">
        <div class="grid lg:grid-cols-2 gap-16 items-center">

          <!-- ── Left copy ── -->
          <div>
            <!-- Logo mark -->
            <div class="flex items-center gap-2.5 mb-8">
              <div class="w-10 h-10 rounded-xl bg-linear-to-br from-sky-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/30">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <span class="text-xl font-black tracking-tight text-gray-900 dark:text-white">Fluxis</span>
            </div>

            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-200 dark:border-sky-500/30 bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-bold mb-6 uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
              Live now &mdash; Real-time connections
            </div>

            <h1 class="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight text-gray-900 dark:text-white mb-6">
              Where every<br />
              conversation<br />
              <span class="bg-clip-text text-transparent bg-linear-to-r from-sky-400 to-indigo-500">flows freely.</span>
            </h1>

            <p class="text-lg sm:text-xl text-gray-600 dark:text-zinc-400 leading-relaxed mb-10 max-w-lg">
              Fluxis is a next-generation social platform built on trusted mutual connections. Discover people, build your network, and chat in real time — all in one place.
            </p>

            <div class="flex flex-wrap gap-3 mb-10">
              <a routerLink="/register"
                class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-linear-to-r from-sky-500 to-indigo-600 text-white font-bold text-[15px] shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Get started free
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
              <a routerLink="/login"
                class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 font-bold text-[15px] hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors">
                Sign in
              </a>
            </div>

            <!-- Mini trust indicators -->
            <div class="flex flex-wrap items-center gap-5 text-sm text-gray-500 dark:text-zinc-500">
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                Free to join
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                No ads
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                Real-time messaging
              </span>
            </div>
          </div>

          <!-- ── Right: stacked feature cards ── -->
          <div class="flex flex-col gap-4">
            <div class="group flex gap-4 p-5 rounded-2xl border border-gray-100 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-sky-300 dark:hover:border-sky-700/60 hover:shadow-lg hover:shadow-sky-500/5 transition-all">
              <div class="w-11 h-11 rounded-xl bg-linear-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-sky-500/30">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white mb-1">Blazing-fast real-time chat</h3>
                <p class="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">Messages arrive instantly via WebSocket — no refreshing, no delays, no waiting.</p>
              </div>
            </div>

            <div class="group flex gap-4 p-5 rounded-2xl border border-gray-100 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-violet-300 dark:hover:border-violet-700/60 hover:shadow-lg hover:shadow-violet-500/5 transition-all">
              <div class="w-11 h-11 rounded-xl bg-linear-to-br from-violet-400 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-violet-500/30">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white mb-1">Discover your people</h3>
                <p class="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">Search by name or username, send follow requests, and grow your network on your terms.</p>
              </div>
            </div>

            <div class="group flex gap-4 p-5 rounded-2xl border border-gray-100 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-emerald-300 dark:hover:border-emerald-700/60 hover:shadow-lg hover:shadow-emerald-500/5 transition-all">
              <div class="w-11 h-11 rounded-xl bg-linear-to-br from-emerald-400 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/30">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white mb-1">Trust-gated conversations</h3>
                <p class="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">Chat unlocks only when both people follow each other — a mutual connection, always.</p>
              </div>
            </div>

            <div class="group flex gap-4 p-5 rounded-2xl border border-gray-100 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-sm hover:border-rose-300 dark:hover:border-rose-700/60 hover:shadow-lg hover:shadow-rose-500/5 transition-all">
              <div class="w-11 h-11 rounded-xl bg-linear-to-br from-rose-400 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-rose-500/30">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              </div>
              <div>
                <h3 class="font-bold text-gray-900 dark:text-white mb-1">Your profile, your story</h3>
                <p class="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">Customize your avatar, bio, location, and social links — make your presence yours.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Scroll cue -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 text-gray-400 dark:text-zinc-600 animate-bounce">
        <span class="text-xs font-medium">Scroll</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         HOW IT WORKS
    ═══════════════════════════════════════════ -->
    <section class="border-t border-gray-100 dark:border-zinc-800/60 bg-gray-50/60 dark:bg-zinc-950/60 py-20 sm:py-28">
      <div class="max-w-5xl mx-auto px-4">
        <div class="text-center mb-14">
          <p class="text-xs font-black tracking-widest uppercase text-sky-500 mb-3">How it works</p>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">Three steps to connect</h2>
        </div>
        <div class="grid sm:grid-cols-3 gap-8">
          <div class="relative text-center group">
            <div class="w-14 h-14 rounded-2xl bg-linear-to-br from-sky-400 to-indigo-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-sky-500/25 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
            </div>
            <div class="absolute top-7 left-[calc(50%+28px)] hidden sm:block w-full h-px bg-linear-to-r from-sky-300 dark:from-sky-700 to-transparent"></div>
            <p class="text-4xl font-black text-gray-100 dark:text-zinc-800 mb-2">01</p>
            <h3 class="font-black text-gray-900 dark:text-white mb-2 -mt-6 relative z-10">Create an account</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Sign up in seconds — no card, no spam. Just pick a username and you're in.</p>
          </div>
          <div class="relative text-center group">
            <div class="w-14 h-14 rounded-2xl bg-linear-to-br from-violet-400 to-indigo-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-violet-500/25 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
            <div class="absolute top-7 left-[calc(50%+28px)] hidden sm:block w-full h-px bg-linear-to-r from-violet-300 dark:from-violet-700 to-transparent"></div>
            <p class="text-4xl font-black text-gray-100 dark:text-zinc-800 mb-2">02</p>
            <h3 class="font-black text-gray-900 dark:text-white mb-2 -mt-6 relative z-10">Follow people</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Explore the community, send follow requests, and build real mutual connections.</p>
          </div>
          <div class="text-center group">
            <div class="w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-400 to-teal-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
            </div>
            <p class="text-4xl font-black text-gray-100 dark:text-zinc-800 mb-2">03</p>
            <h3 class="font-black text-gray-900 dark:text-white mb-2 -mt-6 relative z-10">Chat in real time</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Once you follow each other, chat opens up instantly. Live, fast, and always on.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         FEATURES BENTO GRID
    ═══════════════════════════════════════════ -->
    <section class="py-20 sm:py-28 border-t border-gray-100 dark:border-zinc-800/60">
      <div class="max-w-5xl mx-auto px-4">
        <div class="text-center mb-14">
          <p class="text-xs font-black tracking-widest uppercase text-indigo-500 mb-3">Built different</p>
          <h2 class="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">Everything you need</h2>
          <p class="text-gray-500 dark:text-zinc-500 mt-4 max-w-xl mx-auto">A focused set of features that make Fluxis feel fast, human, and genuinely useful.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div class="p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 bg-linear-to-br from-sky-50 to-indigo-50 dark:from-sky-500/5 dark:to-indigo-500/5 hover:shadow-xl hover:shadow-sky-500/10 transition-all group">
            <div class="w-10 h-10 rounded-2xl bg-sky-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md shadow-sky-500/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <h3 class="font-black text-gray-900 dark:text-white mb-2">WebSocket engine</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Messages are pushed the instant they're sent. Your conversations never go stale.</p>
          </div>

          <div class="p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 bg-linear-to-br from-violet-50 to-purple-50 dark:from-violet-500/5 dark:to-purple-500/5 hover:shadow-xl hover:shadow-violet-500/10 transition-all group">
            <div class="w-10 h-10 rounded-2xl bg-violet-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md shadow-violet-500/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </div>
            <h3 class="font-black text-gray-900 dark:text-white mb-2">JWT authentication</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Stateless, token-based auth keeps your account session secure and your data safe.</p>
          </div>

          <div class="p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 bg-linear-to-br from-emerald-50 to-teal-50 dark:from-emerald-500/5 dark:to-teal-500/5 hover:shadow-xl hover:shadow-emerald-500/10 transition-all group">
            <div class="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md shadow-emerald-500/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            </div>
            <h3 class="font-black text-gray-900 dark:text-white mb-2">Mutual follow system</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Only real mutual connections can chat. Quality over noise, every time.</p>
          </div>

          <div class="p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 bg-linear-to-br from-rose-50 to-pink-50 dark:from-rose-500/5 dark:to-pink-500/5 hover:shadow-xl hover:shadow-rose-500/10 transition-all group">
            <div class="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md shadow-rose-500/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            </div>
            <h3 class="font-black text-gray-900 dark:text-white mb-2">Rich profiles</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Photos, bio, location, social links — your profile tells your story at a glance.</p>
          </div>

          <div class="p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 bg-linear-to-br from-amber-50 to-orange-50 dark:from-amber-500/5 dark:to-orange-500/5 hover:shadow-xl hover:shadow-amber-500/10 transition-all group">
            <div class="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md shadow-amber-500/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </div>
            <h3 class="font-black text-gray-900 dark:text-white mb-2">Follow requests</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Accept or decline requests at any time. You stay in control of who you connect with.</p>
          </div>

          <div class="p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 bg-linear-to-br from-sky-50 to-cyan-50 dark:from-sky-500/5 dark:to-cyan-500/5 hover:shadow-xl hover:shadow-sky-500/10 transition-all group">
            <div class="w-10 h-10 rounded-2xl bg-linear-to-br from-sky-400 to-cyan-500 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md shadow-cyan-500/30">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
            </div>
            <h3 class="font-black text-gray-900 dark:text-white mb-2">Dark &amp; light mode</h3>
            <p class="text-sm text-gray-500 dark:text-zinc-500 leading-relaxed">Switch themes with one click. Fluxis looks great in any light — literally.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════
         FINAL CTA
    ═══════════════════════════════════════════ -->
    <section class="border-t border-gray-100 dark:border-zinc-800/60 bg-linear-to-br from-sky-50 via-white to-indigo-50 dark:from-sky-950/30 dark:via-black dark:to-indigo-950/30 py-24 sm:py-32">
      <div class="max-w-3xl mx-auto px-4 text-center">
        <div class="w-16 h-16 rounded-3xl bg-linear-to-br from-sky-400 to-indigo-600 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-sky-500/30">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>
        </div>
        <h2 class="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-5 tracking-tight">
          Ready to join <span class="bg-clip-text text-transparent bg-linear-to-r from-sky-400 to-indigo-500">Fluxis</span>?
        </h2>
        <p class="text-lg text-gray-600 dark:text-zinc-400 mb-10 max-w-lg mx-auto leading-relaxed">
          Create your free account in seconds and start building real connections today.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <a routerLink="/register"
            class="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-linear-to-r from-sky-500 to-indigo-600 text-white font-bold text-base shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-[1.03] active:scale-[0.97] transition-all">
            Create your account
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
          <a routerLink="/login"
            class="inline-flex items-center px-8 py-4 rounded-full border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-200 font-bold text-base hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors">
            Already have an account? Sign in
          </a>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent {}
