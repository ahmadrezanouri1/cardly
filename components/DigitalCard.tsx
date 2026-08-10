"use client";

import { forwardRef } from "react";
import QRCode from "react-qr-code";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { ShieldCheck, Crown, MapPin, Sparkles } from "lucide-react";
import { CustomStyle } from "./CardSidebar";

export type Member = {
  name: string;
  avatar: string;
  slug: string;
  membershipId: string;
  joinDate: string;
  expireDate: string;
  status: string; 
  location: string;
};



type DigitalCardProps = {
  member: Member;
  flipped: boolean;
  onFlip: () => void;
  isHorizontal: boolean;
  appliedRadius: string;
  appliedBorder: string;
  appliedCardBg: string;
  appliedPattern: string;
  accentBadge: string;
  badgeText: string;
  fullShareUrl: string;
  customStyle?: CustomStyle;
};

export const DigitalCard = forwardRef<HTMLDivElement, DigitalCardProps>(
  (
    {
      member,
      flipped,
      onFlip,
      isHorizontal,
      appliedRadius,
      appliedBorder,
      appliedCardBg,
      appliedPattern,
      accentBadge,
      badgeText,
      fullShareUrl,
      customStyle,
    },
    ref
  ) => {
    const cardScale = customStyle?.cardScale || 1;
    const patternOpacity = customStyle?.patternOpacity ?? 0.15;
    const useCustomColors = customStyle?.useCustomColors || false;
    const customBg = customStyle?.customBgColor || "#0f172a";
    const customText = customStyle?.customTextColor || "#ffffff";

    return (
      <div 
        className="perspective-1000 flex items-center justify-center w-full transition-transform duration-300"
        style={{ transform: `scale(${cardScale})` }}
      >
        <Tilt
          tiltMaxAngleX={8}
          tiltMaxAngleY={8}
          scale={1.02}
          glareEnable={true}
          glareMaxOpacity={0.15}
          glareBorderRadius="36px"
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
            onClick={onFlip}
            className={`relative cursor-pointer transition-all ${
              isHorizontal
                ? "h-[340px] sm:h-[380px] w-[90vw] max-w-[580px]"
                : "h-[560px] sm:h-[580px] w-[320px] sm:w-[370px]"
            }`}
          >
            {/* CARD FRONT */}
            <div
              ref={ref}
              style={{
                backfaceVisibility: "hidden",
                backgroundColor: useCustomColors ? customBg : undefined,
                color: useCustomColors ? customText : undefined,
              }}
              className={`absolute inset-0 flex flex-col justify-between ${appliedRadius} border ${appliedBorder} ${
                !useCustomColors ? appliedCardBg : ""
              } p-6 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden ${
                isHorizontal ? "sm:flex-row sm:items-center" : ""
              }`}
            >
              {/* Patterns */}
              {appliedPattern === "waves" && (
                <div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none"
                  style={{ opacity: patternOpacity }}
                />
              )}
              {appliedPattern === "dots" && (
                <div
                  className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
                  style={{ opacity: patternOpacity }}
                />
              )}
              {appliedPattern === "grid" && (
                <div
                  className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"
                  style={{ opacity: patternOpacity }}
                />
              )}
              {appliedPattern === "lines" && (
                <div
                  className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#fff,#fff_1px,transparent_2px,transparent_12px)] pointer-events-none"
                  style={{ opacity: patternOpacity }}
                />
              )}
              {appliedPattern === "pixels" && (
                <div
                  className="absolute inset-0 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:10px_10px] pointer-events-none"
                  style={{ opacity: patternOpacity }}
                />
              )}

              {/* Cutouts */}
              <div className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[#030712] border-l border-white/20" />
              <div className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[#030712] border-r border-white/20" />

              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 z-10">
                <span className="font-black tracking-widest text-xl text-cyan-400">CARTLY</span>
                <div className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${accentBadge}`}>
                  <Crown size={13} /> {badgeText}
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-col items-center text-center my-auto z-10">
                <div className="relative">
                  <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-white/80 p-1 bg-slate-950 shadow-2xl">
                    <img src={member.avatar} alt={member.name} className="h-full w-full rounded-full object-cover" />
                  </div>
                </div>
                <h2 className="mt-3 text-2xl font-black">{member.name}</h2>
                <span className="mt-1 font-mono text-xs text-slate-400 bg-white/5 px-3 py-0.5 rounded-full border border-white/5">
                  شناسه: {member.membershipId}
                </span>
              </div>

              {/* Info */}
              <div className="grid grid-cols-3 gap-2 my-2 border-y border-dashed border-white/15 py-3 z-10">
                <div className="text-center"><p className="text-[10px] opacity-70">عضویت</p><p className="text-xs font-semibold">{member.joinDate}</p></div>
                <div className="text-center border-x border-white/10"><p className="text-[10px] opacity-70">انقضا</p><p className="text-xs font-semibold">{member.expireDate}</p></div>
                <div className="text-center"><p className="text-[10px] text-emerald-400">وضعیت</p><p className="text-xs font-bold text-emerald-400">فعال</p></div>
              </div>

              {/* QR Footer */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-md z-10">
                <div className="space-y-0.5 text-right">
                  <p className="text-[10px] opacity-70">اسکن جهت ورود</p>
                  <p className="text-xs font-bold text-cyan-300 flex items-center gap-1"><ShieldCheck size={13} /> عضو تایید شده</p>
                </div>
                <div className="rounded-xl bg-white p-1.5">
                  <QRCode value={fullShareUrl} size={55} bgColor="#ffffff" fgColor="#090d16" />
                </div>
              </div>
            </div>

            {/* CARD BACK */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                backgroundColor: useCustomColors ? customBg : undefined,
                color: useCustomColors ? customText : undefined,
              }}
              className={`absolute inset-0 flex flex-col justify-between ${appliedRadius} border ${appliedBorder} ${
                !useCustomColors ? appliedCardBg : ""
              } p-7 shadow-2xl text-right overflow-hidden`}
            >
              <div className="-mx-7 -mt-1 h-10 bg-black/40 border-y border-white/10 flex items-center justify-start px-7">
                <div className="h-2 w-16 bg-amber-400/40 rounded-full" />
              </div>

              <div className="my-auto space-y-3">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                  <Sparkles size={14} /> دسترسی‌های VIP
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[10px] opacity-70">موقعیت مجاز</p>
                  <p className="mt-0.5 text-xs font-medium flex items-center gap-1.5"><MapPin size={13} className="text-cyan-400" /> {member.location}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 p-2.5 text-center">
                <p className="text-[10px] opacity-70">کد امنیتی کارت</p>
                <p className="font-mono text-xs font-bold">{member.membershipId}-SECURE</p>
              </div>
            </div>
          </motion.div>
        </Tilt>
      </div>
    );
  }
);

DigitalCard.displayName = "DigitalCard";