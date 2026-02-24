import { motion } from "framer-motion";
import { media } from "@/data/images";

interface MediaItemProps {
  mediaIndex: number;
  index: number;
}

const MediaItemComponent = ({ mediaIndex, index }: MediaItemProps) => {
  const item = media[mediaIndex];

  return (
    <motion.div
      className="rounded-2xl overflow-hidden shadow-romantic aspect-[2/3]"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.3 + index * 0.15, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -4 }}
    >
      {item.type === "video" ? (
        <video
          src={item.src}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img
          src={item.src}
          alt={`Memory ${mediaIndex + 1}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      )}
    </motion.div>
  );
};

export default MediaItemComponent;
