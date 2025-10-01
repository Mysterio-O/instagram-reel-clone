'use client'

import { CiPause1, CiPlay1, CiVolumeMute, CiVolumeHigh } from "react-icons/ci";
import { FaComment, FaShare, FaHeart } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";
import { useState, useEffect, useRef } from "react";
import { motion } from 'motion/react';

export default function Reels() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const [likes, setLikes] = useState([124, 89, 210]);
  const [isLiked, setIsLiked] = useState([false, false, false]);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef([]);

  const videos = [
    "https://cdn.lyontools.com/media/scrapers/tiktok/videos/riponmia_772/tiktok_video_7554760980958334226.mp4",
    "https://cdn.lyontools.com/media/scrapers/tiktok/videos/zachking/tiktok_video_7553295954502225166.mp4",
    "https://cdn.lyontools.com/media/scrapers/tiktok/videos/riponmia_772/tiktok_video_7555051402125511954.mp4"
  ];

  // handle scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollPosition = containerRef.current.scrollTop;
      // console.log(scrollPosition);

      const newIndex = Math.round(scrollPosition / window.innerHeight);
      // console.log(newIndex, activeIndex);

      if (newIndex !== activeIndex) {
        // console.log(Math.min(newIndex, videos.length - 1));
        setActiveIndex(Math.min(newIndex, videos.length - 1));
        setIsPaused(false); // auto-play new reel
      }
    };

    const container = containerRef.current;
    // console.log(container);
    container?.addEventListener('scroll', handleScroll, { passive: true });
    return () => container?.removeEventListener('scroll', handleScroll);
  }, [activeIndex, videos.length]);



  // video playback control
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      video.muted = isMuted;
      video.volume = 0.8;

      if (idx === activeIndex && !isPaused) {
        video.play().catch(e => console.log("Play failed:", e));
      } else {
        video.pause();
      }
    });
  }, [activeIndex, isPaused, isMuted]);



  // like handler
  const handleLike = (index) => {
    const newIsLiked = [...isLiked];

    // toggle the like status from false to true or true to false
    newIsLiked[index] = !newIsLiked[index];
    // console.log(newIsLiked);
    setIsLiked(newIsLiked);

    const newLikes = [...likes];

    // toggling the likes count as well
    newLikes[index] = newIsLiked[index] ? newLikes[index] + 1 : newLikes[index] - 1;
    // console.log(newLikes);
    setLikes(newLikes);
  };



  // Toggle pause/play
  const togglePause = () => {
    setIsPaused(!isPaused);
  };



  // Toggle mute/unmute (only works after user interaction!)
  const toggleMute = () => {
    setIsMuted(!isMuted);
  };


  const buttonVariants = {
    initial: { opacity: 0, scale: 0.90 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, ease: "easeInOut" }
  };

  const profileVariants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 }
  };

  const descriptionVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <div
      ref={containerRef}
      className="h-screen w-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
    >
      {videos.map((video, idx) => (
        <div key={idx} className="relative h-screen w-full snap-start">
          {/* Video */}
          <video
            ref={el => videoRefs.current[idx] = el}
            src={video}
            playsInline
            loop
            muted={isMuted}
            preload="auto"
            className="h-full w-full object-cover"
          />

          {/* Pause/Play Button */}
          {idx === activeIndex && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              onClick={togglePause}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/50 rounded-full p-3 text-white z-10"
            >
              {isPaused ? <CiPlay1 className="text-2xl" /> : <CiPause1 className="text-2xl" />}
            </motion.button>
          )}

          {/* Mute/Unmute Button (top-right) */}
          {idx === activeIndex && (
            <motion.button
              variants={buttonVariants}
              initial="initial"
              whileInView="animate"
              transition="transition"
              onClick={toggleMute}
              className="absolute top-4 right-4 bg-black/50 rounded-full p-2 text-white z-10"
            >
              {isMuted ? <CiVolumeMute className="text-xl" /> : <CiVolumeHigh className="text-xl" />}
            </motion.button>
          )}

          {/* User Info */}
          <motion.div
            variants={profileVariants}
            initial="initial"
            whileInView="animate"
            transition={{ duration: 0.3, stiffness: 200, damping: 20, type: 'spring' }}
            className="absolute top-12 left-4 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
            <div className="text-white font-semibold">user_{idx + 1}</div>
          </motion.div>

          {/* Description */}
          <div className="absolute bottom-24 left-4 max-w-[70%]">
            <motion.div
              variants={descriptionVariants}
              initial="initial"
              whileInView="animate"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="text-white font-medium mb-1">user_{idx + 1}</motion.div>
            <motion.div
              variants={descriptionVariants}
              initial="initial"
              whileInView="animate"
              transition={{ duration: 0.3, ease: "easeInOut", delay: 0.2 }}
              className="text-white text-sm">
              Amazing content! #{idx + 1} #reels #viral
            </motion.div>
            <motion.div
              variants={descriptionVariants}
              initial="initial"
              whileInView="animate"
              transition={{ duration: 0.3, ease: "easeInOut", delay: 0.4 }}
              className="text-white/80 text-xs mt-1">sound name • artist</motion.div>
          </div>

          {/* Action Buttons */}
          <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6">
            <motion.button
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              whileTap={{ scale: 1.2 }}
              transition={{ type: 'spring', stiffness: 300, duration: 0.3, damping: 10 }}
              onClick={() => handleLike(idx)} className="flex flex-col items-center">
              <FaHeart className={`text-3xl ${isLiked[idx] ? 'text-red-500' : 'text-white'}`} />
              <span className="text-white text-xs mt-1">{likes[idx]}</span>
            </motion.button>

            <motion.button
              variants={buttonVariants}
              initial="initial"
              whileInView="animate"
              transition="transition"
              className="flex flex-col items-center">
              <FaComment className="text-white text-2xl" />
              <span className="text-white text-xs mt-1">12</span>
            </motion.button>

            <motion.button
              variants={buttonVariants}
              initial="initial"
              whileInView="animate"
              transition="transition"
              className="flex flex-col items-center">
              <BiRepost className="text-white text-2xl" />
              <span className="text-white text-xs mt-1">5</span>
            </motion.button>

            <motion.button
              variants={buttonVariants}
              initial="initial"
              whileInView="animate"
              transition="transition"
              className="flex flex-col items-center">
              <FaShare className="text-white text-2xl" />
            </motion.button>

            {/* profile logo */}
            <motion.div
              variants={profileVariants}
              initial="initial"
              whileInView="animate"
              transition={{ duration: 0.3, stiffness: 200, damping: 20, type: 'spring' }}
              className="mt-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-white" />
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  );
}