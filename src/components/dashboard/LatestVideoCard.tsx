'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { Skeleton } from '@/components/ui/Skeleton';

type VideoSource = {
  url: string;
  fallbackTitle: string;
  fallbackDescription: string;
  avatar: string;
};

type VideoContent = VideoSource & {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
};

const videoSources: VideoSource[] = [
  {
    url: 'https://www.youtube.com/watch?v=Kmb9jlHlLG4',
    fallbackTitle: 'Setting Custom API Endpoints on Bitscale',
    fallbackDescription:
      'Walkthrough on configuring custom API endpoints inside Bitscale for unified lead enrichment flows.',
    avatar: 'https://i.pravatar.cc/80?img=56',
  },
  {
    url: 'https://www.youtube.com/watch?v=oJ5DjQmiw-M',
    fallbackTitle: 'How to Integrate 2-Way HubSpot',
    fallbackDescription:
      'End-to-end tutorial for syncing HubSpot bi-directionally with Bitscale playbooks in minutes.',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    url: 'https://www.youtube.com/watch?v=U2a12LyvFeU',
    fallbackTitle: 'Scaling GTM Ops With AI Agents',
    fallbackDescription:
      'Practical examples on orchestrating AI agents to automate GTM research, outreach, and tracking.',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    url: 'https://www.youtube.com/watch?v=1UWHcWBZcbM',
    fallbackTitle: 'Outbound Personalization Framework',
    fallbackDescription:
      'Breakdown of Bitscale’s personalization framework used to craft higher-converting outbound sequences.',
    avatar: 'https://i.pravatar.cc/80?img=33',
  },
];

const extractVideoId = (url: string) => {
  try {
    const parsed = new URL(url);
    const id = parsed.searchParams.get('v');
    if (id) return id;
    const segments = parsed.pathname.split('/');
    return segments[segments.length - 1];
  } catch {
    return url;
  }
};

export const LatestFromBitscale: React.FC = () => {
  const [videos, setVideos] = useState<VideoContent[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const hydrateVideos = async () => {
      // Add 1 second delay to show skeleton
      await new Promise(resolve => setTimeout(resolve, 100));

      const hydrated = await Promise.all(
        videoSources.map(async (source) => {
          const id = extractVideoId(source.url);

          const [meta, rawDescription] = await Promise.allSettled([
            fetch(`https://noembed.com/embed?url=${encodeURIComponent(source.url)}`).then((res) => res.json()),
            fetch(`https://r.jina.ai/https://www.youtube.com/watch?v=${id}`).then((res) => res.text()),
          ]);

          const metaData = meta.status === 'fulfilled' ? meta.value : {};
          const descriptionText =
            rawDescription.status === 'fulfilled'
              ? extractDescription(rawDescription.value)
              : source.fallbackDescription;

          return {
            ...source,
            id,
            title: metaData?.title ?? source.fallbackTitle,
            thumbnail: metaData?.thumbnail_url ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
            description: descriptionText || source.fallbackDescription,
          };
        })
      );

      if (mounted) {
        setVideos(hydrated);
        setIsLoading(false);
      }
    };

    hydrateVideos();

    return () => {
      mounted = false;
    };
  }, []);

  const slides = useMemo(() => (videos.length ? videos : videoSources.map((src) => ({
    ...src,
    id: extractVideoId(src.url),
    title: src.fallbackTitle,
    description: src.fallbackDescription,
    thumbnail: `https://i.ytimg.com/vi/${extractVideoId(src.url)}/hqdefault.jpg`,
  }))), [videos]);

  if (isLoading) {
    return (
      <section className="rounded-2xl bg-[#ECF6FF] p-3 shadow-[0_12px_24px_rgba(15,70,130,0.08)] transition-colors dark:bg-[radial-gradient(circle_at_top,#1e293b,#0f172a)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.5)] sm:p-4 md:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-5 w-40" />
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-1 w-1.5 rounded-full" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div 
            className="w-full sm:w-48" 
            style={{ aspectRatio: '16 / 9', maxHeight: '180px' }}
          >
            <Skeleton className="h-full w-full rounded-2xl" />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </section>
    );
  }

  if (!slides.length) {
    return null;
  }

  return (
    <section className="rounded-2xl bg-[#ECF6FF] p-3 shadow-[0_12px_24px_rgba(15,70,130,0.08)] transition-colors dark:bg-[radial-gradient(circle_at_top,#1e293b,#0f172a)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.5)] sm:p-4 md:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[#0A3E68] dark:text-white">Latest from Bitscale</h3>
        <div className="flex items-center gap-1.5">
          {slides.map((slide, index) => (
            <span
              key={slide.id}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'w-5 bg-[#1B74CF] dark:bg-blue-400'
                  : 'w-1.5 bg-[#8FC0E8] dark:bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 1000, disableOnInteraction: true }}
        loop
        slidesPerView={1}
        spaceBetween={16}
        breakpoints={{
          640: {
            spaceBetween: 24,
          },
          768: {
            spaceBetween: 28,
          },
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="pb-1"
      >
        {slides.map((video) => (
          <SwiperSlide key={video.id}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                className="relative w-full cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg transition-transform duration-200 hover:scale-[1.02] dark:from-slate-700 dark:to-blue-900 sm:w-48"
                style={{ aspectRatio: '16 / 9', maxHeight: '180px' }}
                onClick={() => window.open(video.url, '_blank', 'noopener,noreferrer')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.open(video.url, '_blank', 'noopener,noreferrer');
                  }
                }}
                aria-label={`Open ${video.title} on YouTube`}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    aria-label={`Play ${video.title}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0A3E68] shadow-xl transition-transform duration-200 hover:scale-110"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(video.url, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <Play className="ml-1 h-4 w-4 fill-[#0A3E68]" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <img
                    src={video.avatar}
                    alt="Presenter avatar"
                    className="h-8 w-8 rounded-full border-2 border-white object-cover shadow-md"
                    loading="lazy"
                  />
                </div>
              </div>

              <div 
                className="flex flex-1 cursor-pointer flex-col justify-center text-center sm:text-left"
                onClick={() => window.open(video.url, '_blank', 'noopener,noreferrer')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.open(video.url, '_blank', 'noopener,noreferrer');
                  }
                }}
                aria-label={`Open ${video.title} on YouTube`}
              >
                <h4 className="mb-1 text-sm font-semibold text-[#0A1F2C] transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400 md:text-base">
                  {video.title}
                </h4>
                <p
                  className="mb-1.5 text-xs text-[#4C5A67] dark:text-slate-300"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {video.description}
                </p>
                <span className="text-[11px] font-medium text-[#7A8B9C] dark:text-slate-400">Posted today</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

const extractDescription = (payload: string) => {
  const marker = 'Markdown Content:';
  if (!payload.includes(marker)) return '';
  const snippet = payload.split(marker)[1]?.trim();
  if (!snippet) return '';
  return snippet.split('\n').slice(0, 4).join(' ').replace(/\s+/g, ' ').trim();
};