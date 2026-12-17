import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Typography,
  Link,
  Box,
  useTheme,
  useMediaQuery,
  Modal,
  IconButton,
  Backdrop,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { motion as Motion, AnimatePresence } from "framer-motion";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CloseIcon from "@mui/icons-material/Close";
import WbIncandescentIcon from "@mui/icons-material/WbIncandescent";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import thesis from "../pdf/THESIS_WTSK.pdf";
import wais from "../pdf/WAIS_MANUAL.pdf";

const projectsData = [
  {
    type: "Productivity Utility",
    name: "Idle Police",
    description:
      "Lightweight Windows background app designed to eliminate idle distractions and maintain flow state. Runs in the system tray tracking inactivity via Windows API, triggering a full-screen siren overlay with audio if idle threshold is exceeded, and silencing instantly upon mouse/keyboard movement.",
    link: "https://github.com/CABAEL/idle_police",
    linkText: "View Repo",
    youtubeUrl: "https://www.youtube.com/embed/HUP7mSn2w-E",
    mediaType: "youtube",
    spineColor: "#1a2a3a",
    tilt: 0,
  },
  {
    type: "RSVP, Seating & Booking Platform",
    name: "Seatmap.space",
    description:
      "I built this to handle my own RSVP, seating arrangement and booking needs, then opened it to the public so anyone who wants their RSVPs and seating organized can use it. Lay out your seats or tables, collect RSVPs and manage bookings in one place. The live preview above is the real app, so go ahead and click around.",
    link: "https://seatmap.space",
    linkText: "Open Seatmap",
    iframeUrl: "https://seatmap.space",
    mediaType: "iframe",
    tallMedia: true,
    spineColor: "#14304f",
    tilt: 2,
  },
  {
    type: "Browser Game",
    name: "Mostquito",
    description:
      "Are you bored like me? Try swatting away an army of mosquitoes before they crash your browser! It's a browser game: no need to install, no need to login! Best to play in PC but you can try it in mobile too! However, playing in mobile is a bit easy. Test your reaction time and patience, LOL! Apparently, I'm not even that good at it even though I built the game. You can download your stats image to share your score.",
    link: "https://cabael.github.io/mostquito.github.io/",
    linkText: "Play Game",
    youtubeUrl: "https://www.youtube.com/embed/JqyGV9NjSe4",
    verticalMedia: true,
    mediaType: "youtube",
    spineColor: "#1a1a3a",
    tilt: -2,
  },
  {
    type: "MAX AI VOICE ASSISTANT",
    name: "MAX AI",
    description:
      "AI Assistant hosted using LM Studio, integrated with Node.js and Python for voice interaction.",
    link: "https://github.com/CABAEL/max_ai",
    linkText: "View Repo",
    mediaType: "code",
    spineColor: "#3a1a1a",
    tilt: 2,
  },
  {
    type: "HR Management System",
    name: "HRMS",
    description:
      "For sale to Customize, HR system for small teams—includes employee profiles, DTR, and payroll.",
    link: "https://github.com/CABAEL/HRMS.git",
    linkText: "View Repo",
    mediaType: "code",
    spineColor: "#1a3a2a",
    tilt: -2,
  },
  {
    type: "Sales Software",
    name: "The Sales Machine",
    description:
      "Creating API and organizing controllers for the backend using Code Igniter and jQuery for Frontend.",
    link: "https://thesalesmachine.com/",
    linkText: "Visit Site",
    iframeUrl: "https://thesalesmachine.com/",
    mediaType: "iframe",
    spineColor: "#3a3a1a",
    tilt: 3,
  },
  {
    type: "Document Management System",
    name: "QRSYS",
    description:
      "Secure document management with unique QR codes for fast access and verification, roles, and password protection.",
    link: "https://github.com/CABAEL/qrsys",
    linkText: "View Repo",
    mediaType: "code",
    spineColor: "#2a1a3a",
    tilt: -3,
  },
  {
    type: "Testing Tool",
    name: "WTSK - WEB TESTING STARTER KIT",
    description:
      "Thesis project where I was the main developer and concept creator, made with PHP and Selenium PHP plugin.",
    link: thesis,
    linkText: "View PDF",
    mediaType: "pdf",
    spineColor: "#3a2a1a",
    tilt: -2,
  },
  {
    type: "DOST-PCIEERD Agency Tracker",
    name: "Strategic Performance Management System",
    description:
      "Agency system to track targets and productivity with semester reports.",
    link: "",
    linkText: "Hosted under private domain",
    mediaType: "private",
    spineColor: "#1a3a3a",
    tilt: 3,
  },
  {
    type: "Blockchain Voting System",
    name: "Voting System",
    description:
      "2nd place in a training activity competition. Built with Vue, Solidity, and Remix.",
    link: "https://github.com/CABAEL/blockchain_voting_system",
    linkText: "View Repo",
    mediaType: "code",
    spineColor: "#3a1a2a",
    tilt: -3,
  },
  {
    type: "Inventory Management",
    name: "WAIS - WAREHOUSE AUTOMATED INVENTORY SYSTEM",
    description:
      "Full stack outsourced project for PNP SMS OFFICE Inventory Prototype Software.",
    link: wais,
    linkText: "View PDF",
    mediaType: "pdf",
    spineColor: "#2a3a1a",
    tilt: 2,
  },
  {
    type: "Company Website",
    name: "Peacemaker Filmworks East",
    description:
      "WordPress site for a specialty camera team and service provider to the Canadian film & television industry.",
    link: "https://peacemakerfilmworkseast.com/",
    linkText: "Visit Site",
    iframeUrl: "https://peacemakerfilmworkseast.com/",
    mediaType: "iframe",
    spineColor: "#202028",
    tilt: -2,
  },
];

const projects = [...projectsData].sort((a, b) => {
  if (a.name === "Idle Police") return -1;
  if (b.name === "Idle Police") return 1;
  if (a.link && !b.link) return -1;
  if (!a.link && b.link) return 1;
  return 0;
});

const MEDIA_LABELS = {
  youtube: "Video",
  iframe: "Live site",
  code: "Repository",
  pdf: "PDF",
  private: "Private",
};

const getYoutubeId = (url) => url?.split("/embed/")[1]?.split("?")[0];

/* ---------- Preview shown at the top of each card ---------- */
const CODE_LINES = [
  [18, 42],
  [30, 24],
  [30, 38],
  [12, 56],
  [30, 30],
  [18, 22],
];

const CardPreview = ({ project }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  // Only mount live iframes once the card is near the viewport,
  // so three embedded sites don't all load at page open.
  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  const youtubeId = getYoutubeId(project.youtubeUrl);

  return (
    <Box
      ref={ref}
      sx={{
        position: "relative",
        height: { xs: "120px", sm: "135px" },
        background: `linear-gradient(145deg, ${project.spineColor}, #0b0c10)`,
        overflow: "hidden",
        pointerEvents: "none",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Video thumbnail */}
      {project.mediaType === "youtube" && youtubeId && !thumbFailed && (
        <>
          <Box
            component="img"
            src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            onError={() => setThumbFailed(true)}
            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(0,0,0,0.25)",
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                bgcolor: "rgba(14, 165, 233, 0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 14px rgba(56, 189, 248, 0.5)",
              }}
            >
              <PlayArrowIcon sx={{ color: "#fff", fontSize: "1.5rem" }} />
            </Box>
          </Box>
        </>
      )}

      {/* Thumbnail failed: keep a play icon on the gradient */}
      {project.mediaType === "youtube" && (thumbFailed || !youtubeId) && (
        <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <PlayArrowIcon sx={{ color: "rgba(255,255,255,0.5)", fontSize: "2.6rem" }} />
        </Box>
      )}

      {/* Live site preview: a scaled-down, non-interactive iframe */}
      {project.mediaType === "iframe" && (
        <>
          <Typography
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "2.4rem",
              color: "rgba(255,255,255,0.14)",
            }}
          >
            {project.name.charAt(0)}
          </Typography>
          {visible && (
            <iframe
              src={project.iframeUrl}
              title={`${project.name} preview`}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "400%",
                height: "400%",
                border: "none",
                transform: "scale(0.25)",
                transformOrigin: "top left",
                pointerEvents: "none",
              }}
            />
          )}
        </>
      )}

      {/* Repository: a mini code editor */}
      {project.mediaType === "code" && (
        <Box sx={{ position: "absolute", inset: 0, p: 1.5 }}>
          <Box sx={{ display: "flex", gap: 0.5, mb: 1.25 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <Box key={c} sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: c, opacity: 0.8 }} />
            ))}
          </Box>
          {CODE_LINES.map(([indent, width], i) => (
            <Box
              key={i}
              sx={{
                ml: `${indent}px`,
                width: `${width}%`,
                height: 5,
                mb: 0.9,
                borderRadius: "3px",
                bgcolor: i % 3 === 0 ? "rgba(56,189,248,0.55)" : "rgba(255,255,255,0.22)",
              }}
            />
          ))}
        </Box>
      )}

      {/* PDF document */}
      {project.mediaType === "pdf" && (
        <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Box
            sx={{
              width: 62,
              height: 82,
              bgcolor: "rgba(255,255,255,0.92)",
              borderRadius: "3px",
              boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.5,
            }}
          >
            <PictureAsPdfIcon sx={{ color: "#c0392b", fontSize: "1.8rem" }} />
            <Box sx={{ width: "60%", height: 3, bgcolor: "#cfd2da", borderRadius: 1 }} />
            <Box sx={{ width: "45%", height: 3, bgcolor: "#cfd2da", borderRadius: 1 }} />
          </Box>
        </Box>
      )}

      {/* Private project */}
      {project.mediaType === "private" && (
        <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <LockOutlinedIcon sx={{ color: "rgba(255,255,255,0.45)", fontSize: "2.4rem" }} />
        </Box>
      )}

      {/* Media type chip */}
      <Box
        sx={{
          position: "absolute",
          top: 8,
          left: 8,
          px: 0.9,
          py: 0.2,
          borderRadius: "10px",
          bgcolor: "rgba(0,0,0,0.6)",
          border: "1px solid rgba(255,255,255,0.14)",
          backdropFilter: "blur(3px)",
          color: "#E1EAF3",
          fontSize: "0.62rem",
          fontWeight: 600,
          lineHeight: 1.5,
        }}
      >
        {MEDIA_LABELS[project.mediaType]}
      </Box>
    </Box>
  );
};

const ProjectsList = ({ dimmed }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [selectedProject, setSelectedProject] = useState(null);

  const [isLightOn, setIsLightOn] = useState(!dimmed);

  // Carousel scroll state (drives the arrows and swipe hint)
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    setIsLightOn(!dimmed);
  }, [dimmed]);

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    if (el.scrollLeft > 20) setHasScrolled(true);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollCarousel = (direction) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const handleOpenModal = (project, e) => {
    if (e.target.closest("a")) return;
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const shelfBg = isLightOn ? "#1c1c24" : "#0a0a0e";

  const mediaHeight = selectedProject?.tallMedia
    ? { xs: "340px", sm: "420px" }
    : selectedProject?.verticalMedia
    ? { xs: "380px", sm: "440px" }
    : "260px";

  const arrowButtonSx = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 10,
    width: 34,
    height: 34,
    color: "#e0f2fe",
    bgcolor: "rgba(14, 165, 233, 0.25)",
    border: "1px solid rgba(56, 189, 248, 0.6)",
    backdropFilter: "blur(4px)",
    boxShadow: "0 0 12px rgba(56, 189, 248, 0.35)",
    "&:hover": { bgcolor: "rgba(14, 165, 233, 0.45)" },
  };

  return (
    <Box sx={{ color: "#FFFFFF", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      <Box sx={{ textAlign: "center", mb: 1.5, width: "100%" }}>
        <Typography
          fontWeight="800"
          variant="h4"
          sx={{
            fontWeight: 'bold',
            mb: 0.25,
            color: 'rgb(225, 234, 243)',
            textShadow: '1px 1px 2px #000',
            fontSize: { xs: "1.3rem", sm: "1.6rem" },
          }}
        >
          Featured Projects
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "#D0D0D0", fontWeight: 500, fontSize: "0.78rem", pb: 5 }}
        >
          Browse code repositories and live systems, then tap a card for the details
        </Typography>
      </Box>

      {/* Cabinet Container */}
      <Box
        sx={{
          position: "relative",
          bgcolor: shelfBg,
          border: "5px solid #281e17",
          borderRadius: "12px",
          p: { xs: 2, sm: 3 },
          boxShadow: isLightOn
            ? "0 15px 40px rgba(0, 0, 0, 0.8), inset 0 30px 30px rgba(186, 230, 253, 0.08)"
            : "0 15px 40px rgba(0, 0, 0, 0.95), inset 0 0 30px rgba(0,0,0,0.8)",
          transition: "background-color 0.4s ease, box-shadow 0.4s ease",
          overflow: "visible",
          width: "100%",
          maxWidth: { xs: "100%", sm: "700px", md: "800px" },
          mx: "auto",
        }}
      >
        {/* Light switch control */}
        <Box
          sx={{
            position: "absolute",
            top: 10,
            right: 14,
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            bgcolor: "rgba(0,0,0,0.4)",
            px: 1.25,
            py: 0.25,
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <WbIncandescentIcon
            sx={{
              fontSize: "0.95rem",
              color: isLightOn ? "#38bdf8" : "#6c707e",
              filter: isLightOn ? "drop-shadow(0 0 4px #38bdf8)" : "none",
              transition: "all 0.3s ease",
            }}
          />
          <FormControlLabel
            control={
              <Switch
                checked={isLightOn}
                onChange={(e) => setIsLightOn(e.target.checked)}
                size="small"
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": { color: "#38bdf8" },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "#0ea5e9" },
                }}
              />
            }
            label=""
            sx={{ m: 0 }}
          />
        </Box>

        {/* Overhead Light Glow */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: "15%",
            right: "15%",
            height: "5px",
            bgcolor: isLightOn ? "#e0f2fe" : "transparent",
            boxShadow: isLightOn ? "0 6px 20px 6px rgba(186, 230, 253, 0.35)" : "none",
            borderRadius: "50%",
            transition: "all 0.4s ease",
          }}
        />

        {/* Carousel */}
        <Box sx={{ position: "relative", overflow: "visible", pt: 2.5 }}>
          <Box
            ref={carouselRef}
            onScroll={updateScrollState}
            sx={{
              display: "grid",
              gridTemplateRows: "repeat(2, auto)",
              gridAutoFlow: "column",
              gridAutoColumns: { xs: "220px", sm: "250px" },
              gap: "14px",
              px: 0.5,
              pt: 1,
              pb: 1.5,
              overflowX: "auto",
              scrollSnapType: "x proximity",
              scrollPaddingLeft: "4px",
              WebkitOverflowScrolling: "touch",
              /* Custom scrollbar to match cabinet theme */
              '&::-webkit-scrollbar': {
                height: '6px',
              },
              '&::-webkit-scrollbar-track': {
                bgcolor: 'rgba(0,0,0,0.3)',
                borderRadius: '3px',
              },
              '&::-webkit-scrollbar-thumb': {
                bgcolor: '#3d2e24',
                borderRadius: '3px',
                '&:hover': {
                  bgcolor: '#523e31',
                },
              },
            }}
          >
            {projects.map((project) => (
              <Box
                key={project.name}
                role="button"
                tabIndex={0}
                aria-label={`Open details for ${project.name}`}
                onClick={(e) => handleOpenModal(project, e)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                component={Motion.div}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                sx={{
                  scrollSnapAlign: "start",
                  display: "flex",
                  flexDirection: "column",
                  bgcolor: "#121318",
                  border: "1px solid #2A2C36",
                  borderRadius: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  outline: "none",
                  boxShadow: isLightOn
                    ? "0 6px 16px rgba(0,0,0,0.6)"
                    : "0 4px 12px rgba(0,0,0,0.9)",
                  filter: isLightOn ? "brightness(100%)" : "brightness(65%)",
                  transition: "border-color 0.2s ease, filter 0.4s ease, box-shadow 0.4s ease",
                  "&:hover": { borderColor: "#38bdf8" },
                  "&:focus-visible": {
                    borderColor: "#38bdf8",
                    boxShadow: "0 0 0 2px rgba(56,189,248,0.6)",
                  },
                }}
              >
                <CardPreview project={project} />

                <Box sx={{ p: 1.5, display: "flex", flexDirection: "column", gap: 0.4, flexGrow: 1 }}>
                  <Typography
                    noWrap
                    sx={{ color: "#38bdf8", fontSize: "0.68rem", fontWeight: 700, lineHeight: 1.3 }}
                  >
                    {project.type}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "0.88rem",
                      lineHeight: 1.3,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      minHeight: "2.6em",
                    }}
                  >
                    {project.name}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          {/* Right-edge fade: shows that more cards are off-screen */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              width: 56,
              pointerEvents: "none",
              background: `linear-gradient(to left, ${shelfBg} 15%, transparent)`,
              opacity: canScrollRight ? 1 : 0,
              transition: "opacity 0.3s ease",
              zIndex: 5,
            }}
          />

          {/* Left-edge fade */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              width: 40,
              pointerEvents: "none",
              background: `linear-gradient(to right, ${shelfBg} 10%, transparent)`,
              opacity: canScrollLeft ? 1 : 0,
              transition: "opacity 0.3s ease",
              zIndex: 5,
            }}
          />

          {/* Previous */}
          <AnimatePresence>
            {canScrollLeft && (
              <IconButton
                component={Motion.button}
                key="prev"
                aria-label="Show previous projects"
                onClick={() => scrollCarousel(-1)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                sx={{ ...arrowButtonSx, left: 2 }}
              >
                <ChevronLeftIcon />
              </IconButton>
            )}
          </AnimatePresence>

          {/* Next / swipe hint */}
          <AnimatePresence>
            {canScrollRight && (
              <Box
                key="swipe-hint"
                component={Motion.button}
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Show more projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, x: [0, 6, 0] }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.3 },
                  x: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
                }}
                sx={{
                  position: "absolute",
                  top: "50%",
                  mt: "-17px",
                  right: 2,
                  zIndex: 10,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.25,
                  height: 34,
                  pl: hasScrolled ? 0.5 : 1.25,
                  pr: 0.5,
                  cursor: "pointer",
                  color: "#e0f2fe",
                  bgcolor: "rgba(14, 165, 233, 0.25)",
                  border: "1px solid rgba(56, 189, 248, 0.6)",
                  borderRadius: "17px",
                  backdropFilter: "blur(4px)",
                  boxShadow: "0 0 12px rgba(56, 189, 248, 0.35)",
                  font: "inherit",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.5px",
                }}
              >
                {!hasScrolled && (isMobile ? "Swipe" : "More")}
                <ChevronRightIcon sx={{ fontSize: "1.2rem" }} />
              </Box>
            )}
          </AnimatePresence>
        </Box>
      </Box>

      {/* Project Details Modal */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={handleCloseModal}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 350,
            sx: { bgcolor: "rgba(5, 5, 7, 0.85)", backdropFilter: "blur(6px)" },
          },
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <AnimatePresence>
          {selectedProject && (
            <Box
              component={Motion.div}
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              sx={{
                position: "relative",
                width: { xs: "100%", sm: "550px" },
                maxHeight: "90vh",
                overflowY: "auto",
                bgcolor: "#121318",
                border: "1px solid #3F4250",
                borderLeft: "6px solid #38bdf8",
                borderRadius: "14px",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.9)",
                p: { xs: 2.5, sm: 3.5 },
                color: "#FFFFFF",
                outline: "none",
                my: "auto",
              }}
            >
              <IconButton
                onClick={handleCloseModal}
                sx={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  color: "#9396A0",
                  "&:hover": { color: "#FFFFFF", bgcolor: "rgba(255,255,255,0.08)" },
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>

              <Typography
                sx={{
                  color: "#38bdf8",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  mb: 0.5,
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                }}
              >
                {selectedProject.type}
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#FFFFFF",
                  mb: 2,
                  fontSize: "1.35rem",
                }}
              >
                {selectedProject.name}
              </Typography>

              {(selectedProject.youtubeUrl || selectedProject.iframeUrl) && (
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: mediaHeight,
                    bgcolor: "#050507",
                    borderRadius: "8px",
                    border: "1px solid #2A2C36",
                    overflow: "hidden",
                    mb: 2.5,
                  }}
                >
                  {selectedProject.youtubeUrl ? (
                    <iframe
                      src={selectedProject.youtubeUrl}
                      title={selectedProject.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: "100%", height: "100%", border: "none" }}
                    />
                  ) : (
                    <iframe
                      src={selectedProject.iframeUrl}
                      title={selectedProject.name}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", border: "none" }}
                    />
                  )}
                </Box>
              )}

              <Typography
                variant="body1"
                sx={{
                  color: "#D0D4E0",
                  mb: 3,
                  lineHeight: 1.7,
                  fontSize: "0.95rem",
                }}
              >
                {selectedProject.description}
              </Typography>

              {selectedProject.link && (
                <Link
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 2.5,
                    py: 1,
                    borderRadius: "6px",
                    color: "#FFFFFF",
                    bgcolor: "#222530",
                    border: "1px solid #3F4250",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "all 0.22s ease",
                    "&:hover": {
                      bgcolor: "#2E3242",
                      borderColor: "#FFFFFF",
                    },
                  }}
                >
                  {selectedProject.linkText}
                  <OpenInNewIcon sx={{ fontSize: "0.9rem" }} />
                </Link>
              )}
            </Box>
          )}
        </AnimatePresence>
      </Modal>
    </Box>
  );
};

export default ProjectsList;