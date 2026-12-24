"use client";

import React, { useEffect, useState } from "react";
import { Box, Dialog, IconButton, Typography } from "@mui/material";
import { Icon } from "@iconify/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export type InstagramVideo = {
  id: string;
  caption: string;
  mediaType: string;
  mediaProductType: string | null;
  mediaUrl: string | null;
  thumbnailUrl: string | null;
  permalink: string;
  timestamp: string;
};

/** Portrait reel card — image + caption bar (caption fully visible) */
const InstagramVideoCard = ({
  video,
  onOpen,
}: {
  video: InstagramVideo;
  onOpen: (video: InstagramVideo) => void;
}) => {
  const thumb = video.thumbnailUrl || video.mediaUrl;

  return (
    <Box
      onClick={() => onOpen(video)}
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: 440,
        borderRadius: "10px",
        overflow: "hidden",
        bgcolor: "#111",
        cursor: "pointer",
        boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
      }}
    >
      <Box sx={{ position: "relative", flex: 1, minHeight: 0, bgcolor: "#f3f4f6" }}>
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt={video.caption?.slice(0, 80) || "Instagram video"}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <Box
            sx={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#2b614f",
            }}
          >
            <Icon icon="mdi:instagram" width={48} />
          </Box>
        )}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.2) 100%)",
          }}
        >
          <IconButton
            aria-label="Play Instagram video"
            sx={{
              bgcolor: "rgba(255,255,255,0.92)",
              color: "#2b614f",
              width: 64,
              height: 64,
              "&:hover": { bgcolor: "#fff" },
            }}
          >
            <Icon icon="mdi:play" width={36} />
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          flexShrink: 0,
          px: 1.5,
          py: 1.25,
          minHeight: 72,
          bgcolor: "#1a1a1a",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Typography
          sx={{
            fontSize: 12,
            color: "#fff",
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            wordBreak: "break-word",
          }}
        >
          {video.caption?.trim() || "View on Instagram"}
        </Typography>
      </Box>
    </Box>
  );
};

const REFRESH_MS = 15 * 60 * 1000; // match API revalidate

/**
 * Fetches latest Reels/videos in a portrait slider.
 * Refetches every 15 minutes so new Instagram uploads appear automatically.
 */
const InstagramVideosSection = ({ limit = 12 }: { limit?: number }) => {
  const [videos, setVideos] = useState<InstagramVideo[]>([]);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<InstagramVideo | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(`/api/instagram-videos?limit=${limit}`, {
          cache: "no-store",
        });
        const json = await res.json();
        if (cancelled) return;
        setConfigured(json?.configured !== false);
        setError(json?.error || null);
        setVideos(Array.isArray(json?.videos) ? json.videos : []);
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.message || "Failed to load Instagram videos");
          setVideos([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    const timer = window.setInterval(load, REFRESH_MS);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [limit]);

  const handleOpen = (video: InstagramVideo) => {
    if (video.mediaUrl) {
      setActive(video);
      return;
    }
    if (video.permalink) {
      window.open(video.permalink, "_blank", "noopener,noreferrer");
    }
  };

  if (loading) {
    return (
      <Typography textAlign="center" color="text.secondary" py={4}>
        Loading Instagram videos…
      </Typography>
    );
  }

  if (!configured) {
    return (
      <Box textAlign="center" py={3} px={2}>
        <Typography color="text.secondary" mb={1}>
          Connect your Instagram Business account to show latest Reels here.
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Add <code>INSTAGRAM_ACCESS_TOKEN</code> (and optionally{" "}
          <code>INSTAGRAM_USER_ID</code>) to your environment.
        </Typography>
      </Box>
    );
  }

  if (error && videos.length === 0) {
    return (
      <Typography textAlign="center" color="error" py={3} px={2}>
        {error}
      </Typography>
    );
  }

  if (videos.length === 0) {
    return (
      <Typography textAlign="center" color="text.secondary" py={3}>
        No Instagram videos found yet.
      </Typography>
    );
  }

  return (
    <>
      <Box
        className="instagram-reels-slider"
        sx={{
          position: "relative",
          px: { xs: 2.5, sm: 3, md: 4, lg: 5 },
          "& .swiper-button-prev, & .swiper-button-next": {
            color: "#2b614f",
            width: 40,
            height: 40,
            bgcolor: "rgba(255,255,255,0.92)",
            borderRadius: "50%",
            boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
            "&::after": { fontSize: 16, fontWeight: 700 },
          },
          "& .swiper-button-prev": { left: { xs: 0, md: 4 } },
          "& .swiper-button-next": { right: { xs: 0, md: 4 } },
        }}
      >
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={12}
          slidesPerView={5}
          loop={videos.length > 5}
          navigation
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1.15, spaceBetween: 12 },
            480: { slidesPerView: 2, spaceBetween: 12 },
            640: { slidesPerView: 3, spaceBetween: 12 },
            900: { slidesPerView: 4, spaceBetween: 12 },
            1200: { slidesPerView: 5, spaceBetween: 12 },
            1536: { slidesPerView: 5, spaceBetween: 12 },
          }}
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id}>
              <InstagramVideoCard video={video} onOpen={handleOpen} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      <Box textAlign="center" mt={3} px={2}>
        <a
          href="https://www.instagram.com/leafwater.skincare/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2b614f] font-semibold hover:underline"
        >
          Follow us on  @leafwater.skincare →
        </a>
      </Box>

      <Dialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { bgcolor: "#000", overflow: "hidden" },
        }}
      >
        {active?.mediaUrl ? (
          <Box sx={{ position: "relative", bgcolor: "#000" }}>
            <IconButton
              onClick={() => setActive(null)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                zIndex: 2,
                color: "#fff",
              }}
              aria-label="Close"
            >
              <Icon icon="mdi:close" width={28} />
            </IconButton>
            <video
              key={active.id}
              src={active.mediaUrl}
              controls
              autoPlay
              playsInline
              style={{
                width: "100%",
                maxHeight: "80vh",
                display: "block",
                objectFit: "contain",
              }}
            />
            {active.permalink ? (
              <Box textAlign="center" py={1.5}>
                <a
                  href={active.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-sm underline"
                >
                  Open on Instagram
                </a>
              </Box>
            ) : null}
          </Box>
        ) : null}
      </Dialog>
    </>
  );
};

export default InstagramVideosSection;
