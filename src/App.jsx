import React, { useState, useMemo, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { createClient } from "@supabase/supabase-js";
import QRCode from "qrcode";
import {
  Users, CreditCard, Calendar, Megaphone, Settings, LayoutDashboard,
  User, FileText, Download, Search, Plus, LogOut, Bell, CheckCircle2,
  Clock, XCircle, ShieldCheck, Archive, FileDown, Send, HardDriveDownload,
  Building2, Mail, Phone, MapPin, ChevronRight, ChevronLeft, Filter, BadgeCheck, X,
  CalendarCheck, CalendarX, Newspaper, KeyRound, Activity, RotateCcw, Trash2,
  ChevronDown, Zap, Target, Video, Star, MessageSquare, Image as ImageIcon,
  Heart, BarChart2, TrendingUp, UserPlus, ThumbsUp, ThumbsDown, Globe, Grid,
  Banknote, ClipboardList, QrCode, BellRing, ClipboardCheck, LineChart,
  UserCheck, Cake, AlertCircle, RefreshCw, Menu,
  BookOpen, Flag, Flame, Scroll, GraduationCap
} from "lucide-react";

const C = {
  red:"#E2231A",redDark:"#B5170F",ink:"#171210",inkSoft:"#5A524E",
  paper:"#EDECE8",card:"#FFFFFF",line:"rgba(23,18,16,0.08)",
  green:"#1E8A4C",amber:"#B97A10",redStat:"#C8342B",sidebar:"#1C1410",
};
const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
.vv*,.vv *{box-sizing:border-box}
.vv{font-family:'Inter',system-ui,sans-serif;color:#171210;background:#EDECE8;min-height:100vh;-webkit-font-smoothing:antialiased}
.vv .display{font-family:'Archivo',system-ui,sans-serif}
.vv button{font-family:inherit;cursor:pointer;border:none}
.vv input,.vv select,.vv textarea{font-family:inherit}
.vv ::placeholder{color:#A39D99}
.vv-emblem{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#E2231A,#B5170F);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-family:'Archivo';letter-spacing:-1px;flex-shrink:0;box-shadow:0 4px 12px rgba(226,35,26,.30)}
.vv-emblem.lg{width:68px;height:68px;font-size:27px}
.vv-login{display:flex;min-height:100vh}
.vv-login-hero{flex:1;background:linear-gradient(150deg,#D91E16 0%,#8C1009 100%);color:#fff;padding:52px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.vv-login-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 75% 15%,rgba(255,255,255,.13) 0%,transparent 55%)}
.vv-login-hero::after{content:"!";position:absolute;right:-24px;bottom:-90px;font-family:'Archivo';font-weight:900;font-size:440px;line-height:1;color:rgba(255,255,255,.05)}
.vv-login-panel{width:460px;background:#EDECE8;padding:56px 48px;display:flex;flex-direction:column;justify-content:center}
.vv-twint-row{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff;border-radius:10px;padding:10px 12px;border:1px solid rgba(23,18,16,.08)}
.vv-twint-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#5A524E}
.vv-twint-value{font-weight:700;font-size:15px;color:#171210;word-break:break-all}
.vv-twint-value.big{font-family:'Archivo',sans-serif;font-size:20px;letter-spacing:.5px}
.vv-twint-steps{margin:0;padding-left:20px;font-size:13px;line-height:1.7;color:#5A524E}
.vv--dark .vv-twint-row{background:#1C1813;border-color:rgba(255,255,255,.1)}
.vv--dark .vv-twint-value{color:#EDE9E3}
.vv-login-form{display:grid;gap:12px}
.vv-login-form label{font-size:13px;font-weight:600;display:block;margin-bottom:5px}
.vv-login-err{background:#FFE4E6;color:#9F1239;border:1px solid #FDA4AF;border-radius:10px;padding:10px 12px;font-size:13px}
.vv-login-ok{background:#E7F4ED;color:#1E8A4C;border:1px solid #6EE7A0;border-radius:10px;padding:10px 12px;font-size:13px}
.vv-login-link{background:none;border:none;padding:0;color:#E2231A;font-size:13px;font-weight:600;cursor:pointer;justify-self:start}
.vv-login-divider{display:flex;align-items:center;gap:10px;margin:22px 0 14px;color:#5A524E;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.vv-login-divider:before,.vv-login-divider:after{content:"";flex:1;height:1px;background:rgba(23,18,16,.12)}
.vv--dark .vv-login-divider:before,.vv--dark .vv-login-divider:after{background:rgba(255,255,255,.12)}
.vv-rolecard{text-align:left;background:#fff;border:1.5px solid rgba(23,18,16,.08);border-radius:16px;padding:18px 20px;display:flex;align-items:center;gap:14px;width:100%;transition:all .18s;box-shadow:0 2px 8px rgba(23,18,16,.05)}
.vv-rolecard:hover{border-color:#E2231A;transform:translateY(-2px);box-shadow:0 10px 32px rgba(226,35,26,.14)}
.vv-shell{display:flex;min-height:100vh}
.vv-side{width:256px;background:linear-gradient(180deg,#1C1410 0%,#120D09 100%);color:#fff;padding:20px 14px;display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow-y:auto;scrollbar-width:none}
.vv-side::-webkit-scrollbar{display:none}
.vv-nav-section{font-size:10px;font-weight:700;color:rgba(255,255,255,.22);text-transform:uppercase;letter-spacing:.12em;padding:16px 12px 5px;margin-top:4px}
.vv-nav{background:none;color:rgba(255,255,255,.60);display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;width:100%;text-align:left;font-size:13.5px;font-weight:500;transition:all .15s}
.vv-nav:hover{background:rgba(255,255,255,.08);color:rgba(255,255,255,.95)}
.vv-nav.active{background:linear-gradient(135deg,#E2231A,#B5170F);color:#fff;font-weight:600;box-shadow:0 4px 18px rgba(226,35,26,.30)}
.vv-main{flex:1;min-width:0}
.vv-top{background:rgba(237,236,232,.88);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid rgba(23,18,16,.08);padding:14px 32px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:10}
.vv-content{padding:32px;max-width:1200px}
.vv-card{background:#fff;border:1px solid rgba(23,18,16,.07);border-radius:18px;box-shadow:0 1px 3px rgba(23,18,16,.04),0 6px 20px rgba(23,18,16,.05)}
.vv-card-accent{background:linear-gradient(135deg,#E2231A,#8C1009);border:none;border-radius:18px;color:#fff;box-shadow:0 8px 32px rgba(226,35,26,.28)}
.vv-btn{background:linear-gradient(135deg,#E2231A,#C01C14);color:#fff;border-radius:10px;padding:9px 18px;font-weight:600;font-size:14px;display:inline-flex;align-items:center;gap:8px;transition:all .15s;box-shadow:0 2px 8px rgba(226,35,26,.28)}
.vv-btn:hover{background:linear-gradient(135deg,#C91C13,#A01610);box-shadow:0 5px 18px rgba(226,35,26,.38);transform:translateY(-1px)}
.vv-btn:active{transform:translateY(0);box-shadow:0 2px 6px rgba(226,35,26,.20)}
.vv-btn.ghost{background:#fff;color:#171210;border:1.5px solid rgba(23,18,16,.12);box-shadow:0 1px 4px rgba(23,18,16,.06)}
.vv-btn.ghost:hover{background:#F5F4F0;border-color:rgba(23,18,16,.22);transform:translateY(-1px);box-shadow:0 4px 12px rgba(23,18,16,.08)}
.vv-btn.dark{background:linear-gradient(135deg,#2A211C,#171210);box-shadow:0 2px 8px rgba(23,18,16,.28)}
.vv-btn.grn{background:linear-gradient(135deg,#22A057,#1A7A3F);box-shadow:0 2px 8px rgba(30,138,76,.28)}
.vv-btn.grn:hover{box-shadow:0 5px 18px rgba(30,138,76,.38);transform:translateY(-1px)}
.vv-chip{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:600;padding:3px 10px;border-radius:999px;letter-spacing:.01em}
.vv-th{text-align:left;font-size:10.5px;text-transform:uppercase;letter-spacing:.07em;color:#6E6460;font-weight:700;padding:11px 16px;border-bottom:1px solid rgba(23,18,16,.07);background:#FAFAF7}
.vv-td{padding:13px 16px;border-bottom:1px solid rgba(23,18,16,.06);font-size:14px;vertical-align:middle}
.vv-row{transition:background .1s}
.vv-row:hover{background:#F8F7F3}
.vv-row:last-child td{border-bottom:none}
.vv-input{width:100%;box-sizing:border-box;border:1.5px solid rgba(23,18,16,.11);border-radius:10px;padding:10px 14px;font-size:14px;background:#fff;outline:none;transition:all .15s;box-shadow:0 1px 3px rgba(23,18,16,.04)}
.vv-input:focus{border-color:#E2231A;box-shadow:0 0 0 3px rgba(226,35,26,.10)}
.vv-overlay{position:fixed;inset:0;background:rgba(23,18,16,.52);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:65;padding:20px}
.vv-modal{background:#fff;border-radius:22px;width:100%;max-width:520px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;box-shadow:0 30px 90px rgba(23,18,16,.22),0 4px 16px rgba(23,18,16,.10)}
.vv-modal-head{position:sticky;top:0;z-index:2;background:inherit;border-radius:22px 22px 0 0}
.vv-modal-actions{position:sticky;bottom:0;z-index:2;background:inherit;margin:16px -24px -24px;padding:12px 24px calc(16px + env(safe-area-inset-bottom));border-top:1px solid rgba(23,18,16,.08)}
.vv--dark .vv-modal-head,.vv--dark .vv-modal-actions{background:#1C1813}
@media (max-width:600px){.vv-overlay{padding:10px}.vv-modal{max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px)}}
.vv-eyebrow{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:#E2231A}
.vv-stat{font-family:'Archivo';font-weight:800;font-size:30px;line-height:1}
.vv-link{color:#E2231A;font-weight:600;background:none;padding:0;font-size:13px;transition:opacity .12s;cursor:pointer}
.vv-link:hover{opacity:.72}
.vv-toast{position:fixed;bottom:26px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#2A211C,#171210);color:#fff;padding:13px 22px;border-radius:14px;font-size:14px;font-weight:500;z-index:90;box-shadow:0 14px 44px rgba(0,0,0,.26);display:flex;align-items:center;gap:10px;white-space:nowrap;animation:toastIn .25s cubic-bezier(.34,1.56,.64,1)}
@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(14px) scale(.94)}to{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes drawLine{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes barGrow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.vv-content>*{animation:fadeUp .2s ease both}
.vv-bar{transform-box:fill-box;transform-origin:bottom;animation:barGrow .7s cubic-bezier(.4,0,.2,1) both}
.vv-icon-box{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.vv-hamburger{display:none;align-items:center;justify-content:center;background:none;border:none;cursor:pointer;padding:7px;border-radius:10px;transition:background .15s;flex-shrink:0}
.vv-hamburger:hover{background:rgba(23,18,16,.08)}
.vv--dark .vv-hamburger:hover{background:rgba(255,255,255,.08)}
.vv-mob-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.44);z-index:39;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:fadeIn .2s ease}
@media(max-width:820px){
  .vv-side{position:fixed;top:0;left:0;bottom:0;height:100vh;z-index:40;transform:translateX(-100%);transition:transform .28s cubic-bezier(.4,0,.2,1)}
  .vv-side.open{transform:translateX(0);box-shadow:8px 0 40px rgba(0,0,0,.28)}
  .vv-hamburger{display:flex!important}
  .vv-mob-overlay{display:block}
  .vv-content{padding:20px}
  .vv-top{padding:10px 16px;flex-wrap:wrap;row-gap:8px}
  .vv-top-search input{width:140px!important}
  .vv-content div[style*="grid-template-columns"]:not(.vv-cal-grid){grid-template-columns:1fr!important}
  .vv-card table,.vv-content table{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
  .stats{grid-template-columns:1fr 1fr}
  .ob-card-hero{padding:28px 24px 24px}
  .ob-card-body{padding:24px}
}
@media(max-width:480px){
  .stats{grid-template-columns:1fr}
  .ob-feature-grid{grid-template-columns:1fr}
  .vv-chat-panel{width:calc(100vw - 32px);right:16px}
  .vv-chat-btn{right:16px;bottom:16px}
  .vv-notif-panel{position:fixed;top:60px;right:12px;left:12px;width:auto}
  .vv-search-results{position:fixed;left:12px;right:12px;top:64px;min-width:0;width:auto}
  /* Phone: header in two rows (title + actions, then a full-width search) */
  .vv-top-search{order:3;flex:1 1 100%}
  .vv-top-search input{width:100%!important}
  .vv-sync-time{display:none!important}
  .vv-user-chip{padding:4px!important}
  .vv-top>div:first-child{flex:1 1 auto;min-width:0}
  /* Compact tables; secondary columns hidden */
  .vv-th,.vv-td{padding:10px 10px}
  .vv-td{font-size:13px}
  .vv-hide-sm{display:none}
}
/* Grid/flex children may shrink below their content (inputs and tables no longer push cards wider) */
@media(max-width:820px){
  .vv-content div[style*="grid-template-columns"]>*{min-width:0}
  .vv-content input,.vv-content select,.vv-content textarea{min-width:0;max-width:100%}
  .vv-card:has(>table),.vv-card:has(>div>table){overflow-x:auto!important}
}
@media(max-width:760px){
  .vv-login{flex-direction:column;min-height:auto}
  .vv-login-hero{padding:40px 24px 32px}
  .vv-login-hero::after{font-size:260px;right:-60px;bottom:-60px}
  .vv-login-panel{width:100%;padding:32px 24px 40px}
}
.vv--dark{background:#111009;color:#EDE9E3}
.vv--dark .vv-card{background:#1C1813;border-color:rgba(255,255,255,.07);box-shadow:0 1px 3px rgba(0,0,0,.3),0 6px 20px rgba(0,0,0,.2)}
.vv--dark .vv-side{background:linear-gradient(180deg,#0E0B08 0%,#080604 100%)}
.vv--dark .vv-top{background:rgba(17,16,9,.85);border-bottom-color:rgba(255,255,255,.07)}
.vv--dark .vv-nav{color:rgba(255,255,255,.50)}
.vv--dark .vv-nav:hover{background:rgba(255,255,255,.07);color:rgba(255,255,255,.9)}
.vv--dark .vv-nav.active{background:linear-gradient(135deg,#E2231A,#B5170F)}
.vv--dark .vv-nav-section{color:rgba(255,255,255,.18)}
.vv--dark .vv-th{background:#161310;color:#7A7370;border-bottom-color:rgba(255,255,255,.06)}
.vv--dark .vv-td{border-bottom-color:rgba(255,255,255,.05)}
.vv--dark .vv-row:hover{background:#242018}
.vv--dark .vv-input{background:#1C1813;border-color:rgba(255,255,255,.12);color:#EDE9E3;box-shadow:none}
.vv--dark .vv-input:focus{border-color:#E2231A;box-shadow:0 0 0 3px rgba(226,35,26,.15)}
.vv--dark .vv-btn.ghost{background:#1C1813;color:#EDE9E3;border-color:rgba(255,255,255,.12)}
.vv--dark .vv-btn.ghost:hover{background:#242018}
.vv--dark .vv-modal{background:#1C1813;color:#EDE9E3}
.vv--dark .vv-overlay{background:rgba(0,0,0,.65)}
.vv--dark .vv-rolecard{background:#1C1813;border-color:rgba(255,255,255,.08)}
.vv--dark .vv-rolecard:hover{border-color:#E2231A}
.vv--dark .vv-login-panel{background:#111009}
.vv--dark .vv-icon-box{opacity:.9}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes spin{to{transform:rotate(360deg)}}
.vv-skeleton{border-radius:8px;background:linear-gradient(90deg,#ece9e4 25%,#e2dfd9 50%,#ece9e4 75%);background-size:200% 100%;animation:shimmer 1.5s ease-in-out infinite}
.vv--dark .vv-skeleton{background:linear-gradient(90deg,#232018 25%,#2a261f 50%,#232018 75%);background-size:200% 100%}
.vv-offline{background:#1C1410;color:#EDE9E3;padding:9px 20px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px;justify-content:center}
.vv-chat-btn{position:fixed;bottom:24px;right:24px;z-index:60;width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#E2231A,#B5170F);color:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 24px rgba(226,35,26,.40);transition:all .18s}
.vv-chat-btn:hover{transform:scale(1.08);box-shadow:0 8px 32px rgba(226,35,26,.50)}
.vv-chat-panel{position:fixed;bottom:88px;right:24px;z-index:61;width:320px;background:#fff;border-radius:20px;box-shadow:0 24px 80px rgba(23,18,16,.22),0 4px 16px rgba(23,18,16,.10);display:flex;flex-direction:column;overflow:hidden;animation:fadeUp .2s ease both;max-height:460px}
.vv--dark .vv-chat-panel{background:#1C1813}
.vv-chat-msg{padding:8px 12px;border-radius:14px;font-size:13px;max-width:80%;line-height:1.45}
.vv-chat-msg.mine{background:linear-gradient(135deg,#E2231A,#B5170F);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
.vv-chat-msg.theirs{background:#F0EDE8;color:#171210;align-self:flex-start;border-bottom-left-radius:4px}
.vv--dark .vv-chat-msg.theirs{background:#2A2520;color:#EDE9E3}
.vv-shortcut-badge{display:inline-flex;align-items:center;background:rgba(23,18,16,.07);border:1px solid rgba(23,18,16,.12);border-radius:5px;padding:1px 6px;font-size:10px;font-weight:700;font-family:monospace;color:#5A524E;margin-left:4px}
.vv-pull-bar{position:fixed;top:0;left:0;right:0;z-index:70;display:flex;align-items:center;justify-content:center;gap:8px;background:#fff;padding:10px 20px;box-shadow:0 4px 20px rgba(0,0,0,.12);font-size:13px;font-weight:600;transition:transform .25s cubic-bezier(.4,0,.2,1)}
.vv--dark .vv-pull-bar{background:#1C1813}
.vv-spin{animation:spin .7s linear infinite}
@keyframes scanLine{0%,100%{top:6px}50%{top:calc(100% - 8px)}}
.vv-scanner{position:relative;background:#0a0806;border-radius:16px;overflow:hidden;aspect-ratio:1;max-width:240px;margin:0 auto;box-shadow:0 8px 32px rgba(0,0,0,.4)}
.vv-scanner-line{position:absolute;left:8px;right:8px;height:2px;background:linear-gradient(90deg,transparent,#E2231A 30%,#E2231A 70%,transparent);animation:scanLine 2.2s ease-in-out infinite;box-shadow:0 0 8px #E2231A}
.vv-scanner-corner{position:absolute;width:22px;height:22px;border-color:#E2231A;border-style:solid;border-width:0}
@keyframes livePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.8)}}
.vv-live-dot{width:7px;height:7px;border-radius:50%;background:#E2231A;display:inline-block;flex-shrink:0;animation:livePulse 1.2s ease-in-out infinite}
.vv-bar-fill{transition:width .65s cubic-bezier(.4,0,.2,1)}
.vv-search-results{position:absolute;top:calc(100% + 8px);left:0;min-width:320px;background:#fff;border-radius:16px;box-shadow:0 20px 60px rgba(23,18,16,.16),0 4px 12px rgba(23,18,16,.08);z-index:55;overflow:hidden;animation:fadeUp .15s ease both}
.vv-search-row{padding:10px 14px;display:flex;gap:10px;align-items:center;cursor:pointer;border-bottom:1px solid rgba(23,18,16,.06);transition:background .1s}
.vv-search-row:last-child{border-bottom:none}
.vv-search-row:hover{background:#F8F7F3}
.vv--dark .vv-search-results{background:#1C1813}
.vv--dark .vv-search-row:hover{background:#242018}
.vv--dark .vv-search-row{border-bottom-color:rgba(255,255,255,.06)}
.vv-notif-panel{position:absolute;top:calc(100% + 8px);right:0;width:348px;background:#fff;border-radius:18px;box-shadow:0 24px 80px rgba(23,18,16,.18),0 4px 16px rgba(23,18,16,.08);z-index:50;overflow:hidden;animation:fadeUp .18s ease both}
.vv-notif-item{padding:12px 16px;border-bottom:1px solid rgba(23,18,16,.06);display:flex;gap:12px;align-items:flex-start;cursor:pointer;transition:background .1s}
.vv-notif-item:last-child{border-bottom:none}
.vv-notif-item:hover{background:#F8F7F3}
.vv-notif-item.unread{border-left:3px solid #E2231A;padding-left:13px}
.vv--dark .vv-notif-panel{background:#1C1813;box-shadow:0 24px 80px rgba(0,0,0,.45),0 4px 16px rgba(0,0,0,.3)}
.vv--dark .vv-notif-item{border-bottom-color:rgba(255,255,255,.06)}
.vv--dark .vv-notif-item:hover{background:#242018}
.ob-root{min-height:100vh;background:linear-gradient(160deg,#F5F4F0 0%,#EDECE8 100%);display:flex;align-items:center;justify-content:center;padding:20px}
.ob-wrap{width:100%;max-width:520px;display:flex;flex-direction:column;align-items:center;gap:24px}
.ob-card{background:#fff;border-radius:24px;width:100%;box-shadow:0 4px 24px rgba(23,18,16,.08),0 1px 3px rgba(23,18,16,.06);overflow:hidden}
.ob-card-hero{background:linear-gradient(150deg,#D91E16 0%,#8C1009 100%);padding:36px 36px 32px;position:relative;overflow:hidden}
.ob-card-hero::after{content:"!";position:absolute;right:-20px;bottom:-80px;font-family:'Archivo',sans-serif;font-weight:900;font-size:280px;line-height:1;color:rgba(255,255,255,.06);pointer-events:none}
.ob-card-body{padding:32px 36px}
.ob-steps{display:flex;gap:6px;align-items:center}
.ob-step-dot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.3);transition:all .25s ease}
.ob-step-dot.active{background:#fff;width:24px;border-radius:4px}
.ob-feature-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px}
.ob-feature{background:#F8F7F3;border-radius:14px;padding:16px;border:1px solid rgba(23,18,16,.06)}
@keyframes obPop{0%{transform:scale(.7);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
.ob-done-icon{animation:obPop .5s cubic-bezier(.34,1.56,.64,1) both}
.meso-opt{width:100%;text-align:left;padding:12px 16px;border-radius:10px;border:1.5px solid rgba(23,18,16,.12);background:#fff;font-size:14px;font-weight:500;cursor:pointer;transition:all .18s;margin-bottom:8px}
.meso-opt:hover:not(:disabled){border-color:rgba(226,35,26,.4);background:#FDE8E7;color:#B5170F}
.meso-opt.correct{border-color:#1E8A4C!important;background:#E7F4ED!important;color:#1E8A4C!important;font-weight:700}
.meso-opt.wrong{border-color:#E2231A!important;background:#FDE8E7!important;color:#B5170F!important;font-weight:700}
.meso-opt:disabled{cursor:default}
@keyframes mesoFact{0%{opacity:0;transform:translateY(-8px)}100%{opacity:1;transform:translateY(0)}}
.meso-fact{animation:mesoFact .25s ease both}
`;

const KUOTA=150;
const FINANCE_TARGET_YEAR=1800;
const DONATION_TARGET=500;
const ELECTION_DATE=new Date("2026-10-04T07:00:00");

const seedMembers=[
  {id:1,name:"Sami Biqkaj",role:"Kryetar",status:"aktiv",pay:"paguar",kanton:"Zürich",email:"sami.biqkaj@example.ch",phone:"+41 79 000 00 01",joined:"12.03.2019",prof:"Inxhinier",dob:"04.02.1981"},
  {id:2,name:"Valton Rexha",role:"Nënkryetar",status:"aktiv",pay:"paguar",kanton:"Zürich",email:"valton.rexha@example.ch",phone:"+41 79 000 00 02",joined:"12.03.2019",prof:"Mësues",dob:"19.07.1985"},
  {id:3,name:"Egzont Demiri",role:"Sekretar / Admin",status:"aktiv",pay:"paguar",kanton:"Zürich",email:"egzont@noxera.ch",phone:"+41 79 000 00 03",joined:"08.01.2021",prof:"Inxhinier softueri",dob:"—"},
  {id:4,name:"Arta Krasniqi",role:"Sekretare e Financave",status:"aktiv",pay:"paguar",kanton:"Aargau",email:"arta.k@example.ch",phone:"+41 79 000 00 04",joined:"20.05.2020",prof:"Llogaritare",dob:"11.09.1988"},
  {id:5,name:"Blerim Gashi",role:"Anëtar",status:"aktiv",pay:"papaguar",kanton:"Zürich",email:"blerim.g@example.ch",phone:"+41 79 000 00 05",joined:"03.02.2022",prof:"Elektricist",dob:"27.11.1990"},
  {id:6,name:"Fatlinda Berisha",role:"Anëtare",status:"aktiv",pay:"paguar",kanton:"Thurgau",email:"fatlinda.b@example.ch",phone:"+41 79 000 00 06",joined:"14.06.2022",prof:"Infermiere",dob:"02.04.1992"},
  {id:7,name:"Driton Morina",role:"Anëtar",status:"aktiv",pay:"papaguar",kanton:"Zürich",email:"driton.m@example.ch",phone:"+41 79 000 00 07",joined:"01.09.2023",prof:"Shofer",dob:"15.12.1987"},
  {id:8,name:"Leotrim Hoxha",role:"Anëtar",status:"aktiv",pay:"paguar",kanton:"St. Gallen",email:"leotrim.h@example.ch",phone:"+41 79 000 00 08",joined:"22.02.2021",prof:"Programues",dob:"30.08.1994"},
  {id:9,name:"Vjosa Salihu",role:"Anëtare (studente)",status:"aktiv",pay:"paguar",kanton:"Zürich",email:"vjosa.s@example.ch",phone:"+41 79 000 00 09",joined:"10.10.2023",prof:"Studente",dob:"05.05.2002",reduced:true},
  {id:10,name:"Ramadan Kelmendi",role:"Anëtar (pensionist)",status:"aktiv",pay:"liruar",kanton:"Aargau",email:"ramadan.k@example.ch",phone:"+41 79 000 00 10",joined:"01.01.2019",prof:"Pensionist",dob:"18.03.1955",exempt:true},
  {id:11,name:"Donjeta Bytyqi",role:"Simpatizante",status:"joaktiv",pay:"papaguar",kanton:"Zürich",email:"donjeta.b@example.ch",phone:"+41 79 000 00 11",joined:"07.07.2024",prof:"Studente",dob:"21.06.2001"},
  {id:12,name:"Florent Ahmeti",role:"Anëtar",status:"aktiv",pay:"papaguar",kanton:"Schaffhausen",email:"florent.a@example.ch",phone:"+41 79 000 00 12",joined:"18.11.2022",prof:"Kuzhinier",dob:"09.01.1989"},
];
const seedEvents=[
  {id:1,title:"Mbledhja e Rregullt e Pikës",date:"27.06.2026",time:"18:00",place:"Salla e Komunitetit, Zürich",type:"Mbledhje",public:false,max:60,rsvp:[1,2,3,4,6,8],past:false},
  {id:2,title:"Festa e Flamurit — 28 Nëntori",date:"28.11.2026",time:"19:00",place:"Volkshaus, Zürich",type:"Manifestim",public:true,max:300,rsvp:[1,2,3,5,6,8,9,12],past:false},
  {id:3,title:"Aksion Humanitar për Familjet",date:"12.07.2026",time:"10:00",place:"Qendra e Pikës, Zürich",type:"Aktivitet",public:true,max:40,rsvp:[3,4,6],past:false},
  {id:4,title:"Manifestim për Pavarësinë",date:"17.02.2026",time:"17:00",place:"Sheshi Qendror, Zürich",type:"Manifestim",public:true,max:200,rsvp:[1,2,3,4,5,6,7,8,9,12],past:true},
];
const seedAnnouncements=[
  {id:1,title:"Mbledhja e radhës — 27 qershor",body:"Mbledhja e rregullt e Pikës mbahet të shtunën, më 27 qershor, ora 18:00, në Sallën e Komunitetit.",date:"10.06.2026",pinned:true},
  {id:2,title:"Pagesa e anëtarësisë 2026",body:"Kuota vjetore prej CHF 150 mund të paguhet online ose në dy këste. Afati i parë: 31 janar.",date:"02.06.2026",pinned:true},
  {id:3,title:"Mirëserdhët në platformën digjitale",body:"Pika jonë tani ka platformën e saj digjitale për menaxhimin e anëtarësisë dhe eventeve.",date:"28.05.2026",pinned:false},
];
const seedDocs=[
  {id:1,name:"Statuti i Lëvizjes VETËVENDOSJE!",type:"PDF",size:"1.2 MB",date:"01.01.2026"},
  {id:2,name:"Manifesti",type:"PDF",size:"640 KB",date:"01.01.2026"},
  {id:3,name:"Kushtetuta e Republikës së Kosovës",type:"PDF",size:"2.1 MB",date:"01.01.2026"},
  {id:4,name:"Draft Rregullorja për Mërgatën",type:"PDF",size:"880 KB",date:"15.03.2026"},
  {id:5,name:"Procesverbal — Mbledhja 28.03.2026",type:"PDF",size:"210 KB",date:"28.03.2026"},
];
const seedNews=[
  {id:1,title:"Njoftim zyrtar nga vetevendosje.org",date:"14.06.2026"},
  {id:2,title:"Aktivitete të diasporës",date:"11.06.2026"},
  {id:3,title:"Deklaratë e Kryesisë qendrore",date:"07.06.2026"},
];
const seedLog=[
  {id:1,who:"Egzont Demiri",action:"Shtoi anëtarin e ri «Florent Ahmeti»",date:"10.06.2026 14:22"},
  {id:2,who:"Arta Krasniqi",action:"Shënoi pagesë cash për «Fatlinda Berisha»",date:"08.06.2026 19:05"},
  {id:3,who:"Sami Biqkaj",action:"Publikoi njoftimin «Mbledhja e radhës»",date:"10.06.2026 09:10"},
  {id:4,who:"Egzont Demiri",action:"Krijoi eventin «Festa e Flamurit»",date:"02.06.2026 11:48"},
];
const seedApplications=[
  {id:1,name:"Arbresha Dida",email:"arbresha.d@gmail.com",phone:"+41 76 111 22 33",kanton:"Zürich",prof:"Mësuese",dob:"14.03.1994",note:"Dua të kontribuoj aktivisht në organizatë dhe të ndihmoj me edukim.",applied:"20.06.2026",status:"aplikim",referredBy:null},
  {id:2,name:"Mentor Osmani",email:"mentor.o@gmail.com",phone:"+41 79 222 33 44",kanton:"Aargau",prof:"Arkitekt",dob:"05.11.1988",note:"Kam qenë anëtar i organizatës në Kosovë. Tani jetoj në Aargau.",applied:"18.06.2026",status:"aprovuar",referredBy:"Blerim Gashi",approvedDate:"21.06.2026"},
  {id:3,name:"Lirije Rama",email:"lirije.r@gmail.com",phone:"+41 76 333 44 55",kanton:"Zürich",prof:"Studente",dob:"22.08.2003",note:"",applied:"15.06.2026",status:"pret_pagesen",referredBy:"Fatlinda Berisha",approvedDate:"17.06.2026"},
  {id:4,name:"Kushtrim Aliu",email:"kushtrim.a@gmail.com",phone:"+41 79 444 55 66",kanton:"Thurgau",prof:"Mekanik",dob:"07.01.1986",note:"Isha pjesë e degës në Bern për 3 vjet.",applied:"10.06.2026",status:"aktiv",referredBy:null,approvedDate:"12.06.2026",paidDate:"14.06.2026"},
  {id:5,name:"Shqipe Bytyqi",email:"shqipe.b@gmail.com",phone:"+41 76 555 66 77",kanton:"Zürich",prof:"Infermiere",dob:"30.04.1991",note:"Dëshiroj të ndihmoj me organizimin e eventeve.",applied:"05.06.2026",status:"refuzuar",referredBy:null},
  {id:6,name:"Erjon Hyseni",email:"erjon.h@gmail.com",phone:"+41 79 666 77 88",kanton:"St. Gallen",prof:"Shofer",dob:"19.09.1983",note:"",applied:"22.06.2026",status:"aplikim",referredBy:null},
];
const VOTE_STATUS_CONFIG={
  pa_kontaktuar:{label:"Pa kontaktuar",bg:"#F3F2EF",color:"#5A524E"},
  i_kontaktuar:{label:"I kontaktuar",bg:"#FEF3C7",color:"#92400E"},
  konfirmuar:{label:"Do të votojë",bg:"#E7F4ED",color:"#1E8A4C"},
  ka_votuar:{label:"Ka votuar ✓",bg:"#E2231A",color:"#fff"},
};
const INITIAL_VOTE_STATUSES={1:"ka_votuar",2:"ka_votuar",3:"konfirmuar",4:"konfirmuar",5:"i_kontaktuar",6:"konfirmuar",7:"pa_kontaktuar",8:"konfirmuar",9:"ka_votuar",10:"i_kontaktuar",11:"pa_kontaktuar",12:"pa_kontaktuar"};
const ELECTION_VOLUNTEERS=[
  {id:1,name:"Sami Biqkaj",zone:"Zürich Qendër",task:"Koordinator kryesor",confirmed:true},
  {id:3,name:"Egzont Demiri",zone:"Zürich Nord",task:"Transport votuesish",confirmed:true},
  {id:4,name:"Arta Krasniqi",zone:"Zürich Süd",task:"Pikë informacioni",confirmed:true},
  {id:9,name:"Vjosa Salihu",zone:"Zürich HB",task:"Shpërndarje materialesh",confirmed:true},
  {id:null,name:"Arbresha Gjakova",zone:"Aargau",task:"Kontakt telefonik",confirmed:false},
];
const ELECTION_MATERIALS=[
  {name:"Poster A3 — Voto LVV!",type:"PDF",size:"2.4 MB"},
  {name:"Flyer A5 — Si të votojë diaspora",type:"PDF",size:"980 KB"},
  {name:"Udhëzues votimi me postë",type:"PDF",size:"1.1 MB"},
  {name:"Banner social media (1080x1080)",type:"PNG",size:"3.2 MB"},
  {name:"Story Instagram — Votova!",type:"PNG",size:"1.8 MB"},
  {name:"Mesazh WhatsApp — template",type:"TXT",size:"2 KB"},
];
const MOBILIZATION_TEMPLATE="Të nderuar anëtarë të Pikës Zürich,\n\nZgjedhjet parlamentare të Kosovës do të mbahen më 4 tetor 2026.\n\n🗳️ SI TË VOTOSH NGA ZVICRA:\n• Regjistrohu online: evz.rks-gov.net deri më 15 shtator\n• Voto me postë ose personalisht\n\n💪 Çdo votë nga diaspora ka rëndësi!\n\nKontakt: Sami Biqkaj +41 79 111 22 33\n— Lëvizja VETËVENDOSJE! Pika Zürich";
const seedRequests=[
  {id:"q1",from:"Blerim Gashi",email:"blerim.g@example.ch",type:"Pyetje për pagesën",msg:"Si mund ta paguaj kuotën në dy këste?",date:"15.06.2026 10:22",status:"pret",reply:""},
  {id:"q2",from:"Driton Morina",email:"driton.m@example.ch",type:"Ndryshim të dhënash",msg:"Numri im i ri i telefonit është +41 78 999 11 22.",date:"14.06.2026 18:05",status:"u_pergjigj",reply:"Të dhënat u përditësuan. Faleminderit!"},
  {id:"q3",from:"Donjeta Bytyqi",email:"donjeta.b@example.ch",type:"Pyetje për anëtarësinë",msg:"Dëshiroj të bëhem anëtare aktive. Çfarë duhet të bëj?",date:"12.06.2026 09:14",status:"pret",reply:""},
  {id:"q4",from:"Florent Ahmeti",email:"florent.a@example.ch",type:"Sugjerim",msg:"Do të ishte mirë nëse platforma do të kishte seksion për artin shqiptar.",date:"10.06.2026 14:50",status:"mbyllur",reply:"Faleminderit! E kemi shënuar."},
];
const ARCHIVE_PHOTOS=[
  {id:1,title:"Festa e Flamurit — Eulachhalle 2025",date:"28.11.2025",count:42},
  {id:2,title:"Manifestim për Pavarësinë — Zürich 2026",date:"17.02.2026",count:28},
  {id:3,title:"Mbledhja vjetore e Pikës — 2025",date:"15.03.2025",count:15},
  {id:4,title:"Aksion humanitar — dhjetor 2025",date:"10.12.2025",count:20},
  {id:5,title:"Themelimi i Pikës Zürich — 2018",date:"12.03.2018",count:7},
];
const ARCHIVE_DOCS=[
  {id:1,name:"Procesverbal — Mbledhja 28.03.2026",date:"28.03.2026",size:"210 KB"},
  {id:2,name:"Procesverbal — Mbledhja 15.01.2026",date:"15.01.2026",size:"185 KB"},
  {id:3,name:"Raporti vjetor 2025",date:"20.01.2026",size:"1.4 MB"},
  {id:4,name:"Raporti vjetor 2024",date:"18.01.2025",size:"1.2 MB"},
];
const seedDonations=[
  {id:1,from:"Sami Biqkaj",amount:100,date:"05.06.2026",msg:"Për fushatën zgjedhore"},
  {id:2,from:"Arta Krasniqi",amount:50,date:"10.06.2026",msg:"Për aksionin humanitar"},
  {id:3,from:"Leotrim Hoxha",amount:30,date:"01.06.2026",msg:""},
  {id:4,from:"Vjosa Salihu",amount:20,date:"28.05.2026",msg:""},
  {id:5,from:"Blerim Gashi",amount:50,date:"20.05.2026",msg:"Vullnetarisht"},
];
const seedPolls=[
  {id:1,question:"A duhet të organizojmë tubim publik në Zürich HB?",yes:8,no:2,abstain:1,deadline:"30.06.2026",status:"aktiv",voted:[1,2,4,6,8,9,3,7,10,11,5]},
  {id:2,question:"A jeni dakord me draftin e rregullores së re për diasporën?",yes:10,no:1,abstain:2,deadline:"15.06.2026",status:"mbyllur",voted:[1,2,3,4,5,6,7,8,9,10,11,12]},
  {id:3,question:"A duhet Pika të kontribuojë financiarisht për aksionin humanitar?",yes:5,no:0,abstain:0,deadline:"25.07.2026",status:"aktiv",voted:[1,2,3,4,9]},
];
const FINANCE_MONTHS=[
  {m:"Jan",collected:750},{m:"Shk",collected:450},{m:"Mar",collected:300},
  {m:"Pri",collected:150},{m:"Maj",collected:150},{m:"Qer",collected:0},
];
const CANTON_DATA=[
  {kanton:"Zürich",count:7},{kanton:"Aargau",count:2},{kanton:"Thurgau",count:1},
  {kanton:"St. Gallen",count:1},{kanton:"Schaffhausen",count:1},
];
const seedReferrals=[
  {id:1,name:"Egzont Demiri",code:"ZH-ED03",referred:3,names:["Vjosa Salihu","Florent Ahmeti","Donjeta Bytyqi"]},
  {id:2,name:"Sami Biqkaj",code:"ZH-SB01",referred:2,names:["Blerim Gashi","Leotrim Hoxha"]},
  {id:3,name:"Valton Rexha",code:"ZH-VR02",referred:2,names:["Driton Morina","Fatlinda Berisha"]},
  {id:4,name:"Arta Krasniqi",code:"ZH-AK04",referred:1,names:["Ramadan Kelmendi"]},
  {id:5,name:"Leotrim Hoxha",code:"ZH-LH08",referred:1,names:["Vjosa Salihu"]},
  {id:6,name:"Vjosa Salihu",code:"ZH-VS09",referred:0,names:[]},
  {id:7,name:"Blerim Gashi",code:"ZH-BG05",referred:0,names:[]},
];
const GROWTH_DATA=[
  {year:"2018",count:4},{year:"2019",count:8},{year:"2020",count:14},
  {year:"2021",count:19},{year:"2022",count:24},{year:"2023",count:27},
  {year:"2024",count:29},{year:"2025",count:31},{year:"2026",count:32},
];
const seedMinutes=[
  {id:1,title:"Mbledhja e rregullt — 28.03.2026",date:"28.03.2026",place:"Salla e Komunitetit, Zürich",present:[1,2,3,4,6,8,9],decisions:["U miratua buxheti për Q2 2026","U planifikua Festa e Flamurit"],status:"final"},
  {id:2,title:"Mbledhja e jashtëzakonshme — 15.01.2026",date:"15.01.2026",place:"Online (Zoom)",present:[1,2,3,4],decisions:["U aprovua statuti i ri i Pikës","U vendos kuota vjetore CHF 150"],status:"final"},
  {id:3,title:"Mbledhja e rregullt — 12.11.2025",date:"12.11.2025",place:"Salla e Komunitetit, Zürich",present:[1,2,3,4,5,6,8],decisions:["U raportuan financat e Q3","U planifikua aksioni humanitar"],status:"final"},
];
const CHECKIN_EVENT_ID=1;

const TASK_COLS=["todo","doing","done"];
const TASK_COL_LABELS={"todo":"Për t'u bërë","doing":"Duke bërë","done":"Bërë"};
const TASK_COL_COLORS={"todo":C.inkSoft,"doing":C.amber,"done":C.green};
const PRIORITY_CFG={e_larte:{label:"E lartë",bg:"#FEE2E2",color:"#C8342B"},mesatare:{label:"Mesatare",bg:"#FEF3C7",color:"#92400E"},e_ulet:{label:"E ulët",bg:"#E7F4ED",color:"#1E8A4C"}};
const seedTasks=[
  {id:1,title:"Përgatit axhendën e mbledhjes 27 qershor",assignee:3,priority:"e_larte",col:"todo",due:"25.06.2026",note:"Dërgo tek anëtarët 48h para"},
  {id:2,title:"Mbledh kuotat e papaguara — qershor",assignee:4,priority:"e_larte",col:"doing",due:"30.06.2026",note:""},
  {id:3,title:"Porosit materialet për Festën e Flamurit",assignee:1,priority:"mesatare",col:"todo",due:"01.10.2026",note:"Poster A3, flyer, banderola"},
  {id:4,title:"Rifresko listën e kontakteve WhatsApp",assignee:3,priority:"e_ulet",col:"doing",due:"05.07.2026",note:""},
  {id:5,title:"Dërgo ftesa për mbledhjen",assignee:2,priority:"e_larte",col:"done",due:"10.06.2026",note:""},
  {id:6,title:"Regjistro anëtarët e rinj në sistem",assignee:3,priority:"mesatare",col:"done",due:"08.06.2026",note:"3 anëtarë të rinj"},
  {id:7,title:"Përgatit raportin financiar Q2",assignee:4,priority:"mesatare",col:"todo",due:"15.07.2026",note:""},
  {id:8,title:"Organizoi transport për zgjedhjet",assignee:1,priority:"e_larte",col:"todo",due:"01.10.2026",note:"Min. 2 makina"},
  {id:9,title:"Shpërndaj flyer-at për Festën e Flamurit në Zürich",assignee:5,priority:"mesatare",col:"todo",due:"20.11.2026",note:"Merr flyer-at te zyra e Pikës"},
];


function payChip(pay) {
  if(pay==="paguar") return <span className="vv-chip" style={{background:"#E7F4ED",color:"#1E8A4C"}}><CheckCircle2 size={11}/>Paguar</span>;
  if(pay==="liruar") return <span className="vv-chip" style={{background:"#EEF2FF",color:"#4338CA"}}><ShieldCheck size={11}/>Liruar</span>;
  return <span className="vv-chip" style={{background:"#FEF3C7",color:"#92400E"}}><Clock size={11}/>Papaguar</span>;
}
function statusChip(s) {
  if(s==="aktiv") return <span className="vv-chip" style={{background:"#E7F4ED",color:"#1E8A4C"}}><CheckCircle2 size={11}/>Aktiv</span>;
  return <span className="vv-chip" style={{background:"#F3F2EF",color:"#5A524E"}}><XCircle size={11}/>Joaktiv</span>;
}
function reqChip(s) {
  if(s==="pret") return <span className="vv-chip" style={{background:"#FEF3C7",color:"#92400E"}}><Clock size={11}/>Pret</span>;
  if(s==="u_pergjigj") return <span className="vv-chip" style={{background:"#E7F4ED",color:"#1E8A4C"}}><CheckCircle2 size={11}/>U përgjigj</span>;
  return <span className="vv-chip" style={{background:"#F3F2EF",color:"#5A524E"}}><XCircle size={11}/>Mbyllur</span>;
}


const WaIcon=()=>(
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

function waLink(text){return `https://wa.me/?text=${encodeURIComponent(text)}`;}
function WaBtn({text,label="WhatsApp",style={}}){
  return(
    <a href={waLink(text)} target="_blank" rel="noopener noreferrer"
      style={{display:"inline-flex",alignItems:"center",gap:7,background:"#25D366",color:"#fff",borderRadius:10,padding:"9px 16px",fontWeight:600,fontSize:14,textDecoration:"none",boxShadow:"0 2px 8px rgba(37,211,102,.30)",transition:"all .15s",...style}}
      onMouseEnter={e=>{e.currentTarget.style.background="#1ebe5d";e.currentTarget.style.transform="translateY(-1px)";}}
      onMouseLeave={e=>{e.currentTarget.style.background="#25D366";e.currentTarget.style.transform="translateY(0)";}}>
      <WaIcon/>{label}
    </a>
  );
}
function useToast(){
  const [state,setState]=useState(null);
  function show(msg,onUndo=null){
    setState({msg,onUndo});
    setTimeout(()=>setState(s=>s?.msg===msg?null:s),3000);
  }
  return[state,show];
}
function Toast({msg}){
  const text=msg?.msg??msg;
  const undo=msg?.onUndo;
  if(!text)return null;
  return(
    <div className="vv-toast">
      <CheckCircle2 size={16}/>{text}
      {undo&&<button onClick={()=>{undo();}} style={{marginLeft:14,background:"rgba(255,255,255,.18)",border:"1.5px solid rgba(255,255,255,.35)",borderRadius:7,color:"#fff",padding:"3px 10px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Anulo</button>}
    </div>
  );
}
function useLocalState(key,def){
  const [val,setVal]=useState(()=>{try{const s=localStorage.getItem(key);return s?JSON.parse(s):def;}catch{return def;}});
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(val));}catch{}},[key,val]);
  return[val,setVal];
}
function useOnline(){
  const [online,setOnline]=useState(()=>navigator.onLine);
  useEffect(()=>{
    const on=()=>setOnline(true);const off=()=>setOnline(false);
    window.addEventListener("online",on);window.addEventListener("offline",off);
    return()=>{window.removeEventListener("online",on);window.removeEventListener("offline",off);};
  },[]);
  return online;
}
function getUpcomingBirthdays(members,days=14){
  const today=new Date();
  return members
    .filter(m=>m.dob&&m.dob!=="—")
    .map(m=>{
      const[d,mo]=m.dob.split(".");
      const bday=new Date(today.getFullYear(),parseInt(mo)-1,parseInt(d));
      if(bday<today)bday.setFullYear(bday.getFullYear()+1);
      return{...m,daysUntil:Math.ceil((bday-today)/864e5),bdayStr:`${d}.${mo}`};
    })
    .filter(m=>m.daysUntil<=days)
    .sort((a,b)=>a.daysUntil-b.daysUntil);
}
function shareEventCard(ev){
  const html=`<!DOCTYPE html><html lang="sq"><head><meta charset="utf-8"><title>${escH(ev.title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#f3f2ef;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:24px;font-family:'Inter',sans-serif}
.card{width:540px;height:540px;background:linear-gradient(150deg,#E2231A 0%,#8C1009 100%);border-radius:28px;padding:48px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;print-color-adjust:exact;-webkit-print-color-adjust:exact;box-shadow:0 24px 80px rgba(226,35,26,.35)}
.bg{position:absolute;right:-40px;bottom:-80px;font-family:'Archivo';font-weight:900;font-size:320px;line-height:1;color:rgba(255,255,255,.06)}
.label{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;opacity:.72;margin-bottom:8px}
.title{font-family:'Archivo';font-weight:900;font-size:38px;line-height:1.1;letter-spacing:-1px;max-width:420px}
.meta{display:flex;flex-direction:column;gap:8px}
.meta-row{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600;opacity:.9}
.logo{font-family:'Archivo';font-weight:900;font-size:18px;opacity:.85}
.btn{margin-top:20px;background:linear-gradient(135deg,#E2231A,#C01C14);color:#fff;border:none;border-radius:12px;padding:12px 22px;font-size:14px;font-weight:700;cursor:pointer;font-family:'Inter';box-shadow:0 4px 18px rgba(226,35,26,.35)}
@media print{.btn{display:none}}</style></head>
<body>
<div class="card">
  <div class="bg">!</div>
  <div><div class="label">VETËVENDOSJE! · Pika Zürich</div>
  <div class="title">${escH(ev.title)}</div></div>
  <div class="meta">
    <div class="meta-row">📅 ${escH(ev.date)} · ${escH(ev.time)}</div>
    <div class="meta-row">📍 ${escH(ev.place)}</div>
    <div class="meta-row">👥 ${ev.rsvp.length} të regjistruar · ${ev.public?"Event publik":"Event i brendshëm"}</div>
  </div>
  <div class="logo">LËVIZJA VETËVENDOSJE!</div>
</div>
<button class="btn" onclick="window.print()">📥 Shkarko / Printo kartën</button>
</body></html>`;
  const w=window.open("","_blank","width=640,height=720");
  w.document.write(html);w.document.close();
}
function exportCSV(rows,filename){
  if(!rows.length)return;
  const keys=Object.keys(rows[0]);
  const lines=[
    keys.join(";"),
    ...rows.map(r=>keys.map(k=>`"${csvSafe(r[k]).replace(/"/g,'""')}"`).join(";"))
  ].join("\n");
  const blob=new Blob(["﻿"+lines],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download=filename;document.body.appendChild(a);a.click();
  document.body.removeChild(a);URL.revokeObjectURL(url);
}
function Modal({open,onClose,title,children,width=520}){
  // Lock the page behind the modal so iPhone scrolls the form, not the background.
  useEffect(()=>{if(!open) return;const prev=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=prev;};},[open]);
  if(!open)return null;
  // Render on <body>: a transformed/animated ancestor (e.g. .vv-content fadeUp) would otherwise
  // trap position:fixed and push the modal off-screen on phones. Copy the app's vv / vv--dark classes.
  const root=typeof document!=="undefined"?document.querySelector(".vv"):null;
  const body=(
    <div className="vv-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="vv-modal" style={{maxWidth:width}}>
        <div className="vv-modal-head" style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 24px 10px"}}>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:20,margin:0}}>{title}</h2>
          <button onClick={onClose} aria-label="Mbyll" style={{background:"none",border:"none",cursor:"pointer",padding:4,color:"inherit"}}><X size={22}/></button>
        </div>
        <div style={{padding:"8px 24px 24px"}}>{children}</div>
      </div>
    </div>
  );
  if(!root) return body;
  return createPortal(<div className={root.className} style={{minHeight:0,background:"none"}}>{body}</div>,document.body);
}
function Card({children,p=20,style={}}){return<div className="vv-card" style={{padding:p,...style}}>{children}</div>;}
function SectionTitle({title,sub,action}){
  const t=useT();
  return(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
      <div>
        <h1 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:24,margin:0}}>{t(title)}</h1>
        {sub&&<p style={{color:C.inkSoft,margin:"4px 0 0",fontSize:14}}>{t(sub)}</p>}
      </div>
      {action}
    </div>
  );
}
function Field({icon,label,value}){
  return(
    <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
      <div style={{color:C.inkSoft,marginTop:2,flexShrink:0}}>{icon}</div>
      <div>
        <div style={{fontSize:11,fontWeight:700,color:C.inkSoft,textTransform:"uppercase",letterSpacing:".06em"}}>{label}</div>
        <div style={{fontSize:14,color:C.ink,marginTop:2}}>{value||"—"}</div>
      </div>
    </div>
  );
}
const LangCtx=React.createContext("sq");
const useT=()=>{
  const lang=React.useContext(LangCtx);
  return (key)=>{
    if(lang==="sq")return key;
    return DE[key]??key;
  };
};
const DE={
  /* nav — member */"Kreu":"Übersicht",
  /* nav — admin */"Paneli":"Dashboard","Rritja":"Wachstum","Kalendari":"Kalender","Rekrutimi":"Rekrutierung","Harta":"Karte","Kujtesat":"Erinnerungen","Detyrat":"Aufgaben",
  /* sidebar sections */"Pjesëmarrja":"Teilnahme","Kontributi":"Beitrag","Kryesore":"Hauptmenü","Aktiviteti":"Aktivitäten","Politika":"Politik","Organizimi":"Organisation","Sistemi":"System",
  /* section titles */"Paneli kryesor":"Dashboard","Historia e pagesave të anëtarësisë":"Mitgliedsbeitrag-Geschichte","Të gjitha ngjarjet e Pikës":"Alle Veranstaltungen","Tabela Kanban e Pikës":"Kanban-Aufgaben","Rritja e anëtarësisë":"Mitgliederwachstum","Shpërndarja sipas kantonit":"Verteilung nach Kanton","Rekrutimi dhe referimi":"Rekrutierung & Empfehlungen","Komunikimi":"Kommunikation","Cilësimet":"Einstellungen","Arkiva":"Archiv","Sondazhet":"Umfragen","Donacionet":"Spenden","Kujtesat automatike":"Automatische Erinnerungen","Procesverbalet":"Protokolle","Kërkesat":"Anfragen","Zgjedhjet":"Wahlen","Financat":"Finanzen","Eventet":"Veranstaltungen","Check-in i eventit":"Event Check-in","Anëtarët":"Mitglieder","Pagesat":"Zahlungen","Karta digjitale":"Digitale Karte","Profili im":"Mein Profil","Njoftimet":"Mitteilungen","Faturat":"Rechnungen","Dono":"Spenden",
  /* stat labels */"Anëtarë total":"Mitglieder gesamt","Anëtarë aktivë":"Aktive Mitglieder","Kuota paguar":"Beitrag bezahlt","Eventet e ardhshme":"Kommende Events","Kuota vjetore":"Jahresbeitrag","Pagesa 2026":"Zahlung 2026","Anëtar prej":"Mitglied seit","Arkëtuar YTD":"Einnahmen YTD","Target vjetor":"Jahresziel","Progresi":"Fortschritt","Anëtarë 2026":"Mitglieder 2026","Rritja këtë vit":"Wachstum dieses Jahr","Themeluar":"Gegründet","Kantone të përfaqësuara":"Vertretene Kantone","Kantoni me më shumë":"Stärkster Kanton","Anëtarë gjithsej":"Mitglieder gesamt","Gjithsej kërkesa":"Anfragen gesamt","Presin përgjigje":"Warten auf Antwort","U përgjigj":"Beantwortet","Total referime":"Empfehlungen gesamt","Rekrutues aktivë":"Aktive Werber","Rekrutues kryesor":"Top-Werber","Kanë ardhur":"Anwesend","Mungojnë":"Fehlend","Të regjistruar":"Registriert","Gjithsej":"Gesamt","Presin":"Warten","Donacioni mesatar":"Ø Spende","Donacioni më i madh":"Größte Spende","Të bëra":"Zu tun","Për t'u bërë":"Zu tun","Detyrat e mia":"Meine Aufgaben","Duke bërë":"In Arbeit","Bërë":"Erledigt",
  /* buttons */"Shto anëtar":"Mitglied +","Krijo event":"Event +","Shto detyrë":"Aufgabe +","Dil":"Abmelden","Paguaj tani":"Jetzt zahlen","Paguaj":"Bezahlen","Konfirmo pagesën me TWINT":"Mit TWINT bestätigen","Konfirmo pagesën me PostFinance":"Mit PostFinance bestätigen",
  /* roles */"Admin":"Admin","Anëtar":"Mitglied","Sekretar / Admin":"Sekretär / Admin",
  /* login */"Mirëserdhët":"Willkommen","Hyni në platformë":"Plattform-Login","Hyni me email-in dhe fjalëkalimin tuaj":"Mit E-Mail und Passwort anmelden","Nuk je ende anëtar?":"Noch kein Mitglied?","Administrator":"Administrator","Apliko për anëtarësim":"Mitgliedschaft beantragen","Formulari publik i aplikimit":"Öffentliches Antragsformular","Shto në kalendar":"Zum Kalender hinzufügen","Njoftimet në telefon":"Benachrichtigungen aufs Handy","Njoftimet në telefon: aktive":"Benachrichtigungen aufs Handy: aktiv","Aktivizo njoftimet":"Benachrichtigungen aktivieren","Çaktivizo":"Deaktivieren","Më vonë":"Später",
  "Merr njoftim në telefon kur ka event të ri, njoftim, sondazh ose kujtesë pagese.":"Erhalte eine Nachricht aufs Handy bei neuen Events, Mitteilungen, Umfragen oder Zahlungserinnerungen.","Njoftimet janë aktive në këtë pajisje.":"Benachrichtigungen sind auf diesem Gerät aktiv.",
};

function useInstallPrompt(){
  const [prompt,setPrompt]=useState(null);
  useEffect(()=>{
    const h=e=>{e.preventDefault();setPrompt(e);};
    window.addEventListener("beforeinstallprompt",h);
    window.addEventListener("appinstalled",()=>setPrompt(null));
    return()=>window.removeEventListener("beforeinstallprompt",h);
  },[]);
  async function install(){
    if(!prompt)return;
    prompt.prompt();
    await prompt.userChoice;
    setPrompt(null);
  }
  return[!!prompt,install];
}

function InstallBanner(){
  const[canInstall,install]=useInstallPrompt();
  const[dismissed,setDismissed]=useState(()=>localStorage.getItem("vv-pwa-dismissed")==="1");
  function dismiss(){localStorage.setItem("vv-pwa-dismissed","1");setDismissed(true);}
  // iPhone/iPad (Safari) has no install prompt: explain "Share → Add to Home Screen" instead.
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.navigator.standalone;
  if(ios&&!dismissed) return(
    <div style={{background:"linear-gradient(90deg,#E2231A 0%,#8C1009 100%)",color:"#fff",padding:"10px 16px",display:"flex",alignItems:"center",gap:10}}>
      <Zap size={15} style={{flexShrink:0}}/>
      <span style={{flex:1,fontSize:13,lineHeight:1.4}}>Instalo VV Zürich në iPhone: shtyp <b>Ndaj</b> (katrori me shigjetë ↑) poshtë, pastaj <b>“Shto në ekranin kryesor”</b>.</span>
      <button onClick={dismiss} style={{background:"none",border:"none",color:"rgba(255,255,255,.8)",cursor:"pointer",fontSize:12,fontWeight:600}}>OK</button>
    </div>
  );
  if(!canInstall||dismissed)return null;
  return(
    <div style={{background:"linear-gradient(90deg,#E2231A 0%,#8C1009 100%)",color:"#fff",padding:"10px 20px",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",position:"sticky",top:0,zIndex:20}}>
      <Zap size={15} style={{flexShrink:0}}/>
      <span style={{flex:1,fontWeight:500,fontSize:13,minWidth:180}}>Instalo VV Zürich në celularin tënd — akses i shpejtë!</span>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        <button onClick={install} style={{background:"rgba(255,255,255,.20)",border:"1.5px solid rgba(255,255,255,.50)",borderRadius:8,color:"#fff",padding:"6px 14px",fontWeight:700,fontSize:13,cursor:"pointer"}}>
          ⬇ Instalo
        </button>
        <button onClick={dismiss} style={{background:"none",border:"none",color:"rgba(255,255,255,.72)",cursor:"pointer",padding:"4px 6px",fontSize:12,fontWeight:500}}>
          Jo tani
        </button>
      </div>
    </div>
  );
}

function useCountUp(target,duration=900){
  // Animate only plain amounts like 42 or "CHF 1200"; dates such as "21.11.2026" are shown as they are.
  const single=typeof target==="number"||/^\D*\d+(?:\.\d+)?\D*$/.test(String(target));
  const num=typeof target==="number"?target:single?parseFloat(String(target).replace(/[^0-9.]/g,"")):NaN;
  const isNum=!isNaN(num)&&num>0;
  const [val,setVal]=useState(isNum?0:target);
  useEffect(()=>{
    if(!isNum){setVal(target);return;}
    let start=null;
    const step=ts=>{
      if(!start)start=ts;
      const p=Math.min((ts-start)/duration,1);
      const ease=1-Math.pow(1-p,3);
      setVal(Math.round(ease*num));
      if(p<1)requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },[target]);
  if(!isNum)return target;
  const prefix=String(target).match(/^[^0-9]*/)[0];
  const suffix=String(target).match(/[^0-9]*$/)[0];
  return `${prefix}${val}${suffix}`;
}

function StatCard({label,value,color=C.ink,icon,sub,accent,delay=0}){
  const t=useT();
  const iconBg=color===C.green?"rgba(30,138,76,.12)":color===C.amber?"rgba(185,122,16,.12)":color===C.redStat||color===C.red?"rgba(226,35,26,.12)":"rgba(23,18,16,.07)";
  const animated=useCountUp(value);
  return(
    <Card style={{position:"relative",overflow:"hidden",animation:`fadeUp .3s ease ${delay}ms both`}}>
      {accent&&<div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${color},${color}88)`}}/>}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div style={{flex:1}}>
          <div className="vv-eyebrow">{t(label)}</div>
          <div className="vv-stat display" style={{color,marginTop:8,fontSize:32}}>{animated}</div>
          {sub&&<div style={{fontSize:12,color:C.inkSoft,marginTop:5}}>{sub}</div>}
        </div>
        {icon&&<div className="vv-icon-box" style={{background:iconBg,color}}>{icon}</div>}
      </div>
    </Card>
  );
}


function Login({onLogin,lang="sq",onLangToggle,onBack}){
  const t=useT();
  return(
    <div className="vv-login">
      <div className="vv-login-hero">
        <div>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:40}}>
            <div className="vv-emblem lg">VV</div>
            <div>
              <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:22,letterSpacing:"-0.5px"}}>VETËVENDOSJE!</div>
              <div style={{opacity:.8,fontSize:14}}>Pika Zürich — Zvicër</div>
            </div>
          </div>
          <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:"clamp(32px,7vw,52px)",lineHeight:1.0,letterSpacing:"-2px",maxWidth:420}}>Platforma Digjitale e Pikës</div>
          <p style={{opacity:.82,marginTop:22,fontSize:16,lineHeight:1.65,maxWidth:380}}>Menaxhimi i anëtarësisë, eventeve, komunikimit dhe mobilizimit politik — nga një vend.</p>
          <div style={{display:"flex",gap:16,marginTop:28,flexWrap:"wrap"}}>
            {[["32","Anëtarë"],["19","Evente"],["4 tet","Zgjedhjet"]].map(([v,l])=>(
              <div key={l} style={{background:"rgba(255,255,255,.12)",borderRadius:12,padding:"10px 16px",backdropFilter:"blur(8px)"}}>
                <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:22}}>{v}</div>
                <div style={{fontSize:12,opacity:.75,marginTop:1}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{opacity:.7,fontSize:13}}>Lëvizja VETËVENDOSJE! © 2026</div>
      </div>
      <div className="vv-login-panel">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          {onBack?<button onClick={onBack} className="vv-btn ghost" style={{fontSize:13,padding:"6px 12px",fontWeight:600,display:"flex",alignItems:"center",gap:5}}><ChevronLeft size={15}/>Kthehu</button>:<div/>}
          <button onClick={onLangToggle} className="vv-btn ghost" style={{fontSize:13,padding:"6px 12px",fontWeight:700}}>
            {lang==="sq"?"🇦🇱 Shqip":"🇩🇪 Deutsch"}
          </button>
        </div>
        <div style={{marginBottom:32}}>
          <div className="vv-eyebrow" style={{marginBottom:8}}>{t("Mirëserdhët")}</div>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:26,margin:"0 0 6px"}}>{t("Hyni në platformë")}</h2>
          <p style={{color:C.inkSoft,fontSize:14,margin:0}}>{t("Hyni me email-in dhe fjalëkalimin tuaj")}</p>
        </div>
        <LoginForm onLogin={onLogin}/>
        <div className="vv-login-divider"><span>{t("Nuk je ende anëtar?")}</span></div>
        <button className="vv-rolecard" onClick={()=>onLogin("apply")} style={{borderStyle:"dashed"}}>
          <div className="vv-emblem" style={{background:C.green}}><UserPlus size={17}/></div>
          <div><div style={{fontWeight:700,fontSize:15}}>{t("Apliko për anëtarësim")}</div><div style={{fontSize:13,color:C.inkSoft,marginTop:2}}>{t("Formulari publik i aplikimit")}</div></div>
          <ChevronRight size={18} style={{marginLeft:"auto",color:C.inkSoft}}/>
        </button>
      </div>
    </div>
  );
}

function ApplyForm({onBack}){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({name:"",email:"",phone:"",kanton:"Zürich",prof:"",dob:"",note:""});
  const [sending,setSending]=useState(false);
  const [toast,showToast]=useToast();
  function set(k,v){setForm(f=>({...f,[k]:v}));}
  if(step===2) return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:C.paper,padding:20}}>
      <div style={{maxWidth:460,width:"100%",textAlign:"center"}}>
        <div style={{width:72,height:72,borderRadius:"50%",background:"#E7F4ED",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}><CheckCircle2 size={34} color={C.green}/></div>
        <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:26,marginBottom:10}}>Aplikimi u dërgua!</h2>
        <p style={{color:C.inkSoft,lineHeight:1.6,marginBottom:24}}>Faleminderit, <b>{form.name}</b>! Kërkesa juaj u regjistrua. Kryesia e Pikës do t'ju kontaktojë brenda 3–5 ditëve pune në <b>{form.email}</b>.</p>
        <button className="vv-btn ghost" onClick={onBack}>← Kthehu</button>
      </div>
    </div>
  );
  return(
    <div style={{minHeight:"100vh",background:C.paper,padding:20,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:500,width:"100%"}}>
        <button className="vv-btn ghost" onClick={onBack} style={{marginBottom:20,fontSize:13}}>← Kthehu</button>
        <Card p={32}>
          <div className="vv-eyebrow" style={{marginBottom:6}}>Hapi 1 nga 1</div>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:22,marginBottom:20}}>Apliko për anëtarësim</h2>
          <div style={{display:"grid",gap:14}}>
            {[["Emri dhe mbiemri *","name","text"],["Email *","email","email"],["Telefon","phone","tel"],["Profesioni","prof","text"],["Datëlindja","dob","text"]].map(([lbl,k,t])=>(
              <div key={k}><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:5}}>{lbl}</label>
              <input className="vv-input" type={t} placeholder={lbl.replace(" *","")} value={form[k]} onChange={e=>set(k,e.target.value)}/></div>
            ))}
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:5}}>Kantoni</label>
            <select className="vv-input" value={form.kanton} onChange={e=>set("kanton",e.target.value)}>
              {["Zürich","Aargau","Thurgau","St. Gallen","Schaffhausen","Bern","Basel","Tun"].map(k=><option key={k}>{k}</option>)}
            </select></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:5}}>Shënim (opsional)</label>
            <textarea className="vv-input" rows={3} value={form.note} onChange={e=>set("note",e.target.value)} placeholder="Pse dëshironi të anëtarësoheni?"/></div>
          </div>
          <button className="vv-btn" style={{width:"100%",justifyContent:"center",marginTop:20}} disabled={sending} onClick={async()=>{
            if(!form.name||!form.email){showToast("Plotëso fushat e detyrueshme");return;}
            if(supabase){
              if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())){showToast("Email-i nuk është i vlefshëm");return;}
              setSending(true);
              const {name,email,...rest}=form;
              const {error}=await supabase.from("applications").insert({id:Date.now(),name:name.trim(),email:email.trim(),status:"aplikim",
                extra:{...rest,applied:new Date().toLocaleDateString("de-CH"),referredBy:null}});
              setSending(false);
              if(error){console.error("[apply]",error);showToast(formErrorText(error,"Aplikimi nuk u dërgua. Provo përsëri."));return;}
            }
            setStep(2);
          }}>
            {sending?<RefreshCw size={15} className="vv-spin"/>:<Send size={15}/>}Dërgo aplikimin
          </button>
        </Card>
      </div>
      <Toast msg={toast}/>
    </div>
  );
}

function PublicHome({onLogin,onApply}){
  // Real events, news and numbers from the database (demo data only without Supabase).
  const pub=usePublicContent();
  const pubEvents=pub.events.filter(e=>e.public&&!e.past&&!isPastDate(e.date));
  const [menuOpen,setMenuOpen]=useState(false);
  return(
    <div style={{fontFamily:"'Inter',sans-serif",color:"#171210",background:"#EDECE8",minHeight:"100vh"}}>
      <style>{`
        .ph-nav{position:sticky;top:0;z-index:30;background:rgba(237,236,232,.92);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid rgba(23,18,16,.08);padding:0 5vw;display:flex;align-items:center;justify-content:space-between;height:64px}
        .ph-hero{background:linear-gradient(150deg,#D91E16 0%,#8C1009 100%);color:#fff;padding:96px 5vw 80px;position:relative;overflow:hidden}
        .ph-hero::after{content:"!";position:absolute;right:-40px;bottom:-120px;font-family:'Archivo',sans-serif;font-weight:900;font-size:500px;line-height:1;color:rgba(255,255,255,.05);pointer-events:none}
        .ph-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 80% 0%,rgba(255,255,255,.12),transparent 60%)}
        .ph-section{padding:72px 5vw}
        .ph-grid{display:grid;gap:20px}
        @media(min-width:700px){.ph-grid-2{grid-template-columns:1fr 1fr}.ph-grid-3{grid-template-columns:1fr 1fr 1fr}}
        @media(max-width:600px){.ph-hero div[style*="grid-template-columns"]{grid-template-columns:1fr 1fr!important}}
        .ph-card{background:#fff;border-radius:18px;padding:24px;border:1px solid rgba(23,18,16,.07);box-shadow:0 1px 4px rgba(23,18,16,.05),0 6px 20px rgba(23,18,16,.04)}
        .ph-stat{text-align:center;background:rgba(255,255,255,.15);border-radius:14px;padding:20px 16px;backdrop-filter:blur(8px)}
        .ph-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:5px 14px;font-size:12px;font-weight:700;letter-spacing:.06em;color:#fff;margin-bottom:20px}
        .ph-btn-pri{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#E2231A;border:none;border-radius:12px;padding:13px 26px;font-weight:700;font-size:15px;cursor:pointer;font-family:'Inter',sans-serif;box-shadow:0 4px 20px rgba(0,0,0,.18);transition:all .15s}
        .ph-btn-pri:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,0,0,.22)}
        .ph-btn-sec{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.15);color:#fff;border:1.5px solid rgba(255,255,255,.40);border-radius:12px;padding:13px 26px;font-weight:600;font-size:15px;cursor:pointer;font-family:'Inter',sans-serif;transition:all .15s;text-decoration:none}
        .ph-btn-sec:hover{background:rgba(255,255,255,.25)}
        .ph-nav-link{color:#5A524E;font-weight:500;font-size:14px;background:none;border:none;cursor:pointer;padding:4px 8px;transition:color .12s;font-family:'Inter',sans-serif;text-decoration:none}
        .ph-nav-link:hover{color:#E2231A}
        .ph-footer{background:#1C1410;color:rgba(255,255,255,.7);padding:48px 5vw;font-size:13px}
        .ph-chip{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;letter-spacing:.01em}
      `}</style>

      {/* Navbar */}
      <nav className="ph-nav">
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#E2231A,#B5170F)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:15}}>VV</div>
          <div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:13,lineHeight:1}}>VETËVENDOSJE!</div>
            <div style={{fontSize:11,color:"#5A524E"}}>Pika Zürich</div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <a href="#eventet" className="ph-nav-link" style={{display:"none"}}>Eventet</a>
          <button onClick={onApply} className="ph-nav-link">Anëtarësohu</button>
          <button onClick={onLogin} style={{background:"linear-gradient(135deg,#E2231A,#B5170F)",color:"#fff",border:"none",borderRadius:10,padding:"8px 18px",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Inter',sans-serif",boxShadow:"0 2px 8px rgba(226,35,26,.30)"}}>Hyr →</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="ph-hero">
        <div style={{maxWidth:720,position:"relative",zIndex:1}}>
          <div className="ph-badge"><span>🇦🇱</span>Lëvizja VETËVENDOSJE! · Zvicër</div>
          <h1 style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:"clamp(36px,6vw,68px)",lineHeight:1.02,letterSpacing:"-2px",marginBottom:22}}>Pika Zürich<br/>Bashkë për Kosovën</h1>
          <p style={{fontSize:18,lineHeight:1.65,opacity:.88,marginBottom:36,maxWidth:540}}>Organizata jonë bashkon shqiptarët e Zürich-ut dhe rajonit në mbështetje të Lëvizjes VETËVENDOSJE! dhe zhvillimit demokratik të Kosovës.</p>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <button className="ph-btn-pri" onClick={onApply}><UserPlus size={16}/>Bëhu anëtar</button>
            <button className="ph-btn-sec" onClick={onLogin}>Hyr në platformë →</button>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginTop:56,maxWidth:600,position:"relative",zIndex:1}}>
          {[[pub.stats?String(pub.stats.members):"…","Anëtarë"],[pub.stats?String(pub.stats.events):"…","Evente të ardhshme"],["CHF 150","Kuota vjetore"]].map(([v,l])=>(
            <div key={l} className="ph-stat">
              <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:24,lineHeight:1}}>{v}</div>
              <div style={{fontSize:11,opacity:.72,marginTop:4,fontWeight:600}}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Rreth nesh */}
      <section className="ph-section" style={{background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#E2231A",marginBottom:8}}>Rreth organizatës</div>
          <div style={{display:"grid",gap:24}} className="ph-grid ph-grid-2">
            <div>
              <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:32,letterSpacing:"-1px",marginBottom:16,lineHeight:1.15}}>Kush jemi ne?</h2>
              <p style={{color:"#5A524E",lineHeight:1.75,fontSize:15,marginBottom:14}}>Pika Zürich është dega lokale e Lëvizjes VETËVENDOSJE! në Zvicër. Veprojmë në Zürich dhe rajonin e Zürich-ut, duke mobilizuar diasporën shqiptare për zgjedhjet dhe çështjet demokratike të Kosovës.</p>
              <p style={{color:"#5A524E",lineHeight:1.75,fontSize:15}}>Organizojmë mbledhje të rregullta, manifesime, aktivitete kulturore dhe humanitare, gjithmonë me synim forcimin e lidhjes mes diasporës dhe atdheut.</p>
            </div>
            <div style={{display:"grid",gap:14}}>
              {[["🗳️ Mobilizim zgjedhor","Ndihmojmë anëtarët të regjistrohen dhe votojnë nga Zvicra."],["🤝 Solidaritet","Organizojmë aksione humanitare dhe mbështetje për familjet."],["🎓 Kulturë & Edukim","Evente kulturore, debate dhe formim politik për brezin e ri."],["📢 Zë i Diasporës","Përfaqësojmë interesat e shqiptarëve të Zürich-it."]].map(([t,d])=>(
                <div key={t} className="ph-card" style={{display:"flex",gap:14,alignItems:"flex-start",padding:"16px 18px"}}>
                  <span style={{fontSize:22,flexShrink:0}}>{t.split(" ")[0]}</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{t.slice(3)}</div>
                    <div style={{fontSize:13,color:"#5A524E",lineHeight:1.5}}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eventet publike */}
      {pubEvents.length>0&&(
        <section id="eventet" className="ph-section">
          <div style={{maxWidth:1100,margin:"0 auto"}}>
            <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#E2231A",marginBottom:8}}>Aktivitetet</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:24}}>
              <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:28,letterSpacing:"-1px"}}>Eventet e ardhshme</h2>
              <button onClick={onApply} style={{background:"none",border:"none",color:"#E2231A",fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"'Inter',sans-serif"}}>Regjistrohu →</button>
            </div>
            <div className="ph-grid ph-grid-3" style={{display:"grid"}}>
              {pubEvents.map(ev=>(
                <div key={ev.id} className="ph-card">
                  <div style={{display:"flex",gap:8,marginBottom:10,flexWrap:"wrap"}}>
                    <span className="ph-chip" style={{background:"#FEE2E2",color:"#C8342B"}}>{ev.type}</span>
                    <span className="ph-chip" style={{background:"#EDE9FF",color:"#6B21A8"}}>Publik</span>
                  </div>
                  <div style={{fontWeight:700,fontSize:16,marginBottom:10,lineHeight:1.3}}>{ev.title}</div>
                  <div style={{fontSize:13,color:"#5A524E",display:"flex",flexDirection:"column",gap:5}}>
                    <span>📅 {ev.date} · {ev.time}</span>
                    <span>📍 {ev.place}</span>
                    <span>👥 {ev.rsvp.length} të regjistruar</span>
                  </div>
                  <button onClick={onApply} style={{marginTop:14,width:"100%",background:"#171210",color:"#fff",border:"none",borderRadius:10,padding:"9px",fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"'Inter',sans-serif"}}>Regjistrohu</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Njoftime */}
      <section className="ph-section" style={{background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#E2231A",marginBottom:8}}>Lajme</div>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:28,letterSpacing:"-1px",marginBottom:24}}>Njoftimet e fundit</h2>
          <div style={{display:"grid",gap:14}}>
            {!pub.news.length&&<div style={{color:"#5A524E",fontSize:14}}>Ende nuk ka njoftime publike.</div>}
            {pub.news.map(a=>(
              <div key={a.id} className="ph-card" style={{display:"flex",gap:16,alignItems:"flex-start"}}>
                {a.pinned&&<span style={{flexShrink:0,background:"#E2231A",color:"#fff",borderRadius:8,padding:"4px 8px",fontSize:11,fontWeight:700,marginTop:2}}>📌</span>}
                <div>
                  <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{a.title}</div>
                  <div style={{color:"#5A524E",fontSize:14,lineHeight:1.6}}>{a.body}</div>
                  <div style={{fontSize:12,color:"#9A938F",marginTop:6}}>{a.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{background:"linear-gradient(135deg,#E2231A,#8C1009)",color:"#fff",padding:"72px 5vw",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:400,color:"rgba(255,255,255,.04)",pointerEvents:"none",userSelect:"none",lineHeight:1}}>!</div>
        <div style={{position:"relative",zIndex:1}}>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:"clamp(28px,5vw,52px)",letterSpacing:"-1.5px",marginBottom:16}}>Bëhu pjesë e lëvizjes</h2>
          <p style={{fontSize:17,opacity:.88,marginBottom:36,maxWidth:480,margin:"0 auto 36px"}}>Bashkohu me anëtarët e Pikës Zürich. Apliko tani — kryesia do të të kontaktojë brenda 3–5 ditëve.</p>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="ph-btn-pri" onClick={onApply}><UserPlus size={16}/>Apliko për anëtarësim</button>
            <button className="ph-btn-sec" onClick={onLogin}>Hyr si anëtar →</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="ph-footer">
        <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gap:32}} className="ph-grid ph-grid-3">
          <div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:16,color:"#fff",marginBottom:8}}>VETËVENDOSJE!</div>
            <div style={{marginBottom:4}}>Pika Zürich — Zvicër</div>
          </div>
          <div>
            <div style={{fontWeight:700,color:"rgba(255,255,255,.9)",marginBottom:10,fontSize:13}}>Kontakt</div>
            <div>📧 zuerich@vetevendosje.org</div>
            <div style={{marginTop:4}}>📍 Zürich, Zvicër</div>
          </div>
          <div>
            <div style={{fontWeight:700,color:"rgba(255,255,255,.9)",marginBottom:10,fontSize:13}}>Lëvizja</div>
            <a href="https://vetevendosje.org" target="_blank" rel="noopener noreferrer" style={{color:"rgba(255,255,255,.7)",display:"block",marginBottom:4,textDecoration:"none",fontSize:13}}>vetevendosje.org</a>
            <a href="https://evz.rks-gov.net" target="_blank" rel="noopener noreferrer" style={{color:"rgba(255,255,255,.7)",display:"block",textDecoration:"none",fontSize:13}}>Regjistrohu për votim →</a>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,.08)",marginTop:36,paddingTop:20,textAlign:"center",opacity:.45,fontSize:12}}>
          © 2026 Lëvizja VETËVENDOSJE! Pika Zürich · Të gjitha të drejtat të rezervuara
        </div>
      </footer>
    </div>
  );
}


const SEARCH_TYPE={
  member:{icon:<User size={13}/>,label:"Anëtar",color:"#1E8A4C",bg:"#E7F4ED"},
  event:{icon:<Calendar size={13}/>,label:"Event",color:"#6B21A8",bg:"#EDE9FF"},
  news:{icon:<Newspaper size={13}/>,label:"Njoftim",color:"#5A524E",bg:"#F3F2EF"},
};
function GlobalSearch({role,setTab,members,events,announcements}){
  const [q,setQ]=useState("");
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{
    const h=()=>ref.current?.focus();
    window.addEventListener("vv-search-focus",h);
    return()=>window.removeEventListener("vv-search-focus",h);
  },[]);
  const results=useMemo(()=>{
    const lq=q.trim().toLowerCase();
    if(lq.length<2)return[];
    const out=[];
    if(role==="admin"&&members){
      members.filter(m=>m.name.toLowerCase().includes(lq)||m.email.toLowerCase().includes(lq)||m.kanton.toLowerCase().includes(lq))
        .slice(0,3).forEach(m=>out.push({id:`m${m.id}`,type:"member",label:m.name,sub:`${m.role} · ${m.kanton}`,tab:"members"}));
    }
    events?.filter(e=>e.title.toLowerCase().includes(lq)||e.place.toLowerCase().includes(lq))
      .slice(0,3).forEach(e=>out.push({id:`e${e.id}`,type:"event",label:e.title,sub:`${e.date} · ${e.place}`,tab:"events"}));
    announcements?.filter(a=>a.title.toLowerCase().includes(lq)||a.body.toLowerCase().includes(lq))
      .slice(0,2).forEach(a=>out.push({id:`a${a.id}`,type:"news",label:a.title,sub:a.body.slice(0,55)+"…",tab:role==="admin"?"comms":"news"}));
    return out;
  },[q,role,members,events,announcements]);
  function pick(tab){setTab(tab);setQ("");setOpen(false);}
  return(
    <div className="vv-top-search" style={{position:"relative"}} ref={ref}>
      <div style={{position:"relative",display:"flex",alignItems:"center"}}>
        <Search size={14} style={{position:"absolute",left:10,color:"#A39D99",pointerEvents:"none",zIndex:1}}/>
        <input className="vv-input" style={{paddingLeft:30,fontSize:13,height:36,width:200,borderRadius:10}}
          placeholder="Kërko…" value={q}
          onChange={e=>{setQ(e.target.value);setOpen(true);}}
          onFocus={()=>setOpen(true)}
          onBlur={()=>setTimeout(()=>setOpen(false),160)}/>
      </div>
      {open&&q.trim().length>=2&&(
        <div className="vv-search-results">
          {results.length===0
            ?<div style={{padding:"14px 16px",fontSize:13,color:"#5A524E",textAlign:"center"}}>Asnjë rezultat për «{q}»</div>
            :results.map(r=>{
              const cfg=SEARCH_TYPE[r.type];
              return(
                <div key={r.id} className="vv-search-row" onMouseDown={()=>pick(r.tab)}>
                  <div style={{width:30,height:30,borderRadius:8,background:cfg.bg,color:cfg.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{cfg.icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.label}</div>
                    <div style={{fontSize:12,color:"#5A524E",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.sub}</div>
                  </div>
                  <span style={{fontSize:11,fontWeight:700,color:cfg.color,background:cfg.bg,padding:"2px 8px",borderRadius:999,flexShrink:0}}>{cfg.label}</span>
                </div>
              );
            })
          }
        </div>
      )}
    </div>
  );
}

function SkeletonCard({rows=2,h1=28,style={}}){
  return(
    <div className="vv-card" style={{padding:20,...style}}>
      <div className="vv-skeleton" style={{height:11,width:"38%",marginBottom:14,borderRadius:6}}/>
      <div className="vv-skeleton" style={{height:h1,width:"62%",marginBottom:10,borderRadius:8}}/>
      {Array.from({length:rows}).map((_,i)=>(
        <div key={i} className="vv-skeleton" style={{height:10,width:`${70-i*12}%`,marginBottom:8,borderRadius:6}}/>
      ))}
    </div>
  );
}
function useRefresh(onDone){
  const [refreshing,setRefreshing]=useState(false);
  const [pull,setPull]=useState(0);
  const startY=useRef(0);
  const cur=useRef(0);
  const busy=useRef(false);
  const doRef=useRef(null);
  function trigger(){
    if(busy.current)return;
    busy.current=true;
    setRefreshing(true);
    setPull(0);
    setTimeout(()=>{busy.current=false;setRefreshing(false);onDone?.();},1400);
  }
  doRef.current=trigger;
  useEffect(()=>{
    const ts=e=>{if(window.scrollY>10)return;startY.current=e.touches[0].clientY;};
    const tm=e=>{
      if(!startY.current)return;
      const d=e.touches[0].clientY-startY.current;
      if(d>0){cur.current=d;setPull(Math.min(1,d/72));}
    };
    const te=()=>{if(cur.current>62)doRef.current();else setPull(0);startY.current=0;cur.current=0;};
    window.addEventListener("touchstart",ts,{passive:true});
    window.addEventListener("touchmove",tm,{passive:true});
    window.addEventListener("touchend",te);
    return()=>{window.removeEventListener("touchstart",ts);window.removeEventListener("touchmove",tm);window.removeEventListener("touchend",te);};
  },[]);
  return{refreshing,pull,trigger};
}

function BirthdaysWidget({members}){
  const bdays=getUpcomingBirthdays(members,14);
  if(!bdays.length)return null;
  return(
    <Card style={{marginBottom:20,padding:"14px 18px"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
        <Cake size={16} color={C.red}/><span style={{fontWeight:700,fontSize:14}}>Ditëlindjet e ardhshme</span>
        <span className="vv-chip" style={{background:"#FEE2E2",color:C.redStat,marginLeft:4}}>{bdays.length}</span>
      </div>
      <div style={{display:"grid",gap:8}}>
        {bdays.map(m=>(
          <div key={m.id} style={{display:"flex",alignItems:"center",gap:10}}>
            <div className="vv-emblem" style={{width:30,height:30,fontSize:12}}>{m.name[0]}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600}}>{m.name}</div>
              <div style={{fontSize:12,color:C.inkSoft}}>{m.bdayStr}</div>
            </div>
            <span className="vv-chip" style={{background:m.daysUntil===0?"#FEE2E2":m.daysUntil<=3?"#FEF3C7":"#F3F2EF",color:m.daysUntil===0?C.redStat:m.daysUntil<=3?"#92400E":C.inkSoft,fontSize:11}}>
              {m.daysUntil===0?"Sot! 🎂":`${m.daysUntil} ditë`}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

const seedMessages=[
  {id:1,from:5,to:"admin",text:"Mirëdita! Si mund ta paguaj kuotën me TWINT?",time:"10:24",date:"19.06.2026",read:true},
  {id:2,from:"admin",to:5,text:"Mirëdita Blerim! Shko tek Faturat → Paguaj → zgjidh TWINT.",time:"10:31",date:"19.06.2026",read:true},
  {id:3,from:5,to:"admin",text:"Faleminderit shumë! 👍",time:"10:35",date:"19.06.2026",read:true},
  {id:4,from:7,to:"admin",text:"A mund ta ndryshoj adresën time të emailit?",time:"15:42",date:"20.06.2026",read:false},
  {id:5,from:9,to:"admin",text:"Kur është mbledhja e radhës?",time:"09:15",date:"21.06.2026",read:false},
];
function ChatWidget({role,meId,members}){
  const [open,setOpen]=useState(false);
  const [msgs,setMsgs]=useState(seedMessages);
  const [text,setText]=useState("");
  const endRef=useRef(null);
  const unread=msgs.filter(m=>m.to==="admin"&&!m.read).length;
  const convMsgs=role==="member"
    ?msgs.filter(m=>(m.from===meId&&m.to==="admin")||(m.from==="admin"&&m.to===meId))
    :msgs;
  function send(){
    if(!text.trim())return;
    const newMsg={id:Date.now(),from:role==="admin"?"admin":meId,to:role==="admin"?meId:"admin",text:text.trim(),time:new Date().toLocaleTimeString("sq-AL",{hour:"2-digit",minute:"2-digit"}),date:"21.06.2026",read:false};
    setMsgs(p=>[...p,newMsg]);setText("");
    setTimeout(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),50);
  }
  function openChat(){
    setOpen(true);
    setMsgs(p=>p.map(m=>({...m,read:true})));
    setTimeout(()=>endRef.current?.scrollIntoView(),60);
  }
  return(
    <>
      <button className="vv-chat-btn" onClick={open?()=>setOpen(false):openChat} title="Mesazhet">
        <MessageSquare size={22}/>
        {!open&&unread>0&&<span style={{position:"absolute",top:4,right:4,background:"#fff",color:C.red,borderRadius:999,fontSize:10,fontWeight:900,width:16,height:16,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1}}>{unread}</span>}
      </button>
      {open&&(
        <div className="vv-chat-panel">
          <div style={{padding:"14px 16px 10px",borderBottom:"1px solid rgba(23,18,16,.07)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div style={{fontWeight:700,fontSize:14}}>{role==="admin"?"Mesazhet e anëtarëve":"Kontakto Administratorin"}</div>
            <button onClick={()=>setOpen(false)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><X size={16}/></button>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:8,maxHeight:320}}>
            {convMsgs.map(m=>{
              const isMine=role==="admin"?m.from==="admin":m.from===meId;
              const sender=m.from==="admin"?"Egzont (Admin)":members.find(x=>x.id===m.from)?.name.split(" ")[0]||"Anëtar";
              return(
                <div key={m.id} style={{display:"flex",flexDirection:"column",alignItems:isMine?"flex-end":"flex-start",gap:2}}>
                  {role==="admin"&&!isMine&&<div style={{fontSize:10,color:C.inkSoft,marginLeft:4}}>{sender}</div>}
                  <div className={`vv-chat-msg ${isMine?"mine":"theirs"}`}>{m.text}</div>
                  <div style={{fontSize:10,color:C.inkSoft,opacity:.7,margin:"0 4px"}}>{m.time}</div>
                </div>
              );
            })}
            <div ref={endRef}/>
          </div>
          <div style={{padding:"10px 12px",borderTop:"1px solid rgba(23,18,16,.07)",display:"flex",gap:8}}>
            <input className="vv-input" style={{fontSize:13,height:36}} placeholder="Shkruaj mesazh…"
              value={text} onChange={e=>setText(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&send()}/>
            <button className="vv-btn" style={{padding:"6px 12px",flexShrink:0}} onClick={send}><Send size={14}/></button>
          </div>
        </div>
      )}
    </>
  );
}

const seedNotifs=[
  {id:1,type:"payment",title:"Blerim Gashi — kuota pa paguar",body:"Anëtari nuk ka paguar kuotën 2026 (CHF 150)",time:"2 orë",read:false},
  {id:2,type:"event",title:"Mbledhja e radhës nesër",body:"27 qershor ora 18:00 · Salla e Komunitetit, Zürich",time:"5 orë",read:false},
  {id:3,type:"member",title:"Anëtar i ri — Donjeta Bytyqi",body:"Aplikimi u pranua dhe anëtarja u aktivizua",time:"1 ditë",read:false},
  {id:4,type:"poll",title:"Sondazh i ri aktiv",body:"«A duhet tubim në Zürich HB?» · afati 30.06.2026",time:"2 ditë",read:true},
  {id:5,type:"request",title:"Kërkesë nga Blerim Gashi",body:"«Si mund ta paguaj kuotën në dy këste?»",time:"3 ditë",read:true},
  {id:6,type:"payment",title:"Arta Krasniqi — pagesa e marrë",body:"CHF 150 paguar me transfertë bankare",time:"5 ditë",read:true},
];
const seedMemberNotifs=[
  {id:1,type:"payment",title:"Kuota 2026 — papaguar",body:"Pagesa jote e anëtarësisë CHF 150 pret konfirmim. Transfero te IBAN-i i pikës.",time:"tani",read:false},
  {id:2,type:"poll",title:"Sondazh aktiv — vota mungon",body:"«A duhet Pika të kontribuojë për aksionin humanitar?» · afati 25.07.2026",time:"1 ditë",read:false},
  {id:3,type:"event",title:"Event nesër — Mbledhja e Rregullt",body:"27 qershor ora 18:00 · Salla e Komunitetit, Zürich",time:"5 orë",read:true},
  {id:4,type:"request",title:"Kërkesa jote pret përgjigje",body:"«Si mund ta paguaj kuotën në dy këste?» — pret përgjigje nga kryesia",time:"12 ditë",read:true},
];
const NOTIF_CFG={
  payment:{icon:<CreditCard size={15}/>,bg:"#FEE2E2",color:"#C8342B"},
  event:{icon:<Calendar size={15}/>,bg:"#EDE9FF",color:"#6B21A8"},
  member:{icon:<UserPlus size={15}/>,bg:"#E7F4ED",color:"#1E8A4C"},
  poll:{icon:<ClipboardList size={15}/>,bg:"#FEF3C7",color:"#92400E"},
  request:{icon:<MessageSquare size={15}/>,bg:"#F0F9FF",color:"#0369A1"},
};
function NotifPanel({notifs,onMarkAll,onRead}){
  const unread=notifs.filter(n=>!n.read).length;
  return(
    <div className="vv-notif-panel">
      <div style={{padding:"14px 16px 10px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid rgba(23,18,16,.07)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontWeight:700,fontSize:15}}>Njoftimet</span>
          {unread>0&&<span style={{background:C.red,color:"#fff",borderRadius:999,fontSize:11,fontWeight:700,padding:"2px 7px"}}>{unread}</span>}
        </div>
        {unread>0&&<button onClick={onMarkAll} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,color:C.red,fontWeight:600,padding:0}}>Shëno të gjitha ✓</button>}
      </div>
      <div style={{maxHeight:390,overflowY:"auto"}}>
        {notifs.map(n=>{
          const cfg=NOTIF_CFG[n.type]??NOTIF_CFG.request;
          return(
            <div key={n.id} className={`vv-notif-item${n.read?"":" unread"}`} onClick={()=>onRead(n.id)}>
              <div style={{width:34,height:34,borderRadius:10,background:cfg.bg,color:cfg.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{cfg.icon}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:n.read?500:700,marginBottom:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{n.title}</div>
                <div style={{fontSize:12,color:C.inkSoft,lineHeight:1.4}}>{n.body}</div>
                <div style={{fontSize:11,color:C.inkSoft,marginTop:4,opacity:.65}}>{n.time} më parë</div>
              </div>
              {!n.read&&<div style={{width:8,height:8,borderRadius:"50%",background:C.red,flexShrink:0,marginTop:5}}/>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Shell({role,tab,setTab,onLogout,children,adminTabs,memberTabs,dark,onToggleDark,lang,onLangToggle,members,events,announcements,meId,meName,roleLabel,onSwitchView,liveNotifs}){
  const t=useT();
  const [sideOpen,setSideOpen]=useState(false);
  const [notifOpen,setNotifOpen]=useState(false);
  const [demoNotifs,setDemoNotifs]=useState(role==="member"?seedMemberNotifs:seedNotifs);
  // Real login: the bell shows this member's notifications from the database; demo: seed data.
  const notifs=liveNotifs?liveNotifs.items:demoNotifs;
  const setNotifs=liveNotifs?(()=>liveNotifs.markAll()):setDemoNotifs;
  const [syncedAt,setSyncedAt]=useState(new Date());
  const unreadCt=notifs.filter(n=>!n.read).length;
  const {refreshing,pull,trigger}=useRefresh(()=>setSyncedAt(new Date()));
  const online=useOnline();
  const tabs=role==="admin"?adminTabs:memberTabs;
  function navTo(key){setTab(key);setSideOpen(false);}
  function markAll(){setNotifs(prev=>prev.map(n=>({...n,read:true})));}
  function markRead(id){
    setNotifs(prev=>prev.map(n=>n.id===id?{...n,read:true}:n));
    const n=notifs.find(x=>x.id===id);
    if(n&&n.go){setTab(n.go);setNotifOpen(false);}
  }
  return(
    <div className="vv-shell">
      {(refreshing||pull>0.15)&&(
        <div className="vv-pull-bar" style={{transform:`translateY(${refreshing||pull>=1?0:-4}px)`}}>
          <RefreshCw size={15} className={refreshing?"vv-spin":""} color={C.red}/>
          <span style={{color:C.ink}}>{refreshing?"Duke sinkronizuar…":pull>=1?"Lësho për të rifreskuar":"Zvarrit poshtë…"}</span>
        </div>
      )}
      {sideOpen&&<div className="vv-mob-overlay" onClick={()=>setSideOpen(false)}/>}
      <aside className={`vv-side${sideOpen?" open":""}`}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"8px 10px",marginBottom:18}}>
          <div className="vv-emblem">VV</div>
          <div style={{flex:1}}><div style={{fontWeight:800,fontSize:13,fontFamily:"'Archivo',sans-serif",color:"#fff"}}>VETËVENDOSJE!</div><div style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>Pika Zürich</div></div>
          <button className="vv-hamburger" onClick={()=>setSideOpen(false)} style={{color:"rgba(255,255,255,.55)"}}><X size={18}/></button>
        </div>
        {tabs.map((tb,i)=>(
          <React.Fragment key={tb.key}>
            {tb.section&&<div className="vv-nav-section">{t(tb.section)}</div>}
            <button className={`vv-nav${tab===tb.key?" active":""}`} onClick={()=>navTo(tb.key)}>
              {tb.icon}{t(tb.label)}
            </button>
          </React.Fragment>
        ))}
        <div style={{marginTop:"auto",paddingTop:16}}>
          {onSwitchView&&<button className="vv-nav" onClick={()=>{onSwitchView();setSideOpen(false);}}>
            {role==="admin"?<><User size={16}/>Pamja ime si anëtar</>:<><ShieldCheck size={16}/>Pamja e menaxhimit</>}
          </button>}
          <button className="vv-nav" onClick={onLogout}><LogOut size={16}/>Dil</button>
        </div>
      </aside>
      {/* The chat widget is demo-only; with a real login members write via "Mesazhe". */}
      {!liveNotifs&&<ChatWidget role={role} meId={meId} members={members}/>}
      <div className="vv-main">
        {!online&&<div className="vv-offline"><AlertCircle size={14}/>Jeni offline — të dhënat mund të mos jenë aktuale</div>}
        <InstallBanner/>
        <header className="vv-top">
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <button className="vv-hamburger" onClick={()=>setSideOpen(true)} style={{color:C.ink}}><Menu size={21}/></button>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:16,color:C.ink}}>{t(tabs.find(tb=>tb.key===tab)?.label||"")}</div>
          </div>
          <GlobalSearch role={role} setTab={setTab} members={members} events={events} announcements={announcements}/>
          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",justifyContent:"flex-end"}}>
            <div className="vv-sync-time" style={{fontSize:11,color:C.inkSoft,display:"flex",alignItems:"center",gap:4,opacity:.7}}>
              <span>{syncedAt.toLocaleTimeString("sq-AL",{hour:"2-digit",minute:"2-digit"})}</span>
            </div>
            <button onClick={trigger} className="vv-btn ghost vv-hide-sm" style={{padding:"7px 10px",borderRadius:10}} title="Rifresko" disabled={refreshing}>
              <RefreshCw size={14} className={refreshing?"vv-spin":""}/>
            </button>
            <button onClick={onLangToggle} className="vv-btn ghost" style={{padding:"6px 11px",fontSize:13,borderRadius:10,fontWeight:700,letterSpacing:".02em"}} title="Ndrysho gjuhën / Sprache wechseln">
              {lang==="sq"?"🇦🇱 SQ":"🇩🇪 DE"}
            </button>
            <button onClick={onToggleDark} className="vv-btn ghost" style={{padding:"7px 11px",fontSize:13,borderRadius:10}} title={dark?"Mënyrë e ndritshme":"Mënyrë e errët"}>
              {dark?"☀":"🌙"}
            </button>
            <div style={{position:"relative"}}>
              <button className="vv-btn ghost" style={{padding:"7px 11px",fontSize:13,borderRadius:10,position:"relative"}} onClick={()=>setNotifOpen(o=>!o)}>
                <Bell size={15}/>
                {unreadCt>0&&<span style={{position:"absolute",top:5,right:5,width:8,height:8,borderRadius:"50%",background:C.red,border:"2px solid #fff"}}/>}
              </button>
              {notifOpen&&(
                <>
                  <div style={{position:"fixed",inset:0,zIndex:49}} onClick={()=>setNotifOpen(false)}/>
                  <NotifPanel notifs={notifs} onMarkAll={markAll} onRead={markRead}/>
                </>
              )}
            </div>
            <div className="vv-user-chip" title={`${meName||""} · ${roleLabel||""}`} style={{display:"flex",alignItems:"center",gap:9,background:"#fff",border:"1.5px solid rgba(23,18,16,.09)",borderRadius:12,padding:"6px 12px 6px 8px",boxShadow:"0 1px 4px rgba(23,18,16,.06)"}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:`linear-gradient(135deg,${C.red},#8C1009)`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:12}}>{(meName||"?").trim().charAt(0).toUpperCase()}</div>
              <div className="vv-hide-sm" style={{lineHeight:1.2}}>
                <div style={{fontSize:13,fontWeight:600}}>{shortName(meName)}</div>
                <div style={{fontSize:11,color:C.inkSoft}}>{roleLabel||(role==="admin"?"Admin":"Anëtar")}</div>
              </div>
            </div>
          </div>
        </header>
        <div className="vv-content">
          {refreshing?(
            <div style={{animation:"fadeUp .2s ease"}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14,marginBottom:20}}>
                {[1,2,3,4].map(i=><SkeletonCard key={i}/>)}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:20}}>
                <SkeletonCard rows={4} h1={14}/>
                <SkeletonCard rows={3} h1={14}/>
              </div>
            </div>
          ):children}
        </div>
      </div>
    </div>
  );
}


function MemberHome({me,events,announcements,polls,live=false}){
  const upcoming=events.filter(e=>!e.past&&e.rsvp.includes(me.id));
  // Real login: a personal code from the member's initials and number (demo: sample referral data).
  const myRef=live?{code:referralCode(me),referred:0,names:[]}:(seedReferrals.find(r=>r.name===me.name)||{code:referralCode(me),referred:0,names:[]});
  const hasVoted=polls&&polls.some(p=>p.voted.includes(me.id));
  const hasEvent=events.some(e=>e.rsvp.includes(me.id));
  const hasReferred=myRef.referred>0;
  const progressItems=[
    {label:"Profili i plotësuar",done:!!(me.phone&&me.email)},
    {label:"Kuota e paguar",done:me.pay==="paguar"},
    {label:"Regjistruar në event",done:hasEvent},
    {label:"Votuar në sondazh",done:hasVoted},
    {label:"Dhuruar donacion",done:false},
    {label:"Referuar një mik",done:hasReferred},
  ];
  const doneCount=progressItems.filter(p=>p.done).length;
  const waShare=`https://wa.me/?text=${encodeURIComponent(`Bashkoju Lëvizjes VETËVENDOSJE! Pika Zürich 🦅\nRegjistrohu me kodin tim: ${myRef.code}\n👉 vv-zuerich.ch`)}`;
  return(
    <div>
      <SectionTitle title={`Mirëmëngjesi, ${me.name.split(" ")[0]}!`} sub="Lëvizja VETËVENDOSJE! — Pika Zürich"/>
      {/* Sample election banner: demo only until elections are managed in the database. */}
      {!live&&<ElectionCountdown compact/>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard label="Statusi" value="Aktiv" color={C.green} icon={<CheckCircle2 size={28}/>}/>
        <StatCard label="Pagesa 2026" value={me.pay==="paguar"?"Paguar":"Papaguar"} color={me.pay==="paguar"?C.green:C.amber} icon={<CreditCard size={28}/>}/>
        <StatCard label="Eventet tim" value={upcoming.length} icon={<Calendar size={28}/>}/>
      </div>

      {/* Progress anëtari */}
      <div className="vv-card" style={{padding:"18px 20px",marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
          <div style={{fontWeight:700,fontSize:14}}>Progresi im si anëtar</div>
          <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:18,color:doneCount===progressItems.length?C.green:C.ink}}>{doneCount}/{progressItems.length}</div>
        </div>
        <div style={{height:6,borderRadius:3,background:"rgba(23,18,16,.08)",marginBottom:14,overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:3,background:doneCount===progressItems.length?C.green:C.red,width:`${(doneCount/progressItems.length)*100}%`,transition:"width .5s ease"}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 20px"}}>
          {progressItems.map((p,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:13}}>
              <div style={{width:18,height:18,borderRadius:"50%",flexShrink:0,background:p.done?"#E7F4ED":"#F3F2EF",border:`1.5px solid ${p.done?"#6EE7A0":"rgba(23,18,16,.15)"}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                {p.done?<CheckCircle2 size={10} color={C.green}/>:<div style={{width:5,height:5,borderRadius:"50%",background:"#C0BDB8"}}/>}
              </div>
              <span style={{color:p.done?C.ink:C.inkSoft}}>{p.label}</span>
            </div>
          ))}
        </div>
        {doneCount===progressItems.length&&<div style={{marginTop:14,background:"linear-gradient(135deg,#E7F4ED,#C8EBD7)",borderRadius:10,padding:"10px 14px",fontSize:13,fontWeight:700,color:C.green,display:"flex",alignItems:"center",gap:8}}><Star size={14}/>Anëtar plotësisht aktiv — faleminderit për kontributin!</div>}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:20}}>
        <div style={{display:"grid",gap:20}}>
          <Card>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Njoftimet e fundit</div>
            {announcements.slice(0,3).map(a=>(
              <div key={a.id} style={{padding:"12px 0",borderBottom:`1px solid ${C.line}`}}>
                {a.pinned&&<span className="vv-chip" style={{background:C.red,color:"#fff",fontSize:11,marginBottom:6}}>Ngjitur</span>}
                <div style={{fontWeight:600,fontSize:14}}>{a.title}</div>
                <div style={{fontSize:13,color:C.inkSoft,marginTop:3}}>{a.body.slice(0,80)}…</div>
                <div style={{fontSize:12,color:C.inkSoft,marginTop:4}}>{a.date}</div>
              </div>
            ))}
          </Card>
          {/* Referimi */}
          <Card>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14,display:"flex",alignItems:"center",gap:8}}><UserPlus size={16} color={C.red}/>Referimi im</div>
            <div style={{background:"#F8F7F3",borderRadius:12,padding:"14px 16px",display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
              <div style={{flex:1}}>
                <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".07em",color:C.inkSoft,marginBottom:4}}>Kodi im i referimit</div>
                <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:20,letterSpacing:".05em",color:C.ink}}>{myRef.code}</div>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:28,color:myRef.referred>0?C.green:C.inkSoft,lineHeight:1}}>{myRef.referred}</div>
                <div style={{fontSize:11,color:C.inkSoft}}>të referuar</div>
              </div>
            </div>
            {myRef.names.length>0&&<div style={{fontSize:12,color:C.inkSoft,marginBottom:12}}>Referuat: {myRef.names.join(", ")}</div>}
            <a href={waShare} target="_blank" rel="noreferrer" className="vv-btn" style={{display:"flex",justifyContent:"center",background:"#25D366",fontSize:13}}>
              <Globe size={14}/>Fto me WhatsApp
            </a>
          </Card>
        </div>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Eventet e ardhshme</div>
          {upcoming.length===0?<div style={{color:C.inkSoft,fontSize:13}}>Nuk jeni regjistruar në asnjë event.</div>:upcoming.slice(0,4).map(e=>(
            <div key={e.id} style={{padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{fontWeight:600,fontSize:13}}>{e.title}</div>
              <div style={{fontSize:12,color:C.inkSoft,marginTop:2}}>{e.date} · {e.time}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function MemberProfile({me,onSave}){
  const [editOpen,setEditOpen]=useState(false);
  const [toast,showToast]=useToast();
  return(
    <div>
      <SectionTitle title="Profili im"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 2fr",gap:20}}>
        <Card style={{textAlign:"center"}}>
          <div className="vv-emblem lg" style={{margin:"0 auto 14px"}}>{me.name[0]}</div>
          <div style={{fontWeight:700,fontSize:16}}>{me.name}</div>
          <div style={{color:C.inkSoft,fontSize:13,marginTop:4}}>{me.role}</div>
          <div style={{marginTop:12}}>{statusChip(me.status)}</div>
          <div style={{marginTop:8}}>{payChip(me.pay)}</div>
          <div style={{marginTop:16,fontSize:12,color:C.inkSoft}}>Anëtar që nga {me.joined}</div>
        </Card>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Të dhënat personale</div>
          <div style={{display:"grid",gap:16}}>
            <Field icon={<Mail size={15}/>} label="Email" value={me.email}/>
            <Field icon={<Phone size={15}/>} label="Telefon" value={me.phone}/>
            <Field icon={<MapPin size={15}/>} label="Kantoni" value={me.kanton}/>
            <Field icon={<Building2 size={15}/>} label="Profesioni" value={me.prof}/>
            <Field icon={<Cake size={15}/>} label="Datëlindja" value={me.dob}/>
          </div>
          {onSave
            ?<button className="vv-btn ghost" style={{marginTop:20,fontSize:13}} onClick={()=>setEditOpen(true)}><User size={14}/>Ndrysho të dhënat</button>
            :<button className="vv-btn ghost" style={{marginTop:20,fontSize:13}}><KeyRound size={14}/>Kërko ndryshim të dhënash</button>}
        </Card>
      </div>
      <MyMentorCard/>
      <div style={{marginTop:20}}><MemberDetailsCard memberId={me.id} title="Të dhënat e anëtarësimit"/></div>
      <Modal open={editOpen} onClose={()=>setEditOpen(false)} title="Ndrysho të dhënat e mia">
        {editOpen&&<ProfileEditForm me={me} onSave={onSave} onCancel={saved=>{setEditOpen(false);if(saved) showToast("Të dhënat u ruajtën!");}}/>}
      </Modal>
      <Toast msg={toast}/>
    </div>
  );
}

function PaymentModal({open,onClose,me,amount,onPaid,twint=null}){
  const [method,setMethod]=useState("twint");
  const [done,setDone]=useState(false);
  // Live mode: real TWINT details only (no demo IBAN / PostFinance screens).
  if(twint) return(
    <Modal open={open} onClose={onClose} title={`Paguaj kuotën ${new Date().getFullYear()}`} width={480}>
      <TwintLivePanel number={twint.number} amount={amount} reference={twint.reference} onPaid={()=>{onPaid();onClose();}}/>
    </Modal>
  );
  const ref=`${me.name} 2026`;
  const iban="CH56 0483 5088 1234 1000 0";
  const methods=[
    {key:"twint",label:"TWINT",color:"#FF6900"},
    {key:"postfinance",label:"PostFinance Pay",color:"#FDBB00"},
    {key:"iban",label:"Transfertë bankare",color:C.inkSoft},
  ];
  function confirm(){setDone(true);setTimeout(()=>{onPaid();onClose();setDone(false);},1800);}
  return(
    <Modal open={open} onClose={onClose} title="Paguaj kuotën 2026" width={480}>
      {done?(
        <div style={{textAlign:"center",padding:"32px 0"}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:"#E7F4ED",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><CheckCircle2 size={36} color={C.green}/></div>
          <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:22,marginBottom:8}}>Pagesa u konfirmua!</div>
          <div style={{color:C.inkSoft,fontSize:14}}>CHF {amount} — {ref}</div>
        </div>
      ):(
        <div style={{display:"grid",gap:16}}>
          <div style={{display:"flex",gap:8}}>
            {methods.map(m=>(
              <button key={m.key} onClick={()=>setMethod(m.key)}
                style={{flex:1,padding:"9px 6px",borderRadius:10,border:`2px solid ${method===m.key?m.color:"rgba(23,18,16,.10)"}`,background:method===m.key?m.color+"18":"#fff",fontWeight:700,fontSize:12,color:method===m.key?m.color:C.inkSoft,cursor:"pointer",transition:"all .15s",textAlign:"center"}}>
                {m.label}
              </button>
            ))}
          </div>

          {method==="twint"&&(
            <div style={{textAlign:"center"}}>
              <div style={{background:"#FF690018",borderRadius:16,padding:"28px 20px",marginBottom:12}}>
                <div style={{fontWeight:800,fontSize:18,color:"#FF6900",fontFamily:"'Archivo',sans-serif",marginBottom:16}}>TWINT</div>
                <div style={{background:"#fff",borderRadius:12,padding:16,display:"inline-block",boxShadow:"0 4px 20px rgba(0,0,0,.12)"}}>
                  <svg width="140" height="140" viewBox="0 0 7 7">
                    <rect width="7" height="7" fill="white"/>
                    {[[0,0],[1,0],[2,0],[4,0],[5,0],[6,0],[0,1],[2,1],[4,1],[6,1],[0,2],[1,2],[2,2],[4,2],[5,2],[6,2],
                      [0,3],[3,3],[6,3],[0,4],[1,4],[2,4],[4,4],[6,4],[0,5],[2,5],[3,5],[4,5],[6,5],[0,6],[1,6],[2,6],[4,6],[5,6],[6,6],[3,1],[3,2],[3,4],[3,5]]
                      .map(([x,y],i)=><rect key={i} x={x} y={y} width="1" height="1" fill="#111"/>)}
                  </svg>
                </div>
                <div style={{fontSize:13,color:"#FF6900",fontWeight:600,marginTop:14}}>Skano me aplikacionin TWINT</div>
                <div style={{fontSize:12,color:C.inkSoft,marginTop:4}}>CHF {amount} · {ref}</div>
              </div>
              <div style={{fontSize:12,color:C.inkSoft,marginBottom:12}}>Pas pagesës klikoni butonin më poshtë</div>
              <button className="vv-btn" style={{width:"100%",justifyContent:"center",background:"#FF6900",boxShadow:"0 4px 16px rgba(255,105,0,.30)"}} onClick={confirm}>
                <CheckCircle2 size={15}/>Konfirmo pagesën me TWINT
              </button>
            </div>
          )}

          {method==="postfinance"&&(
            <div style={{textAlign:"center"}}>
              <div style={{background:"#FDBB0018",borderRadius:16,padding:"28px 20px",marginBottom:12}}>
                <div style={{fontWeight:800,fontSize:28,color:"#C89800",fontFamily:"'Archivo',sans-serif",letterSpacing:"-1px"}}>Post<span style={{color:"#FDBB00"}}>Finance</span></div>
                <div style={{fontSize:13,color:C.inkSoft,marginTop:12,lineHeight:1.6}}>Pagesë nëpërmjet <b>PostFinance E-Finance</b><br/>ose <b>PostFinance App</b></div>
                <div style={{background:"#fff",borderRadius:10,padding:"14px",marginTop:16,textAlign:"left"}}>
                  <div style={{fontSize:11,color:C.inkSoft,fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",marginBottom:6}}>Detajet e pagesës</div>
                  {[["IBAN",iban],["Përfituesi","VETËVENDOSJE! Pika Zürich"],["Shuma",`CHF ${amount}`],["Referenca",ref]].map(([l,v])=>(
                    <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:13,padding:"5px 0",borderBottom:`1px solid ${C.line}`}}>
                      <span style={{color:C.inkSoft}}>{l}</span><span style={{fontWeight:600}}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button className="vv-btn" style={{width:"100%",justifyContent:"center",background:"#C89800",boxShadow:"0 4px 16px rgba(200,152,0,.25)"}} onClick={confirm}>
                <CheckCircle2 size={15}/>Konfirmo pagesën me PostFinance
              </button>
            </div>
          )}

          {method==="iban"&&(
            <div>
              <div style={{background:C.paper,borderRadius:14,padding:20,marginBottom:12}}>
                <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>Detajet e transfertës bankare</div>
                {[["Banka","PostFinance AG"],["IBAN",iban],["BIC/SWIFT","POFICHBEXXX"],["Përfituesi","VETËVENDOSJE! Zürich"],["Shuma",`CHF ${amount}`],["Referenca / Mesazhi",ref]].map(([l,v])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:`1px solid ${C.line}`}}>
                    <span style={{fontSize:12,color:C.inkSoft,fontWeight:600}}>{l}</span>
                    <span style={{fontSize:13,fontWeight:700,color:C.ink,fontFamily:l==="IBAN"||l==="BIC/SWIFT"?"monospace":"inherit"}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{fontSize:12,color:C.inkSoft,marginBottom:12,lineHeight:1.6}}>Pas transfertës (1–3 ditë pune), klikoni butonin për të njoftuar kryesinë.</div>
              <button className="vv-btn ghost" style={{width:"100%",justifyContent:"center"}} onClick={confirm}>
                <Send size={14}/>E kam bërë transfertën — njofto kryesinë
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

function MemberInvoices({me,live=null}){
  const [payOpen,setPayOpen]=useState(false);
  const [paid2026Local,setPaid2026]=useState(me.pay==="paguar");
  const paid2026=live?me.pay==="paguar":paid2026Local;
  // Live mode: a payment the member reported stays "në pritje" until an admin confirms it.
  const pendingLive=!!live&&me.pay!=="paguar"&&live.payments.some(p=>p.member_id===me.id&&p.year===new Date().getFullYear()&&p.status==="ne_pritje");
  const [toast,showToast]=useToast();
  const baseAmount=me.reduced?75:me.exempt?0:150;
  // settings.fee_override (e.g. CHF 1 while testing) replaces the normal fee in live mode.
  const feeOverride=live&&live.settings&&live.settings.fee_override!=null&&!me.exempt?Number(live.settings.fee_override):null;
  const amount=feeOverride!=null?feeOverride:baseAmount;
  const twint=live?{number:live.settings&&live.settings.twint_number,reference:payRef(me.id)}:null;
  const year=new Date().getFullYear();
  const invNo=y=>`F-${y}-${Number(me.id)<1000?String(me.id).padStart(3,"0"):me.id}`;
  // Real login: this year's invoice plus earlier years that have a confirmed payment (no invented history).
  const myConfirmed=live?live.payments.filter(p=>p.member_id===me.id&&p.status==="konfirmuar"):[];
  const invoices=live?[
    {id:invNo(year),date:`01.01.${year}`,desc:`Kuota vjetore ${year}`,
      amount:(myConfirmed.find(p=>p.year===year)||{}).amount??amount,status:me.pay==="liruar"||me.exempt?"liruar":paid2026?"paguar":"papaguar"},
    ...[...new Set(myConfirmed.map(p=>p.year).filter(y=>y<year))].sort((a,b)=>b-a).map(y=>(
      {id:invNo(y),date:`01.01.${y}`,desc:`Kuota vjetore ${y}`,amount:myConfirmed.filter(p=>p.year===y).reduce((s,p)=>s+Number(p.amount),0),status:"paguar"})),
  ]:[
    {id:invNo(2026),date:"01.01.2026",desc:"Kuota vjetore 2026",amount,status:paid2026?"paguar":"papaguar"},
    {id:invNo(2025),date:"01.01.2025",desc:"Kuota vjetore 2025",amount:150,status:"paguar"},
    {id:invNo(2024),date:"01.01.2024",desc:"Kuota vjetore 2024",amount:150,status:"paguar"},
  ];
  return(
    <div>
      <SectionTitle title="Faturat" sub="Historia e pagesave të anëtarësisë"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Kuota vjetore" value={`CHF ${amount}`} icon={<Banknote size={26}/>}/>
        <StatCard label="Pagesa 2026" value={paid2026?"Paguar":"Papaguar"} color={paid2026?C.green:C.amber}/>
        <StatCard label="Anëtar prej" value={me.joined} sub="Data e regjistrimit"/>
      </div>
      <Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>
            <th className="vv-th">Nr. Faturës</th><th className="vv-th vv-hide-sm">Data</th>
            <th className="vv-th">Përshkrimi</th><th className="vv-th">Shuma</th>
            <th className="vv-th">Statusi</th><th className="vv-th"></th>
          </tr></thead>
          <tbody>{invoices.map(inv=>(
            <tr className="vv-row" key={inv.id}>
              <td className="vv-td" style={{fontWeight:600,fontFamily:"monospace",fontSize:13}}>{inv.id}</td>
              <td className="vv-td vv-hide-sm" style={{color:C.inkSoft}}>{inv.date}</td>
              <td className="vv-td">{inv.desc}</td>
              <td className="vv-td" style={{fontWeight:700,whiteSpace:"nowrap"}}>CHF {inv.amount}</td>
              <td className="vv-td">{pendingLive&&inv.status==="papaguar"?<span className="vv-chip" style={{background:"#E0F2FE",color:"#0369A1"}}><Clock size={11}/>Në pritje</span>:payChip(inv.status)}</td>
              <td className="vv-td">
                {inv.status==="papaguar"&&!me.exempt&&!pendingLive&&(
                  <button className="vv-btn" style={{fontSize:12,padding:"6px 14px"}} onClick={()=>setPayOpen(true)}>
                    Paguaj
                  </button>
                )}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </Card>

      {live&&<ReceiptsCard payments={live.payments.filter(p=>p.member_id===me.id&&p.status==="konfirmuar")} onToast={showToast}/>}

      {pendingLive&&(
        <div style={{marginTop:16,background:"#E0F2FE",border:"1.5px solid #38BDF8",borderRadius:14,padding:"16px 20px",display:"flex",gap:12,alignItems:"center",color:"#0369A1"}}>
          <Clock size={20}/>
          <div style={{fontSize:14}}><b>Pagesa jote është në pritje.</b> Kryesia do ta konfirmojë sapo ta marrë.</div>
        </div>
      )}
      {!paid2026&&!me.exempt&&!pendingLive&&(
        <div style={{marginTop:16,background:"linear-gradient(135deg,#FFF7ED,#FEF3C7)",border:"1.5px solid #FCD34D",borderRadius:14,padding:"18px 20px",display:"flex",gap:14,alignItems:"center"}}>
          <div style={{width:44,height:44,borderRadius:10,background:"#FEF3C7",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <AlertCircle size={22} color="#92400E"/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontWeight:700,fontSize:14,color:"#92400E"}}>Kuota 2026 nuk është paguar</div>
            <div style={{fontSize:13,color:"#92400E",marginTop:3,opacity:.85}}>{live?"Paguaj me TWINT, me referencën tënde personale":"Paguaj online me TWINT, PostFinance ose transfertë bankare"}</div>
          </div>
          <button className="vv-btn" style={{background:"#92400E",boxShadow:"0 4px 14px rgba(146,64,14,.30)",whiteSpace:"nowrap"}} onClick={()=>setPayOpen(true)}>
            <CreditCard size={14}/>Paguaj tani
          </button>
        </div>
      )}

      <PaymentModal open={payOpen} onClose={()=>setPayOpen(false)} me={me} amount={amount} twint={twint}
        onPaid={async()=>{
          if(live){
            if(!me.id){showToast("Llogaria jote nuk është e lidhur me një anëtar.");return;}
            if(await live.report(me.id,amount,"twint")) showToast("✓ Faleminderit! Pagesa po verifikohet nga kryesia.");
            return;
          }
          setPaid2026(true);showToast("✓ Pagesa u regjistrua! Faleminderit!");
        }}/>
      <Toast msg={toast}/>
    </div>
  );
}

function MemberEvents({me,events,onRsvpChange}){
  const [toast,showToast]=useToast();
  function toggle(ev){
    const has=ev.rsvp.includes(me.id);
    onRsvpChange(ev.id,has?ev.rsvp.filter(x=>x!==me.id):[...ev.rsvp,me.id]);
    showToast(has?"U çregjistruat nga eventi.":"U regjistruat me sukses!");
  }
  return(
    <div>
      <SectionTitle title="Eventet" sub="Të gjitha ngjarjet e Pikës"/>
      <div style={{display:"grid",gap:14}}>
        {events.map(ev=>{
          const reg=ev.rsvp.includes(me.id);
          return(
            <Card key={ev.id}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>
                    <span className="vv-chip" style={{background:C.paper,color:C.inkSoft,fontSize:11}}>{ev.type}</span>
                    {ev.public&&<span className="vv-chip" style={{background:"#EEF2FF",color:"#4338CA",fontSize:11}}>Publik</span>}
                    {ev.past&&<span className="vv-chip" style={{background:C.paper,color:C.inkSoft,fontSize:11}}>I kaluar</span>}
                  </div>
                  <div style={{fontWeight:700,fontSize:16}}>{ev.title}</div>
                  <div style={{display:"flex",gap:16,marginTop:8,flexWrap:"wrap"}}>
                    <Field icon={<Calendar size={14}/>} label="Data" value={`${ev.date} · ${ev.time}`}/>
                    <Field icon={<MapPin size={14}/>} label="Vendi" value={ev.place}/>
                    <Field icon={<Users size={14}/>} label="Regjistruar" value={`${ev.rsvp.length} / ${ev.max}`}/>
                  </div>
                </div>
                {!ev.past&&(
                  <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"stretch"}}>
                    <button className={`vv-btn${reg?" ghost":""}`} onClick={()=>toggle(ev)}>
                      {reg?<><CalendarX size={15}/>Çregjistrohu</>:<><CalendarCheck size={15}/>Regjistrohu</>}
                    </button>
                    <AddToCalendar ev={ev}/>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      <Toast msg={toast}/>
    </div>
  );
}

function MemberNews({announcements,docs,news,live=false}){
  const [tab,setTab]=useState("njoftimet");
  // Real login: documents come from Storage, and the sample "Lajmet nga QQ" feed is hidden.
  const tabs=[["njoftimet","Njoftimet"],["dokumentet","Dokumentet"],...(live?[]:[["lajmet","Lajmet nga QQ"]])];
  return(
    <div>
      <SectionTitle title="Informacioni"/>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {tabs.map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{padding:"8px 16px",borderRadius:8,border:`1px solid ${C.line}`,background:tab===k?C.ink:"#fff",color:tab===k?"#fff":C.ink,fontWeight:600,fontSize:13}}>{l}</button>
        ))}
      </div>
      {tab==="njoftimet"&&<div style={{display:"grid",gap:12}}>{announcements.map(a=>(
        <Card key={a.id}>
          {a.pinned&&<span className="vv-chip" style={{background:C.red,color:"#fff",fontSize:11,display:"inline-flex",marginBottom:8}}>Ngjitur</span>}
          <div style={{fontWeight:700,fontSize:15}}>{a.title}</div>
          <div style={{color:C.inkSoft,fontSize:13,marginTop:6,lineHeight:1.5}}>{a.body}</div>
          <div style={{fontSize:12,color:C.inkSoft,marginTop:8}}>{a.date}</div>
        </Card>
      ))}</div>}
      {tab==="dokumentet"&&live&&<DocumentsPanel canManage={false}/>}
      {tab==="dokumentet"&&!live&&<Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Dokumenti</th><th className="vv-th">Tipi</th><th className="vv-th">Madhësia</th><th className="vv-th">Data</th><th className="vv-th"></th></tr></thead>
          <tbody>{docs.map(d=>(
            <tr className="vv-row" key={d.id}>
              <td className="vv-td" style={{fontWeight:600}}>{d.name}</td>
              <td className="vv-td"><span className="vv-chip" style={{background:C.paper}}>{d.type}</span></td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.size}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.date}</td>
              <td className="vv-td"><button className="vv-link"><Download size={13}/> Shkarko</button></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>}
      {tab==="lajmet"&&<div style={{display:"grid",gap:12}}>{news.map(n=>(
        <Card key={n.id} style={{display:"flex",gap:12,alignItems:"center"}}>
          <Newspaper size={20} color={C.red}/>
          <div><div style={{fontWeight:600,fontSize:14}}>{n.title}</div><div style={{fontSize:12,color:C.inkSoft,marginTop:3}}>{n.date}</div></div>
          <ChevronRight size={16} style={{marginLeft:"auto",color:C.inkSoft}}/>
        </Card>
      ))}</div>}
    </div>
  );
}

function MemberDonate({me,live=null}){
  const [localDonations,setLocalDonations]=useState(seedDonations);
  const donations=live?live.donations:localDonations, setDonations=live?live.setDonations:setLocalDonations;
  const [amount,setAmount]=useState("");
  const [msg,setMsg]=useState("");
  const [toast,showToast]=useToast();
  const [twintFor,setTwintFor]=useState(null);
  // Only confirmed donations count; a member's own TWINT donation waits for Financat.
  const confirmed=donations.filter(isConfirmedDonation);
  const myPending=live?donations.filter(d=>d.memberId===me.id&&d.status==="ne_pritje"):[];
  const total=confirmed.reduce((s,d)=>s+d.amount,0);
  const pct=Math.min(100,Math.round(total/DONATION_TARGET*100));
  function donate(e){
    e.preventDefault();
    const amt=parseFloat(amount);
    if(!amt||amt<5){showToast("Shuma minimale është CHF 5");return;}
    if(live&&!me.id){showToast("Llogaria jote nuk është e lidhur me një anëtar.");return;}
    if(live){setTwintFor(amt);return;}
    setDonations(prev=>[{id:Date.now(),from:me.name,amount:amt,date:"21.06.2026",msg},...prev]);
    setAmount("");setMsg("");
    showToast(`Faleminderit! CHF ${amt} u regjistrua.`);
  }
  function reportTwint(){
    const amt=twintFor;
    setDonations(prev=>[{id:Date.now(),from:me.name,amount:amt,date:todayCH(),msg,memberId:me.id,status:"ne_pritje"},...prev]);
    setTwintFor(null);setAmount("");setMsg("");
    showToast(`Faleminderit! Donacioni CHF ${amt} pret konfirmimin e Financave.`);
  }
  return(
    <div>
      <SectionTitle title="Dono" sub="Mbështetni veprimtarinë e Pikës"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:24}}>
        <Card>
          <div className="vv-eyebrow" style={{marginBottom:8}}>Progresi i fushatës</div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <span className="vv-stat display" style={{color:C.red}}>CHF {total}</span>
            <span style={{color:C.inkSoft,fontSize:14}}>nga CHF {DONATION_TARGET}</span>
          </div>
          <div style={{background:C.paper,borderRadius:999,height:12,overflow:"hidden"}}>
            <div style={{width:`${pct}%`,height:"100%",background:C.red,borderRadius:999,transition:"width .4s"}}/>
          </div>
          <div style={{fontSize:12,color:C.inkSoft,marginTop:6}}>{pct}% e arritur</div>
        </Card>
        <Card>
          <form onSubmit={donate} style={{display:"grid",gridTemplateColumns:"minmax(0,1fr)",gap:12}}>
            <div className="vv-eyebrow" style={{marginBottom:4}}>Bëj një dhuratë</div>
            <div style={{display:"flex",gap:8}}>{[10,20,50,100].map(v=>(
              <button key={v} type="button" onClick={()=>setAmount(String(v))} className={`vv-btn${amount==v?"":" ghost"}`} style={{flex:1,justifyContent:"center",fontSize:13,padding:"7px 0"}}>{v}</button>
            ))}</div>
            <input className="vv-input" type="number" min="5" step="5" placeholder="Shuma (CHF)" value={amount} onChange={e=>setAmount(e.target.value)}/>
            <input className="vv-input" placeholder="Mesazh (opsional)" value={msg} onChange={e=>setMsg(e.target.value)}/>
            <button className="vv-btn" type="submit" style={{justifyContent:"center"}}><Heart size={15}/>Dono tani</button>
          </form>
        </Card>
      </div>
      <Card p={0} style={{overflow:"hidden"}}>
        <div style={{padding:"14px 16px",borderBottom:`1px solid ${C.line}`,fontWeight:700,fontSize:14}}>Donatorët e fundit</div>
        {myPending.length>0&&<div style={{padding:"10px 16px",background:"#E0F2FE",color:"#0369A1",fontSize:13,display:"flex",gap:8,alignItems:"center"}}>
          <Clock size={14}/>Donacioni yt {myPending.map(d=>`CHF ${d.amount}`).join(", ")} pret konfirmimin e Financave.
        </div>}
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Donatori</th><th className="vv-th">Shuma</th><th className="vv-th vv-hide-sm">Data</th><th className="vv-th vv-hide-sm">Mesazhi</th></tr></thead>
          <tbody>{confirmed.map(d=>(
            <tr className="vv-row" key={d.id}>
              <td className="vv-td" style={{fontWeight:600}}>{d.from}</td>
              <td className="vv-td" style={{whiteSpace:"nowrap"}}><b>CHF {d.amount}</b></td>
              <td className="vv-td vv-hide-sm" style={{color:C.inkSoft}}>{d.date}</td>
              <td className="vv-td vv-hide-sm" style={{color:C.inkSoft,fontSize:13}}>{d.msg||"—"}</td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
      {live&&<Modal open={twintFor!=null} onClose={()=>setTwintFor(null)} title={`Dono CHF ${twintFor||""}`} width={480}>
        <TwintLivePanel number={live.settings&&live.settings.twint_number} amount={twintFor} reference={`VV-D-${me.id}`} onPaid={reportTwint}/>
      </Modal>}
      <Toast msg={toast}/>
    </div>
  );
}

function MemberPolls({me,polls,setPolls}){
  const [toast,showToast]=useToast();
  function vote(pid,choice){
    setPolls(prev=>prev.map(p=>{
      if(p.id!==pid)return p;
      if(p.voted.includes(me.id))return p;
      return{...p,[choice]:p[choice]+1,voted:[...p.voted,me.id]};
    }));
    showToast("Vota juaj u regjistrua!");
  }
  return(
    <div>
      <SectionTitle title="Sondazhet" sub="Votoni për vendimet e Pikës"/>
      <div style={{display:"grid",gap:16}}>
        {sortPolls(polls).map(p=>{
          const voted=p.voted.includes(me.id);
          const total=p.yes+p.no+p.abstain||1;
          const isLive=p.status==="aktiv";
          return(
            <Card key={p.id}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"}}>
                <span className="vv-chip" style={{background:isLive?"#E7F4ED":"#F3F2EF",color:isLive?C.green:C.inkSoft}}>{isLive?"Aktiv":"Mbyllur"}</span>
                {isLive&&(
                  <span style={{display:"inline-flex",alignItems:"center",gap:5,background:"#FEE2E2",padding:"3px 8px",borderRadius:999}}>
                    <span className="vv-live-dot"/>
                    <span style={{fontSize:11,fontWeight:700,color:C.redStat,letterSpacing:".06em"}}>LIVE</span>
                  </span>
                )}
                <span style={{fontSize:12,color:C.inkSoft,marginLeft:"auto"}}>Afati: {p.deadline}</span>
              </div>
              <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>{p.question}</div>
              {(voted||!isLive)?(
                <div style={{display:"grid",gap:10}}>
                  {[["Po",p.yes,"#E7F4ED",C.green],["Jo",p.no,"#FEE2E2",C.redStat],["Abstinoj",p.abstain,"#F3F2EF",C.inkSoft]].map(([l,v,bg,cl])=>(
                    <div key={l}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                        <span style={{fontSize:13,fontWeight:600}}>{l}</span>
                        <span style={{fontSize:13,color:C.inkSoft,fontVariantNumeric:"tabular-nums"}}>{v} <span style={{opacity:.65}}>({Math.round(v/total*100)}%)</span></span>
                      </div>
                      <div style={{background:C.paper,borderRadius:999,height:9,overflow:"hidden"}}>
                        <div className="vv-bar-fill" style={{width:`${v/total*100}%`,height:"100%",background:cl,borderRadius:999}}/>
                      </div>
                    </div>
                  ))}
                  <div style={{fontSize:12,color:C.inkSoft,marginTop:2,display:"flex",alignItems:"center",gap:6}}>
                    {voted&&<><CheckCircle2 size={12} style={{color:C.green}}/><span>Keni votuar ·</span></>}
                    <span style={{fontVariantNumeric:"tabular-nums"}}>{total} vota gjithsej</span>
                    {isLive&&<span className="vv-live-dot" style={{marginLeft:4}}/>}
                  </div>
                </div>
              ):(
                <div style={{display:"flex",gap:8}}>
                  <button className="vv-btn" style={{flex:1,justifyContent:"center",background:C.green}} onClick={()=>vote(p.id,"yes")}><ThumbsUp size={14}/>Po</button>
                  <button className="vv-btn" style={{flex:1,justifyContent:"center",background:C.redStat}} onClick={()=>vote(p.id,"no")}><ThumbsDown size={14}/>Jo</button>
                  <button className="vv-btn ghost" style={{flex:1,justifyContent:"center"}} onClick={()=>vote(p.id,"abstain")}>Abstinoj</button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
      <Toast msg={toast}/>
    </div>
  );
}

function printMemberCard(me){
  const year=new Date().getFullYear();
  const id=`ZH-${String(me.id).padStart(3,"0")}`;
  const html=`<!DOCTYPE html><html><head><meta charset="utf-8">
<title>Kartela — ${escH(me.name)}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',sans-serif;background:#f0efec;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;gap:20px;padding:32px}
h1{font-family:'Archivo',sans-serif;font-size:15px;color:#5A524E;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin-bottom:4px}
p{font-size:13px;color:#9A938F;margin-bottom:24px}
.cards{display:flex;gap:20px;flex-wrap:wrap;justify-content:center}
.card{width:340px;height:215px;border-radius:18px;padding:24px;position:relative;overflow:hidden;color:#fff;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.front{background:linear-gradient(135deg,#E2231A 0%,#8B0F0A 100%);box-shadow:0 12px 40px rgba(226,35,26,.35)}
.front::before{content:"";position:absolute;right:-20px;top:-20px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,.07)}
.front::after{content:"";position:absolute;right:10px;bottom:-50px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.05)}
.back{background:linear-gradient(135deg,#1C1410,#0E0B08);box-shadow:0 12px 40px rgba(0,0,0,.35)}
.logo{font-family:'Archivo',sans-serif;font-weight:900;font-size:16px;letter-spacing:-.5px;position:relative}
.sub{font-size:10px;opacity:.65;text-align:right;line-height:1.4;position:relative}
.row{display:flex;justify-content:space-between;align-items:flex-start}
.name-label{font-size:11px;opacity:.65;margin-bottom:4px;margin-top:26px;letter-spacing:.04em}
.name{font-family:'Archivo',sans-serif;font-size:22px;font-weight:800;letter-spacing:-.5px;position:relative}
.role{font-size:12px;opacity:.78;margin-top:5px;position:relative}
.footer{display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;position:relative;padding-top:16px}
.valid-label{font-size:9px;opacity:.55;letter-spacing:.05em}
.valid-val{font-size:13px;font-weight:700;margin-top:2px}
.id-box{background:rgba(255,255,255,.14);border-radius:7px;padding:5px 11px;text-align:center}
.id-label{font-size:9px;opacity:.6;letter-spacing:.05em}
.id-val{font-size:13px;font-weight:700;margin-top:2px}
.mag{background:rgba(255,255,255,.07);height:36px;margin:-24px -24px 18px;display:flex;align-items:center;padding-left:18px}
.stripe{width:180px;height:7px;background:rgba(0,0,0,.55);border-radius:3px}
.info-row{display:flex;gap:0;margin-bottom:16px}
.info-item{flex:1}
.info-lbl{font-size:9px;opacity:.45;letter-spacing:.05em;margin-bottom:3px}
.info-val{font-size:13px;font-weight:700}
.qr-box{background:rgba(255,255,255,.08);border-radius:10px;padding:12px;text-align:center}
.qr-grid{display:grid;grid-template-columns:repeat(7,10px);grid-template-rows:repeat(7,10px);gap:1px;width:fit-content;margin:0 auto 6px}
.qr-cell{width:10px;height:10px;border-radius:1px}
.qr-dark{background:rgba(255,255,255,.7)}
.qr-light{background:transparent}
.qr-lbl{font-size:9px;opacity:.4;letter-spacing:.05em}
.url{font-size:9px;opacity:.35;text-align:center;margin-top:10px;letter-spacing:.03em}
.btn{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#E2231A,#B5170F);color:#fff;border:none;border-radius:10px;padding:10px 20px;font-family:'Inter',sans-serif;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px rgba(226,35,26,.35);margin-top:8px}
@media print{body{background:white;padding:16px}h1,p,.btn{display:none}.cards{gap:16px}}
</style></head><body>
<h1>Kartela e Anëtarësisë — VETËVENDOSJE!</h1>
<p>Klikoni "Printo / Ruaj si PDF" për ta shkarkuar</p>
<div class="cards">
  <div class="card front">
    <div class="row"><div class="logo">VETËVENDOSJE!</div><div class="sub">Pika Zürich<br>Zvicër</div></div>
    <div style="position:relative">
      <div class="name-label">ANËTAR</div>
      <div class="name">${escH(me.name)}</div>
      <div class="role">${escH(me.role)}</div>
    </div>
    <div class="footer">
      <div><div class="valid-label">VLEFSHMËRIA</div><div class="valid-val">31.12.${year}</div></div>
      <div class="id-box"><div class="id-label">ID</div><div class="id-val">${id}</div></div>
    </div>
  </div>
  <div class="card back">
    <div class="mag"><div class="stripe"></div></div>
    <div class="info-row">
      <div class="info-item"><div class="info-lbl">KANTONI</div><div class="info-val">${escH(me.kanton)}</div></div>
      <div class="info-item"><div class="info-lbl">ANËTAR QË NGA</div><div class="info-val">${escH(me.joined)}</div></div>
    </div>
    <div class="qr-box">
      <div class="qr-grid">${[1,1,1,1,1,1,1,0,1,0,0,0,1,0,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,1,0,1,1,0,1,0,0,0,1,0,1,1,1,1,1,1,1].map(v=>`<div class="qr-cell ${v?"qr-dark":"qr-light"}"></div>`).join("")}</div>
      <div class="qr-lbl">KOD QR PËR VERIFIKIM · ${id}</div>
    </div>
    <div class="url">lëvizjavetëvendosje.org</div>
  </div>
</div>
<button class="btn" onclick="window.print()">🖨 Printo / Ruaj si PDF</button>
</body></html>`;
  const w=window.open("","_blank","width=820,height=620");
  w.document.write(html);
  w.document.close();
}

function MemberCard({me}){
  const [flipped,setFlipped]=useState(false);
  const [toast,showToast]=useToast();
  const year=new Date().getFullYear();
  const cardStyle={
    width:"100%",maxWidth:420,borderRadius:20,padding:"28px 28px 24px",
    fontFamily:"'Archivo',sans-serif",position:"relative",overflow:"hidden",cursor:"pointer",
    userSelect:"none",
  };
  return(
    <div>
      <SectionTitle title="Karta digjitale" sub="Kartela juaj e anëtarësisë VETËVENDOSJE!"/>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:24}}>
        <div onClick={()=>setFlipped(f=>!f)} title="Klik për të kthyer kartën">
          {!flipped?(
            <div style={{...cardStyle,background:"linear-gradient(135deg,#E2231A 0%,#8B0F0A 100%)",color:"#fff",minHeight:220,boxShadow:"0 16px 48px rgba(226,35,26,.30)"}}>
              <div style={{position:"absolute",right:-30,top:-30,width:160,height:160,borderRadius:"50%",background:"rgba(255,255,255,0.07)"}}/>
              <div style={{position:"absolute",right:20,bottom:-40,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}/>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",position:"relative"}}>
                <div style={{fontWeight:900,fontSize:18,letterSpacing:"-0.5px"}}>VETËVENDOSJE!</div>
                <div style={{fontSize:11,opacity:.7,textAlign:"right"}}>Pika Zürich<br/>Zvicër</div>
              </div>
              <div style={{marginTop:28,position:"relative"}}>
                <div style={{fontSize:13,opacity:.7,marginBottom:4,fontFamily:"'Inter',sans-serif"}}>ANËTAR</div>
                <div style={{fontSize:24,fontWeight:800,letterSpacing:"-0.5px"}}>{me.name}</div>
                <div style={{fontSize:13,opacity:.8,marginTop:6,fontFamily:"'Inter',sans-serif"}}>{me.role}</div>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginTop:24,position:"relative"}}>
                <div>
                  <div style={{fontSize:10,opacity:.6,fontFamily:"'Inter',sans-serif"}}>VLEFSHMËRIA</div>
                  <div style={{fontSize:14,fontWeight:700}}>31.12.{year}</div>
                </div>
                <div style={{background:"rgba(255,255,255,0.15)",borderRadius:8,padding:"6px 12px"}}>
                  <div style={{fontSize:10,opacity:.7,fontFamily:"'Inter',sans-serif"}}>ID</div>
                  <div style={{fontSize:14,fontWeight:700}}>ZH-{String(me.id).padStart(3,"0")}</div>
                </div>
              </div>
            </div>
          ):(
            <div style={{...cardStyle,background:C.ink,color:"#fff",minHeight:220,boxShadow:"0 16px 48px rgba(0,0,0,.28)"}}>
              <div style={{background:"rgba(255,255,255,0.06)",height:44,margin:"-28px -28px 20px",display:"flex",alignItems:"center",paddingLeft:20}}>
                <div style={{width:200,height:8,background:"rgba(0,0,0,0.6)",borderRadius:4}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:11,opacity:.5,fontFamily:"'Inter',sans-serif",marginBottom:4}}>KANTONI</div>
                  <div style={{fontSize:14,fontWeight:700}}>{me.kanton}</div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:11,opacity:.5,fontFamily:"'Inter',sans-serif",marginBottom:4}}>ANËTAR QË NGA</div>
                  <div style={{fontSize:14,fontWeight:700}}>{me.joined}</div>
                </div>
              </div>
              <div style={{background:"rgba(255,255,255,0.08)",borderRadius:12,padding:"12px",textAlign:"center"}}>
                <div style={{display:"inline-block",borderRadius:8,overflow:"hidden",border:"3px solid rgba(255,255,255,.15)"}}>
                  <MemberQR id={me.id} size={100} bg="#171210" fg="rgba(255,255,255,0.88)"/>
                </div>
                <div style={{fontSize:10,opacity:.45,marginTop:8,fontFamily:"'Inter',sans-serif",letterSpacing:".06em"}}>ZH-{String(me.id).padStart(3,"0")} · KODI QR</div>
              </div>
              <div style={{fontSize:11,opacity:.4,textAlign:"center",marginTop:12,fontFamily:"'Inter',sans-serif"}}>lëvizjavetëvendosje.org</div>
            </div>
          )}
        </div>
        <div style={{textAlign:"center",color:C.inkSoft,fontSize:13}}>Klikoni kartën për të parë anën tjetër</div>
        <div style={{display:"flex",gap:10}}>
          <button className="vv-btn" style={{fontSize:13}} onClick={()=>printMemberCard(me)}><Download size={14}/>Shkarko / Printo PDF</button>
          <WaBtn text={`Kartela ime e anëtarësisë VETËVENDOSJE! Pika Zürich\n👤 ${me.name}\n🆔 ZH-${String(me.id).padStart(3,"0")}\n📍 ${me.kanton}`} label="Ndaj WhatsApp" style={{fontSize:13,padding:"9px 16px",borderRadius:10}}/>
        </div>
        <Card style={{maxWidth:420,width:"100%"}}>
          <div style={{fontWeight:700,fontSize:14,marginBottom:12}}>Detajet e anëtarësisë</div>
          <div style={{display:"grid",gap:10}}>
            <Field icon={<BadgeCheck size={15}/>} label="Statusi" value="Aktiv"/>
            <Field icon={<CreditCard size={15}/>} label="Pagesa 2026" value={me.pay==="paguar"?"CHF 150 — Paguar":"Papaguar"}/>
            <Field icon={<MapPin size={15}/>} label="Kantoni" value={me.kanton}/>
            <Field icon={<Calendar size={15}/>} label="Vlefshmëria" value={`01.01.${year} – 31.12.${year}`}/>
          </div>
        </Card>
      </div>
    </div>
  );
}


// Real, scannable QR code with the member code (e.g. "ZH-005") plus a 2-module quiet zone.
function memberQRMatrix(memberId){
  const {modules}=QRCode.create(memberCode(memberId),{errorCorrectionLevel:"M"});
  const n=modules.size,Q=2;
  return Array.from({length:n+2*Q},(_,r)=>Array.from({length:n+2*Q},(_,c)=>{
    const rr=r-Q,cc=c-Q;
    return rr>=0&&cc>=0&&rr<n&&cc<n&&modules.get(rr,cc)?1:0;
  }));
}
function memberCode(memberId){return `ZH-${String(memberId).padStart(3,"0")}`;}
function MemberQR({id,size=128,bg="#fff",fg="#171210"}){
  const m=useMemo(()=>memberQRMatrix(id),[id]);
  const N=m.length,cell=size/N;
  return(
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill={bg} rx={4}/>
      {m.flatMap((row,r)=>row.map((v,c)=>v
        ?<rect key={`${r}-${c}`} x={c*cell+.3} y={r*cell+.3} width={cell-.6} height={cell-.6} fill={fg} rx={cell*.12}/>
        :null).filter(Boolean))}
    </svg>
  );
}

function useCountdown(target){
  const calc=()=>{
    const diff=Math.max(0,target-Date.now());
    return{days:Math.floor(diff/864e5),hours:Math.floor(diff/36e5)%24,minutes:Math.floor(diff/6e4)%60,seconds:Math.floor(diff/1e3)%60,done:diff<=0};
  };
  const [v,setV]=useState(calc);
  useEffect(()=>{const id=setInterval(()=>setV(calc()),1000);return()=>clearInterval(id);},[]);
  return v;
}

function ElectionCountdown({compact=false}){
  const {days,hours,minutes,seconds,done}=useCountdown(ELECTION_DATE);
  const start=new Date("2026-01-01").getTime();
  const end=ELECTION_DATE.getTime();
  const pct=Math.min(100,Math.round((Date.now()-start)/(end-start)*100));
  if(done) return(
    <div className="vv-card-accent" style={{padding:20,marginBottom:20,textAlign:"center"}}>
      <div style={{fontSize:22,fontWeight:800,fontFamily:"'Archivo',sans-serif"}}>🗳️ Zgjedhjet kanë filluar!</div>
    </div>
  );
  const units=compact
    ?[["Ditë",days],["Orë",hours],["Min",minutes],["Sek",seconds]]
    :[["Ditë",days],["Orë",hours],["Minuta",minutes],["Sekonda",seconds]];
  return(
    <div className="vv-card-accent" style={{padding:compact?16:24,marginBottom:20,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:-20,top:-30,fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:160,lineHeight:1,color:"rgba(255,255,255,.06)",pointerEvents:"none",userSelect:"none"}}>4.10</div>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:compact?10:14}}>
        <span style={{fontSize:compact?11:12,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",opacity:.75}}>🗳 Zgjedhjet parlamentare · Kosovë</span>
      </div>
      {!compact&&<div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:20,marginBottom:14,letterSpacing:"-0.5px"}}>4 Tetor 2026 — Voto nga Zvicra!</div>}
      <div style={{display:"grid",gridTemplateColumns:`repeat(4,1fr)`,gap:compact?8:12,marginBottom:compact?10:16}}>
        {units.map(([l,v])=>(
          <div key={l} style={{textAlign:"center",background:"rgba(255,255,255,.15)",borderRadius:compact?10:14,padding:compact?"10px 4px":"16px 8px",backdropFilter:"blur(4px)"}}>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:compact?26:38,lineHeight:1,letterSpacing:"-1px"}}>{String(v).padStart(2,"0")}</div>
            <div style={{fontSize:10,opacity:.72,marginTop:4,textTransform:"uppercase",letterSpacing:".08em"}}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{marginBottom:compact?0:12}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,opacity:.72,marginBottom:5}}>
          <span>Jan 2026</span><span style={{fontWeight:600}}>{pct}% e rrugës</span><span>4 Tet 2026</span>
        </div>
        <div style={{background:"rgba(255,255,255,.18)",borderRadius:999,height:5,overflow:"hidden"}}>
          <div style={{width:`${pct}%`,height:"100%",background:"rgba(255,255,255,.85)",borderRadius:999,transition:"width 1s"}}/>
        </div>
      </div>
      {!compact&&(
        <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}>
          <WaBtn text={MOBILIZATION_TEMPLATE} label="Mobilizo anëtarët" style={{flex:1,justifyContent:"center",minWidth:160}}/>
          <a href="https://evz.rks-gov.net" target="_blank" rel="noopener noreferrer"
            style={{flex:1,minWidth:140,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,background:"rgba(255,255,255,.18)",color:"#fff",borderRadius:10,padding:"9px 16px",fontWeight:600,fontSize:14,textDecoration:"none",border:"1.5px solid rgba(255,255,255,.35)"}}>
            <Globe size={14}/>Regjistrohu të votosh
          </a>
        </div>
      )}
    </div>
  );
}

function generateReport(members,events,payments=null){
  // Real login: monthly totals of confirmed payments this year; demo: sample months.
  const FM=payments?monthsFromPayments(payments):FINANCE_MONTHS;
  const now=new Date();
  const dateStr=now.toLocaleDateString("sq-AL",{day:"2-digit",month:"long",year:"numeric"});
  const paid=members.filter(m=>m.pay==="paguar");
  const unpaid=members.filter(m=>m.pay==="papaguar"&&!m.exempt);
  const exempt=members.filter(m=>m.exempt);
  const active=members.filter(m=>m.status==="aktiv");
  const collected=payments?FM.reduce((x,m)=>x+m.collected,0):paid.length*KUOTA;
  const finTotal=FM.reduce((s,m)=>s+m.collected,0);
  const upcoming=events.filter(e=>!e.past);
  const memberRows=members.map(m=>`
    <tr>
      <td>${escH(m.name)}</td><td>${escH(m.role)}</td><td>${escH(m.kanton)}</td>
      <td>${m.status==="aktiv"?"✓ Aktiv":"Joaktiv"}</td>
      <td style="color:${m.exempt?"#4338CA":m.pay==="paguar"?"#1E8A4C":"#B97A10"};font-weight:600">
        ${m.exempt?"Liruar":m.pay==="paguar"?"Paguar ✓":"Papaguar"}
      </td>
      <td>${escH(m.joined)}</td>
    </tr>`).join("");
  const eventRows=upcoming.map(e=>`
    <tr><td>${escH(e.title)}</td><td>${escH(e.date)} · ${escH(e.time)}</td><td>${escH(e.place)}</td><td>${e.rsvp.length}/${escH(e.max)}</td></tr>`).join("");
  const finRows=FM.map(m=>`
    <tr><td>${escH(m.m)} 2026</td><td>CHF ${escH(m.collected)}</td>
    <td><div style="background:#eee;border-radius:4px;height:8px"><div style="background:#1E8A4C;height:8px;border-radius:4px;width:${Math.round(m.collected/Math.max(...FM.map(x=>x.collected),1)*100)}%"></div></div></td></tr>`).join("");
  const html=`<!DOCTYPE html><html lang="sq"><head><meta charset="utf-8">
<title>Raport Mujor — VV Pika Zürich</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',sans-serif;background:#f3f2ef;color:#171210;padding:32px;font-size:14px}
.header{background:linear-gradient(135deg,#E2231A,#8C1009);color:#fff;border-radius:18px;padding:32px 36px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:flex-start;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.logo{font-family:'Archivo',sans-serif;font-weight:900;font-size:28px;letter-spacing:-1px}
.subtitle{opacity:.8;font-size:14px;margin-top:4px}
.meta{text-align:right;opacity:.85;font-size:13px;line-height:1.6}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:24px}
.stat{background:#fff;border-radius:14px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,.06)}
.stat-val{font-family:'Archivo',sans-serif;font-weight:800;font-size:28px;margin:4px 0}
.stat-lbl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#6E6460}
.stat-sub{font-size:12px;color:#9A938F;margin-top:2px}
.section{background:#fff;border-radius:14px;padding:24px;margin-bottom:20px;box-shadow:0 1px 4px rgba(0,0,0,.06)}
.section h2{font-family:'Archivo',sans-serif;font-weight:800;font-size:17px;margin-bottom:16px;color:#171210}
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#6E6460;font-weight:700;padding:8px 12px;border-bottom:1px solid #e8e6e2;background:#fafaf7}
td{padding:10px 12px;border-bottom:1px solid #f0ede8;font-size:13px}
tr:last-child td{border-bottom:none}
.print-btn{position:fixed;bottom:24px;right:24px;background:linear-gradient(135deg,#E2231A,#C01C14);color:#fff;border:none;border-radius:12px;padding:12px 22px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 4px 18px rgba(226,35,26,.35);font-family:'Inter',sans-serif}
.footer{text-align:center;color:#9A938F;font-size:12px;margin-top:24px}
@media print{.print-btn{display:none}body{padding:16px}@page{margin:1.5cm}}
</style></head><body>
<div class="header">
  <div><div class="logo">VETËVENDOSJE!</div><div class="subtitle">Lëvizja — Pika Zürich, Zvicër</div></div>
  <div class="meta"><b>Raport Mujor</b><br>${dateStr}<br>Gjeneruar nga sistemi</div>
</div>
<div class="stats">
  <div class="stat"><div class="stat-lbl">Anëtarë gjithsej</div><div class="stat-val" style="color:#E2231A">${members.length}</div><div class="stat-sub">${active.length} aktivë</div></div>
  <div class="stat"><div class="stat-lbl">Kanë paguar</div><div class="stat-val" style="color:#1E8A4C">${paid.length}</div><div class="stat-sub">${unpaid.length} papaguar</div></div>
  <div class="stat"><div class="stat-lbl">Arkëtuar 2026</div><div class="stat-val" style="color:#1E8A4C">CHF ${collected}</div><div class="stat-sub">Target CHF ${FINANCE_TARGET_YEAR}</div></div>
  <div class="stat"><div class="stat-lbl">Evente aktive</div><div class="stat-val">${upcoming.length}</div><div class="stat-sub">Në planifikim</div></div>
</div>
<div class="section"><h2>Lista e anëtarëve</h2>
<table><thead><tr><th>Emri</th><th>Roli</th><th>Kantoni</th><th>Statusi</th><th>Pagesa</th><th>Anëtar që nga</th></tr></thead>
<tbody>${memberRows}</tbody></table></div>
<div class="section"><h2>Eventet e ardhshme (${upcoming.length})</h2>
<table><thead><tr><th>Titulli</th><th>Data</th><th>Vendi</th><th>Regjistruar</th></tr></thead>
<tbody>${eventRows||"<tr><td colspan='4' style='color:#9A938F;padding:20px;text-align:center'>Nuk ka evente të planifikuara</td></tr>"}</tbody></table></div>
<div class="section"><h2>Arkëtimet mujore 2026</h2>
<table><thead><tr><th>Muaji</th><th>Arkëtuar</th><th>Progresi</th></tr></thead>
<tbody>${finRows}</tbody></table>
<div style="margin-top:14px;font-size:13px;color:#5A524E">Gjithsej arkëtuar YTD: <b>CHF ${finTotal}</b> nga target <b>CHF ${FINANCE_TARGET_YEAR}</b> (${Math.round(finTotal/FINANCE_TARGET_YEAR*100)}%)</div>
</div>
<div class="footer">Raport i gjeneruar automatikisht nga Platforma Digjitale e Pikës Zürich · VETËVENDOSJE! · ${dateStr}</div>
<button class="print-btn" onclick="window.print()">🖨 Printo / Ruaj si PDF</button>
</body></html>`;
  const w=window.open("","_blank","width=960,height=820");
  w.document.write(html);
  w.document.close();
}

function AdminHome({members,events,live=false,quota=null,fullAdmin=true,payments=null}){
  const paid=members.filter(m=>m.pay==="paguar").length;
  const unpaid=members.filter(m=>m.pay==="papaguar").length;
  const active=members.filter(m=>m.status==="aktiv").length;
  const upcoming=events.filter(e=>!e.past);
  return(
    <div>
      <SectionTitle title="Paneli kryesor" sub={`Pika Zürich · ${todayCH()}`} action={
        <button className="vv-btn ghost" onClick={()=>generateReport(members.filter(m=>m.id<9000),events,live?payments:null)}>
          <FileDown size={15}/>Gjenero Raport PDF
        </button>
      }/>
      {!live&&<ElectionCountdown/>}
      <BirthdaysWidget members={members}/>
      {live&&<LiveDbStats fullAdmin={fullAdmin}/>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Anëtarë total" value={members.length} color={C.red} icon={<Users size={28}/>} delay={0}/>
        <StatCard label="Anëtarë aktivë" value={active} color={C.green} icon={<CheckCircle2 size={28}/>} delay={80}/>
        <StatCard label="Kuota paguar" value={paid} color={C.green} icon={<CreditCard size={28}/>} sub={`${unpaid} papaguar`} delay={160}/>
        <StatCard label="Eventet e ardhshme" value={upcoming.length} icon={<Calendar size={28}/>} delay={240}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:live&&!fullAdmin?"1fr":"2fr 1fr",gap:20}}>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>Progresi i kuotave {new Date().getFullYear()}</div>
          <div style={{fontSize:13,color:C.inkSoft,marginBottom:14}}>CHF {quota?quota.collected:paid*KUOTA} nga CHF {quota?quota.target:members.filter(m=>!m.exempt).length*KUOTA} target</div>
          <div style={{background:C.paper,borderRadius:999,height:14,overflow:"hidden",marginBottom:8}}>
            <div style={{width:`${paid/members.filter(m=>!m.exempt).length*100}%`,height:"100%",background:C.green,borderRadius:999}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}>
            <span style={{color:C.green,fontWeight:600}}>{paid} paguan</span>
            <span style={{color:C.amber,fontWeight:600}}>{unpaid} papaguar</span>
            <span style={{color:C.inkSoft}}>{members.filter(m=>m.exempt).length} liruar</span>
          </div>
        </Card>
        {(!live||fullAdmin)&&<Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Log aktiviteti</div>
          {live?<AuditFeed limit={6} compact/>:seedLog.map(l=>(
            <div key={l.id} style={{padding:"9px 0",borderBottom:`1px solid ${C.line}`,fontSize:13}}>
              <div style={{fontWeight:600,color:C.ink}}>{l.who}</div>
              <div style={{color:C.inkSoft,marginTop:2}}>{l.action}</div>
              <div style={{fontSize:11,color:C.inkSoft,marginTop:2}}>{l.date}</div>
            </div>
          ))}
        </Card>}
      </div>
    </div>
  );
}

function AdminMembers({members,setMembers,events=[],polls=[],live=false}){
  const [sendInviteOnAdd,setSendInviteOnAdd]=useState(true);
  const [search,setSearch]=useState("");
  const [filterPay,setFilterPay]=useState("");
  const [filterStatus,setFilterStatus]=useState("");
  const [sel,setSel]=useState(null);
  const [addOpen,setAddOpen]=useState(false);
  const [newM,setNewM]=useState({name:"",email:"",phone:"",kanton:"Zürich",prof:"",role:"Anëtar",dob:""});
  const [toast,showToast]=useToast();
  const filtered=useMemo(()=>members.filter(m=>{
    if(search&&!m.name.toLowerCase().includes(search.toLowerCase())&&!m.email.toLowerCase().includes(search.toLowerCase()))return false;
    if(filterPay&&m.pay!==filterPay)return false;
    if(filterStatus&&m.status!==filterStatus)return false;
    return true;
  }),[members,search,filterPay,filterStatus]);
  function togglePay(id){
    const m=members.find(x=>x.id===id);
    const prev=m?.pay;
    setMembers(p=>p.map(x=>x.id===id?{...x,pay:x.pay==="paguar"?"papaguar":"paguar"}:x));
    showToast(`Pagesa e ${m?.name} u ndryshua!`,()=>setMembers(p=>p.map(x=>x.id===id?{...x,pay:prev}:x)));
  }
  function addMember(e){
    e.preventDefault();
    if(!newM.name||!newM.email){showToast("Plotëso emrin dhe emailin");return;}
    if(members.some(m=>(m.email||"").toLowerCase()===newM.email.trim().toLowerCase())){showToast("Ky email ekziston tashmë.");return;}
    const nm={...newM,email:newM.email.trim(),id:Date.now(),status:"aktiv",pay:"papaguar",joined:new Date().toLocaleDateString("de-CH")};
    setMembers(prev=>[...prev,nm]);
    setAddOpen(false);
    setNewM({name:"",email:"",phone:"",kanton:"Zürich",prof:"",role:"Anëtar",dob:""});
    if(live&&sendInviteOnAdd){
      showToast(`${nm.name} u shtua! Po dërgohet ftesa…`);
      // Give the insert a moment so the member row exists before the invite links to it.
      setTimeout(()=>sendInvite(nm.email,nm.name).then(r=>showToast(r.text)),800);
      return;
    }
    showToast(`${nm.name} u shtua!`);
  }
  return(
    <div>
      <SectionTitle title="Anëtarët" sub={`${members.length} anëtarë gjithsej`} action={
        <div style={{display:"flex",gap:8}}>
          <button className="vv-btn ghost" onClick={()=>exportCSV(members.map(m=>({
            "Emri":m.name,"Email":m.email,"Telefon":m.phone||"","Roli":m.role,
            "Kantoni":m.kanton,"Statusi":m.status,"Pagesa":m.pay,
            "Profesioni":m.prof||"","Anëtar që nga":m.joined,
          })),"anetaret-vv-zuerich.csv")}>
            <Download size={14}/>CSV
          </button>
          <button className="vv-btn" onClick={()=>setAddOpen(true)}><Plus size={15}/>Shto anëtar</button>
        </div>
      }/>
      <Card style={{marginBottom:16,display:"flex",gap:10,flexWrap:"wrap"}}>
        <div style={{position:"relative",flex:1,minWidth:200}}>
          <Search size={14} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:C.inkSoft}}/>
          <input className="vv-input" style={{paddingLeft:32}} placeholder="Kërko anëtar…" value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
        <select className="vv-input" style={{width:150}} value={filterPay} onChange={e=>setFilterPay(e.target.value)}>
          <option value="">Të gjitha pagesat</option><option value="paguar">Paguar</option><option value="papaguar">Papaguar</option><option value="liruar">Liruar</option>
        </select>
        <select className="vv-input" style={{width:150}} value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}>
          <option value="">Të gjitha statuset</option><option value="aktiv">Aktiv</option><option value="joaktiv">Joaktiv</option>
        </select>
      </Card>
      <Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>
            <th className="vv-th">Emri</th><th className="vv-th">Roli</th><th className="vv-th">Kantoni</th>
            <th className="vv-th">Statusi</th><th className="vv-th">Pagesa</th><th className="vv-th">Veprimi</th>
          </tr></thead>
          <tbody>{filtered.map(m=>(
            <tr className="vv-row" key={m.id} style={{cursor:"pointer"}} onClick={()=>setSel(m)}>
              <td className="vv-td"><div style={{fontWeight:600}}>{m.name}</div><div style={{fontSize:12,color:C.inkSoft}}>{m.email}</div></td>
              <td className="vv-td" style={{color:C.inkSoft,fontSize:13}}>{m.role}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{m.kanton}</td>
              <td className="vv-td">{statusChip(m.status)}</td>
              <td className="vv-td">{payChip(m.pay)}</td>
              <td className="vv-td" onClick={e=>e.stopPropagation()}>
                {!m.exempt&&<button className="vv-link" onClick={()=>togglePay(m.id)}>{m.pay==="paguar"?"Shëno papaguar":"Shëno paguar"}</button>}
              </td>
            </tr>
          ))}
          {filtered.length===0&&<tr><td colSpan={6} className="vv-td" style={{textAlign:"center",color:C.inkSoft,padding:32}}>Nuk u gjet asnjë anëtar.</td></tr>}
          </tbody>
        </table>
      </Card>
      <Modal open={!!sel} onClose={()=>setSel(null)} title="Detajet e anëtarit">
        {sel&&<div style={{display:"grid",gap:14}}>
          <div style={{textAlign:"center",paddingBottom:16,borderBottom:`1px solid ${C.line}`}}>
            <div className="vv-emblem lg" style={{margin:"0 auto 10px"}}>{sel.name[0]}</div>
            <div style={{fontWeight:700,fontSize:18}}>{sel.name}</div>
            <div style={{color:C.inkSoft,fontSize:14}}>{sel.role}</div>
            <div style={{display:"flex",gap:8,justifyContent:"center",marginTop:10}}>{statusChip(sel.status)}{payChip(sel.pay)}</div>
          </div>
          <Field icon={<Mail size={15}/>} label="Email" value={sel.email}/>
          <Field icon={<Phone size={15}/>} label="Telefon" value={sel.phone}/>
          <Field icon={<MapPin size={15}/>} label="Kantoni" value={sel.kanton}/>
          <Field icon={<Building2 size={15}/>} label="Profesioni" value={sel.prof}/>
          <Field icon={<Calendar size={15}/>} label="Anëtar që nga" value={sel.joined}/>
          <MemberDetailsCard memberId={sel.id}/>
          <div style={{paddingTop:12,borderTop:`1px solid ${C.line}`,marginTop:4}}>
            <div style={{fontSize:11,fontWeight:700,color:C.inkSoft,textTransform:"uppercase",letterSpacing:".07em",marginBottom:8}}>Statistika</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              {[["Evente",events.filter(e=>e.rsvp?.includes(sel.id)).length,Calendar],["Sondazhe",polls.filter(p=>p.voted?.includes(sel.id)).length,ClipboardList],["Rol",sel.role==="Anëtar"||sel.role==="Anëtare"?"Anëtar":"Kryesi",ShieldCheck]].map(([l,v,Icon])=>(
                <div key={l} style={{background:C.paper,borderRadius:10,padding:"10px 8px",textAlign:"center"}}>
                  <Icon size={16} color={C.inkSoft} style={{marginBottom:4}}/>
                  <div style={{fontWeight:800,fontSize:18,fontFamily:"'Archivo'"}}>{v}</div>
                  <div style={{fontSize:10,color:C.inkSoft,fontWeight:600}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>}
      </Modal>
      <Modal open={addOpen} onClose={()=>setAddOpen(false)} title="Shto anëtar të ri">
        <form onSubmit={addMember} style={{display:"grid",gap:12}}>
          {[["Emri dhe mbiemri *","name"],["Email *","email"],["Telefon","phone"],["Profesioni","prof"],["Datëlindja","dob"]].map(([lbl,k])=>(
            <div key={k}><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>{lbl}</label>
            <input className="vv-input" placeholder={lbl.replace(" *","")} value={newM[k]} onChange={e=>setNewM(f=>({...f,[k]:e.target.value}))}/></div>
          ))}
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Kantoni</label>
          <select className="vv-input" value={newM.kanton} onChange={e=>setNewM(f=>({...f,kanton:e.target.value}))}>
            {["Zürich","Aargau","Thurgau","St. Gallen","Schaffhausen","Bern"].map(k=><option key={k}>{k}</option>)}
          </select></div>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Roli</label>
          <select className="vv-input" value={newM.role} onChange={e=>setNewM(f=>({...f,role:e.target.value}))}>
            {["Anëtar","Anëtare","Simpatizant","Vullnetar","Kryetar","Nënkryetar","Sekretar"].map(r=><option key={r}>{r}</option>)}
          </select></div>
          {live&&(
            <label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,fontWeight:600,cursor:"pointer"}}>
              <input type="checkbox" checked={sendInviteOnAdd} onChange={e=>setSendInviteOnAdd(e.target.checked)}/>
              Dërgo ftesë me email (anëtari vendos fjalëkalimin vetë)
            </label>
          )}
          <button type="submit" className="vv-btn" style={{justifyContent:"center",marginTop:4}}><UserPlus size={15}/>Shto anëtarin</button>
        </form>
      </Modal>
      <Toast msg={toast}/>
    </div>
  );
}

function AdminPayments({members,setMembers,live=null,fee=KUOTA}){
  const [toast,showToast]=useToast();
  const year=new Date().getFullYear();
  async function confirmPayment(p){
    if(!(await live.setStatus(p.id,"konfirmuar"))) return;
    setMembers(prev=>prev.map(m=>m.id===p.member_id?{...m,pay:"paguar"}:m));
    showToast("Pagesa u konfirmua!");
  }
  async function rejectPayment(p){
    if(await live.setStatus(p.id,"refuzuar")) showToast("Pagesa u refuzua.");
  }
  const paid=members.filter(m=>m.pay==="paguar");
  const unpaid=members.filter(m=>m.pay==="papaguar"&&!m.exempt);
  const exempt=members.filter(m=>m.exempt);
  // Real login: "collected" is the sum of confirmed payments this year, not paid members × fee.
  const confirmedThisYear=live?live.payments.filter(p=>p.status==="konfirmuar"&&p.year===year):[];
  const paidAmount=id=>live?confirmedThisYear.filter(p=>p.member_id===id).reduce((s,p)=>s+p.amount,0):KUOTA;
  const total=live?confirmedThisYear.reduce((s,p)=>s+p.amount,0):paid.length*KUOTA;
  async function togglePay(id){
    const m=members.find(x=>x.id===id);
    const toPaid=m.pay!=="paguar";
    if(live){
      // Server-side: records a cash payment (or cancels this year's), then updates the member.
      if(!toPaid&&!window.confirm(`Anulo pagesën e ${m.name} për ${year}?`)) return;
      const {error}=await supabase.rpc("admin_set_paid",{p_member:id,p_paid:toPaid,p_amount:fee,p_method:"kesh"});
      if(error){dbError(error,"Pagesa nuk u ndryshua.");return;}
      await live.reload();
      showToast(toPaid?`${m.name}: pagesa me kesh CHF ${fee} u regjistrua.`:`Pagesa e ${m.name} u anulua.`);
      return;
    }
    setMembers(prev=>prev.map(x=>x.id===id?{...x,pay:toPaid?"paguar":"papaguar"}:x));showToast("Pagesa u ndryshua!");
  }
  return(
    <div>
      <SectionTitle title="Pagesat" sub={`Menaxhimi i kuotave të anëtarësisë ${year}`} action={
        <button className="vv-btn ghost" onClick={()=>exportCSV(members.map(m=>({
          "Emri":m.name,"Email":m.email,"Kantoni":m.kanton,
          "Statusi pagesës":m.exempt?"Liruar":m.pay==="paguar"?"Paguar":"Papaguar",
          "Shuma CHF":m.exempt?0:m.pay==="paguar"?paidAmount(m.id):0,
          "Anëtar që nga":m.joined,
        })),"pagesat-2026-vv-zuerich.csv")}>
          <Download size={14}/>Eksporto CSV
        </button>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Të arkëtuara" value={`CHF ${total}`} color={C.green} icon={<Banknote size={26}/>}/>
        <StatCard label="Kanë paguar" value={paid.length} color={C.green} icon={<CheckCircle2 size={26}/>}/>
        <StatCard label="Nuk kanë paguar" value={unpaid.length} color={C.amber} icon={<Clock size={26}/>}/>
        <StatCard label="Të liruar" value={exempt.length} icon={<ShieldCheck size={26}/>}/>
      </div>
      {live&&<PendingPayments members={members} payments={live.payments} onConfirm={confirmPayment} onReject={rejectPayment}/>}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        {unpaid.length>0&&<Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14,color:C.amber}}>Kanë kuotë të papaguar ({unpaid.length})</div>
          {unpaid.map(m=>(
            <div key={m.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
              <div><div style={{fontWeight:600,fontSize:14}}>{m.name}</div><div style={{fontSize:12,color:C.inkSoft}}>{m.email}</div></div>
              <button className="vv-btn" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>togglePay(m.id)}><CheckCircle2 size={13}/>Shëno paguar</button>
            </div>
          ))}
        </Card>}
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14,color:C.green}}>Kanë paguar ({paid.length})</div>
          {paid.map(m=>(
            <div key={m.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
              <div><div style={{fontWeight:600,fontSize:14}}>{m.name}</div><div style={{fontSize:12,color:C.inkSoft}}>CHF {paidAmount(m.id)}</div></div>
              <button className="vv-link" onClick={()=>togglePay(m.id)}>Anullo</button>
            </div>
          ))}
        </Card>
      </div>
      <Toast msg={toast}/>
    </div>
  );
}


function AdminEvents({events,setEvents,members}){
  const [addOpen,setAddOpen]=useState(false);
  const [selEv,setSelEv]=useState(null);
  const [toast,showToast]=useToast();
  const [form,setForm]=useState({title:"",date:"",time:"18:00",place:"",type:"Mbledhje",public:false,max:60});
  function setF(k,v){setForm(f=>({...f,[k]:v}));}
  function addEvent(e){
    e.preventDefault();
    if(!form.title||!form.date){showToast("Plotëso titullin dhe datën");return;}
    setEvents(prev=>[...prev,{...form,id:Date.now(),rsvp:[],past:false}]);
    setAddOpen(false);
    setForm({title:"",date:"",time:"18:00",place:"",type:"Mbledhje",public:false,max:60});
    showToast("Eventi u krijua!");
  }
  return(
    <div>
      <SectionTitle title="Eventet" sub={`${events.length} evente gjithsej`} action={
        <button className="vv-btn" onClick={()=>setAddOpen(true)}><Plus size={15}/>Krijo event</button>
      }/>
      <div style={{display:"grid",gap:14}}>
        {events.map(ev=>(
          <Card key={ev.id} style={{cursor:"pointer"}} onClick={()=>setSelEv(ev)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{display:"flex",gap:8,marginBottom:8}}>
                  <span className="vv-chip" style={{background:C.paper,color:C.inkSoft,fontSize:11}}>{ev.type}</span>
                  {ev.public&&<span className="vv-chip" style={{background:"#EEF2FF",color:"#4338CA",fontSize:11}}>Publik</span>}
                  {ev.past&&<span className="vv-chip" style={{background:C.paper,color:C.inkSoft,fontSize:11}}>I kaluar</span>}
                </div>
                <div style={{fontWeight:700,fontSize:16}}>{ev.title}</div>
                <div style={{display:"flex",gap:20,marginTop:8,flexWrap:"wrap"}}>
                  <Field icon={<Calendar size={14}/>} label="Data" value={`${ev.date} · ${ev.time}`}/>
                  <Field icon={<MapPin size={14}/>} label="Vendi" value={ev.place}/>
                  <Field icon={<Users size={14}/>} label="Regjistruar" value={`${ev.rsvp.length} / ${ev.max}`}/>
                </div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}} onClick={e=>e.stopPropagation()}>
                <button className="vv-btn ghost" style={{padding:"7px 10px",fontSize:12,borderRadius:8}} onClick={()=>shareEventCard(ev)} title="Gjenero kartë sociale">
                  <ImageIcon size={14}/>
                </button>
                <WaBtn
                  text={`📅 ${ev.title}\n🕐 ${ev.date} · ${ev.time}\n📍 ${ev.place}\n\nRegjistrohu: kontakto kryesinë e Pikës Zürich`}
                  label=""
                  style={{padding:"7px 10px",fontSize:13,borderRadius:8}}
                />
                <ChevronRight size={18} color={C.inkSoft}/>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={addOpen} onClose={()=>setAddOpen(false)} title="Krijo event të ri">
        <form onSubmit={addEvent} style={{display:"grid",gap:12}}>
          {[["Titulli *","title"],["Data *","date"],["Ora","time"],["Vendi","place"]].map(([lbl,k])=>(
            <div key={k}><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>{lbl}</label>
            <input className="vv-input" placeholder={lbl.replace(" *","")} value={form[k]} onChange={e=>setF(k,e.target.value)}/></div>
          ))}
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Tipi</label>
          <select className="vv-input" value={form.type} onChange={e=>setF("type",e.target.value)}>
            {["Mbledhje","Manifestim","Aktivitet","Trajnim","Tjetër"].map(t=><option key={t}>{t}</option>)}
          </select></div>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Kapaciteti maksimal</label>
          <input className="vv-input" type="number" min="1" value={form.max} onChange={e=>setF("max",+e.target.value)}/></div>
          <label style={{display:"flex",gap:10,alignItems:"center",fontSize:14,cursor:"pointer"}}>
            <input type="checkbox" checked={form.public} onChange={e=>setF("public",e.target.checked)}/>
            Event publik (i dukshëm për të gjithë)
          </label>
          <button type="submit" className="vv-btn" style={{justifyContent:"center",marginTop:4}}><Plus size={15}/>Krijo eventin</button>
        </form>
      </Modal>
      {selEv&&<Modal open={!!selEv} onClose={()=>setSelEv(null)} title={selEv.title} width={600}>
        <div style={{display:"grid",gap:14}}>
          <div style={{display:"flex",gap:8}}>
            <span className="vv-chip" style={{background:C.paper,color:C.inkSoft}}>{selEv.type}</span>
            {selEv.public&&<span className="vv-chip" style={{background:"#EEF2FF",color:"#4338CA"}}>Publik</span>}
          </div>
          <Field icon={<Calendar size={15}/>} label="Data dhe ora" value={`${selEv.date} · ${selEv.time}`}/>
          <Field icon={<MapPin size={15}/>} label="Vendi" value={selEv.place}/>
          <div>
            <div style={{fontSize:12,fontWeight:700,color:C.inkSoft,textTransform:"uppercase",letterSpacing:".06em",marginBottom:10}}>Të regjistruar ({selEv.rsvp.length}/{selEv.max})</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {selEv.rsvp.map(rid=>{const m=members.find(x=>x.id===rid);return m?<span key={rid} className="vv-chip" style={{background:C.paper}}>{m.name}</span>:null;})}
              {selEv.rsvp.length===0&&<span style={{color:C.inkSoft,fontSize:13}}>Asnjë i regjistruar.</span>}
            </div>
          </div>
        </div>
      </Modal>}
      <Toast msg={toast}/>
    </div>
  );
}

function AdminComms({members,announcements,setAnnouncements,live=false,canDocs=false}){
  const [tab,setTab]=useState("njoftimet");
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({title:"",body:"",pinned:false});
  const [emailDraft,setEmailDraft]=useState({subject:"",body:""});
  const [sent,setSent]=useState(false);
  const [toast,showToast]=useToast();
  function addAnnouncement(e){
    e.preventDefault();
    if(!form.title||!form.body){showToast("Plotëso titullin dhe tekstin");return;}
    const today=new Date().toLocaleDateString("de-CH");
    setAnnouncements(prev=>[{...form,id:Date.now(),date:today},...prev]);
    setOpen(false);setForm({title:"",body:"",pinned:false});
    showToast("Njoftimi u publikua!");
  }
  async function sendEmail(e){
    e.preventDefault();
    if(!emailDraft.subject||!emailDraft.body){showToast("Plotëso subjektin dhe mesazhin");return;}
    // Real login: really send it (Edge Function group-email, all active members, BCC).
    if(live){
      const {data,error}=await supabase.functions.invoke("group-email",{body:{grupi:"all",subject:emailDraft.subject,message:emailDraft.body}});
      if(error){showToast("Email-i nuk u dërgua. Provo përsëri.");return;}
      setSent(true);showToast(`Email-i u dërgua te ${data.sent} anëtarë ✓`);setEmailDraft({subject:"",body:""});setTimeout(()=>setSent(false),4000);return;
    }
    setSent(true);showToast(`Email u dërgua tek ${members.filter(m=>m.status==="aktiv").length} anëtarë!`);
    setTimeout(()=>setSent(false),4000);
  }
  return(
    <div>
      <SectionTitle title="Komunikimi"/>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {[["njoftimet","Njoftimet"],["email","Email anëtarëve"],["dokumentet","Dokumentet"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{padding:"8px 16px",borderRadius:8,border:`1px solid ${C.line}`,background:tab===k?C.ink:"#fff",color:tab===k?"#fff":C.ink,fontWeight:600,fontSize:13}}>{l}</button>
        ))}
      </div>
      {tab==="njoftimet"&&<div>
        <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
          <button className="vv-btn" onClick={()=>setOpen(true)}><Plus size={15}/>Publiko njoftim</button>
        </div>
        <div style={{display:"grid",gap:12}}>
          {announcements.map(a=>(
            <Card key={a.id} style={{display:"flex",gap:14,alignItems:"flex-start"}}>
              <div style={{flex:1}}>
                {a.pinned&&<span className="vv-chip" style={{background:C.red,color:"#fff",fontSize:11,display:"inline-flex",marginBottom:6}}>Ngjitur</span>}
                <div style={{fontWeight:700,fontSize:15}}>{a.title}</div>
                <div style={{color:C.inkSoft,fontSize:13,marginTop:4,lineHeight:1.5}}>{a.body}</div>
                <div style={{fontSize:12,color:C.inkSoft,marginTop:6}}>{a.date}</div>
              </div>
              <WaBtn text={`🔔 ${a.title}\n\n${a.body}\n\n— Lëvizja VETËVENDOSJE! Pika Zürich`} label="Ndaj" style={{fontSize:12,padding:"6px 12px",borderRadius:8,whiteSpace:"nowrap"}}/>
            </Card>
          ))}
        </div>
        <Modal open={open} onClose={()=>setOpen(false)} title="Publiko njoftim">
          <form onSubmit={addAnnouncement} style={{display:"grid",gap:12}}>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Titulli *</label>
            <input className="vv-input" placeholder="Titulli i njoftimit" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Teksti *</label>
            <textarea className="vv-input" rows={4} placeholder="Teksti i njoftimit…" value={form.body} onChange={e=>setForm(f=>({...f,body:e.target.value}))} style={{resize:"vertical"}}/></div>
            <label style={{display:"flex",gap:10,alignItems:"center",fontSize:14,cursor:"pointer"}}>
              <input type="checkbox" checked={form.pinned} onChange={e=>setForm(f=>({...f,pinned:e.target.checked}))}/>
              Ngjit njoftimin (shfaq në krye)
            </label>
            <button type="submit" className="vv-btn" style={{justifyContent:"center"}}><Megaphone size={15}/>Publiko</button>
          </form>
        </Modal>
      </div>}
      {tab==="email"&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Dërgoni email tek anëtarët</div>
          <form onSubmit={sendEmail} style={{display:"grid",gap:12}}>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Destinatarët</label>
            <select className="vv-input"><option>Të gjithë anëtarët aktivë ({members.filter(m=>m.status==="aktiv").length})</option><option>Vetëm anëtarët me kuotë të papaguar</option><option>Vetëm kryesia</option></select></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Subjekti</label>
            <input className="vv-input" placeholder="Subjekti i emailit" value={emailDraft.subject} onChange={e=>setEmailDraft(d=>({...d,subject:e.target.value}))}/></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Mesazhi</label>
            <textarea className="vv-input" rows={6} placeholder="Teksti i emailit…" value={emailDraft.body} onChange={e=>setEmailDraft(d=>({...d,body:e.target.value}))} style={{resize:"vertical"}}/></div>
            <button type="submit" className="vv-btn" style={{justifyContent:"center"}} disabled={sent}>
              <Send size={15}/>{sent?"U dërgua!":"Dërgo emailin"}
            </button>
          </form>
        </Card>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <Card>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Pamja paraprake</div>
            <div style={{background:C.paper,borderRadius:10,padding:16}}>
              <div style={{fontWeight:600,fontSize:14,marginBottom:6}}>{emailDraft.subject||"(pa subjekt)"}</div>
              <div style={{fontSize:13,color:C.inkSoft,lineHeight:1.6,whiteSpace:"pre-wrap"}}>{emailDraft.body||"(pa tekst)"}</div>
              <div style={{marginTop:16,paddingTop:12,borderTop:`1px solid ${C.line}`,fontSize:12,color:C.inkSoft}}>
                — Lëvizja VETËVENDOSJE! Pika Zürich
              </div>
            </div>
          </Card>
          <Card style={{border:"1.5px solid #25D36630",background:"#F0FFF5"}}>
            <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{width:40,height:40,borderRadius:10,background:"#25D366",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><WaIcon/></div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:14,color:"#166534"}}>Dërgoje edhe si mesazh WhatsApp</div>
                <div style={{fontSize:13,color:"#166534",opacity:.8,marginTop:3,marginBottom:12}}>Hap WhatsApp dhe ngjit mesazhin te grupi i Pikës</div>
                <WaBtn
                  text={emailDraft.body?`${emailDraft.subject}\n\n${emailDraft.body}\n\n— VETËVENDOSJE! Pika Zürich`:"Plotëso mesazhin fillimisht…"}
                  label="Hap në WhatsApp"
                />
              </div>
            </div>
          </Card>
        </div>
      </div>}
      {tab==="dokumentet"&&live&&<DocumentsPanel canManage={canDocs}/>}
      {tab==="dokumentet"&&!live&&<Card p={0} style={{overflow:"hidden"}}>
        <div style={{padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${C.line}`}}>
          <div style={{fontWeight:700}}>Dokumentet e Pikës</div>
          <button className="vv-btn" style={{fontSize:13,padding:"7px 14px"}}><Plus size={14}/>Ngarko</button>
        </div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Emri</th><th className="vv-th">Tipi</th><th className="vv-th">Madhësia</th><th className="vv-th">Data</th><th className="vv-th"></th></tr></thead>
          <tbody>{seedDocs.map(d=>(
            <tr className="vv-row" key={d.id}>
              <td className="vv-td" style={{fontWeight:600}}><FileText size={14} style={{marginRight:8,color:C.inkSoft}}/>{d.name}</td>
              <td className="vv-td"><span className="vv-chip" style={{background:C.paper}}>{d.type}</span></td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.size}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.date}</td>
              <td className="vv-td"><button className="vv-link"><Download size={13}/> Shkarko</button></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>}
      <Toast msg={toast}/>
    </div>
  );
}

function AdminSettings({members,live=false}){
  const [org,setOrg]=useState({name:"Lëvizja VETËVENDOSJE!",pike:"Pika Zürich",city:"Zürich",canton:"Zürich",email:"zuerich@vetevendosje.org",phone:"+41 79 111 22 33",kuota:KUOTA});
  const [toast,showToast]=useToast();
  function save(e){e.preventDefault();showToast("Cilësimet u ruajtën!");}
  const [exporting,setExporting]=useState(null);
  async function runExport(type){
    if(!live){
      if(type==="members-csv") exportCSV(members.map(m=>({Emri:m.name,Email:m.email,Kantoni:m.kanton,Statusi:m.status,Pagesa:m.pay})),"anetaret-vv-zuerich.csv");
      else showToast("Ky eksport kërkon hyrje me email.");
      return;
    }
    setExporting(type);
    const ok=await downloadFromFunction("admin-export",{type});
    setExporting(null);
    showToast(ok?"✓ Skedari u shkarkua.":"Eksporti dështoi. Provo përsëri.");
  }
  return(
    <div>
      <SectionTitle title="Cilësimet"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Të dhënat e organizatës</div>
          <form onSubmit={save} style={{display:"grid",gap:12}}>
            {[["Emri i lëvizjes","name"],["Emri i pikës","pike"],["Qyteti","city"],["Kantoni","canton"],["Email kontakti","email"],["Telefon","phone"]].map(([lbl,k])=>(
              <div key={k}><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>{lbl}</label>
              <input className="vv-input" value={org[k]} onChange={e=>setOrg(o=>({...o,[k]:e.target.value}))}/></div>
            ))}
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Kuota vjetore (CHF)</label>
            <input className="vv-input" type="number" value={org.kuota} onChange={e=>setOrg(o=>({...o,kuota:+e.target.value}))}/></div>
            <button type="submit" className="vv-btn" style={{justifyContent:"center",marginTop:4}}>Ruaj cilësimet</button>
          </form>
        </Card>
        <div style={{display:"grid",gap:16,alignContent:"start"}}>
          <Card>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Statistikat e sistemit</div>
            <div style={{display:"grid",gap:10}}>
              <Field icon={<Users size={15}/>} label="Total anëtarë" value={members.length}/>
              <Field icon={<CheckCircle2 size={15}/>} label="Anëtarë aktivë" value={members.filter(m=>m.status==="aktiv").length}/>
              <Field icon={<CreditCard size={15}/>} label="Kanë paguar" value={members.filter(m=>m.pay==="paguar").length}/>
              <Field icon={<Activity size={15}/>} label="Versioni" value="v1.4.0 — Demo"/>
            </div>
          </Card>
          <Card>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Eksporto të dhënat</div>
            <div style={{display:"grid",gap:8}}>
              <button className="vv-btn ghost" style={{justifyContent:"center"}} disabled={!!exporting} onClick={()=>runExport("members-csv")}><Download size={14}/>{exporting==="members-csv"?"Duke përgatitur…":"Lista e anëtarëve (CSV)"}</button>
              <button className="vv-btn ghost" style={{justifyContent:"center"}} disabled={!!exporting} onClick={()=>runExport("payments-pdf")}><FileDown size={14}/>{exporting==="payments-pdf"?"Duke përgatitur…":"Raporti i pagesave (PDF)"}</button>
              <button className="vv-btn ghost" style={{justifyContent:"center"}} disabled={!!exporting} onClick={()=>runExport("backup-json")}><HardDriveDownload size={14}/>{exporting==="backup-json"?"Duke përgatitur…":"Backup i plotë (JSON)"}</button>
            </div>
            {!live&&<div style={{fontSize:12,color:C.inkSoft,marginTop:10}}>Eksportet funksionojnë pas hyrjes me email (të dhëna live).</div>}
          </Card>
          {live&&<CronJobsCard onToast={showToast}/>}
        </div>
      </div>
      <Toast msg={toast}/>
    </div>
  );
}


function AdminElections({members}){
  const [voteStatuses,setVoteStatuses]=useState(INITIAL_VOTE_STATUSES);
  const [tab,setTab]=useState("mobilizimi");
  const [emailOpen,setEmailOpen]=useState(false);
  const [emailText,setEmailText]=useState(MOBILIZATION_TEMPLATE);
  const [toast,showToast]=useToast();
  const [countdown,setCountdown]=useState({d:0,h:0,m:0,s:0});
  useEffect(()=>{
    const tick=()=>{
      const diff=ELECTION_DATE-new Date();
      if(diff<=0){setCountdown({d:0,h:0,m:0,s:0});return;}
      const d=Math.floor(diff/86400000),rem=diff%86400000;
      const h=Math.floor(rem/3600000),rem2=rem%3600000;
      const m=Math.floor(rem2/60000),s=Math.floor((rem2%60000)/1000);
      setCountdown({d,h,m,s});
    };
    tick();const id=setInterval(tick,1000);return()=>clearInterval(id);
  },[]);
  function changeStatus(id,st){setVoteStatuses(prev=>({...prev,[id]:st}));showToast("Statusi u ndryshua!");}
  const counts=Object.fromEntries(Object.entries(VOTE_STATUS_CONFIG).map(([k])=>[k,Object.values(voteStatuses).filter(v=>v===k).length]));
  return(
    <div>
      <SectionTitle title="Zgjedhjet" sub="Zgjedhjet parlamentare të Kosovës — 4 tetor 2026"/>
      <div style={{background:"linear-gradient(135deg,#E2231A,#8B0F0A)",borderRadius:16,padding:"24px 28px",color:"#fff",marginBottom:24}}>
        <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:28}}>
          {countdown.d}d {countdown.h}h {countdown.m}m {countdown.s}s
        </div>
        <div style={{opacity:.8,marginTop:4}}>deri në hapjen e qendrave të votimit · 4 tetor 2026</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}>
        {Object.entries(VOTE_STATUS_CONFIG).map(([k,cfg])=>(
          <Card key={k}><div className="vv-eyebrow" style={{marginBottom:6}}>{cfg.label}</div>
          <div className="vv-stat display" style={{color:cfg.color==="rgba(23,18,16,0.10)"?C.ink:cfg.color}}>{counts[k]||0}</div></Card>
        ))}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {[["mobilizimi","Mobilizimi"],["vullnetaret","Vullnetarët"],["materialet","Materialet"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{padding:"8px 16px",borderRadius:8,border:`1px solid ${C.line}`,background:tab===k?C.ink:"#fff",color:tab===k?"#fff":C.ink,fontWeight:600,fontSize:13}}>{l}</button>
        ))}
        <div style={{marginLeft:"auto",display:"flex",gap:8}}>
          <WaBtn text={MOBILIZATION_TEMPLATE} label="WhatsApp grup" style={{fontSize:13,padding:"8px 14px"}}/>
          <button className="vv-btn" onClick={()=>setEmailOpen(true)}><Send size={14}/>Email mobilizimi</button>
        </div>
      </div>
      {tab==="mobilizimi"&&<Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Anëtari</th><th className="vv-th">Kantoni</th><th className="vv-th">Statusi</th><th className="vv-th">Ndrysho</th></tr></thead>
          <tbody>{members.map(m=>{
            const st=voteStatuses[m.id]||"pa_kontaktuar";
            const cfg=VOTE_STATUS_CONFIG[st];
            return(
              <tr className="vv-row" key={m.id}>
                <td className="vv-td"><div style={{fontWeight:600}}>{m.name}</div><div style={{fontSize:12,color:C.inkSoft}}>{m.email}</div></td>
                <td className="vv-td" style={{color:C.inkSoft}}>{m.kanton}</td>
                <td className="vv-td"><span className="vv-chip" style={{background:cfg.bg,color:cfg.color}}>{cfg.label}</span></td>
                <td className="vv-td">
                  <select value={st} onChange={e=>changeStatus(m.id,e.target.value)} style={{fontSize:12,padding:"4px 8px",borderRadius:6,border:`1px solid ${C.line}`,background:"#fff",cursor:"pointer"}}>
                    {Object.entries(VOTE_STATUS_CONFIG).map(([k,c])=><option key={k} value={k}>{c.label}</option>)}
                  </select>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
      </Card>}
      {tab==="vullnetaret"&&<Card>
        <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Vullnetarët e fushatës</div>
        <div style={{display:"grid",gap:10}}>
          {ELECTION_VOLUNTEERS.map((v,i)=>(
            <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:v.confirmed?C.green:C.paper,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                {v.confirmed?<CheckCircle2 size={16} color="#fff"/>:<Clock size={16} color={C.inkSoft}/>}
              </div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:14}}>{v.name}</div>
                <div style={{fontSize:12,color:C.inkSoft}}>{v.zone} · {v.task}</div>
              </div>
              <span className="vv-chip" style={{background:v.confirmed?"#E7F4ED":"#FEF3C7",color:v.confirmed?C.green:"#92400E"}}>
                {v.confirmed?"Konfirmuar":"Pret"}
              </span>
            </div>
          ))}
        </div>
      </Card>}
      {tab==="materialet"&&<Card>
        <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Materialet e fushatës</div>
        <div style={{display:"grid",gap:10}}>
          {ELECTION_MATERIALS.map((m,i)=>(
            <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{width:36,height:36,borderRadius:8,background:C.paper,display:"flex",alignItems:"center",justifyContent:"center"}}>
                {m.type==="PDF"?<FileText size={18} color={C.red}/>:m.type==="PNG"?<ImageIcon size={18} color="#4338CA"/>:<FileText size={18} color={C.inkSoft}/>}
              </div>
              <div style={{flex:1}}><div style={{fontWeight:600,fontSize:14}}>{m.name}</div><div style={{fontSize:12,color:C.inkSoft}}>{m.type} · {m.size}</div></div>
              <button className="vv-btn ghost" style={{fontSize:12,padding:"6px 12px"}}><Download size={13}/>Shkarko</button>
            </div>
          ))}
        </div>
      </Card>}
      <Modal open={emailOpen} onClose={()=>setEmailOpen(false)} title="Email mobilizimi" width={600}>
        <div style={{display:"grid",gap:14}}>
          <textarea className="vv-input" rows={12} value={emailText} onChange={e=>setEmailText(e.target.value)} style={{resize:"vertical",fontFamily:"monospace",fontSize:13}}/>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button className="vv-btn ghost" onClick={()=>setEmailOpen(false)}>Anulo</button>
            <button className="vv-btn" onClick={()=>{setEmailOpen(false);showToast(`Email mobilizimi u dërgua tek ${members.length} anëtarë!`);}}><Send size={14}/>Dërgo tek të gjithë</button>
          </div>
        </div>
      </Modal>
      <Toast msg={toast}/>
    </div>
  );
}

function AdminRequests({live=null}={}){
  const [localRequests,setLocalRequests]=useState(seedRequests);
  const requests=live?live.requests:localRequests, setRequests=live?live.setRequests:setLocalRequests;
  const [open,setOpen]=useState(null);
  const [replyText,setReplyText]=useState("");
  const [filter,setFilter]=useState("");
  const [toast,showToast]=useToast();
  const detail=requests.find(r=>r.id===open);
  const filtered=newestFirst(filter?requests.filter(r=>r.status===filter):requests);
  function sendReply(e){
    e.preventDefault();
    setRequests(prev=>prev.map(r=>r.id===open?{...r,status:"u_pergjigj",reply:replyText}:r));
    setOpen(null);setReplyText("");showToast("✓ Përgjigjja u dërgua!");
  }
  function closeReq(id){setRequests(prev=>prev.map(r=>r.id===id?{...r,status:"mbyllur"}:r));setOpen(null);showToast("Kërkesa u mbyll.");}
  return(
    <div>
      <SectionTitle title="Kërkesat" sub={`${requests.filter(r=>r.status==="pret").length} presin përgjigje`}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard label="Gjithsej" value={requests.length} icon={<MessageSquare size={24}/>}/>
        <StatCard label="Presin" value={requests.filter(r=>r.status==="pret").length} color={C.amber} icon={<Clock size={24}/>}/>
        <StatCard label="U përgjigj" value={requests.filter(r=>r.status==="u_pergjigj").length} color={C.green} icon={<CheckCircle2 size={24}/>}/>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        {[["","Të gjitha"],["pret","Presin"],["u_pergjigj","U përgjigj"],["mbyllur","Mbyllur"]].map(([k,l])=>(
          <button key={k} onClick={()=>setFilter(k)} style={{padding:"7px 14px",borderRadius:8,border:`1px solid ${C.line}`,background:filter===k?C.ink:"#fff",color:filter===k?"#fff":C.inkSoft,fontWeight:600,fontSize:13}}>{l}</button>
        ))}
      </div>
      <Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Nga</th><th className="vv-th">Mesazhi</th><th className="vv-th vv-hide-sm">Data</th><th className="vv-th">Statusi</th><th className="vv-th vv-hide-sm"></th></tr></thead>
          <tbody>{filtered.map(r=>(
            <tr className="vv-row" key={r.id} style={{cursor:"pointer"}} onClick={()=>{setOpen(r.id);setReplyText(r.reply);}}>
              <td className="vv-td"><div style={{fontWeight:600}}>{r.from}</div><div style={{fontSize:12,color:C.inkSoft}}>{r.email}</div></td>
              <td className="vv-td" style={{maxWidth:360}}>
                <div style={{fontSize:12,fontWeight:700,color:C.inkSoft}}>{r.type}</div>
                {/* Preview so whoever answers can triage without opening each request */}
                <div style={{fontSize:13,color:C.ink,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.msg}</div>
              </td>
              <td className="vv-td vv-hide-sm" style={{color:C.inkSoft,fontSize:13}}>{r.date}</td>
              <td className="vv-td"><div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>{reqChip(r.status)}
                {/* e.g. "faleminderit 👍" needs no answer: close it straight from the list */}
                {r.status==="pret"&&<button className="vv-btn ghost" style={{padding:"3px 8px",fontSize:11}} title="Mbyll pa përgjigje" onClick={e=>{e.stopPropagation();closeReq(r.id);}}>✓ Mbyll</button>}
              </div></td>
              <td className="vv-td vv-hide-sm"><button className="vv-link">Shiko →</button></td>
            </tr>
          ))}
          {filtered.length===0&&<tr><td colSpan={5} className="vv-td" style={{textAlign:"center",color:C.inkSoft,padding:32}}>Nuk ka kërkesa.</td></tr>}
          </tbody>
        </table>
      </Card>
      {detail&&<Modal open={!!open} onClose={()=>setOpen(null)} title={detail.type}>
        <div style={{display:"grid",gap:14}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            {reqChip(detail.status)}
            <span style={{fontSize:12,color:C.inkSoft}}>{detail.date}</span>
          </div>
          <div style={{background:C.paper,borderRadius:10,padding:"12px 14px"}}>
            <div style={{fontWeight:700}}>{detail.from}</div>
            <div style={{fontSize:12,color:C.inkSoft}}>{detail.email}</div>
          </div>
          <div style={{fontSize:14,lineHeight:1.6,color:C.ink}}>{detail.msg}</div>
          {detail.status!=="mbyllur"&&<form onSubmit={sendReply} style={{display:"grid",gap:10}}>
            <div style={{fontSize:12,fontWeight:700,color:C.inkSoft,textTransform:"uppercase",letterSpacing:".05em"}}>{detail.status==="u_pergjigj"?"Përgjigja e dërguar":"Shkruaj përgjigje"}</div>
            <textarea className="vv-input" rows={3} placeholder="Shkruani përgjigjen…" value={replyText} onChange={e=>setReplyText(e.target.value)} required style={{resize:"vertical"}}/>
            <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
              <button type="button" className="vv-btn ghost" style={{fontSize:13}} onClick={()=>closeReq(detail.id)}>Mbyll pa përgjigje</button>
              <button type="submit" className="vv-btn" style={{fontSize:13}}><Send size={14}/>Dërgo</button>
            </div>
          </form>}
          {detail.status==="mbyllur"&&detail.reply&&<div style={{fontSize:14,color:C.inkSoft,fontStyle:"italic"}}>"{detail.reply}"</div>}
        </div>
      </Modal>}
      <Toast msg={toast}/>
    </div>
  );
}

function AdminArchive({live=false}={}){
  const [tab,setTab]=useState(live?"procesverbalet":"fotot");
  return(
    <div>
      <SectionTitle title="Arkiva" sub="Historia dhe materialet e Pikës"/>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {(live?[["procesverbalet","Procesverbalet dhe dokumentet"],["auditimi","Auditimi"]]:[["fotot","Fotot"],["dokumentet","Procesverbalet"],["aniversaret","Përvjetorët"]]).map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{padding:"8px 16px",borderRadius:8,border:`1px solid ${C.line}`,background:tab===k?C.ink:"#fff",color:tab===k?"#fff":C.ink,fontWeight:600,fontSize:13}}>{l}</button>
        ))}
      </div>
      {tab==="procesverbalet"&&live&&<DocumentsPanel canManage/>}
      {tab==="auditimi"&&live&&<Card p={0} style={{overflow:"hidden"}}><AuditFeed limit={200}/></Card>}
      {tab==="fotot"&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
        {ARCHIVE_PHOTOS.map(p=>(
          <Card key={p.id} style={{cursor:"pointer",overflow:"hidden"}}>
            <div style={{background:`linear-gradient(135deg,${C.red}22,${C.red}11)`,borderRadius:8,height:120,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12}}>
              <ImageIcon size={36} color={C.red} opacity={0.5}/>
            </div>
            <div style={{fontWeight:600,fontSize:14}}>{p.title}</div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
              <span style={{fontSize:12,color:C.inkSoft}}>{p.date}</span>
              <span style={{fontSize:12,color:C.inkSoft}}>{p.count} foto</span>
            </div>
          </Card>
        ))}
      </div>}
      {tab==="dokumentet"&&<Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Dokumenti</th><th className="vv-th">Data</th><th className="vv-th">Madhësia</th><th className="vv-th"></th></tr></thead>
          <tbody>{ARCHIVE_DOCS.map(d=>(
            <tr className="vv-row" key={d.id}>
              <td className="vv-td" style={{fontWeight:600}}>{d.name}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.date}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.size}</td>
              <td className="vv-td"><button className="vv-link"><Download size={13}/> Shkarko</button></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>}
      {tab==="aniversaret"&&<div style={{display:"grid",gap:12}}>
        {[
          {month:"Shkurt",day:"17",title:"Pavarësia e Kosovës",year:"2008",type:"kombëtare"},
          {month:"Mars",day:"12",title:"Themelimi i Pikës Zürich",year:"2018",type:"pike"},
          {month:"Prill",day:"4",title:"Dita e Kushtetutës",year:"2009",type:"kombëtare"},
          {month:"Nëntor",day:"28",title:"Dita e Flamurit",year:"1912",type:"kombëtare"},
          {month:"Dhjetor",day:"9",title:"Dita e Luftëtarit",year:"1942",type:"kombëtare"},
        ].map((a,i)=>(
          <Card key={i} style={{display:"flex",gap:16,alignItems:"center"}}>
            <div style={{textAlign:"center",minWidth:60,background:a.type==="pike"?C.red:C.ink,borderRadius:10,padding:"8px 12px",color:"#fff"}}>
              <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:22}}>{a.day}</div>
              <div style={{fontSize:11,opacity:.8}}>{a.month}</div>
            </div>
            <div>
              <div style={{fontWeight:700,fontSize:15}}>{a.title}</div>
              <div style={{fontSize:13,color:C.inkSoft,marginTop:2}}>Që nga viti {a.year}</div>
              <span className="vv-chip" style={{background:a.type==="pike"?"#FFEFEE":C.paper,color:a.type==="pike"?C.red:C.inkSoft,marginTop:6}}>{a.type==="pike"?"Pika":"Kombëtare"}</span>
            </div>
          </Card>
        ))}
      </div>}
    </div>
  );
}


function AdminDonations({live=null}={}){
  const [localDonations,setLocalDonations]=useState(seedDonations);
  const donations=live?live.donations:localDonations, setDonations=live?live.setDonations:setLocalDonations;
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({from:"",amount:"",msg:""});
  const [toast,showToast]=useToast();
  const confirmed=donations.filter(isConfirmedDonation);
  const pending=donations.filter(d=>d.status==="ne_pritje");
  const total=confirmed.reduce((s,d)=>s+d.amount,0);
  const pct=Math.min(100,Math.round(total/DONATION_TARGET*100));
  function setDonationStatus(d,status){
    setDonations(prev=>prev.map(x=>x.id===d.id?{...x,status}:x));
    showToast(status==="konfirmuar"?`Donacioni CHF ${d.amount} u konfirmua.`:"Donacioni u refuzua.");
  }
  function add(e){
    e.preventDefault();
    const amt=parseFloat(form.amount);
    if(!form.from||!amt){showToast("Plotëso fushat");return;}
    if(live&&amt<5){showToast("Shuma minimale është CHF 5");return;}
    // Recorded by Financat (e.g. cash): confirmed straight away.
    setDonations(prev=>[{id:Date.now(),from:form.from,amount:amt,date:live?todayCH():"21.06.2026",msg:form.msg,...(live?{status:"konfirmuar"}:{})},...prev]);
    setOpen(false);setForm({from:"",amount:"",msg:""});showToast("Donacioni u regjistrua!");
  }
  return(
    <div>
      <SectionTitle title="Donacionet" action={
        <div style={{display:"flex",gap:8}}>
          <button className="vv-btn ghost" onClick={()=>exportCSV(confirmed.map(d=>({
            "Donatori":d.from,"Shuma CHF":d.amount,"Data":d.date,"Mesazhi":d.msg||"",
          })),"donacionet-vv-zuerich.csv")}><Download size={14}/>CSV</button>
          <button className="vv-btn" onClick={()=>setOpen(true)}><Plus size={15}/>Regjistro donacion</button>
        </div>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 2fr",gap:20,marginBottom:20}}>
        <Card>
          <div className="vv-eyebrow" style={{marginBottom:8}}>Progresi i fushatës</div>
          <div className="vv-stat display" style={{color:C.red,marginBottom:4}}>CHF {total}</div>
          <div style={{fontSize:13,color:C.inkSoft,marginBottom:12}}>nga CHF {DONATION_TARGET} target</div>
          <div style={{background:C.paper,borderRadius:999,height:12,overflow:"hidden"}}>
            <div style={{width:`${pct}%`,height:"100%",background:C.red,borderRadius:999}}/>
          </div>
          <div style={{fontSize:12,color:C.inkSoft,marginTop:6}}>{pct}% e arritur · {confirmed.length} donatorë</div>
        </Card>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <StatCard label="Donacioni mesatar" value={`CHF ${confirmed.length?Math.round(total/confirmed.length):0}`} icon={<Heart size={24}/>}/>
          <StatCard label="Donacioni më i madh" value={`CHF ${confirmed.length?Math.max(...confirmed.map(d=>d.amount)):0}`} color={C.red} icon={<Star size={24}/>}/>
        </div>
      </div>
      {pending.length>0&&<Card p={0} style={{overflow:"hidden",marginBottom:20,border:"1.5px solid #FCD34D"}}>
        <div style={{padding:"14px 18px",background:"#FEF3C7",display:"flex",alignItems:"center",gap:8}}>
          <AlertCircle size={16} color="#92400E"/>
          <b style={{color:"#92400E",fontSize:14}}>Donacione me TWINT në pritje të konfirmimit ({pending.length})</b>
        </div>
        <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Donatori</th><th className="vv-th">Referenca</th><th className="vv-th">Shuma</th><th className="vv-th">Data</th><th className="vv-th"></th></tr></thead>
          <tbody>{pending.map(d=>(
            <tr className="vv-row" key={d.id}>
              <td className="vv-td" style={{fontWeight:600}}>{d.from}</td>
              <td className="vv-td" style={{fontFamily:"monospace",fontSize:13}}>VV-D-{d.memberId}</td>
              <td className="vv-td" style={{fontWeight:700}}>CHF {d.amount}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.date}</td>
              <td className="vv-td"><div style={{display:"flex",gap:6,justifyContent:"flex-end"}}>
                <button className="vv-btn grn" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>setDonationStatus(d,"konfirmuar")}><CheckCircle2 size={13}/>Konfirmo</button>
                <button className="vv-btn ghost" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>setDonationStatus(d,"refuzuar")}>Refuzo</button>
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>
      </Card>}
      <Card p={0} style={{overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Donatori</th><th className="vv-th">Shuma</th><th className="vv-th">Data</th><th className="vv-th">Mesazhi</th></tr></thead>
          <tbody>{confirmed.map(d=>(
            <tr className="vv-row" key={d.id}>
              <td className="vv-td" style={{fontWeight:600}}>{d.from}</td>
              <td className="vv-td"><b style={{color:C.red}}>CHF {d.amount}</b></td>
              <td className="vv-td" style={{color:C.inkSoft}}>{d.date}</td>
              <td className="vv-td" style={{color:C.inkSoft,fontSize:13}}>{d.msg||"—"}</td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
      <Modal open={open} onClose={()=>setOpen(false)} title="Regjistro donacion">
        <form onSubmit={add} style={{display:"grid",gap:12}}>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Emri i donatorit *</label>
          <input className="vv-input" placeholder="Emri" value={form.from} onChange={e=>setForm(f=>({...f,from:e.target.value}))}/></div>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Shuma (CHF) *</label>
          <input className="vv-input" type="number" min="5" placeholder="0" value={form.amount} onChange={e=>setForm(f=>({...f,amount:e.target.value}))}/></div>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Mesazhi (opsional)</label>
          <input className="vv-input" placeholder="Mesazhi i donatorit" value={form.msg} onChange={e=>setForm(f=>({...f,msg:e.target.value}))}/></div>
          <button type="submit" className="vv-btn" style={{justifyContent:"center"}}><Heart size={14}/>Regjistro</button>
        </form>
      </Modal>
      <Toast msg={toast}/>
    </div>
  );
}

function AdminPolls({polls,setPolls}){
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({question:"",deadline:""});
  const [toast,showToast]=useToast();
  function createPoll(e){
    e.preventDefault();
    if(!form.question||!form.deadline){showToast("Plotëso pyetjen dhe afatin");return;}
    setPolls(prev=>[...prev,{id:Date.now(),question:form.question,yes:0,no:0,abstain:0,deadline:form.deadline,status:"aktiv",voted:[]}]);
    setOpen(false);setForm({question:"",deadline:""});showToast("Sondazhi u krijua!");
  }
  function closePoll(id){setPolls(prev=>prev.map(p=>p.id===id?{...p,status:"mbyllur"}:p));showToast("Sondazhi u mbyll.");}
  const activeCt=polls.filter(p=>p.status==="aktiv").length;
  return(
    <div>
      <SectionTitle title="Sondazhet" action={<button className="vv-btn" onClick={()=>setOpen(true)}><Plus size={15}/>Krijo sondazh</button>}/>
      {activeCt>0&&(
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"#FEE2E2",border:"1px solid rgba(226,35,26,.18)",borderRadius:12,padding:"8px 16px",marginBottom:20,fontSize:13,fontWeight:600,color:C.redStat}}>
          <span className="vv-live-dot"/>
          {activeCt} sondazh aktiv — rezultatet përditësohen live
        </div>
      )}
      <div style={{display:"grid",gap:14}}>
        {sortPolls(polls).map(p=>{
          const total=p.yes+p.no+p.abstain||1;
          const isLive=p.status==="aktiv";
          return(
            <Card key={p.id}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,flexWrap:"wrap"}}>
                    <span className="vv-chip" style={{background:isLive?"#E7F4ED":"#F3F2EF",color:isLive?C.green:C.inkSoft}}>{isLive?"Aktiv":"Mbyllur"}</span>
                    {isLive&&(
                      <span style={{display:"inline-flex",alignItems:"center",gap:5,background:"#FEE2E2",padding:"3px 8px",borderRadius:999}}>
                        <span className="vv-live-dot"/>
                        <span style={{fontSize:11,fontWeight:700,color:C.redStat,letterSpacing:".06em"}}>LIVE</span>
                      </span>
                    )}
                  </div>
                  <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{p.question}</div>
                  <div style={{fontSize:12,color:C.inkSoft}}>Afati: {p.deadline} · <span style={{fontVariantNumeric:"tabular-nums"}}>{total}</span> vota</div>
                </div>
                {isLive&&<button className="vv-btn ghost" style={{fontSize:12,padding:"6px 12px",flexShrink:0,marginLeft:12}} onClick={()=>closePoll(p.id)}>Mbyll</button>}
              </div>
              <div style={{display:"grid",gap:10}}>
                {[["Po",p.yes,C.green],["Jo",p.no,C.redStat],["Abstinoj",p.abstain,C.inkSoft]].map(([l,v,cl])=>(
                  <div key={l}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontSize:13,fontWeight:600}}>{l}</span>
                      <span style={{fontSize:13,color:C.inkSoft,fontVariantNumeric:"tabular-nums"}}>{v} <span style={{opacity:.65}}>({Math.round(v/total*100)}%)</span></span>
                    </div>
                    <div style={{background:C.paper,borderRadius:999,height:9,overflow:"hidden"}}>
                      <div className="vv-bar-fill" style={{width:`${v/total*100}%`,height:"100%",background:cl,borderRadius:999}}/>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
      <Modal open={open} onClose={()=>setOpen(false)} title="Krijo sondazh">
        <form onSubmit={createPoll} style={{display:"grid",gap:12}}>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Pyetja *</label>
          <textarea className="vv-input" rows={3} placeholder="A duhet…?" value={form.question} onChange={e=>setForm(f=>({...f,question:e.target.value}))} style={{resize:"vertical"}}/></div>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Afati *</label>
          <input className="vv-input" placeholder="dd.mm.yyyy" value={form.deadline} onChange={e=>setForm(f=>({...f,deadline:e.target.value}))}/></div>
          <button type="submit" className="vv-btn" style={{justifyContent:"center"}}><ClipboardList size={14}/>Krijo sondazhin</button>
        </form>
      </Modal>
      <Toast msg={toast}/>
    </div>
  );
}

function AdminFinance({live=false,quotaTarget}={}){return live?<LiveFinance quotaTarget={quotaTarget}/>:<AdminFinanceDemo/>;}
function AdminFinanceDemo(){
  const total=FINANCE_MONTHS.reduce((s,m)=>s+m.collected,0);
  const maxVal=Math.max(...FINANCE_MONTHS.map(m=>m.collected),1);
  const W=480,H=200,pad=40;
  const barW=(W-pad*2)/FINANCE_MONTHS.length;
  return(
    <div>
      <SectionTitle title="Financat" sub="Arkëtimet e kuotave 2026"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Arkëtuar YTD" value={`CHF ${total}`} color={C.green} icon={<Banknote size={26}/>}/>
        <StatCard label="Target vjetor" value={`CHF ${FINANCE_TARGET_YEAR}`} icon={<Target size={26}/>}/>
        <StatCard label="Progresi" value={`${Math.round(total/FINANCE_TARGET_YEAR*100)}%`} color={C.red} icon={<TrendingUp size={26}/>}/>
      </div>
      <Card style={{marginBottom:20}}>
        <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Arkëtimet mujore (CHF)</div>
        <svg width="100%" viewBox={`0 0 ${W} ${H+40}`} style={{overflow:"visible"}}>
          {FINANCE_MONTHS.map((m,i)=>{
            const bh=Math.round((m.collected/maxVal)*(H-20));
            const x=pad+i*barW+barW*0.15;
            const bw=barW*0.7;
            const y=H-bh+10;
            const delay=i*80;
            return(
              <g key={m.m}>
                <rect x={x} y={y} width={bw} height={bh} fill={m.collected>0?C.red:"#E5E4E0"} rx={4}
                  className="vv-bar" style={{animationDelay:`${delay}ms`}}/>
                {m.collected>0&&<text x={x+bw/2} y={y-6} textAnchor="middle" fontSize={11} fill={C.inkSoft}
                  style={{opacity:0,animation:`fadeUp .3s ease ${delay+500}ms both`}}>{m.collected}</text>}
                <text x={x+bw/2} y={H+28} textAnchor="middle" fontSize={12} fill={C.inkSoft}>{m.m}</text>
              </g>
            );
          })}
          <line x1={pad} y1={H+10} x2={W-pad} y2={H+10} stroke={C.line} strokeWidth={1}/>
        </svg>
      </Card>
      <Card>
        <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Detajet mujore</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Muaji</th><th className="vv-th">Arkëtuar</th><th className="vv-th">Progresi</th></tr></thead>
          <tbody>{FINANCE_MONTHS.map(m=>(
            <tr className="vv-row" key={m.m}>
              <td className="vv-td" style={{fontWeight:600}}>{m.m} 2026</td>
              <td className="vv-td"><b style={{color:m.collected>0?C.green:C.inkSoft}}>CHF {m.collected}</b></td>
              <td className="vv-td" style={{width:200}}>
                <div style={{background:C.paper,borderRadius:999,height:8}}>
                  <div style={{width:`${m.collected/FINANCE_TARGET_YEAR*100*6}%`,height:"100%",background:C.green,borderRadius:999,maxWidth:"100%"}}/>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminCalendar({events=seedEvents}){
  // Opens on the current month; the arrows also cross into the previous/next year.
  const now=new Date();
  const [cursor,setCursor]=useState({month:now.getMonth(),year:now.getFullYear()});
  const {month,year}=cursor;
  const shift=d=>setCursor(c=>{const m=c.month+d;return {month:(m+12)%12,year:c.year+Math.floor(m/12)};});
  const months=["Janar","Shkurt","Mars","Prill","Maj","Qershor","Korrik","Gusht","Shtator","Tetor","Nëntor","Dhjetor"];
  const daysInMonth=(m,y)=>new Date(y,m+1,0).getDate();
  const firstDay=(m,y)=>(new Date(y,m,1).getDay()+6)%7;
  const days=daysInMonth(month,year);
  const startDay=firstDay(month,year);
  const cells=[];
  for(let i=0;i<startDay;i++)cells.push(null);
  for(let d=1;d<=days;d++)cells.push(d);
  const eventsThisMonth=events.map(ev=>({ev,d:parseEventDate(ev.date)})).filter(x=>x.d&&x.d.getMonth()===month&&x.d.getFullYear()===year);
  function eventsOnDay(d){return eventsThisMonth.filter(x=>x.d.getDate()===d).map(x=>x.ev);}
  return(
    <div>
      <SectionTitle title="Kalendari" sub={`${months[month]} ${year}`} action={
        <div style={{display:"flex",gap:8}}>
          <button className="vv-btn ghost" style={{padding:"7px 12px"}} onClick={()=>shift(-1)} aria-label="Muaji i kaluar">←</button>
          <button className="vv-btn ghost" style={{padding:"7px 12px"}} onClick={()=>setCursor({month:now.getMonth(),year:now.getFullYear()})}>Sot</button>
          <button className="vv-btn ghost" style={{padding:"7px 12px"}} onClick={()=>shift(1)} aria-label="Muaji tjetër">→</button>
        </div>
      }/>
      <Card>
        <div className="vv-cal-grid" style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:0}}>
          {["Hë","Ma","Më","En","Pr","Sh","Di"].map(d=>(
            <div key={d} style={{textAlign:"center",fontSize:12,fontWeight:700,color:C.inkSoft,padding:"8px 4px",borderBottom:`1px solid ${C.line}`}}>{d}</div>
          ))}
          {cells.map((d,i)=>{
            const evs=d?eventsOnDay(d):[];
            const isToday=d===now.getDate()&&month===now.getMonth()&&year===now.getFullYear();
            return(
              <div key={i} style={{minHeight:80,padding:"6px 8px",borderRight:`1px solid ${C.line}`,borderBottom:`1px solid ${C.line}`,background:isToday?"#FFF5F5":"#fff"}}>
                {d&&<div style={{fontWeight:isToday?700:400,fontSize:13,color:isToday?C.red:C.ink,marginBottom:4}}>{d}</div>}
                {evs.map(ev=>(
                  <div key={ev.id} title={`${ev.title} · ${ev.time||""}`} style={{background:ev.past?C.inkSoft:C.red,color:"#fff",fontSize:10,borderRadius:4,padding:"2px 5px",marginBottom:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ev.title}</div>
                ))}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function AdminMap({members=[],live=false}={}){
  // Real login: counts from the real member list; demo: sample data.
  const CD=live?liveCantonData(members):CANTON_DATA;
  const total=live?members.filter(m=>m.id<9000&&m.status==="aktiv").length:seedMembers.length;
  if(!CD.length) return <div><SectionTitle title="Harta e anëtarëve" sub="Shpërndarja sipas kantonit"/><Card><div style={{color:C.inkSoft}}>Ende nuk ka anëtarë me kanton.</div></Card></div>;
  const maxCount=Math.max(...CD.map(c=>c.count));
  return(
    <div>
      <SectionTitle title="Harta e anëtarëve" sub="Shpërndarja sipas kantonit"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Kantone të përfaqësuara" value={CD.length} icon={<MapPin size={26}/>}/>
        <StatCard label="Kantoni me më shumë" value={CD[0].kanton} icon={<Globe size={26}/>}/>
        <StatCard label="Anëtarë gjithsej" value={total} color={C.red} icon={<Users size={26}/>}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:20}}>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:20}}>Shpërndarja sipas kantonit</div>
          <div style={{display:"grid",gap:12}}>
            {CD.map(c=>(
              <div key={c.kanton}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <span style={{fontWeight:600,fontSize:14}}>{c.kanton}</span>
                  <span style={{fontSize:14,color:C.inkSoft}}>{c.count} anëtarë</span>
                </div>
                <div style={{background:C.paper,borderRadius:999,height:10}}>
                  <div style={{width:`${c.count/maxCount*100}%`,height:"100%",background:C.red,borderRadius:999}}/>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Detajet</div>
          {CD.map(c=>(
            <div key={c.kanton} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <div style={{width:28,height:28,borderRadius:6,background:C.red,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>{c.kanton.slice(0,2)}</div>
                <span style={{fontWeight:600,fontSize:14}}>{c.kanton}</span>
              </div>
              <span className="vv-chip" style={{background:C.red,color:"#fff"}}>{c.count}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function AdminRecruitment({apps=[],live=false}={}){
  // Real login: who brought members (applications with "Referuar nga"); demo: sample data.
  const RF=live?liveReferrals(apps):seedReferrals;
  if(!RF.length) return <div><SectionTitle title="Rekrutimi" sub="Gjurmimi i rekrutimit dhe referimeve"/><Card><div style={{color:C.inkSoft}}>Ende askush nuk ka aplikuar me lidhjen e një anëtari.</div></Card></div>;
  return(
    <div>
      <SectionTitle title="Rekrutimi" sub="Gjurmimi i rekrutimit dhe referimeve"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Total referime" value={RF.reduce((s,r)=>s+r.referred,0)} icon={<UserPlus size={26}/>} color={C.green}/>
        <StatCard label="Rekrutues aktivë" value={RF.filter(r=>r.referred>0).length} icon={<Users size={26}/>}/>
        <StatCard label="Rekrutues kryesor" value={RF[0].name.split(" ")[0]} icon={<Star size={26}/>} color={C.red}/>
      </div>
      <Card p={0} style={{overflow:"hidden",marginBottom:20}}>
        <div style={{padding:"14px 16px",fontWeight:700,borderBottom:`1px solid ${C.line}`}}>Rekrutuesit dhe kodet e referimit</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Anëtari</th><th className="vv-th">Kodi</th><th className="vv-th">Referime</th><th className="vv-th">Kush u referua</th></tr></thead>
          <tbody>{RF.map(r=>(
            <tr className="vv-row" key={r.id}>
              <td className="vv-td" style={{fontWeight:600}}>{r.name}</td>
              <td className="vv-td"><code style={{background:C.paper,padding:"2px 8px",borderRadius:6,fontSize:12}}>{r.code}</code></td>
              <td className="vv-td">
                <span className="vv-chip" style={{background:r.referred>0?C.red:C.paper,color:r.referred>0?"#fff":C.inkSoft}}>{r.referred}</span>
              </td>
              <td className="vv-td" style={{fontSize:13,color:C.inkSoft}}>{r.names.length>0?r.names.join(", "):"—"}</td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
      <Card>
        <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Top rekrutuesit</div>
        {RF.filter(r=>r.referred>0).sort((a,b)=>b.referred-a.referred).map((r,i)=>(
          <div key={r.id} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:i===0?C.red:C.paper,color:i===0?"#fff":C.inkSoft,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0}}>{i+1}</div>
            <div style={{flex:1,fontWeight:600}}>{r.name}</div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span className="vv-chip" style={{background:"#E7F4ED",color:C.green}}>{r.referred} anëtarë</span>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}


function AdminCheckin({members,events,live=false}){
  const defaultEv=(events.find(e=>e.id===CHECKIN_EVENT_ID&&!e.past)||events.find(e=>!e.past)||events[0]);
  const [evId,setEvId]=useState(defaultEv?defaultEv.id:null);
  const ev=events.find(e=>e.id===evId)||defaultEv;
  const [localCheckedIn,setLocalCheckedIn]=useState(ev?[...ev.rsvp]:[]);
  const liveCheckins=useEventCheckins(live&&ev?ev.id:null);
  const checkedIn=live?liveCheckins.ids:localCheckedIn;
  const setCheckedIn=live?liveCheckins.setIds:setLocalCheckedIn;
  const [search,setSearch]=useState("");
  const [mode,setMode]=useState("list"); // "list" | "qr"
  const [qrInput,setQrInput]=useState("");
  const [lastScan,setLastScan]=useState(null); // {member, ok}
  const [toast,showToast]=useToast();
  const qrRef=useRef(null);

  function toggle(id){
    setCheckedIn(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
    const m=members.find(x=>x.id===id);
    showToast(checkedIn.includes(id)?`${m?.name} u largua.`:`${m?.name} u konfirmua!`);
  }
  function scanQR(raw){
    const code=raw.trim().toUpperCase();
    const m=members.find(x=>[`ZH-${String(x.id).padStart(3,"0")}`,`WTH-${String(x.id).padStart(3,"0")}`].includes(code)||String(x.id)===raw.trim());
    if(!m){setLastScan({member:null,ok:false,code});setQrInput("");return;}
    if(!checkedIn.includes(m.id))setCheckedIn(prev=>[...prev,m.id]);
    setLastScan({member:m,ok:true});
    setQrInput("");
    showToast(`✓ ${m.name} u konfirmua me QR!`);
    setTimeout(()=>setLastScan(null),3000);
  }

  const filtered=members.filter(m=>!search||m.name.toLowerCase().includes(search.toLowerCase()));
  return(
    <div>
      <SectionTitle title="Check-in i eventit" sub={ev?.title||"Nuk ka event aktiv"}/>
      {events.length>1&&(
        <div style={{marginBottom:16,maxWidth:420}}>
          <label htmlFor="ci-event" style={{fontSize:12,fontWeight:700,color:C.inkSoft,display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:".05em"}}>Eventi</label>
          <select id="ci-event" className="vv-input" value={ev?ev.id:""} onChange={e=>{const id=Number(e.target.value),next=events.find(x=>x.id===id);setEvId(id);setLocalCheckedIn(next?[...next.rsvp]:[]);setLastScan(null);}}>
            {events.map(e=><option key={e.id} value={e.id}>{e.date} · {e.title}{e.past?" (i kaluar)":""}</option>)}
          </select>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard label="Të regjistruar" value={ev?.rsvp.length||0} icon={<CalendarCheck size={24}/>}/>
        <StatCard label="Kanë ardhur" value={checkedIn.length} color={C.green} icon={<UserCheck size={24}/>}/>
        <StatCard label="Mungojnë" value={(ev?.rsvp||[]).filter(id=>!checkedIn.includes(id)).length} color={C.amber} icon={<Clock size={24}/>}/>
      </div>

      {/* Mode tabs */}
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {[["list","📋 Lista"],["qr","📷 QR Scanner"]].map(([k,l])=>(
          <button key={k} onClick={()=>{setMode(k);setLastScan(null);setTimeout(()=>qrRef.current?.focus(),100);}}
            className={`vv-btn${mode===k?"":" ghost"}`} style={{fontSize:13,padding:"7px 16px"}}>
            {l}
          </button>
        ))}
      </div>

      {mode==="qr"?(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          <Card>
            <div style={{textAlign:"center",marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:600,marginBottom:12,color:C.inkSoft}}>Drejtoje kamerën drejt kodit QR të kartës digjitale</div>
              <QrCameraScanner onScan={scanQR}/>
            </div>
            {/* Simulated scan input */}
            <div style={{marginTop:4}}>
              <div style={{fontSize:12,color:C.inkSoft,marginBottom:6,textAlign:"center"}}>Ose shtyp ID-në manualisht (p.sh. ZH-005)</div>
              <div style={{display:"flex",gap:8}}>
                <input ref={qrRef} className="vv-input" placeholder="ZH-001" value={qrInput}
                  onChange={e=>setQrInput(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&qrInput&&scanQR(qrInput)}
                  style={{fontFamily:"'Archivo',monospace",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase"}}/>
                <button className="vv-btn" onClick={()=>qrInput&&scanQR(qrInput)} style={{padding:"9px 14px",flexShrink:0}}><QrCode size={15}/></button>
              </div>
            </div>
            {lastScan&&(
              <div style={{marginTop:14,padding:"14px 16px",borderRadius:12,background:lastScan.ok?"#E7F4ED":"#FEE2E2",border:`1px solid ${lastScan.ok?"#1E8A4C33":"#E2231A33"}`,display:"flex",alignItems:"center",gap:12}}>
                {lastScan.ok
                  ?<><CheckCircle2 size={22} color={C.green} style={{flexShrink:0}}/>
                    <div><div style={{fontWeight:700,fontSize:14,color:C.green}}>{lastScan.member.name}</div>
                    <div style={{fontSize:12,color:C.inkSoft}}>Check-in i suksesshëm ✓</div></div></>
                  :<><XCircle size={22} color={C.redStat} style={{flexShrink:0}}/>
                    <div><div style={{fontWeight:700,fontSize:14,color:C.redStat}}>Kodi i panjohur</div>
                    <div style={{fontSize:12,color:C.inkSoft}}>«{lastScan.code}» — nuk u gjet</div></div></>
                }
              </div>
            )}
          </Card>
          <Card>
            <div style={{fontWeight:700,fontSize:14,marginBottom:12}}>Të skanuar ({checkedIn.length})</div>
            <div style={{display:"grid",gap:8,maxHeight:400,overflowY:"auto"}}>
              {members.filter(m=>checkedIn.includes(m.id)).map(m=>(
                <div key={m.id} style={{display:"flex",gap:10,alignItems:"center",padding:"10px 12px",borderRadius:10,background:"#E7F4ED"}}>
                  <CheckCircle2 size={16} color={C.green} style={{flexShrink:0}}/>
                  <div style={{flex:1}}><div style={{fontWeight:600,fontSize:13}}>{m.name}</div><div style={{fontSize:11,color:C.inkSoft}}>ZH-{String(m.id).padStart(3,"0")}</div></div>
                  <MemberQR id={m.id} size={36} bg="#E7F4ED" fg="#1E8A4C"/>
                </div>
              ))}
              {checkedIn.length===0&&<div style={{color:C.inkSoft,fontSize:13,textAlign:"center",padding:20}}>Asnjë i skanuar akoma</div>}
            </div>
          </Card>
        </div>
      ):(
        <Card>
          {ev&&<div style={{marginBottom:16,padding:"12px 14px",background:C.paper,borderRadius:10}}>
            <div style={{fontWeight:700}}>{ev.title}</div>
            <div style={{fontSize:13,color:C.inkSoft,marginTop:4}}>{ev.date} · {ev.time} · {ev.place}</div>
          </div>}
          <div style={{position:"relative",marginBottom:14}}>
            <Search size={14} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:C.inkSoft}}/>
            <input className="vv-input" style={{paddingLeft:32}} placeholder="Kërko anëtar…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <div style={{display:"grid",gap:8}}>
            {filtered.map(m=>{
              const came=checkedIn.includes(m.id);
              const registered=ev?.rsvp.includes(m.id);
              return(
                <div key={m.id} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 14px",borderRadius:10,background:came?"#E7F4ED":registered?C.paper:"#fff",border:`1px solid ${came?"#1E8A4C22":C.line}`}}>
                  <div className="vv-emblem" style={{width:34,height:34,fontSize:13,background:came?C.green:C.ink}}>{m.name[0]}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,fontSize:14}}>{m.name}</div>
                    <div style={{fontSize:12,color:C.inkSoft}}>{m.kanton} · {registered?"I regjistruar":"Jo i regjistruar"}</div>
                  </div>
                  <button onClick={()=>toggle(m.id)} className={`vv-btn${came?" ghost":""}`} style={{fontSize:12,padding:"6px 12px",background:came?"#fff":C.green,color:came?C.green:"#fff",border:came?`1px solid ${C.green}`:"none"}}>
                    {came?<><CheckCircle2 size={13}/>Ishte</>:<><Plus size={13}/>Check in</>}
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      )}
      <Toast msg={toast}/>
    </div>
  );
}

function AdminProcessverbal(){
  const [minutes,setMinutes]=useState(seedMinutes);
  const [open,setOpen]=useState(false);
  const [sel,setSel]=useState(null);
  const [form,setForm]=useState({title:"",date:"",place:"",decisions:[""]});
  const [toast,showToast]=useToast();
  function addDecision(){setForm(f=>({...f,decisions:[...f.decisions,""]}));}
  function setDecision(i,v){setForm(f=>({...f,decisions:f.decisions.map((d,j)=>j===i?v:d)}));}
  function saveMinutes(e){
    e.preventDefault();
    if(!form.title||!form.date){showToast("Plotëso titullin dhe datën");return;}
    setMinutes(prev=>[{id:Date.now(),title:form.title,date:form.date,place:form.place,present:[],decisions:form.decisions.filter(Boolean),status:"draft"},...prev]);
    setOpen(false);setForm({title:"",date:"",place:"",decisions:[""]});showToast("Procesverbali u ruajt!");
  }
  return(
    <div>
      <SectionTitle title="Procesverbalet" sub="Procesverbalet e mbledhjeve" action={<button className="vv-btn" onClick={()=>setOpen(true)}><Plus size={15}/>Krijo procesverbal</button>}/>
      <div style={{display:"grid",gap:14}}>
        {minutes.map(m=>(
          <Card key={m.id} style={{cursor:"pointer"}} onClick={()=>setSel(m)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{display:"flex",gap:8,marginBottom:8}}>
                  <span className="vv-chip" style={{background:m.status==="final"?"#E7F4ED":"#FEF3C7",color:m.status==="final"?C.green:"#92400E"}}>{m.status==="final"?"Final":"Draft"}</span>
                </div>
                <div style={{fontWeight:700,fontSize:15}}>{m.title}</div>
                <div style={{fontSize:13,color:C.inkSoft,marginTop:4}}>{m.date} · {m.place}</div>
                <div style={{fontSize:12,color:C.inkSoft,marginTop:4}}>{m.present.length} pjesëmarrës · {m.decisions.length} vendime</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button className="vv-btn ghost" style={{fontSize:12,padding:"6px 10px"}} onClick={e=>{e.stopPropagation();showToast("Shkarkohet PDF…")}}><Download size={13}/>PDF</button>
                <ChevronRight size={18} color={C.inkSoft}/>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={!!sel} onClose={()=>setSel(null)} title={sel?.title||""} width={600}>
        {sel&&<div style={{display:"grid",gap:14}}>
          <div style={{display:"flex",gap:8}}>
            <span className="vv-chip" style={{background:sel.status==="final"?"#E7F4ED":"#FEF3C7",color:sel.status==="final"?C.green:"#92400E"}}>{sel.status==="final"?"Final":"Draft"}</span>
          </div>
          <Field icon={<Calendar size={15}/>} label="Data" value={sel.date}/>
          <Field icon={<MapPin size={15}/>} label="Vendi" value={sel.place}/>
          <div>
            <div style={{fontSize:12,fontWeight:700,color:C.inkSoft,textTransform:"uppercase",letterSpacing:".06em",marginBottom:8}}>Vendimet</div>
            {sel.decisions.map((d,i)=>(
              <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"8px 0",borderBottom:`1px solid ${C.line}`}}>
                <div style={{width:22,height:22,borderRadius:4,background:C.green,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700,flexShrink:0}}>{i+1}</div>
                <div style={{fontSize:14}}>{d}</div>
              </div>
            ))}
          </div>
        </div>}
      </Modal>
      <Modal open={open} onClose={()=>setOpen(false)} title="Krijo procesverbal" width={580}>
        <form onSubmit={saveMinutes} style={{display:"grid",gap:12}}>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Titulli *</label>
          <input className="vv-input" placeholder="Mbledhja e rregullt — dd.mm.yyyy" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Data *</label>
            <input className="vv-input" placeholder="dd.mm.yyyy" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Vendi</label>
            <input className="vv-input" placeholder="Salla…" value={form.place} onChange={e=>setForm(f=>({...f,place:e.target.value}))}/></div>
          </div>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <label style={{fontSize:13,fontWeight:600}}>Vendimet</label>
              <button type="button" className="vv-link" onClick={addDecision}><Plus size={12}/>Shto</button>
            </div>
            {form.decisions.map((d,i)=>(
              <div key={i} style={{display:"flex",gap:8,marginBottom:8,alignItems:"center"}}>
                <div style={{width:22,height:22,borderRadius:4,background:C.paper,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>{i+1}</div>
                <input className="vv-input" placeholder={`Vendimi ${i+1}…`} value={d} onChange={e=>setDecision(i,e.target.value)}/>
              </div>
            ))}
          </div>
          <button type="submit" className="vv-btn" style={{justifyContent:"center"}}><ClipboardCheck size={14}/>Ruaj procesverbalin</button>
        </form>
      </Modal>
      <Toast msg={toast}/>
    </div>
  );
}

function AdminReminders({members,live=null,events=seedEvents}){
  const unpaid=members.filter(m=>m.pay==="papaguar"&&!m.exempt);
  const [sentLocal,setSent]=useState([]);
  // Live mode: "sent" = members who already have an unread payment reminder in the app.
  const sent=live?live.remindedIds:sentLocal;
  const [toast,showToast]=useToast();
  async function sendReminder(id){
    const m=members.find(x=>x.id===id);
    if(live){if(await live.notify([id])) showToast(`Kujtesa u dërgua tek ${m?.name}!`);return;}
    setSent(prev=>[...prev,id]);
    showToast(`Kujtesa u dërgua tek ${m?.name}!`);
  }
  async function sendAll(){
    if(live){
      const ids=unpaid.map(m=>m.id).filter(id=>!sent.includes(id));
      if(!ids.length){showToast("Të gjithë e kanë marrë kujtesën.");return;}
      if(await live.notify(ids)) showToast(`Kujtesat u dërguan tek ${ids.length} anëtarë!`);
      return;
    }
    setSent(unpaid.map(m=>m.id));
    showToast(`Kujtesat u dërguan tek ${unpaid.length} anëtarë!`);
  }
  const upcoming=events.filter(e=>!e.past);
  const unregistered=members.filter(m=>upcoming[0]&&!upcoming[0].rsvp.includes(m.id));
  return(
    <div>
      <SectionTitle title="Kujtesat automatike" sub="Dërgo kujtesat dhe njoftime"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:24}}>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div>
              <div style={{fontWeight:700,fontSize:15}}>Kujtesë pagese</div>
              <div style={{fontSize:13,color:C.inkSoft,marginTop:2}}>{unpaid.length} anëtarë nuk kanë paguar</div>
            </div>
            {unpaid.length>0&&<button className="vv-btn" style={{fontSize:12,padding:"7px 14px"}} onClick={sendAll}><BellRing size={13}/>Dërgo të gjithëve</button>}
          </div>
          {unpaid.length===0?<div style={{color:C.green,fontSize:14,display:"flex",gap:8,alignItems:"center"}}><CheckCircle2 size={16}/>Të gjithë kanë paguar!</div>:
          <div style={{display:"grid",gap:8}}>
            {unpaid.map(m=>(
              <div key={m.id} style={{display:"flex",gap:10,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:13}}>{m.name}</div>
                  <div style={{fontSize:12,color:C.inkSoft}}>{m.email}</div>
                </div>
                {sent.includes(m.id)?
                  <span className="vv-chip" style={{background:"#E7F4ED",color:C.green}}><CheckCircle2 size={11}/>Dërguar</span>:
                  <button className="vv-btn ghost" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>sendReminder(m.id)}><Bell size={13}/>Kujtesë</button>
                }
                {m.phone&&<a className="vv-btn ghost" style={{fontSize:12,padding:"5px 10px",textDecoration:"none",color:"#1ebe5d"}} href={waReminderLink(m)} target="_blank" rel="noopener noreferrer" title="Dërgo në WhatsApp">WhatsApp</a>}
              </div>
            ))}
          </div>}
        </Card>
        <Card>
          <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Kujtesë eventi</div>
          {upcoming.slice(0,2).map(ev=>(
            <div key={ev.id} style={{padding:"12px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{fontWeight:600,fontSize:14}}>{ev.title}</div>
              <div style={{fontSize:12,color:C.inkSoft,marginTop:3}}>{ev.date} · {ev.rsvp.length} të regjistruar</div>
              {live
                // Real login: there is no automatic event message yet, so share it in the WhatsApp group.
                ?<a className="vv-btn ghost" style={{fontSize:12,padding:"5px 10px",marginTop:8,textDecoration:"none",color:"#1ebe5d",display:"inline-flex"}} target="_blank" rel="noopener noreferrer"
                    href={waLink(`📅 Kujtesë: ${ev.title}\n🕐 ${ev.date} · ${ev.time||""}\n📍 ${ev.place||""}\n\nRegjistrohu në platformë te "Eventet".`)}>WhatsApp: kujto grupin</a>
                :<button className="vv-btn ghost" style={{fontSize:12,padding:"5px 10px",marginTop:8}} onClick={()=>showToast(`Kujtesë u dërgua për "${ev.title}"!`)}><Bell size={13}/>Kujto të gjithë</button>}
            </div>
          ))}
          {upcoming.length===0&&<div style={{color:C.inkSoft,fontSize:13}}>Nuk ka evente të ardhshme.</div>}
        </Card>
      </div>
      <Card>
        <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Kujtesat e planifikuara</div>
        <div style={{display:"grid",gap:10}}>
          {(live?[
            // The two pg_cron jobs that really run (see migration 20261120000000).
            {type:"Pagesa",desc:"Kujtesë në aplikacion për kuotën e papaguar — automatikisht çdo 1 të muajit, ora 08:00",next:nextMonthStart(),icon:<CreditCard size={16}/>},
            {type:"Viti i ri",desc:"Kuotat e vitit të ri fillojnë si të papaguara",next:`01.01.${new Date().getFullYear()+1}`,icon:<Calendar size={16}/>},
          ]:[
            {type:"Pagesa",desc:"Kujtesë kuota papaguar — dërguar automatikisht çdo 1 të muajit",next:"01.07.2026",icon:<CreditCard size={16}/>},
            {type:"Mbledhja",desc:`Kujtesë 24h para eventit: "${upcoming[0]?.title||"-"}"`,next:upcoming[0]?.date||"-",icon:<Calendar size={16}/>},
            {type:"Ditëlindja",desc:"Urime ditëlindja automatike për anëtarët",next:"Gjatë gjithë vitit",icon:<Cake size={16}/>},
          ]).map((r,i)=>(
            <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${C.line}`}}>
              <div style={{width:36,height:36,borderRadius:8,background:C.paper,display:"flex",alignItems:"center",justifyContent:"center",color:C.red}}>{r.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:14}}>{r.type}</div>
                <div style={{fontSize:12,color:C.inkSoft,marginTop:2}}>{r.desc}</div>
              </div>
              <div style={{fontSize:12,color:C.inkSoft,textAlign:"right"}}>
                <div style={{fontWeight:600,color:C.ink}}>Radhës</div>
                <div>{r.next}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AdminGrowth({members=[],live=false}={}){
  // Real login: members by year joined; at least two points so the chart can be drawn.
  let GD=live?liveGrowthData(members):GROWTH_DATA;
  if(GD.length===1) GD=[{year:String(Number(GD[0].year)-1),count:0},...GD];
  if(!GD.length) return <div><SectionTitle title="Rritja e anëtarësisë" sub="Evoluimi i Pikës Zürich"/><Card><div style={{color:C.inkSoft}}>Ende nuk ka të dhëna.</div></Card></div>;
  const maxCount=Math.max(...GD.map(d=>d.count));
  const W=560,H=180,padX=40,padY=20;
  const pts=GD.map((d,i)=>{
    const x=padX+i*(W-padX*2)/(GD.length-1);
    const y=padY+(1-d.count/maxCount)*(H-padY*2)+padY;
    return[x,y,d];
  });
  const poly=pts.map(([x,y])=>`${x},${y}`).join(" ");
  const area=[`${pts[0][0]},${H}`,poly,`${pts[pts.length-1][0]},${H}`].join(" ");
  const newThisYear=GD[GD.length-1].count-GD[GD.length-2].count;
  return(
    <div>
      <SectionTitle title="Rritja e anëtarësisë" sub="Evoluimi historik i Pikës Zürich"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        <StatCard label={`Anëtarë ${GD[GD.length-1].year}`} value={GD[GD.length-1].count} color={C.red} icon={<Users size={26}/>}/>
        <StatCard label="Rritja këtë vit" value={`+${newThisYear}`} color={C.green} icon={<TrendingUp size={26}/>}/>
        <StatCard label="Viti i parë" value={GD.find(d=>d.count>0)?.year||"—"} icon={<Calendar size={26}/>}/>
      </div>
      <Card style={{marginBottom:20}}>
        <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>Rritja vjetore (2018–2026)</div>
        <svg width="100%" viewBox={`0 0 ${W} ${H+40}`} style={{overflow:"visible"}}>
          <defs>
            <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.red} stopOpacity="0.15"/>
              <stop offset="100%" stopColor={C.red} stopOpacity="0.01"/>
            </linearGradient>
          </defs>
          <polygon points={area} fill="url(#growthGrad)" style={{opacity:0,animation:"fadeUp .6s ease .8s both"}}/>
          <polyline points={poly} fill="none" stroke={C.red} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
            pathLength="1" strokeDasharray="1" strokeDashoffset="1"
            style={{animation:"drawLine 1.2s cubic-bezier(.4,0,.2,1) .1s forwards"}}/>
          {pts.map(([x,y,d],i)=>(
            <g key={i} style={{opacity:0,animation:`fadeUp .3s ease ${200+i*80}ms both`}}>
              <circle cx={x} cy={y} r={5} fill={C.red} stroke="#fff" strokeWidth={2.5}/>
              <text x={x} y={H+32} textAnchor="middle" fontSize={11} fill={C.inkSoft}>{d.year}</text>
              <text x={x} y={y-12} textAnchor="middle" fontSize={11} fill={C.red} fontWeight="700">{d.count}</text>
            </g>
          ))}
          <line x1={padX} y1={H} x2={W-padX} y2={H} stroke={C.line} strokeWidth={1}/>
        </svg>
      </Card>
      <Card p={0} style={{overflow:"hidden"}}>
        <div style={{padding:"14px 16px",fontWeight:700,borderBottom:`1px solid ${C.line}`}}>Historiku vjetor</div>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Viti</th><th className="vv-th">Anëtarë</th><th className="vv-th">Rritja</th><th className="vv-th">Progresi</th></tr></thead>
          <tbody>{[...GD].reverse().map((d,i,arr)=>{
            const prev=arr[i+1];
            const delta=prev?d.count-prev.count:0;
            return(
              <tr className="vv-row" key={d.year}>
                <td className="vv-td" style={{fontWeight:600}}>{d.year}</td>
                <td className="vv-td"><b>{d.count}</b></td>
                <td className="vv-td">{prev?<span className="vv-chip" style={{background:delta>0?"#E7F4ED":"#F3F2EF",color:delta>0?C.green:C.inkSoft}}>{delta>0?"+":""}{delta}</span>:"—"}</td>
                <td className="vv-td" style={{width:180}}>
                  <div style={{background:C.paper,borderRadius:999,height:8}}>
                    <div style={{width:`${d.count/maxCount*100}%`,height:"100%",background:C.red,borderRadius:999}}/>
                  </div>
                </td>
              </tr>
            );
          })}</tbody>
        </table>
      </Card>
    </div>
  );
}


function AdminTasks({members,meId=null,live=null}){
  const [localTasks,setLocalTasks]=useState(seedTasks);
  const allTasks=live?live.tasks:localTasks, setTasks=live?live.setTasks:setLocalTasks;
  const [onlyMine,setOnlyMine]=useState(false);
  const tasks=onlyMine?allTasks.filter(t=>t.assignee===meId):allTasks;
  const [open,setOpen]=useState(false);
  const [detail,setDetail]=useState(null);
  const [toast,showToast]=useToast();
  const [form,setForm]=useState({title:"",assignee:"",priority:"mesatare",due:"",note:"",col:"todo"});
  const [drag,setDrag]=useState(null);

  function move(id,col){
    setTasks(prev=>prev.map(t=>t.id===id?{...t,col}:t));
    showToast(col==="done"?"✓ Detyra u kompletua!":"Detyra u zhvendos.");
  }
  function addTask(e){
    e.preventDefault();
    if(!form.title){showToast("Shkruaj titullin");return;}
    setTasks(prev=>[...prev,{...form,id:Date.now(),assignee:+form.assignee||null}]);
    setOpen(false);
    setForm({title:"",assignee:"",priority:"mesatare",due:"",note:"",col:"todo"});
    showToast("Detyra u shtua!");
  }
  function deleteTask(id){
    setTasks(prev=>prev.filter(t=>t.id!==id));
    setDetail(null);
    showToast("Detyra u fshi.");
  }

  const colCounts=Object.fromEntries(TASK_COLS.map(c=>[c,tasks.filter(t=>t.col===c).length]));
  const mineFilter=meId?(
    <div style={{display:"flex",gap:8,marginBottom:14}}>
      {[[false,"Të gjitha"],[true,"Të miat"]].map(([v,l])=>(
        <button key={l} onClick={()=>setOnlyMine(v)} style={{padding:"7px 14px",borderRadius:8,border:`1px solid ${C.line}`,background:onlyMine===v?C.ink:"#fff",color:onlyMine===v?"#fff":C.inkSoft,fontWeight:600,fontSize:13}}>{l}</button>
      ))}
    </div>
  ):null;

  return(
    <div>
      <SectionTitle title="Detyrat" sub="Tabela Kanban e Pikës"
        action={<button className="vv-btn" onClick={()=>setOpen(true)}><Plus size={15}/>Shto detyrë</button>}/>
      {mineFilter}

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        {TASK_COLS.map(c=>(
          <StatCard key={c} label={TASK_COL_LABELS[c]} value={colCounts[c]} color={TASK_COL_COLORS[c]}/>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,alignItems:"start"}}>
        {TASK_COLS.map(col=>{
          const colTasks=tasks.filter(t=>t.col===col);
          const colColor=TASK_COL_COLORS[col];
          return(
            <div key={col}
              onDragOver={e=>{e.preventDefault();e.currentTarget.style.outline=`2px dashed ${colColor}`;}}
              onDragLeave={e=>{e.currentTarget.style.outline="none";}}
              onDrop={e=>{e.currentTarget.style.outline="none";if(drag&&drag!==col)move(drag.id,col);setDrag(null);}}
              style={{borderRadius:16,background:"rgba(23,18,16,.04)",padding:12,minHeight:160}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>
                  <div style={{width:10,height:10,borderRadius:"50%",background:colColor}}/>
                  <span style={{fontWeight:700,fontSize:14}}>{TASK_COL_LABELS[col]}</span>
                </div>
                <span className="vv-chip" style={{background:"rgba(23,18,16,.07)",color:C.inkSoft}}>{colTasks.length}</span>
              </div>
              <div style={{display:"grid",gap:9}}>
                {colTasks.map(t=>{
                  const assignee=members.find(m=>m.id===t.assignee);
                  const pcfg=PRIORITY_CFG[t.priority];
                  return(
                    <div key={t.id}
                      draggable
                      onDragStart={()=>setDrag({id:t.id,col})}
                      onDragEnd={()=>setDrag(null)}
                      onClick={()=>setDetail(t)}
                      style={{background:"#fff",borderRadius:12,padding:"12px 14px",cursor:"pointer",
                        border:`1px solid rgba(23,18,16,.07)`,
                        boxShadow:"0 1px 4px rgba(23,18,16,.06)",
                        transition:"transform .12s, box-shadow .12s",
                        borderLeft:`3px solid ${pcfg.color}`}}
                      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 6px 20px rgba(23,18,16,.10)";}}
                      onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 1px 4px rgba(23,18,16,.06)";}}>
                      <div style={{fontWeight:600,fontSize:13,marginBottom:8,lineHeight:1.4}}>{t.title}</div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
                        <span className="vv-chip" style={{background:pcfg.bg,color:pcfg.color,fontSize:10}}>{pcfg.label}</span>
                        {assignee&&<div style={{display:"flex",gap:5,alignItems:"center"}}>
                          <div style={{width:20,height:20,borderRadius:"50%",background:C.red,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700}}>{assignee.name[0]}</div>
                          <span style={{fontSize:11,color:C.inkSoft}}>{assignee.name.split(" ")[0]}</span>
                        </div>}
                      </div>
                      {t.due&&<div style={{fontSize:10,color:C.inkSoft,marginTop:6}}>📅 {t.due}</div>}
                    </div>
                  );
                })}
                {colTasks.length===0&&(
                  <div style={{textAlign:"center",padding:"24px 0",color:C.inkSoft,fontSize:13,borderRadius:10,border:`1.5px dashed rgba(23,18,16,.12)`}}>
                    Asnjë detyrë
                  </div>
                )}
              </div>
              {col!=="done"&&<button onClick={()=>{setForm(f=>({...f,col}));setOpen(true);}}
                style={{width:"100%",marginTop:10,padding:"8px",borderRadius:8,border:`1.5px dashed rgba(23,18,16,.15)`,background:"none",color:C.inkSoft,fontSize:13,fontWeight:600,cursor:"pointer",transition:"all .15s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=colColor;e.currentTarget.style.color=colColor;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(23,18,16,.15)";e.currentTarget.style.color=C.inkSoft;}}>
                + Shto këtu
              </button>}
            </div>
          );
        })}
      </div>

      {/* Detail modal */}
      {detail&&<Modal open={!!detail} onClose={()=>setDetail(null)} title={detail.title}>
        <div style={{display:"grid",gap:14}}>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <span className="vv-chip" style={{background:PRIORITY_CFG[detail.priority].bg,color:PRIORITY_CFG[detail.priority].color}}>{PRIORITY_CFG[detail.priority].label} prioritet</span>
            <span className="vv-chip" style={{background:"rgba(23,18,16,.07)",color:C.ink}}>{TASK_COL_LABELS[detail.col]}</span>
          </div>
          {detail.assignee&&<Field icon={<User size={15}/>} label="Caktuar tek" value={members.find(m=>m.id===detail.assignee)?.name||"—"}/>}
          {detail.due&&<Field icon={<Calendar size={15}/>} label="Afati" value={detail.due}/>}
          {detail.note&&<div style={{background:C.paper,borderRadius:10,padding:"12px 14px",fontSize:13,color:C.inkSoft,lineHeight:1.6}}>{detail.note}</div>}
          <div style={{borderTop:`1px solid ${C.line}`,paddingTop:14}}>
            <div style={{fontSize:12,fontWeight:700,color:C.inkSoft,textTransform:"uppercase",letterSpacing:".06em",marginBottom:10}}>Zhvendos tek</div>
            <div style={{display:"flex",gap:8}}>
              {TASK_COLS.filter(c=>c!==detail.col).map(c=>(
                <button key={c} className="vv-btn ghost" style={{flex:1,justifyContent:"center",fontSize:13}}
                  onClick={()=>{move(detail.id,c);setDetail(null);}}>
                  {TASK_COL_LABELS[c]}
                </button>
              ))}
            </div>
          </div>
          <button onClick={()=>deleteTask(detail.id)} style={{background:"none",border:"none",color:"#C8342B",fontSize:13,fontWeight:600,cursor:"pointer",textAlign:"left",padding:0}}>Fshi detyrën</button>
        </div>
      </Modal>}

      {/* Add modal */}
      <Modal open={open} onClose={()=>setOpen(false)} title="Shto detyrë të re">
        <form onSubmit={addTask} style={{display:"grid",gap:12}}>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Titulli *</label>
          <input className="vv-input" placeholder="Psh. Përgatit axhendën…" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Kolona</label>
            <select className="vv-input" value={form.col} onChange={e=>setForm(f=>({...f,col:e.target.value}))}>
              {TASK_COLS.map(c=><option key={c} value={c}>{TASK_COL_LABELS[c]}</option>)}
            </select></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Prioriteti</label>
            <select className="vv-input" value={form.priority} onChange={e=>setForm(f=>({...f,priority:e.target.value}))}>
              {Object.entries(PRIORITY_CFG).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
            </select></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Cakto tek</label>
            <select className="vv-input" value={form.assignee} onChange={e=>setForm(f=>({...f,assignee:e.target.value}))}>
              <option value="">— Pa caktuar</option>
              {members.filter(m=>m.status==="aktiv").map(m=><option key={m.id} value={m.id}>{m.name}</option>)}
            </select></div>
            <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Afati</label>
            <input className="vv-input" placeholder="dd.mm.yyyy" value={form.due} onChange={e=>setForm(f=>({...f,due:e.target.value}))}/></div>
          </div>
          <div><label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:4}}>Shënim</label>
          <textarea className="vv-input" rows={2} placeholder="Detaje shtesë…" value={form.note} onChange={e=>setForm(f=>({...f,note:e.target.value}))} style={{resize:"vertical"}}/></div>
          <button type="submit" className="vv-btn" style={{justifyContent:"center"}}><Plus size={14}/>Shto detyrën</button>
        </form>
      </Modal>

      <Toast msg={toast}/>
    </div>
  );
}

const memberTabs=[
  {key:"home",label:"Kreu",icon:<LayoutDashboard size={15}/>,section:"Anëtar"},
  {key:"profile",label:"Profili im",icon:<User size={15}/>},
  {key:"card",label:"Karta digjitale",icon:<BadgeCheck size={15}/>},
  {key:"invoices",label:"Faturat",icon:<CreditCard size={15}/>},
  {key:"events",label:"Eventet",icon:<Calendar size={15}/>,section:"Pjesëmarrja"},
  {key:"news",label:"Njoftimet",icon:<Newspaper size={15}/>},
  {key:"polls",label:"Sondazhet",icon:<ClipboardList size={15}/>},
  {key:"donate",label:"Dono",icon:<Heart size={15}/>,section:"Kontributi"},
  {key:"messages",label:"Mesazhe",icon:<MessageSquare size={15}/>},
  {key:"minutes",label:"Procesverbale",icon:<Scroll size={15}/>},
  {key:"tasks",label:"Detyrat e mia",icon:<ClipboardCheck size={15}/>},
  {key:"meso",label:"Mëso",icon:<BookOpen size={15}/>,section:"Edukimi"},
];
const adminTabs=[
  {key:"home",label:"Paneli",icon:<LayoutDashboard size={15}/>,section:"Kryesore"},
  {key:"members",label:"Anëtarët",icon:<Users size={15}/>},
  {key:"onboarding",label:"Onboarding",icon:<UserPlus size={15}/>},
  {key:"payments",label:"Pagesat",icon:<CreditCard size={15}/>},
  {key:"finance",label:"Financat",icon:<BarChart2 size={15}/>},
  {key:"growth",label:"Rritja",icon:<LineChart size={15}/>},
  {key:"events",label:"Eventet",icon:<Calendar size={15}/>,section:"Aktiviteti"},
  {key:"calendar",label:"Kalendari",icon:<CalendarCheck size={15}/>},
  {key:"checkin",label:"Check-in",icon:<UserCheck size={15}/>},
  {key:"elections",label:"Zgjedhjet",icon:<Zap size={15}/>,section:"Politika"},
  {key:"recruitment",label:"Rekrutimi",icon:<UserPlus size={15}/>},
  {key:"map",label:"Harta",icon:<MapPin size={15}/>},
  {key:"studentet",label:"Studentët",icon:<GraduationCap size={15}/>},
  {key:"rinia",label:"Rinia",icon:<Flame size={15}/>},
  {key:"marredheniet",label:"SP/VV",icon:<Globe size={15}/>},
  {key:"tasks",label:"Detyrat",icon:<ClipboardCheck size={15}/>,section:"Organizimi"},
  {key:"comms",label:"Komunikimi",icon:<Megaphone size={15}/>},
  {key:"polls",label:"Sondazhet",icon:<ClipboardList size={15}/>},
  {key:"donations",label:"Donacionet",icon:<Heart size={15}/>},
  {key:"reminders",label:"Kujtesat",icon:<BellRing size={15}/>},
  {key:"processverbal",label:"Procesverbalet",icon:<ClipboardCheck size={15}/>,section:"Arkiva"},
  {key:"requests",label:"Kërkesat",icon:<MessageSquare size={15}/>},
  {key:"archive",label:"Arkiva",icon:<Archive size={15}/>},
  {key:"settings",label:"Cilësimet",icon:<Settings size={15}/>,section:"Sistemi"},
];

export default function App(){
  // A shared link "?anetaresohu" (optionally "&ref=<member id>") opens the membership form directly.
  const [role,setRole]=useState(()=>{try{const sp=new URLSearchParams(window.location.search);
    return sp.has("anetaresohu")?"apply":["studentet","rinia"].includes(sp.get("informohu"))?"interest":null;}catch{return null;}});
  const [tab,setTab]=useState("home");
  // Demo data (demo role buttons): kept in this browser's localStorage.
  const [localMembers,setLocalMembers]=useLocalState("vv-members",seedMembers);
  const [localEvents,setLocalEvents]=useLocalState("vv-events",seedEvents);
  const [localAnnouncements,setLocalAnnouncements]=useLocalState("vv-announcements",seedAnnouncements);
  const [localPolls,setLocalPolls]=useLocalState("vv-polls",seedPolls);
  const [dark,setDark]=useState(false);
  const [lang,setLang]=useState("sq");
  const [showLogin,setShowLogin]=useState(false);
  const [showOnboarding,setShowOnboarding]=useState(false);
  const [authUser,setAuthUser]=useState(null);
  const [needsPassword,setNeedsPassword]=useState(()=>!!(supabase&&AUTH_LINK_TYPE));
  const [dbToast,showDbToast]=useToast();

  // Live data (real email login): read from and written to Supabase.
  const live=!!(authUser&&supabase);
  // Demo buttons have no real role: the demo admin gets full access.
  const staffRole=authUser?(authUser.staffRole||"member"):(role==="admin"?"admin":"member");
  // liveAdmin: logged in with a staff role AND currently in the management view.
  const liveAdmin=live&&staffRole!=="member"&&role==="admin";
  // Zgjedhjet is still demo content: hidden with a real login until it is built on real data.
  const myAdminTabs=tabsForRole(staffRole,adminTabs).filter(t=>!(live&&t.key==="elections"));
  // A tapped push notification opens its page (?tab=… or a message from the service worker).
  usePushOpenTab(live,(t)=>{setRole("member");setTab(t);});
  const [dbMembers,setDbMembers,dbMembersLoaded]=useDbTable("members",live,{
    // Members may only change their own basic data; payment, status and role need the 'members' permission.
    onUpdate:async(old,row)=>{
      if(liveAdmin&&hasPerm(staffRole,"members")) return false;
      const p={};
      for(const k of SELF_EDIT_FIELDS) if(old[k]!==row[k]) p[k]=row[k]??"";
      const {error}=await supabase.rpc("update_my_profile",{p});
      if(error) throw error;
      return true;
    },
  });
  const [dbEvents,setDbEvents]=useDbTable("events",live,{
    onUpdate:async(old,row)=>{
      if(liveAdmin&&hasPerm(staffRole,"events")) return false;
      const {error}=await supabase.rpc("set_rsvp",{p_event:row.id,p_going:row.rsvp.length>old.rsvp.length});
      if(error) throw error;
      return true;
    },
  });
  const [dbAnnouncements,setDbAnnouncements]=useDbTable("announcements",live);
  const [dbPolls,setDbPolls]=useDbTable("polls",live,{
    onUpdate:async(old,row)=>{
      if(liveAdmin&&hasPerm(staffRole,"comms")&&row.voted.length===old.voted.length) return false;
      const choice=["yes","no","abstain"].find(k=>row[k]>old[k]);
      if(!choice) return false;
      const {error}=await supabase.rpc("cast_vote",{p_poll:row.id,p_choice:choice});
      if(error) throw error;
      return true;
    },
  });
  const [dbApplications,setDbApplications]=useDbTable("applications",liveAdmin&&hasPerm(staffRole,"members"));
  const [dbDonations,setDbDonations]=useDbTable("donations",live);
  const livePayments=usePayments(live);
  const liveSettings=useSettings(live);
  const [dbRequests,setDbRequests]=useDbTable("requests",live);
  const [dbTasks,setDbTasks]=useDbTable("tasks",live,{
    // In the member view a task is only moved between columns, via RPC (members may not edit tasks).
    onUpdate:async(old,row)=>{
      if(liveAdmin) return false;
      if(old.col===row.col) return true;
      const {error}=await supabase.rpc("set_my_task_col",{p_task:row.id,p_col:row.col});
      if(error) throw error;
      return true;
    },
  });
  const liveNotifs=useNotifications(live);
  const myGroups=useMyGroups(live);

  const members=live?dbMembers:localMembers, setMembers=live?setDbMembers:setLocalMembers;
  // "past" follows the date: an event is past once its day is over, even if nobody ticked it.
  const events=(live?dbEvents:localEvents).map(e=>e.past||!isPastDate(e.date)?e:{...e,past:true});
  const setEvents=live?setDbEvents:setLocalEvents;
  const announcements=live?dbAnnouncements:localAnnouncements, setAnnouncements=live?setDbAnnouncements:setLocalAnnouncements;
  const polls=live?dbPolls:localPolls, setPolls=live?setDbPolls:setLocalPolls;
  const eventsAll=events, announcementsAll=announcements, pollsAll=polls;
  // One source for the membership-fee numbers (Paneli, Pagesat, Financat show the same figures).
  const quotaFee=live&&liveSettings.fee_override!=null?Number(liveSettings.fee_override):KUOTA;
  const quotaTarget=members.filter(m=>!m.exempt&&m.pay!=="liruar").length*quotaFee;
  const quotaCollected=live
    ?livePayments.payments.filter(p=>p.status==="konfirmuar"&&p.year===new Date().getFullYear()).reduce((s,p)=>s+p.amount,0)
    :members.filter(m=>m.pay==="paguar").length*KUOTA;

  useEffect(()=>{
    const h=e=>showDbToast(e.detail);
    window.addEventListener("vv-db-error",h);
    return()=>window.removeEventListener("vv-db-error",h);
  },[]);

  // Restore a saved Supabase session on page load (skipped for reset/invite links).
  useEffect(()=>{
    if(!supabase||AUTH_LINK_TYPE) return;
    let alive=true;
    supabase.auth.getSession().then(async({data})=>{
      if(!alive||!data.session) return;
      try{
        const profile=await loadProfile(data.session.user);
        if(alive&&profile){setAuthUser(profile);setRole(profile.role);setTab("home");}
      }catch{}
    });
    return()=>{alive=false;};
  },[]);

  // A role change by the admin reaches this person at once: menu and view switch without reloading.
  useMyRoleLive(authUser,profile=>{
    // null: the account was deleted by an admin → out at once.
    if(!profile){handleLogout();return;}
    setAuthUser(profile);
    setRole(profile.role);
    setTab("home");
    showDbToast(`Roli yt u ndryshua: ${STAFF_ROLES[profile.staffRole]||profile.staffRole}`);
  });

  async function finishPasswordSetup(){
    setNeedsPassword(false);
    try{
      const {data}=await supabase.auth.getUser();
      const profile=data.user?await loadProfile(data.user):null;
      if(profile){handleLogin(profile.role,profile);return;}
    }catch{}
    setShowLogin(true);
  }

  useEffect(()=>{
    const h=e=>{
      if(["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName))return;
      if(e.key==="d"){setDark(d=>!d);}
      if(e.key==="/"||e.key==="k"){e.preventDefault();window.dispatchEvent(new CustomEvent("vv-search-focus"));}
      if(e.key==="l"){setLang(l=>l==="sq"?"de":"sq");}
    };
    window.addEventListener("keydown",h);
    return()=>window.removeEventListener("keydown",h);
  },[]);

  // Simulated live votes: demo data only, never the real database.
  useEffect(()=>{
    const id=setInterval(()=>{
      setLocalPolls(prev=>prev.map(p=>{
        if(p.status!=="aktiv")return p;
        const r=Math.random();
        if(r<0.45)return{...p,yes:p.yes+1};
        if(r<0.70)return{...p,no:p.no+1};
        if(r<0.82)return{...p,abstain:p.abstain+1};
        return p;
      }));
    },3500);
    return()=>clearInterval(id);
  },[]);

  function handleLogin(r,auth=null){
    if(r==="apply"){setRole("apply");return;}
    // No more demo logins: the app shell opens only with a verified Supabase session/profile.
    if(!auth||!supabase) return;
    setAuthUser(auth);
    if(r==="member") setShowOnboarding(true);
    setRole(r);
    setTab("home");
  }
  function handleLogout(){
    if(authUser&&supabase) supabase.auth.signOut().catch(()=>{});
    setAuthUser(null);setRole(null);setTab("home");setShowLogin(false);
  }
  function handleRsvpChange(eventId,newRsvp){setEvents(prev=>prev.map(e=>e.id===eventId?{...e,rsvp:newRsvp}:e));}

  if(needsPassword) return <LangCtx.Provider value={lang}><div className={`vv${dark?" vv--dark":""}`}><style>{css}</style><SetPasswordScreen kind={AUTH_LINK_TYPE} onDone={finishPasswordSetup}/></div></LangCtx.Provider>;
  if(authUser&&authUser.mfaPending) return <LangCtx.Provider value={lang}><div className={`vv${dark?" vv--dark":""}`}><style>{css}</style><MfaChallengeScreen onCancel={handleLogout} onDone={async()=>{
    const {data}=await supabase.auth.getUser();const p=data.user?await loadProfile(data.user):null;
    if(p&&!p.mfaPending){setAuthUser(p);setRole(p.role);setTab("home");}}}/></div></LangCtx.Provider>;
  if(!role&&!showLogin) return <PublicHome onLogin={()=>setShowLogin(true)} onApply={()=>setRole("apply")}/>;
  if(!role&&showLogin) return <LangCtx.Provider value={lang}><div className={`vv${dark?" vv--dark":""}`}><style>{css}</style><Login onLogin={handleLogin} lang={lang} onLangToggle={()=>setLang(l=>l==="sq"?"de":"sq")} onBack={()=>setShowLogin(false)}/></div></LangCtx.Provider>;
  if(role==="interest") return <LangCtx.Provider value={lang}><div className={`vv${dark?" vv--dark":""}`}><style>{css}</style><OutreachInterestForm group={new URLSearchParams(window.location.search).get("informohu")} onBack={()=>{setRole(null);setShowLogin(false);}}/></div></LangCtx.Provider>;
  if(role==="apply") return <LangCtx.Provider value={lang}><div className={`vv${dark?" vv--dark":""}`}><style>{css}</style><MembershipApplyForm onBack={()=>{setRole(null);setShowLogin(false);}}/></div></LangCtx.Provider>;

  const demoMe=role==="member"?members.find(m=>m.id===5)||members[4]:members.find(m=>m.id===3)||members[2];
  // Real login: match the member record by email; if none exists yet, show a minimal profile instead of demo data.
  const me=!authUser?demoMe:(members.find(m=>(m.email||"").toLowerCase()===authUser.email.toLowerCase())
    ||{id:0,name:authUser.name,email:authUser.email,role:role==="admin"?"Administrator":"Anëtar",status:"aktiv",pay:"papaguar",kanton:"—",phone:"",joined:"—",prof:"",dob:""});

  // A member edits their own basic data (onboarding + Profili im).
  function saveMyProfile(fields){
    if(!me.id){showDbToast("Llogaria jote nuk është e lidhur me një anëtar. Kontakto kryesinë.");return false;}
    const clean=Object.fromEntries(Object.entries(fields).filter(([k])=>SELF_EDIT_FIELDS.includes(k)));
    setMembers(prev=>prev.map(m=>m.id===me.id?{...m,...clean}:m));
    return true;
  }

  // Real login: wait for the member row before showing the wizard, otherwise it restarts at step 1 when the data arrives.
  if(role==="member"&&showOnboarding&&live&&!dbMembersLoaded) return(
    <LangCtx.Provider value={lang}>
      <div className={`vv${dark?" vv--dark":""}`}>
        <style>{css}</style>
        <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",gap:10,color:C.inkSoft,fontSize:14}}>
          <RefreshCw size={16} className="vv-spin"/>Duke ngarkuar profilin…
        </div>
      </div>
    </LangCtx.Provider>
  );
  if(role==="member"&&showOnboarding) return(
    <LangCtx.Provider value={lang}>
      <div className={`vv${dark?" vv--dark":""}`}>
        <style>{css}</style>
        {/* key: remount once the real member row has loaded, so the form starts from the saved phone/kanton
            instead of the empty placeholder (otherwise "Vazhdo" would overwrite them with blanks). */}
        <OnboardingFlow
          key={me.id}
          me={me}
          onDone={()=>setShowOnboarding(false)}
          onSavePhone={(phone)=>saveMyProfile({phone})}
          onSaveProfile={saveMyProfile}
        />
      </div>
    </LangCtx.Provider>
  );

  function renderMemberTab(){
    // Group events/news/polls (Studentët, Rinia) only for members of that group; unapproved events for nobody.
    const events=eventsAll.filter(x=>visibleToMember(x,myGroups));
    const announcements=announcementsAll.filter(x=>visibleToMember(x,myGroups));
    const polls=pollsAll.filter(x=>visibleToMember(x,myGroups));
    switch(tab){
      case"home": return <>
        {live&&<PaymentReminderBanner notifs={liveNotifs.items.filter(n=>!n.read_at&&n.member_id===me.id&&n.kind==="kujtese_pagese")} paid={me.pay!=="papaguar"} onPay={()=>setTab("invoices")} onDismiss={liveNotifs.markAllRead}/>}
        {live&&<PushPrompt compact/>}
        {live&&<EventFeedbackPrompt me={me} events={events}/>}
        <MemberHome me={me} events={events} announcements={announcements} polls={polls} live={live}/>
      </>;
      case"profile": return <>{live&&<PushPrompt/>}{live&&staffRole!=="member"&&<MfaSetupCard/>}<MemberProfile me={me} onSave={saveMyProfile}/></>;
      case"invoices": return <MemberInvoices me={me} live={live?{payments:livePayments.payments,report:livePayments.report,settings:liveSettings}:null}/>;
      case"events": return <MemberEvents me={me} events={events} onRsvpChange={handleRsvpChange}/>;
      case"news": return <MemberNews announcements={announcements} docs={seedDocs} news={seedNews} live={live}/>;
      case"card": return <MemberCard me={me}/>;
      case"donate": return <MemberDonate me={me} live={live?{donations:dbDonations,setDonations:setDbDonations,settings:liveSettings}:null}/>;
      case"polls": return <MemberPolls me={me} polls={polls} setPolls={setPolls}/>;
      case"messages": return <MemberMessages me={me} live={live?{requests:dbRequests,setRequests:setDbRequests}:null}/>;
      // Real login: only the uploaded minutes/documents; the sample minutes are demo data.
      case"minutes": return live?<DocumentsPanel canManage={false}/>:<MemberMinutes members={members}/>;
      case"meso": return <MemberMeso/>;
      case"tasks": return <MemberTasks me={me} live={live?{tasks:dbTasks,setTasks:setDbTasks}:null}/>;
      default: return <MemberHome me={me} events={events} announcements={announcements} polls={polls} live={live}/>;
    }
  }

  function renderAdminTab(){
    // A tab this role may not open (e.g. via search) falls back to the dashboard.
    const allowed=myAdminTabs.some(t=>t.key===tab);
    switch(allowed?tab:"home"){
      case"home": if(OUTREACH_GROUPS[staffRole]) return <OutreachHome key={staffRole} group={staffRole} me={me} live={liveAdmin} onOpen={()=>setTab(staffRole)}/>;
        return <>{liveAdmin&&isFullAdmin(staffRole)&&<OutreachOverviewCard/>}<AdminHome members={members} events={events} live={liveAdmin} quota={{collected:quotaCollected,target:quotaTarget}} fullAdmin={isFullAdmin(staffRole)} payments={livePayments.payments}/></>;
      case"members": return <AdminMembers members={members} setMembers={setMembers} events={events} polls={polls} live={live}/>;
      case"onboarding": return <AdminOnboarding live={liveAdmin?{apps:dbApplications,setApps:setDbApplications,members,setMembers}:null}/>;
      case"payments": return <AdminPayments members={members} setMembers={setMembers} live={liveAdmin?livePayments:null} fee={quotaFee}/>;
      case"finance": return <>{liveAdmin&&<BudgetRequestsCard/>}<AdminFinance live={liveAdmin} quotaTarget={quotaTarget}/></>;
      case"events": return <>{liveAdmin&&<PendingGroupEvents events={events} setEvents={setEvents}/>}{liveAdmin&&<PastEventsFeedback events={events}/>}<AdminEvents events={events} setEvents={setEvents} members={members}/></>;
      case"calendar": return <AdminCalendar events={events}/>;
      case"checkin": return <AdminCheckin key={live?"live":"demo"} members={members} events={events} live={liveAdmin}/>;
      case"tasks": return OUTREACH_GROUPS[staffRole]&&liveAdmin?<GroupTasks group={staffRole} members={members} meId={me.id} live={{tasks:dbTasks,setTasks:setDbTasks}}/>:<AdminTasks members={members} meId={me.id} live={live?{tasks:dbTasks,setTasks:setDbTasks}:null}/>;
      case"comms": return <AdminComms members={members} announcements={announcements.filter(a=>!a.grupi)} setAnnouncements={setAnnouncements} live={liveAdmin} canDocs={hasPerm(staffRole,"documents")}/>;
      case"elections": return <AdminElections members={members}/>;
      case"polls": return <AdminPolls polls={polls} setPolls={setPolls}/>;
      case"donations": return <AdminDonations live={live?{donations:dbDonations,setDonations:setDbDonations}:null}/>;
      case"recruitment": return <AdminRecruitment apps={dbApplications} live={liveAdmin}/>;
      case"map": return <AdminMap members={members} live={liveAdmin}/>;
      case"processverbal": return liveAdmin?<DocumentsPanel canManage/>:<AdminProcessverbal/>;
      case"reminders": return <AdminReminders members={members} events={events} live={liveAdmin?{remindedIds:liveNotifs.remindedIds,notify:liveNotifs.notifyPayment}:null}/>;
      case"growth": return <AdminGrowth members={members} live={liveAdmin}/>;
      case"requests": return <AdminRequests live={live?{requests:dbRequests,setRequests:setDbRequests}:null}/>;
      case"studentet": case"rinia": case"marredheniet": return <AdminOutreach key={tab} group={tab} me={me} live={liveAdmin} events={events} announcements={announcements} polls={polls}/>;
      case"archive": return <AdminArchive live={liveAdmin}/>;
      case"settings": return <>{liveAdmin&&isFullAdmin(staffRole)&&<RoleManager/>}<AdminSettings members={members} live={liveAdmin}/></>;
      default: return <AdminHome members={members} events={events} live={liveAdmin}/>;
    }
  }

  return(
    <LangCtx.Provider value={lang}>
      <div className={`vv${dark?" vv--dark":""}`}>
        <style>{css}</style>
        <Shell
          role={role} tab={tab} setTab={setTab} onLogout={handleLogout}
          adminTabs={myAdminTabs} memberTabs={memberTabs}
          liveNotifs={live?{
            items:liveNotifs.items.filter(n=>n.member_id===me.id).map(n=>({id:n.id,type:n.kind==="aplikim_i_ri"?"member":n.kind==="kontakt_i_radhes"?"request":n.kind==="buxhet"||n.kind==="sondazh_i_ri"?"poll":n.kind==="event_i_ri"||n.kind==="njoftim_i_ri"?"event":"payment",title:n.title,body:n.body,time:timeAgo(n.created_at),read:!!n.read_at,
              // A new application opens Onboarding, a follow-up reminder the Studentët/Rinia page (management view only).
              // New event / announcement / poll (and a payment reminder) open the member page.
              go:role!=="admin"?(MEMBER_NOTIF_TAB[n.kind]||null):n.kind==="aplikim_i_ri"&&myAdminTabs.some(t=>t.key==="onboarding")?"onboarding"
                :n.kind==="kontakt_i_radhes"&&OUTREACH_GROUPS[staffRole]?staffRole
                :n.kind==="buxhet"?(OUTREACH_GROUPS[staffRole]?staffRole:myAdminTabs.some(t=>t.key==="finance")?"finance":null):null})),
            markAll:liveNotifs.markAllRead,
          }:null}
          meName={me.name} roleLabel={role==="admin"?STAFF_ROLES[staffRole]||"Administrator":"Anëtar"}
          onSwitchView={live&&staffRole!=="member"?()=>{setRole(r=>r==="admin"?"member":"admin");setTab("home");}:null}
          dark={dark} onToggleDark={()=>setDark(d=>!d)}
          lang={lang} onLangToggle={()=>setLang(l=>l==="sq"?"de":"sq")}
          members={members} events={events} announcements={announcements}
          meId={me.id}
        >
          {role==="member"?renderMemberTab():renderAdminTab()}
        </Shell>
        <Toast msg={dbToast}/>
      </div>
    </LangCtx.Provider>
  );
}

function OnboardingFlow({me,onDone,onSavePhone,onSaveProfile}){
  const TOTAL=4;
  const [step,setStep]=useState(0);
  const [phone,setPhone]=useState(me.phone||"");
  const [obName,setObName]=useState(me.name||"");
  const [obKanton,setObKanton]=useState(me.kanton&&me.kanton!=="—"?me.kanton:"");
  const [obErr,setObErr]=useState("");
  function confirmProfile(){
    if(obName.trim().length<2){setObErr("Shkruaj emrin dhe mbiemrin.");return;}
    setObErr("");
    if(onSaveProfile){
      const changed={};
      if(obName.trim()!==(me.name||"")) changed.name=obName.trim();
      if(obKanton!==(me.kanton||"")) changed.kanton=obKanton;
      if(phone.trim()!==(me.phone||"")) changed.phone=phone.trim();
      if(Object.keys(changed).length&&onSaveProfile(changed)===false) return;
    }else if(onSavePhone) onSavePhone(phone);
    next();
  }

  const next=()=>step<TOTAL-1?setStep(s=>s+1):onDone();
  const prev=()=>setStep(s=>Math.max(s-1,0));

  const features=[
    {icon:<Calendar size={20} color={C.red}/>,title:"Eventet",desc:"Regjistrohu në aktivitete dhe takime të pikës."},
    {icon:<BarChart2 size={20} color={C.red}/>,title:"Sondazhet",desc:"Voto në sondazhet e organizatës."},
    {icon:<Newspaper size={20} color={C.red}/>,title:"Njoftimet",desc:"Qëndro i informuar me lajme nga pika."},
    {icon:<Heart size={20} color={C.red}/>,title:"Donacionet",desc:"Mbaj zhvillimin e organizatës financiarisht."},
  ];

  const Dots=({override})=>(
    <div className="ob-steps" style={{marginBottom:28}}>
      {Array.from({length:TOTAL}).map((_,i)=>(
        <div key={i} className={`ob-step-dot${i===step?" active":""}`}
          style={override&&i===step?{background:override,width:24,borderRadius:4}:undefined}/>
      ))}
    </div>
  );

  const Hero=({stepNum,title,sub})=>(
    <div className="ob-card-hero">
      <Dots/>
      <div style={{color:"rgba(255,255,255,.65)",fontSize:11,fontWeight:700,letterSpacing:".09em",textTransform:"uppercase",marginBottom:8}}>Hapi {stepNum} nga {TOTAL}</div>
      <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:26,color:"#fff",lineHeight:1.1,marginBottom:sub?8:0}}>{title}</h2>
      {sub&&<p style={{color:"rgba(255,255,255,.75)",fontSize:13,lineHeight:1.55,position:"relative",zIndex:1,margin:0}}>{sub}</p>}
    </div>
  );

  return(
    <div className="ob-root">
      <div className="ob-wrap">
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div className="vv-emblem">VV</div>
          <div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:13,lineHeight:1}}>VETËVENDOSJE!</div>
            <div style={{fontSize:11,color:C.inkSoft}}>Pika Zürich</div>
          </div>
        </div>

        <div className="ob-card">

          {step===0&&<>
            <div className="ob-card-hero">
              <Dots/>
              <div style={{color:"rgba(255,255,255,.65)",fontSize:11,fontWeight:700,letterSpacing:".09em",textTransform:"uppercase",marginBottom:8}}>Hapi 1 nga {TOTAL}</div>
              <h1 style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:30,color:"#fff",lineHeight:1.05,marginBottom:10}}>Mirë se erdhe,<br/>{me.name.split(" ")[0]}!</h1>
              <p style={{color:"rgba(255,255,255,.8)",fontSize:14,lineHeight:1.6,position:"relative",zIndex:1,margin:0}}>Jeni anëtar i ri i Pikës Zürich. Ja çfarë ju pret në platformë.</p>
            </div>
            <div className="ob-card-body">
              <div className="ob-feature-grid">
                {features.map(f=>(
                  <div key={f.title} className="ob-feature">
                    <div style={{marginBottom:8}}>{f.icon}</div>
                    <div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{f.title}</div>
                    <div style={{color:C.inkSoft,fontSize:12,lineHeight:1.5}}>{f.desc}</div>
                  </div>
                ))}
              </div>
              <button className="vv-btn" style={{width:"100%",justifyContent:"center"}} onClick={next}>
                Fillo<ChevronRight size={15}/>
              </button>
            </div>
          </>}

          {step===1&&<>
            <Hero stepNum={2} title="Konfirmo profilin" sub="Verifikoni të dhënat tuaja bazike."/>
            <div className="ob-card-body">
              <div style={{display:"grid",gap:12,marginBottom:24}}>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:C.inkSoft,marginBottom:5,textTransform:"uppercase",letterSpacing:".07em"}}>Emri i plotë</div>
                  <div style={{display:"flex",alignItems:"center",gap:10,background:"#fff",borderRadius:10,border:`1.5px solid ${C.line}`,padding:"2px 14px 2px 10px"}}>
                    <User size={14} color={C.inkSoft}/>
                    <input className="vv-input" style={{border:"none",background:"transparent",padding:"9px 0",flex:1,fontSize:14}} placeholder="Emri dhe mbiemri" value={obName} onChange={e=>setObName(e.target.value)} autoComplete="name"/>
                  </div>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:C.inkSoft,marginBottom:5,textTransform:"uppercase",letterSpacing:".07em"}}>Email</div>
                  <div style={{display:"flex",alignItems:"center",gap:10,background:"#F8F7F3",borderRadius:10,padding:"11px 14px",border:`1px solid ${C.line}`}}>
                    <Mail size={14} color={C.inkSoft}/>
                    <span style={{fontSize:14,color:C.inkSoft,flex:1,wordBreak:"break-all"}}>{me.email}</span>
                    <BadgeCheck size={14} color={C.green}/>
                  </div>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:C.inkSoft,marginBottom:5,textTransform:"uppercase",letterSpacing:".07em"}}>Kantoni</div>
                  <div style={{display:"flex",alignItems:"center",gap:10,background:"#fff",borderRadius:10,border:`1.5px solid ${C.line}`,padding:"2px 14px 2px 10px"}}>
                    <MapPin size={14} color={C.inkSoft}/>
                    <select className="vv-input" style={{border:"none",background:"transparent",padding:"9px 0",flex:1,fontSize:14}} value={obKanton} onChange={e=>setObKanton(e.target.value)}>
                      <option value="">Zgjidh kantonin…</option>
                      {KANTON_OPTIONS.map(k=><option key={k}>{k}</option>)}
                      {obKanton&&!KANTON_OPTIONS.includes(obKanton)&&<option>{obKanton}</option>}
                    </select>
                  </div>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:C.inkSoft,marginBottom:5,textTransform:"uppercase",letterSpacing:".07em"}}>Numri i telefonit</div>
                  <div style={{display:"flex",alignItems:"center",gap:10,background:"#fff",borderRadius:10,border:`1.5px solid ${C.line}`,padding:"2px 14px 2px 10px"}}>
                    <Phone size={14} color={C.inkSoft}/>
                    <input className="vv-input" style={{border:"none",background:"transparent",padding:"9px 0",flex:1,fontSize:14}} type="tel" placeholder="+41 XX XXX XX XX" value={phone} onChange={e=>setPhone(e.target.value)}/>
                  </div>
                </div>
              </div>
              {obErr&&<div className="vv-login-err" role="alert" style={{marginBottom:12}}>{obErr}</div>}
              <div style={{display:"flex",gap:10}}>
                <button className="vv-btn ghost" style={{flex:1,justifyContent:"center"}} onClick={prev}><ChevronLeft size={15}/>Kthehu</button>
                <button className="vv-btn" style={{flex:2,justifyContent:"center"}} onClick={confirmProfile}>Konfirmo<ChevronRight size={15}/></button>
              </div>
            </div>
          </>}

          {step===2&&<>
            <Hero stepNum={3} title="Kuota e anëtarësimit" sub="Kontributi juaj mban organizatën aktive."/>
            <div className="ob-card-body">
              <div style={{background:"linear-gradient(135deg,#E7F4ED,#D5EEE1)",border:"1px solid rgba(30,138,76,.15)",borderRadius:14,padding:"18px 20px",display:"flex",alignItems:"center",gap:14,marginBottom:20}}>
                <div style={{width:44,height:44,borderRadius:12,background:C.green,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Banknote size={22} color="#fff"/>
                </div>
                <div>
                  <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:28,color:C.green,lineHeight:1}}>CHF 150</div>
                  <div style={{fontSize:12,color:C.inkSoft,marginTop:2}}>Kuota vjetore · 2026</div>
                </div>
                <div style={{marginLeft:"auto",background:me.pay==="papaguar"?"#FEF3C7":"#E7F4ED",border:`1px solid ${me.pay==="papaguar"?"#F59E0B":"#6EE7A0"}`,borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:700,color:me.pay==="papaguar"?"#92400E":C.green}}>{me.pay==="papaguar"?"Papaguar":"Paguar ✓"}</div>
              </div>
              <div style={{background:"#F8F7F3",borderRadius:12,padding:"16px 18px",marginBottom:16,border:`1px solid ${C.line}`}}>
                <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",color:C.inkSoft,marginBottom:12}}>Transfertë bankare</div>
                {[["Përfituesi","VV Pika Zürich"],["Qëllimi",`Kuota 2026 – ${me.name}`],["Shuma","CHF 150.00"]].map(([lbl,val])=>(
                  <div key={lbl} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"6px 0",borderBottom:`1px solid ${C.line}`}}>
                    <span style={{fontSize:12,color:C.inkSoft,fontWeight:600}}>{lbl}</span>
                    <span style={{fontSize:12,fontWeight:700,textAlign:"right",maxWidth:"62%"}}>{val}</span>
                  </div>
                ))}
              </div>
              <p style={{fontSize:12,color:C.inkSoft,lineHeight:1.55,marginBottom:20,display:"flex",gap:6,alignItems:"flex-start"}}>
                <AlertCircle size={13} style={{flexShrink:0,marginTop:1}}/>
                <span>Mund të paguani edhe me para në dorë në takimin e radhës ose me QR-kod. Administratori do t'ju konfirmojë pagesën.</span>
              </p>
              <div style={{display:"flex",gap:10}}>
                <button className="vv-btn ghost" style={{flex:1,justifyContent:"center"}} onClick={prev}><ChevronLeft size={15}/>Kthehu</button>
                <button className="vv-btn" style={{flex:2,justifyContent:"center"}} onClick={next}>E kuptova<ChevronRight size={15}/></button>
              </div>
            </div>
          </>}

          {step===3&&(
            <div className="ob-card-body" style={{textAlign:"center",padding:"52px 36px"}}>
              <div className="ob-done-icon" style={{width:80,height:80,borderRadius:"50%",background:"linear-gradient(135deg,#E7F4ED,#C8EBD7)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px"}}>
                <CheckCircle2 size={42} color={C.green}/>
              </div>
              <div className="ob-steps" style={{justifyContent:"center",marginBottom:24}}>
                {Array.from({length:TOTAL}).map((_,i)=>(
                  <div key={i} className={`ob-step-dot${i===step?" active":""}`}
                    style={{background:i===step?"#1E8A4C":"rgba(30,138,76,.25)",width:i===step?24:8,borderRadius:i===step?4:50}}/>
                ))}
              </div>
              <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:28,marginBottom:10}}>Gati, {me.name.split(" ")[0]}!</h2>
              <p style={{color:C.inkSoft,lineHeight:1.65,fontSize:14,marginBottom:32,maxWidth:320,margin:"0 auto 32px"}}>
                Mirë se erdhe në familjen e Pikës Zürich. Platforma është gati — eksploroni eventet, votoni në sondazhe dhe qëndroni të lidhur.
              </p>
              <button className="vv-btn" style={{justifyContent:"center",paddingLeft:28,paddingRight:28}} onClick={onDone}>
                <Zap size={15}/>Hyr në platformë
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

const OB_STAGES=[
  {key:"aplikim",label:"Aplikim",color:C.amber,bg:"#FEF3C7",border:"#F59E0B"},
  {key:"aprovuar",label:"Aprovuar",color:"#7C3AED",bg:"#EDE9FE",border:"#A78BFA"},
  {key:"pret_pagesen",label:"Pret pagesën",color:"#0369A1",bg:"#E0F2FE",border:"#38BDF8"},
  {key:"aktiv",label:"Aktiv",color:C.green,bg:"#E7F4ED",border:"#6EE7A0"},
  {key:"refuzuar",label:"Refuzuar",color:"#9F1239",bg:"#FFE4E6",border:"#FDA4AF"},
];
function obStage(key){return OB_STAGES.find(s=>s.key===key)||OB_STAGES[0];}

function AdminOnboarding({live=null}={}){
  const [localApps,setLocalApps]=useState(seedApplications);
  const apps=live?live.apps:localApps, setApps=live?live.setApps:setLocalApps;
  const [selected,setSelected]=useState(null);
  const [filter,setFilter]=useState("all");
  const [toast,showToast]=useToast();

  // Live mode: make sure an approved applicant has a member record (needed to log in and pay).
  function ensureMember(a,pay){
    const existing=live.members.find(m=>(m.email||"").toLowerCase()===a.email.toLowerCase());
    if(existing){
      if(pay&&existing.pay!==pay) live.setMembers(prev=>prev.map(m=>m.id===existing.id?{...m,pay}:m));
      return;
    }
    live.setMembers(prev=>[...prev,{id:Date.now(),name:a.name,email:a.email,phone:a.phone||"",kanton:a.kanton||"",prof:a.prof||"",dob:a.dob||"",
      role:"Anëtar",status:"aktiv",pay:pay||"papaguar",joined:new Date().toLocaleDateString("de-CH")}]);
  }
  async function inviteApplicant(a){
    showToast("Po krijohet llogaria dhe po dërgohet ftesa…");
    const r=await callCreateAccount({name:a.name,email:a.email,role:"member",mode:"invite"});
    showToast(r.ok?`Ftesa me detajet e pagesës u dërgua te ${a.email}.`:r.text);
    if(r.ok) setApps(prev=>prev.map(x=>x.id===a.id?{...x,inviteSent:todayCH()}:x));
  }
  // Live: the database creates the member and keeps the full form in member_details.
  async function approveLive(a){
    const {data,error}=await supabase.rpc("approve_application",{p_id:a.id});
    if(error){dbError(error,"Aplikimi nuk u aprovua.");return;}
    showToast(`Aplikimi u aprovua · anëtari #${data}`);
  }

  const counts=Object.fromEntries(OB_STAGES.map(s=>[s.key,apps.filter(a=>a.status===s.key).length]));
  const stageOrder=["aplikim","aprovuar","pret_pagesen","aktiv"];

  function move(id,newStatus){
    const today=new Date().toLocaleDateString("de-CH");
    setApps(prev=>prev.map(a=>a.id===id?{...a,status:newStatus,
      approvedDate:newStatus==="aprovuar"?today:a.approvedDate,
      paidDate:newStatus==="aktiv"?today:a.paidDate,
    }:a));
    setSelected(s=>s&&s.id===id?{...s,status:newStatus,
      approvedDate:newStatus==="aprovuar"?today:s.approvedDate,
      paidDate:newStatus==="aktiv"?today:s.paidDate,
    }:s);
    if(live&&newStatus==="aktiv"){const a=apps.find(x=>x.id===id);if(a) ensureMember(a,"paguar");}
    const labels={aprovuar:"Aplikimi u aprovua",pret_pagesen:"U shënua si pret pagesën",aktiv:"Anëtari u aktivizua",refuzuar:"Aplikimi u refuzua",aplikim:"U kthye në aplikim"};
    showToast(labels[newStatus]||"Statusi u ndryshua");
  }

  const visible=filter==="all"?apps.filter(a=>a.status!=="refuzuar"):apps.filter(a=>a.status===filter);

  const ACTIONS={
    aplikim:[live?{label:"Aprovo",cls:"grn",fn:approveLive}:{label:"Aprovo",cls:"grn",next:"aprovuar"},{label:"Refuzo",cls:"ghost",next:"refuzuar"}],
    aprovuar:[{label:live?"Krijo llogarinë (ftesë me email)":"Email mirëseardhjeje",cls:"ghost",fn:(a)=>live?inviteApplicant(a):showToast(`Email u dërgua tek ${a.email}`)},{label:"Shëno: pret pagesën",cls:"grn",next:"pret_pagesen"}],
    pret_pagesen:[{label:"Konfirmo pagesën ✓",cls:"grn",next:"aktiv"}],
    aktiv:[],
    refuzuar:[{label:"Rishiko",cls:"ghost",next:"aplikim"}],
  };

  const sel=selected?apps.find(a=>a.id===selected.id)||selected:null;

  return(
    <div style={{padding:24,maxWidth:1100,margin:"0 auto"}}>
      <SectionTitle title="Onboarding i anëtarëve të rinj" sub="Pipeline i aplikimeve dhe integrimit"/>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
        {[
          ["Aktive gjithsej",counts.aplikim+counts.aprovuar+counts.pret_pagesen,C.ink,"#F3F2EF"],
          ["Presin aprovim",counts.aplikim,C.amber,"#FEF3C7"],
          ["Pret pagesën",counts.pret_pagesen,"#0369A1","#E0F2FE"],
          ["U onboarduan",counts.aktiv,C.green,"#E7F4ED"],
        ].map(([lbl,val,col,bg])=>(
          <div key={lbl} style={{background:bg,borderRadius:14,padding:"16px 18px",border:`1px solid ${col}22`}}>
            <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".07em",color:col,marginBottom:6}}>{lbl}</div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:32,color:col,lineHeight:1}}>{val}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap"}}>
        {[["all","Të gjitha",null],["aplikim","Aplikim",counts.aplikim],["aprovuar","Aprovuar",counts.aprovuar],["pret_pagesen","Pret pagesën",counts.pret_pagesen],["aktiv","Aktiv",counts.aktiv],["refuzuar","Refuzuar",counts.refuzuar]].map(([k,l,c])=>(
          <button key={k} onClick={()=>setFilter(k)}
            style={{padding:"5px 14px",borderRadius:999,fontSize:12,fontWeight:600,border:"1.5px solid",
              borderColor:filter===k?C.red:"rgba(23,18,16,.12)",
              background:filter===k?C.red:"transparent",
              color:filter===k?"#fff":C.inkSoft,cursor:"pointer"}}>
            {l}{c!==null&&c!==undefined?" ("+c+")":""}
          </button>
        ))}
      </div>

      {/* Application rows */}
      <div style={{display:"grid",gap:8}}>
        {visible.length===0&&<div style={{textAlign:"center",padding:"40px",color:C.inkSoft,fontSize:14}}>Nuk ka aplikime.</div>}
        {visible.map(app=>{
          const st=obStage(app.status);
          const initials=app.name.split(" ").map(w=>w[0]).join("").slice(0,2);
          return(
            <div key={app.id} className="vv-card" style={{padding:"14px 18px",display:"flex",alignItems:"center",gap:14,cursor:"pointer"}}
              onClick={()=>setSelected(app)}
              onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(23,18,16,.10)"}
              onMouseLeave={e=>e.currentTarget.style.boxShadow=""}>
              <div style={{width:40,height:40,borderRadius:"50%",background:st.bg,border:`2px solid ${st.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,color:st.color,flexShrink:0}}>{initials}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:14}}>{app.name}</div>
                <div style={{fontSize:12,color:C.inkSoft,marginTop:2}}>{app.prof} · {app.kanton} · {app.applied}</div>
              </div>
              {app.referredBy&&<div style={{fontSize:11,color:C.inkSoft,display:"flex",alignItems:"center",gap:4,flexShrink:0,whiteSpace:"nowrap"}}><UserPlus size={11}/>{app.referredBy}</div>}
              <div style={{background:st.bg,color:st.color,border:`1px solid ${st.border}`,borderRadius:999,padding:"3px 10px",fontSize:11,fontWeight:700,flexShrink:0,whiteSpace:"nowrap"}}>{st.label}</div>
              <ChevronRight size={15} color={C.inkSoft} style={{flexShrink:0}}/>
            </div>
          );
        })}
      </div>

      {/* Detail modal */}
      {sel&&(
        <Modal open title={sel.name} onClose={()=>setSelected(null)}>
          <div style={{display:"grid",gap:20}}>

            {/* Pipeline progress */}
            <div>
              <div className="vv-eyebrow" style={{marginBottom:12}}>Faza e onboardingut</div>
              <div style={{display:"flex",alignItems:"center"}}>
                {stageOrder.map((sk,i)=>{
                  const s=obStage(sk);
                  const done=stageOrder.indexOf(sel.status)>=i&&sel.status!=="refuzuar";
                  return(
                    <React.Fragment key={sk}>
                      <div style={{textAlign:"center",flex:1}}>
                        <div style={{width:30,height:30,borderRadius:"50%",margin:"0 auto 5px",display:"flex",alignItems:"center",justifyContent:"center",background:done?s.color:"#E8E7E3",border:`2px solid ${done?s.color:"#D0CFC9"}`}}>
                          {done?<CheckCircle2 size={14} color="#fff"/>:<div style={{width:8,height:8,borderRadius:"50%",background:"#C0BDB8"}}/>}
                        </div>
                        <div style={{fontSize:10,fontWeight:600,color:done?s.color:C.inkSoft}}>{s.label}</div>
                      </div>
                      {i<stageOrder.length-1&&<div style={{height:2,flex:"0 0 16px",background:stageOrder.indexOf(sel.status)>i&&sel.status!=="refuzuar"?C.green:"#E0DFD9",marginBottom:14}}/>}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Personal info grid */}
            <div style={{background:"#F8F7F3",borderRadius:14,padding:"16px 18px"}}>
              <div className="vv-eyebrow" style={{marginBottom:12}}>Të dhënat personale</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px 20px"}}>
                {[[Mail,"Email",sel.email],[Phone,"Telefon",sel.phone],[MapPin,"Kantoni",sel.kanton],[User,"Profesioni",sel.prof],[Cake,"Datëlindja",sel.dob],[CalendarCheck,"Aplikoi",sel.applied]].map(([Icon,lbl,val])=>(
                  <div key={lbl} style={{display:"flex",alignItems:"flex-start",gap:8}}>
                    <Icon size={13} color={C.inkSoft} style={{marginTop:3,flexShrink:0}}/>
                    <div>
                      <div style={{fontSize:10,color:C.inkSoft,fontWeight:600,textTransform:"uppercase",letterSpacing:".06em"}}>{lbl}</div>
                      <div style={{fontSize:13,fontWeight:600,marginTop:1}}>{val||"—"}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <MembershipDetailsView data={sel}/>

            {/* Referral */}
            {sel.referredBy&&(
              <div style={{display:"flex",alignItems:"center",gap:10,background:"#E7F4ED",borderRadius:12,padding:"10px 14px",border:"1px solid #6EE7A044"}}>
                <UserPlus size={15} color={C.green}/>
                <span style={{fontSize:13,fontWeight:600,color:C.green}}>Referuar nga <b>{sel.referredBy}</b></span>
              </div>
            )}

            {/* Note */}
            {sel.note&&(
              <div>
                <div className="vv-eyebrow" style={{marginBottom:6}}>Arsyeja e aplikimit</div>
                <div style={{background:"#F8F7F3",borderRadius:12,padding:"12px 14px",fontSize:13,lineHeight:1.65,color:C.ink,fontStyle:"italic",borderLeft:`3px solid ${C.red}`}}>"{sel.note}"</div>
              </div>
            )}

            {/* Payment details — show when approved/waiting */}
            {(sel.status==="aprovuar"||sel.status==="pret_pagesen")&&(
              <div style={{background:"#E0F2FE",borderRadius:14,padding:"14px 16px",border:"1px solid #38BDF844"}}>
                <div className="vv-eyebrow" style={{color:"#0369A1",marginBottom:10}}>Detajet e pagesës — CHF 150</div>
                {[["Përfituesi","VV Pika Zürich"],["Qëllimi",`Kuota 2026 – ${sel.name}`],["Shuma","CHF 150.00"]].map(([lbl,val])=>(
                  <div key={lbl} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid rgba(3,105,161,.1)"}}>
                    <span style={{fontSize:12,color:"#0369A1",fontWeight:600}}>{lbl}</span>
                    <span style={{fontSize:12,fontWeight:700}}>{val}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Onboarding checklist */}
            <div>
              <div className="vv-eyebrow" style={{marginBottom:10}}>Kronologjia</div>
              {[
                {label:"Aplikimi u dërgua",date:sel.applied,done:true},
                {label:"Email falënderimi u dërgua (në shqyrtim)",date:sel.thanks_sent_at?new Date(sel.thanks_sent_at).toLocaleDateString("de-CH"):null,done:!!sel.thanks_sent_at},
                {label:"Aprovuar nga kryesia",date:sel.approvedDate,done:!!sel.approvedDate},
                {label:"Llogaria u krijua · email me detajet e pagesës",date:sel.inviteSent,done:!!sel.inviteSent},
                {label:"Pagesa e kuotës u konfirmua",date:sel.paidDate,done:!!sel.paidDate},
                {label:"Hyrje në platformë e aktivizuar",date:sel.paidDate,done:sel.status==="aktiv"},
              ].map((ev,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"5px 0",borderBottom:i<5?`1px solid ${C.line}`:"none"}}>
                  <div style={{width:20,height:20,borderRadius:"50%",flexShrink:0,background:ev.done?C.green:"#E8E7E3",display:"flex",alignItems:"center",justifyContent:"center",marginTop:1}}>
                    {ev.done?<CheckCircle2 size={11} color="#fff"/>:<div style={{width:6,height:6,borderRadius:"50%",background:"#C0BDB8"}}/>}
                  </div>
                  <div style={{flex:1}}>
                    <span style={{fontSize:13,fontWeight:ev.done?600:400,color:ev.done?C.ink:C.inkSoft}}>{ev.label}</span>
                    {ev.done&&ev.date&&<span style={{fontSize:11,color:C.inkSoft,marginLeft:8}}>{ev.date}</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            {ACTIONS[sel.status]&&ACTIONS[sel.status].length>0&&(
              <div style={{display:"flex",gap:10,flexWrap:"wrap",paddingTop:8,borderTop:`1px solid ${C.line}`}}>
                {ACTIONS[sel.status].map(act=>(
                  <button key={act.label} className={`vv-btn${act.cls===" ghost"?" ghost":act.cls==="ghost"?" ghost":act.cls==="grn"?" grn":""}`}
                    onClick={()=>{act.next?move(sel.id,act.next):act.fn&&act.fn(sel);}}>
                    {act.label}
                  </button>
                ))}
              </div>
            )}

          </div>
        </Modal>
      )}
      <Toast msg={toast}/>
    </div>
  );
}

/* ─── MESO SEED DATA ─────────────────────────────────────────────────────── */
const MESO_EVENTS=[
  // VV
  {id:1,cat:"vv",day:10,month:2,year:2005,title:"Themelimi i LVV",desc:"Albin Kurti themelon Lëvizjen VETËVENDOSJE! në Prishtinë si lëvizje qytetare për pavarësi dhe vetëvendosje të plotë."},
  {id:2,cat:"vv",day:1,month:2,year:2010,title:"Hyrja e parë në Kuvend",desc:"LVV hyn për herë të parë në Kuvendin e Kosovës me 10 deputetë pas suksesit në zgjedhjet parlamentare."},
  {id:3,cat:"vv",day:24,month:1,year:2014,title:"Aksioni i gazit lotsjellës",desc:"Deputetët e VV-së lëshojnë gaz lotsjellës në sallën e Kuvendit kundër marrëveshjes Beograd–Prishtinë, duke e bllokuar ratifikimin."},
  {id:4,cat:"vv",day:6,month:10,year:2019,title:"Fitoi zgjedhjet 2019",desc:"LVV del partia e parë në zgjedhjet parlamentare me 26% të votave — rezultat historik deri në atë kohë."},
  {id:5,cat:"vv",day:14,month:2,year:2021,title:"Fitoi zgjedhjet me 58%",desc:"VV fiton shumicë absolute historike — 58% e votave, fitore e paprecedentë në historinë politike të Kosovës."},
  {id:6,cat:"vv",day:22,month:3,year:2021,title:"Albin Kurti betohet Kryeministër",desc:"Albin Kurti betohet si Kryeministër i Kosovës për herë të dytë, duke formuar Qeverinë Kurti II me koalicion të qëndrueshëm."},
  // Kosova
  {id:7,cat:"ks",day:28,month:11,year:1443,title:"Skënderbeu kthehet në Shqipëri",desc:"Gjergj Kastrioti dezerton nga ushtria osmane në Betejën e Nishit dhe çliron Krujën — fillimi i rezistencës 25-vjeçare kundër Perandorisë Osmane."},
  {id:8,cat:"ks",day:5,month:3,year:1998,title:"Beteja e Prekaz — Rënia e Jasharajve",desc:"Forcat serbe sulmojnë familjen Jashari në Prekaz. Adem Jashari bie me gjithë familjen duke refuzuar kapitullimin. UÇK del hapur — fillimi i luftës çlirimtare."},
  {id:9,cat:"ks",day:15,month:1,year:1999,title:"Masakra e Reçakut",desc:"45 civilë shqiptarë u masakruan nga forcat policore serbe në fshatin Reçak — ngjarje që shpejtoi ndërhyrjen humanitare të NATO-s."},
  {id:10,cat:"ks",day:24,month:3,year:1999,title:"NATO fillon bombardimet",desc:"NATO nis Operacionin 'Allied Force' kundër Jugosllavisë — 78 ditë bombardimesh për të ndalur gjenocidin ndaj shqiptarëve të Kosovës."},
  {id:11,cat:"ks",day:10,month:6,year:1999,title:"Rezoluta 1244 e OKB-së",desc:"Këshilli i Sigurimit miraton Rezolutën 1244. Forcat ushtarake serbe tërhiqen nga Kosova. Kosova kalon nën administrimin e UNMIK-ut."},
  {id:12,cat:"ks",day:12,month:6,year:1999,title:"KFOR hyn në Kosovë",desc:"Forcat ndërkombëtare të NATO-s hyjnë në Kosovë — fillim i një faqeje të re pas dekadash shtypjeje dhe luftës çlirimtare."},
  {id:13,cat:"ks",day:17,month:2,year:2008,title:"Shpallja e Pavarësisë së Kosovës",desc:"Kuvendi i Kosovës shpall Pavarësinë e plotë. Kosova bëhet shteti i ri në Europë — i njohur nga mbi 100 vende anëtare të OKB-së."},
  {id:14,cat:"ks",day:9,month:4,year:2008,title:"Kushtetuta e Kosovës hyn në fuqi",desc:"Kushtetuta e Republikës së Kosovës hyn në fuqi, duke garantuar të drejtat themelore dhe pavarësinë institucionale të shtetit të ri."},
  {id:15,cat:"ks",day:28,month:11,year:1912,title:"Dita e Flamurit — 28 Nëntori",desc:"Data e shpalljes së Pavarësisë festohet edhe nga shqiptarët e Kosovës si Ditë e Flamurit Kombëtar Shqiptar."},
  // Shqipëria
  {id:16,cat:"al",day:28,month:11,year:1912,title:"Shpallja e Pavarësisë",desc:"Ismail Qemali ngre flamurin kuqezi në Vlorë dhe shpall Pavarësinë e Shqipërisë — dita e festës kombëtare, 28 Nëntori."},
  {id:17,cat:"al",day:29,month:11,year:1944,title:"Çlirimi i Shqipërisë",desc:"Shqipëria çlirohet plotësisht nga pushtimi nazifashist. Dita e Çlirimit festohet si ditë kombëtare."},
  {id:18,cat:"al",day:11,month:1,year:1946,title:"Republika Popullore e Shqipërisë",desc:"Shpallohet zyrtarisht Republika Popullore e Shqipërisë. Fillon periudha e regjimit komunist nën Enver Hoxhën, njëri nga më të izoluarit në botë."},
  {id:19,cat:"al",day:11,month:12,year:1990,title:"Themelimi i Partisë Demokratike",desc:"Studentët themelojnë Partinë Demokratike — fillimi i lëvizjes kundërkomuniste dhe tranzicionit demokratik në Shqipëri."},
  {id:20,cat:"al",day:20,month:2,year:1991,title:"Rrëzimi i bustit të Hoxhës",desc:"Protestuesit rrëzojnë bustin e Enver Hoxhës në sheshin kryesor të Tiranës — imazhi ikonik i rënies së komunizmit shqiptar."},
  {id:21,cat:"al",day:22,month:3,year:1992,title:"Zgjedhjet e para demokratike",desc:"Partia Demokratike fiton zgjedhjet e para pluraliste të lira. Fillon zyrtarisht tranzicioni demokratik i Shqipërisë."},
  {id:22,cat:"al",day:28,month:11,year:1998,title:"Kushtetuta e re e Shqipërisë",desc:"Shqipëria miraton Kushtetutën e re përmes referendumit kombëtar — themeli ligjor i demokracisë moderne shqiptare."},
];

const MESO_FIGURES=[
  {id:1,name:"Gjergj Kastrioti Skënderbeu",years:"~1405 – 1468",role:"Hero kombëtar",cat:"al",desc:"Bashkoi principatat shqiptare dhe bëri mur mbrojtës të Europës kundër Perandorisë Osmane për 25 vjet. Nofka 'Skënderbeu' i dhënë nga osmanët vetë."},
  {id:2,name:"Ismail Qemali",years:"1844 – 1919",role:"Pavarësia e Shqipërisë",cat:"al",desc:"Patrioti që ngriti flamurin kuqezi në Vlorë më 28 nëntor 1912 dhe shpalli Pavarësinë — themelues i shtetit shqiptar modern."},
  {id:3,name:"Naim Frashëri",years:"1846 – 1900",role:"Poeti kombëtar",cat:"al",desc:"Poeti i madh rilindas. Vepra 'Bagëti e Bujqësia' dhe 'Histori e Skënderbeut' janë kulm i letërsisë shqipe. Vëllai i Sami dhe Abdylit Frashëri."},
  {id:4,name:"Sami Frashëri",years:"1850 – 1904",role:"Ideologu i Rilindjes",cat:"al",desc:"Enciklopedist, gjuhëtar dhe ideologu kryesor i Lëvizjes Kombëtare. Autor i 'Shqipëria — ç'ka qenë, ç'është e ç'do të bëhetë'."},
  {id:5,name:"Fan S. Noli",years:"1882 – 1965",role:"Klerik · Politikan · Patriot",cat:"al",desc:"Peshkop Ortodoks, shkrimtar dhe politikan. Kreu 'Revolucionin e Qershorit' 1924. Themelues i Kishës Ortodokse Autoqefale Shqiptare."},
  {id:6,name:"Adem Jashari",years:"1955 – 1998",role:"Komandant legjendë i UÇK-ut",cat:"ks",desc:"Ra bashkë me 58 anëtarë të familjes në Prekaz, duke refuzuar kapitullimin. Simbol i pakompromisit dhe i lirisë së Kosovës — 'Epopeja e Jasharajve'."},
  {id:7,name:"Ibrahim Rugova",years:"1944 – 2006",role:"Presidenti i parë i Kosovës",cat:"ks",desc:"Lideri historik i LDK-së dhe i rezistencës paqësore gjatë viteve '90. Presidenti i parë i Kosovës së pavarur — 'Gandi i Ballkanit'."},
  {id:8,name:"Albin Kurti",years:"1975 –",role:"Kryetar LVV · Kryeministër",cat:"vv",desc:"Themelues i Lëvizjes VETËVENDOSJE! dhe Kryeministër i Kosovës. Ndërtoi lëvizjen nga rezistenca qytetare në parti qeverisëse me 58% të votave."},
];

const CAT_META={
  vv:{label:"VETËVENDOSJE!",color:C.red,bg:"#FDE8E7",border:"rgba(226,35,26,.2)",Icon:Flame},
  ks:{label:"Kosova",color:"#0369A1",bg:"#E0F2FE",border:"rgba(3,105,161,.2)",Icon:Flag},
  al:{label:"Shqipëria",color:"#7C3AED",bg:"#EDE9FE",border:"rgba(124,58,237,.2)",Icon:Scroll},
};
const KUIZ_PYETJET=[
  {q:"Në cilin vit u themelua Lëvizja VETËVENDOSJE!?",o:["2003","2005","2007","2010"],a:"2005"},
  {q:"Kush shpalli Pavarësinë e Shqipërisë më 28 nëntor 1912?",o:["Fan Noli","Naim Frashëri","Ismail Qemali","Sami Frashëri"],a:"Ismail Qemali"},
  {q:"Kur u shpall Pavarësia e Kosovës?",o:["10 qershor 1999","28 nëntor 2006","17 shkurt 2008","1 janar 2010"],a:"17 shkurt 2008"},
  {q:"Sa % votash mori VV në zgjedhjet e shkurtit 2021?",o:["42%","50%","58%","71%"],a:"58%"},
  {q:"Cili lider historik quhej 'Gandi i Ballkanit'?",o:["Adem Jashari","Ibrahim Rugova","Albin Kurti","Ismail Qemali"],a:"Ibrahim Rugova"},
  {q:"Kur filluan bombardimet e NATO-s kundër Jugosllavisë?",o:["15 janar 1999","10 shkurt 1999","24 mars 1999","5 prill 1999"],a:"24 mars 1999"},
  {q:"Çfarë ndodhi më 20 shkurt 1991 në Tiranë?",o:["Zgjedhjet e para","Themelimi i PD-së","Rrëzimi i bustit të Hoxhës","Shpallja e Kushtetutës"],a:"Rrëzimi i bustit të Hoxhës"},
  {q:"Sa vjet rezistoi Skënderbeu kundër pushtimit osman?",o:["10 vjet","15 vjet","25 vjet","35 vjet"],a:"25 vjet"},
  {q:"Kur ra Adem Jashari bashkë me familjen në Prekaz?",o:["15 janar 1998","5 mars 1998","24 mars 1999","28 nëntor 1997"],a:"5 mars 1998"},
  {q:"Cila është vepra kryesore e Naim Frashërit?",o:["Bagëti e Bujqësia","Himni i Flamurit","Fjala e Lirisë","Kanga e Sprasme"],a:"Bagëti e Bujqësia"},
  {q:"Kur u fut gazi lotsjellës në Kuvend nga deputetët e VV-së?",o:["2012","2013","2014","2015"],a:"2014"},
  {q:"Sa deputetë fitoi LVV në zgjedhjet e para parlamentare 2010?",o:["7","10","14","18"],a:"10"},
];

function MemberMeso(){
  const MONTHS=["","janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","nëntor","dhjetor"];
  const today=new Date();
  const td=today.getDate(),tm=today.getMonth()+1,ty=today.getFullYear();
  const todayEvents=MESO_EVENTS.filter(e=>e.day===td&&e.month===tm);

  // Next historical date countdown
  const nextEv=(()=>{
    const future=[...MESO_EVENTS].filter(e=>e.month*100+e.day>tm*100+td).sort((a,b)=>(a.month*100+a.day)-(b.month*100+b.day));
    const ev=future[0]||[...MESO_EVENTS].sort((a,b)=>(a.month*100+a.day)-(b.month*100+b.day))[0];
    const d=new Date(ty+(future.length?0:1),ev.month-1,ev.day);
    return{ev,days:Math.ceil((d-today)/86400000)};
  })();

  // Main tabs
  const [mainTab,setMainTab]=useState("ngjarjet");
  // Events tab state
  const [catF,setCatF]=useState("all");
  const [expanded,setExpanded]=useState(new Set());
  const [read,setRead]=useState(new Set());
  const [factEv,setFactEv]=useState(null);
  // Figure modal
  const [figSel,setFigSel]=useState(null);
  // Quiz state
  const [quizQs,setQuizQs]=useState([]);
  const [qi,setQi]=useState(0);
  const [score,setScore]=useState(0);
  const [picked,setPicked]=useState(null);
  const [done,setDone]=useState(false);

  function startQuiz(){
    const shuffled=[...KUIZ_PYETJET].sort(()=>Math.random()-.5).slice(0,6);
    setQuizQs(shuffled);setQi(0);setScore(0);setPicked(null);setDone(false);
  }
  function pickAnswer(o){
    if(picked)return;
    setPicked(o);
    const correct=o===quizQs[qi].a;
    if(correct)setScore(s=>s+1);
    setTimeout(()=>{
      if(qi+1>=quizQs.length){setDone(true);}
      else{setQi(q=>q+1);setPicked(null);}
    },1400);
  }
  function showFact(){
    const pool=catF==="all"?MESO_EVENTS:MESO_EVENTS.filter(e=>e.cat===catF);
    setFactEv(pool[Math.floor(Math.random()*pool.length)]);
  }
  function toggleExpand(id){
    setExpanded(s=>{const n=new Set(s);n.has(id)?n.delete(id):n.add(id);return n;});
    setRead(s=>{const n=new Set(s);n.add(id);return n;});
  }

  const evVisible=catF==="all"?MESO_EVENTS:MESO_EVENTS.filter(e=>e.cat===catF);
  const figVisible=catF==="all"?MESO_FIGURES:MESO_FIGURES.filter(f=>f.cat===catF);
  const CATS=[{k:"all",l:"Të gjitha"},{k:"vv",l:"VV"},{k:"ks",l:"Kosova"},{k:"al",l:"Shqipëria"}];
  const MAIN_TABS=[{k:"ngjarjet",l:"Ngjarjet"},{k:"figura",l:"Figura"},{k:"kuiz",l:"Kuiz"}];

  return(
    <div style={{padding:24,maxWidth:900,margin:"0 auto"}}>
      <SectionTitle title="Mëso" sub="Historia e lëvizjes, e Kosovës dhe e kombit shqiptar"/>

      {/* Sot në histori */}
      {todayEvents.length>0&&(
        <div style={{background:"linear-gradient(135deg,#D91E16,#8C1009)",borderRadius:18,padding:"22px 26px",marginBottom:20,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",right:-20,bottom:-60,fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:200,lineHeight:1,color:"rgba(255,255,255,.06)",pointerEvents:"none"}}>!</div>
          <div style={{color:"rgba(255,255,255,.7)",fontSize:11,fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",marginBottom:10}}>Sot në histori · {td} {MONTHS[tm]}</div>
          {todayEvents.map(e=>{
            const m=CAT_META[e.cat];
            return(<div key={e.id}>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6,flexWrap:"wrap"}}>
                <span style={{background:"rgba(255,255,255,.18)",borderRadius:6,padding:"2px 10px",fontSize:11,fontWeight:700,color:"#fff"}}>{m.label}</span>
                <span style={{color:"rgba(255,255,255,.6)",fontSize:12}}>{e.year} · {ty-e.year} vjet më parë</span>
              </div>
              <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:20,color:"#fff",marginBottom:4}}>{e.title}</div>
              <div style={{color:"rgba(255,255,255,.8)",fontSize:13,lineHeight:1.6}}>{e.desc}</div>
            </div>);
          })}
        </div>
      )}

      {/* Countdown to next date */}
      <div className="vv-card" style={{padding:"14px 18px",display:"flex",alignItems:"center",gap:14,marginBottom:20}}>
        <div style={{width:44,height:44,borderRadius:12,background:"#FEF3C7",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
          <Calendar size={20} color={C.amber}/>
        </div>
        <div style={{flex:1}}>
          <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".07em",color:C.inkSoft,marginBottom:2}}>Data tjetër historike</div>
          <div style={{fontWeight:700,fontSize:14}}>{nextEv.ev.title}</div>
          <div style={{fontSize:12,color:C.inkSoft}}>{nextEv.ev.day} {MONTHS[nextEv.ev.month]} · {nextEv.ev.year}</div>
        </div>
        <div style={{textAlign:"center",flexShrink:0}}>
          <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:32,color:C.amber,lineHeight:1}}>{nextEv.days}</div>
          <div style={{fontSize:11,color:C.inkSoft}}>ditë</div>
        </div>
      </div>

      {/* Main tab switcher */}
      <div style={{display:"flex",gap:6,marginBottom:20}}>
        {MAIN_TABS.map(({k,l})=>(
          <button key={k} onClick={()=>setMainTab(k)} style={{padding:"8px 22px",borderRadius:999,fontSize:13,fontWeight:600,border:"1.5px solid",cursor:"pointer",
            borderColor:mainTab===k?C.red:"rgba(23,18,16,.12)",background:mainTab===k?C.red:"transparent",color:mainTab===k?"#fff":C.inkSoft}}>
            {l}
          </button>
        ))}
      </div>

      {/* ── NGJARJET ── */}
      {mainTab==="ngjarjet"&&(<>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16,flexWrap:"wrap"}}>
          {CATS.map(({k,l})=>(
            <button key={k} onClick={()=>{setCatF(k);setFactEv(null);}} style={{padding:"5px 14px",borderRadius:999,fontSize:12,fontWeight:600,border:"1.5px solid",cursor:"pointer",
              borderColor:catF===k?"rgba(23,18,16,.4)":"rgba(23,18,16,.1)",background:catF===k?C.ink:"transparent",color:catF===k?"#fff":C.inkSoft}}>
              {l}
            </button>
          ))}
          <button onClick={showFact} style={{marginLeft:"auto",padding:"5px 14px",borderRadius:999,fontSize:12,fontWeight:600,border:"1.5px solid",cursor:"pointer",borderColor:"rgba(23,18,16,.1)",background:"transparent",color:C.inkSoft,display:"flex",alignItems:"center",gap:6}}>
            <Zap size={12}/> Fakt i rastit
          </button>
          <div style={{fontSize:12,color:C.inkSoft}}>{read.size}/{MESO_EVENTS.length} lexuar</div>
        </div>

        {/* Progress bar */}
        <div style={{height:4,borderRadius:2,background:"rgba(23,18,16,.08)",marginBottom:18,overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:2,background:C.red,width:`${(read.size/MESO_EVENTS.length)*100}%`,transition:"width .4s ease"}}/>
        </div>

        {/* Random fact spotlight */}
        {factEv&&(
          <div className="meso-fact vv-card" style={{padding:"16px 20px",marginBottom:16,border:`2px solid ${CAT_META[factEv.cat].border}`,background:CAT_META[factEv.cat].bg}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <Zap size={13} color={CAT_META[factEv.cat].color}/>
              <span style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".07em",color:CAT_META[factEv.cat].color}}>Fakt i rastit</span>
              <button onClick={()=>setFactEv(null)} style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer",color:C.inkSoft}}><X size={14}/></button>
            </div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:15,marginBottom:4}}>{factEv.title}</div>
            <div style={{fontSize:12,color:C.inkSoft,marginBottom:6}}>{factEv.day} {MONTHS[factEv.month]} {factEv.year}</div>
            <div style={{fontSize:13,color:C.ink,lineHeight:1.65}}>{factEv.desc}</div>
          </div>
        )}

        {/* Event cards */}
        <div style={{display:"grid",gap:10}}>
          {evVisible.map(ev=>{
            const meta=CAT_META[ev.cat];
            const IconC=meta.Icon;
            const isOpen=expanded.has(ev.id);
            const isRead=read.has(ev.id);
            return(
              <div key={ev.id} className="vv-card" style={{padding:"16px 20px",cursor:"pointer",border:isOpen?`1.5px solid ${meta.border}`:"",transition:"border .2s"}} onClick={()=>toggleExpand(ev.id)}>
                <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                  <div style={{width:38,height:38,borderRadius:10,background:meta.bg,border:`1px solid ${meta.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <IconC size={16} color={meta.color}/>
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:4,flexWrap:"wrap"}}>
                      <span style={{background:meta.bg,color:meta.color,border:`1px solid ${meta.border}`,borderRadius:999,padding:"1px 8px",fontSize:10,fontWeight:700}}>{meta.label}</span>
                      <span style={{fontSize:12,color:C.inkSoft}}>{ev.day} {MONTHS[ev.month]} {ev.year}</span>
                      {isRead&&<span style={{marginLeft:"auto",fontSize:11,color:C.green,fontWeight:600,display:"flex",alignItems:"center",gap:3}}><CheckCircle2 size={11}/>Lexuar</span>}
                    </div>
                    <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:14,color:C.ink}}>{ev.title}</div>
                    {isOpen&&<div style={{fontSize:13,color:C.inkSoft,lineHeight:1.65,marginTop:8}}>{ev.desc}</div>}
                  </div>
                  <ChevronDown size={15} color={C.inkSoft} style={{flexShrink:0,transition:"transform .2s",transform:isOpen?"rotate(180deg)":"rotate(0deg)"}}/>
                </div>
              </div>
            );
          })}
        </div>
      </>)}

      {/* ── FIGURA ── */}
      {mainTab==="figura"&&(<>
        <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
          {CATS.map(({k,l})=>(
            <button key={k} onClick={()=>setCatF(k)} style={{padding:"5px 14px",borderRadius:999,fontSize:12,fontWeight:600,border:"1.5px solid",cursor:"pointer",
              borderColor:catF===k?"rgba(23,18,16,.4)":"rgba(23,18,16,.1)",background:catF===k?C.ink:"transparent",color:catF===k?"#fff":C.inkSoft}}>
              {l}
            </button>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:14}}>
          {figVisible.map(fig=>{
            const meta=CAT_META[fig.cat];
            return(
              <div key={fig.id} className="vv-card" style={{padding:"18px 20px",cursor:"pointer"}}
                onClick={()=>setFigSel(fig)}
                onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(23,18,16,.12)"}
                onMouseLeave={e=>e.currentTarget.style.boxShadow=""}>
                <div style={{display:"flex",gap:12,alignItems:"flex-start",marginBottom:12}}>
                  <div style={{width:44,height:44,borderRadius:"50%",background:meta.bg,border:`2px solid ${meta.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <GraduationCap size={20} color={meta.color}/>
                  </div>
                  <div>
                    <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:14,lineHeight:1.2,marginBottom:2}}>{fig.name}</div>
                    <div style={{fontSize:11,color:C.inkSoft}}>{fig.years}</div>
                  </div>
                </div>
                <div style={{background:meta.bg,color:meta.color,border:`1px solid ${meta.border}`,borderRadius:8,padding:"3px 10px",fontSize:11,fontWeight:700,display:"inline-block",marginBottom:10}}>{fig.role}</div>
                <div style={{fontSize:12,color:C.inkSoft,lineHeight:1.6}}>{fig.desc}</div>
                <div style={{marginTop:12,fontSize:12,color:C.red,fontWeight:600,display:"flex",alignItems:"center",gap:4}}>Lexo më shumë <ChevronRight size={12}/></div>
              </div>
            );
          })}
        </div>
        {figSel&&(()=>{const meta=CAT_META[figSel.cat];return(
          <Modal open title={figSel.name} onClose={()=>setFigSel(null)}>
            <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:20}}>
              <div style={{width:60,height:60,borderRadius:"50%",background:meta.bg,border:`3px solid ${meta.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <GraduationCap size={28} color={meta.color}/>
              </div>
              <div>
                <div style={{fontSize:12,color:C.inkSoft,marginBottom:4}}>{figSel.years}</div>
                <div style={{background:meta.bg,color:meta.color,border:`1px solid ${meta.border}`,borderRadius:8,padding:"4px 12px",fontSize:12,fontWeight:700,display:"inline-block"}}>{figSel.role}</div>
              </div>
            </div>
            <div style={{fontSize:14,color:C.ink,lineHeight:1.75}}>{figSel.desc}</div>
            <div style={{marginTop:20,paddingTop:16,borderTop:`1px solid ${C.line}`}}>
              <div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".07em",color:C.inkSoft,marginBottom:10}}>Ngjarje të lidhura</div>
              {MESO_EVENTS.filter(e=>e.cat===figSel.cat).slice(0,3).map(e=>(
                <div key={e.id} style={{fontSize:13,padding:"6px 0",borderBottom:`1px solid ${C.line}`,color:C.inkSoft}}>
                  <span style={{fontWeight:600,color:C.ink}}>{e.title}</span> · {e.day} {MONTHS[e.month]} {e.year}
                </div>
              ))}
            </div>
          </Modal>
        );})()}
      </>)}

      {/* ── KUIZ ── */}
      {mainTab==="kuiz"&&(<>
        {quizQs.length===0&&(
          <div style={{textAlign:"center",padding:"48px 24px"}}>
            <div style={{width:72,height:72,borderRadius:"50%",background:"#FDE8E7",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
              <BookOpen size={32} color={C.red}/>
            </div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:24,marginBottom:10}}>Kuiz historik</div>
            <div style={{color:C.inkSoft,fontSize:14,lineHeight:1.65,maxWidth:340,margin:"0 auto 28px"}}>6 pyetje nga historia e VV-së, Kosovës dhe Shqipërisë. Sa mirë e njeh historinë?</div>
            <button className="vv-btn" style={{justifyContent:"center",paddingLeft:32,paddingRight:32}} onClick={startQuiz}><Zap size={15}/>Fillo kuizin</button>
          </div>
        )}
        {quizQs.length>0&&!done&&(()=>{
          const q=quizQs[qi];
          return(
            <div style={{maxWidth:560,margin:"0 auto"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <span style={{fontSize:13,fontWeight:600,color:C.inkSoft}}>Pyetja {qi+1} nga {quizQs.length}</span>
                <span style={{fontSize:13,fontWeight:700,color:C.green}}>{score} ✓</span>
              </div>
              <div style={{height:6,borderRadius:3,background:"rgba(23,18,16,.08)",marginBottom:24,overflow:"hidden"}}>
                <div style={{height:"100%",borderRadius:3,background:C.red,width:`${(qi/quizQs.length)*100}%`,transition:"width .4s"}}/>
              </div>
              <div className="vv-card" style={{padding:"24px"}}>
                <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:18,marginBottom:24,lineHeight:1.35}}>{q.q}</div>
                {q.o.map(o=>{
                  let cls="meso-opt";
                  if(picked){if(o===q.a)cls+=" correct";else if(o===picked)cls+=" wrong";}
                  return(<button key={o} className={cls} disabled={!!picked} onClick={()=>pickAnswer(o)}>{o}</button>);
                })}
              </div>
            </div>
          );
        })()}
        {done&&(
          <div style={{textAlign:"center",padding:"48px 24px"}}>
            <div style={{width:80,height:80,borderRadius:"50%",background:score>=5?"#E7F4ED":"#FEF3C7",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
              <Star size={36} color={score>=5?C.green:C.amber}/>
            </div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:32,marginBottom:6}}>{score}/{quizQs.length}</div>
            <div style={{fontSize:15,color:C.inkSoft,marginBottom:8}}>
              {score===quizQs.length?"Perfekt! Historiani i pikës 🏆":score>=4?"Shumë mirë! Vazhdo kështu.":score>=2?"Mirë, por ka vend për tu përmirësuar.":"Lexo seksionin 'Ngjarjet' dhe provo sërish!"}
            </div>
            <div style={{display:"flex",gap:10,justifyContent:"center",marginTop:24,flexWrap:"wrap"}}>
              <button className="vv-btn" onClick={startQuiz}><RefreshCw size={14}/>Provo sërish</button>
              <button className="vv-btn ghost" onClick={()=>{setQuizQs([]);setDone(false);}}>Kthehu</button>
            </div>
          </div>
        )}
      </>)}
    </div>
  );
}

const MSG_TYPES=["Pyetje për pagesën","Pyetje për anëtarësinë","Sugjerim","Kërkesë informacioni","Tjetër"];
const seedMemberRequests=[
  {id:"q1",type:"Pyetje për pagesën",msg:"Si mund ta paguaj kuotën në dy këste?",date:"15.06.2026 10:22",status:"pret",reply:""},
];
function MemberMessages({me,live=null}){
  const [localReqs,setLocalReqs]=useState(seedMemberRequests);
  const reqs=live?live.requests:localReqs, setReqs=live?live.setRequests:setLocalReqs;
  const [type,setType]=useState(MSG_TYPES[0]);
  const [msg,setMsg]=useState("");
  const [toast,showToast]=useToast();

  function send(){
    if(!msg.trim())return;
    const now=new Date();
    const d=`${now.toLocaleDateString("de-CH")} ${now.getHours().toString().padStart(2,"0")}:${now.getMinutes().toString().padStart(2,"0")}`;
    if(live&&!me.id){showToast("Llogaria jote nuk është e lidhur me një anëtar.");return;}
    setReqs(prev=>[live
      ?{id:Date.now(),memberId:me.id,from:me.name,email:me.email,type,msg:msg.trim(),date:d,status:"pret",reply:""}
      :{id:Date.now().toString(),type,msg:msg.trim(),date:d,status:"pret",reply:""},
      ...prev]);
    setMsg("");
    showToast("Mesazhi u dërgua te kryesia ✓");
  }

  const STATUS={pret:{label:"Pret",bg:"#FEF3C7",color:C.amber},u_pergjigj:{label:"U përgjigj",bg:"#E7F4ED",color:C.green},mbyllur:{label:"Mbyllur",bg:"#F3F2EF",color:C.inkSoft}};

  return(
    <div style={{padding:24,maxWidth:720,margin:"0 auto"}}>
      <SectionTitle title="Mesazhe me kryesinë" sub="Dërgo pyetje ose kërkesa direkt te ekipi i pikës"/>

      {/* Form */}
      <div className="vv-card" style={{padding:"20px 24px",marginBottom:24}}>
        <div style={{fontWeight:700,fontSize:14,marginBottom:14,display:"flex",alignItems:"center",gap:8}}><MessageSquare size={15} color={C.red}/>Mesazh i ri</div>
        <div style={{marginBottom:12}}>
          <div style={{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:".07em",color:C.inkSoft,marginBottom:6}}>Lloji</div>
          <select className="vv-input" value={type} onChange={e=>setType(e.target.value)} style={{width:"100%"}}>
            {MSG_TYPES.map(t=><option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:".07em",color:C.inkSoft,marginBottom:6}}>Mesazhi</div>
          <textarea className="vv-input" rows={3} style={{width:"100%",resize:"vertical"}} placeholder="Shkruaj mesazhin tënd këtu…" value={msg} onChange={e=>setMsg(e.target.value)}/>
        </div>
        <button className="vv-btn" onClick={send} disabled={!msg.trim()}><Send size={14}/>Dërgo</button>
      </div>

      {/* History */}
      <div style={{fontWeight:700,fontSize:14,marginBottom:12}}>Historiku i mesazheve</div>
      {reqs.length===0?<div style={{color:C.inkSoft,fontSize:14,textAlign:"center",padding:32}}>Nuk ke dërguar asnjë mesazh ende.</div>:(
        <div style={{display:"grid",gap:12}}>
          {newestFirst(reqs).map(r=>{
            const s=STATUS[r.status]||STATUS.pret;
            return(
              <div key={r.id} className="vv-card" style={{padding:"16px 20px"}}>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,marginBottom:10}}>
                  <div>
                    <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{r.type}</div>
                    <div style={{fontSize:11,color:C.inkSoft}}>{r.date}</div>
                  </div>
                  <div style={{background:s.bg,color:s.color,borderRadius:999,padding:"3px 10px",fontSize:11,fontWeight:700,flexShrink:0}}>{s.label}</div>
                </div>
                <div style={{fontSize:13,color:C.inkSoft,lineHeight:1.65,background:"#F8F7F3",borderRadius:10,padding:"10px 12px",borderLeft:`3px solid ${C.line}`}}>{r.msg}</div>
                {r.reply&&(
                  <div style={{marginTop:10,fontSize:13,lineHeight:1.65,background:"#E7F4ED",borderRadius:10,padding:"10px 12px",borderLeft:`3px solid #6EE7A0`}}>
                    <div style={{fontSize:11,fontWeight:700,color:C.green,marginBottom:4}}>Përgjigja e kryesisë</div>
                    {r.reply}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      <Toast msg={toast}/>
    </div>
  );
}

function MemberMinutes({members}){
  const [sel,setSel]=useState(null);
  const [toast,showToast]=useToast();
  return(
    <div style={{padding:24,maxWidth:800,margin:"0 auto"}}>
      <SectionTitle title="Procesverbalet" sub="Vendimet dhe raportet e mbledhjeve të pikës"/>
      <div style={{display:"grid",gap:14}}>
        {seedMinutes.map(m=>(
          <div key={m.id} className="vv-card" style={{padding:"18px 22px",cursor:"pointer"}}
            onClick={()=>setSel(m)}
            onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(23,18,16,.1)"}
            onMouseLeave={e=>e.currentTarget.style.boxShadow=""}>
            <div style={{display:"flex",alignItems:"flex-start",gap:14}}>
              <div style={{width:44,height:44,borderRadius:12,background:"#EDE9FE",border:"1px solid rgba(124,58,237,.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Scroll size={20} color="#7C3AED"/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:5,flexWrap:"wrap"}}>
                  <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:15}}>{m.title}</div>
                  <div style={{background:"#E7F4ED",color:C.green,borderRadius:999,padding:"2px 10px",fontSize:11,fontWeight:700}}>{m.status==="final"?"Final":"Draft"}</div>
                </div>
                <div style={{fontSize:12,color:C.inkSoft,display:"flex",gap:14,flexWrap:"wrap"}}>
                  <span style={{display:"flex",alignItems:"center",gap:4}}><Calendar size={11}/>{m.date}</span>
                  <span style={{display:"flex",alignItems:"center",gap:4}}><MapPin size={11}/>{m.place}</span>
                  <span style={{display:"flex",alignItems:"center",gap:4}}><Users size={11}/>{m.present.length} të pranishëm</span>
                </div>
                <div style={{marginTop:8,fontSize:12,color:C.inkSoft}}>
                  <span style={{fontWeight:600}}>Vendime:</span> {m.decisions.join(" · ")}
                </div>
              </div>
              <ChevronRight size={15} color={C.inkSoft} style={{flexShrink:0,marginTop:4}}/>
            </div>
          </div>
        ))}
      </div>

      {sel&&(
        <Modal open title={sel.title} onClose={()=>setSel(null)}>
          <div style={{display:"grid",gap:18}}>
            <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
              <Field icon={<Calendar size={14}/>} label="Data" value={sel.date}/>
              <Field icon={<MapPin size={14}/>} label="Vendi" value={sel.place}/>
            </div>
            <div>
              <div className="vv-eyebrow" style={{marginBottom:10}}>Të pranishëm ({sel.present.length})</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {sel.present.map(id=>{
                  const mb=members.find(x=>x.id===id);
                  return mb?(
                    <div key={id} style={{background:"#F3F2EF",borderRadius:999,padding:"4px 12px",fontSize:12,fontWeight:600}}>{mb.name}</div>
                  ):null;
                })}
              </div>
            </div>
            <div>
              <div className="vv-eyebrow" style={{marginBottom:10}}>Vendimet e mbledhjes</div>
              {sel.decisions.map((d,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"8px 0",borderBottom:i<sel.decisions.length-1?`1px solid ${C.line}`:"none"}}>
                  <div style={{width:22,height:22,borderRadius:"50%",background:"#E7F4ED",border:"1.5px solid #6EE7A0",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <CheckCircle2 size={12} color={C.green}/>
                  </div>
                  <span style={{fontSize:13,lineHeight:1.6,paddingTop:2}}>{d}</span>
                </div>
              ))}
            </div>
            <div style={{paddingTop:4,borderTop:`1px solid ${C.line}`,display:"flex",gap:10}}>
              <button className="vv-btn ghost" onClick={()=>showToast("PDF u dërgua në email tënd ✓")}><Download size={14}/>Shkarko PDF</button>
              <button className="vv-btn ghost" onClick={()=>showToast("Procesverbali u nda me WhatsApp ✓")}><Globe size={14}/>Ndaj</button>
            </div>
          </div>
        </Modal>
      )}
      <Toast msg={toast}/>
    </div>
  );
}

/* ── Supabase auth ─────────────────────────────────────────────────────────
   Config comes from .env.local (VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY).
   Without it, supabase stays null and only the demo role buttons work. */
const AUTH_LINK_TYPE=(()=>{try{const m=window.location.hash.match(/type=(recovery|invite)/);return m?m[1]:null;}catch{return null;}})();
const SUPABASE_URL=import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase=SUPABASE_URL&&SUPABASE_KEY?createClient(SUPABASE_URL,SUPABASE_KEY):null;

async function loadProfile(user){
  const {data,error}=await supabase.from("profiles").select("role,full_name,deleted_at").eq("id",user.id).maybeSingle();
  if(error) throw error;
  // A deleted account (waiting 30 days for final deletion) may not enter.
  if(!data||data.deleted_at) return null;
  // role: which shell to show ("admin" for every staff role); staffRole: the real role from the database.
  const staffRole=STAFF_ROLES[data.role]?data.role:"member";
  // Two-step verification: with an active authenticator the second step must be done first.
  let mfaPending=false;
  try{const {data:aal}=await supabase.auth.mfa.getAuthenticatorAssuranceLevel();mfaPending=!!aal&&aal.nextLevel==="aal2"&&aal.currentLevel!=="aal2";}catch{}
  return {id:user.id,role:staffRole==="member"?"member":"admin",staffRole,email:user.email,name:(data.full_name||"").trim()||nameFromEmail(user.email),mfaPending};
}

// "egzont.demiri@x.ch" -> "Egzont Demiri" (used only when the profile has no full_name)
function nameFromEmail(email){
  const local=String(email||"").split("@")[0].replace(/[0-9]+/g," ");
  const name=local.split(/[._\-+\s]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1).toLowerCase()).join(" ");
  return name||"Anëtar";
}

function authErrorText(error){
  const msg=(error&&error.message)||"";
  if(/invalid login credentials/i.test(msg)) return "Email ose fjalëkalim i gabuar.";
  if(/banned/i.test(msg)) return "Kjo llogari është çaktivizuar. Kontakto kryesinë e Pikës.";
  if(/email not confirmed/i.test(msg)) return "Konfirmo fillimisht email-in tënd.";
  if(/password should be at least/i.test(msg)) return "Fjalëkalimi duhet të ketë të paktën 8 karaktere.";
  if(/rate limit|too many/i.test(msg)) return "Shumë tentativa. Provo përsëri pas pak minutash.";
  if(/failed to fetch|network/i.test(msg)) return "Nuk ka lidhje me serverin. Kontrollo internetin.";
  return "Diçka shkoi keq. Provo përsëri.";
}

function LoginForm({onLogin}){
  const [mode,setMode]=useState("login");
  const [email,setEmail]=useState("");
  const [pw,setPw]=useState("");
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  const [info,setInfo]=useState("");

  async function submit(e){
    e.preventDefault();
    setErr("");setInfo("");
    if(!supabase){setErr("Hyrja nuk është e disponueshme për momentin. Provo përsëri më vonë.");return;}
    if(!email.trim()){setErr("Shkruaj email-in.");return;}
    if(mode==="reset"){
      setBusy(true);
      const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin});
      setBusy(false);
      if(error){setErr(authErrorText(error));return;}
      setInfo("Nëse ky email është i regjistruar, të dërguam një link për të vendosur fjalëkalim të ri.");
      return;
    }
    if(!pw){setErr("Shkruaj fjalëkalimin.");return;}
    setBusy(true);
    try{
      const {data,error}=await supabase.auth.signInWithPassword({email:email.trim(),password:pw});
      if(error){setErr(authErrorText(error));return;}
      const profile=await loadProfile(data.user);
      if(!profile){await supabase.auth.signOut();setErr("Llogaria jote nuk është aktivizuar ende. Kontakto kryesinë e Pikës.");return;}
      onLogin(profile.role,profile);
    }catch(ex){setErr(authErrorText(ex));}
    finally{setBusy(false);}
  }

  return(
    <form className="vv-login-form" onSubmit={submit} noValidate>
      <div>
        <label htmlFor="vv-login-email">Email</label>
        <input id="vv-login-email" className="vv-input" type="email" autoComplete="email" placeholder="emri@shembull.ch" value={email} onChange={e=>setEmail(e.target.value)} disabled={busy}/>
      </div>
      {mode==="login"&&(
        <div>
          <label htmlFor="vv-login-pw">Fjalëkalimi</label>
          <input id="vv-login-pw" className="vv-input" type="password" autoComplete="current-password" placeholder="••••••••" value={pw} onChange={e=>setPw(e.target.value)} disabled={busy}/>
        </div>
      )}
      {err&&<div className="vv-login-err" role="alert">{err}</div>}
      {info&&<div className="vv-login-ok" role="status">{info}</div>}
      <button type="submit" className="vv-btn" style={{width:"100%",justifyContent:"center"}} disabled={busy}>
        {busy?<RefreshCw size={15} className="vv-spin"/>:mode==="login"?<KeyRound size={15}/>:<Mail size={15}/>}
        {mode==="login"?"Hyr":"Dërgo linkun"}
      </button>
      <button type="button" className="vv-login-link" onClick={()=>{setMode(m=>m==="login"?"reset":"login");setErr("");setInfo("");}}>
        {mode==="login"?"Harrove fjalëkalimin?":"← Kthehu te hyrja"}
      </button>
    </form>
  );
}

function SetPasswordScreen({kind,onDone}){
  const [pw,setPw]=useState("");
  const [pw2,setPw2]=useState("");
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  async function submit(e){
    e.preventDefault();
    setErr("");
    if(pw.length<8){setErr("Fjalëkalimi duhet të ketë të paktën 8 karaktere.");return;}
    if(pw!==pw2){setErr("Fjalëkalimet nuk përputhen.");return;}
    setBusy(true);
    const {error}=await supabase.auth.updateUser({password:pw});
    setBusy(false);
    if(error){setErr(authErrorText(error));return;}
    try{window.history.replaceState(null,"",window.location.pathname);}catch{}
    onDone();
  }
  return(
    <div style={{minHeight:"100vh",background:C.paper,padding:20,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:420,width:"100%"}}>
        <Card p={32}>
          <div className="vv-eyebrow" style={{marginBottom:6}}>{kind==="invite"?"Mirë se erdhe":"Rivendos fjalëkalimin"}</div>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:22,marginBottom:20}}>Vendos fjalëkalimin tënd</h2>
          <form className="vv-login-form" onSubmit={submit} noValidate>
            <div><label htmlFor="vv-new-pw">Fjalëkalimi i ri</label>
              <input id="vv-new-pw" className="vv-input" type="password" autoComplete="new-password" value={pw} onChange={e=>setPw(e.target.value)} disabled={busy}/></div>
            <div><label htmlFor="vv-new-pw2">Përsërite fjalëkalimin</label>
              <input id="vv-new-pw2" className="vv-input" type="password" autoComplete="new-password" value={pw2} onChange={e=>setPw2(e.target.value)} disabled={busy}/></div>
            {err&&<div className="vv-login-err" role="alert">{err}</div>}
            <button type="submit" className="vv-btn" style={{width:"100%",justifyContent:"center"}} disabled={busy}>
              <KeyRound size={15}/>Ruaj dhe hyr
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}

/* ── Live data (Supabase) ──────────────────────────────────────────────────
   Used only after a real email login. Each table keeps the fields needed for
   access rules as real columns (cols) and everything else in `extra` (jsonb),
   so the existing screens keep working with the same object shapes.
   useDbTable returns [rows,setRows] just like useState: setRows diffs the old
   and new arrays and writes inserts/updates/deletes to the database. */
const DB_TABLES={
  members:{cols:{name:"name",email:"email",status:"status",pay:"pay"},order:["id",true]},
  events:{cols:{title:"title",public:"public",rsvp:"rsvp"},order:["id",true]},
  announcements:{cols:{title:"title"},order:["id",false]},
  polls:{cols:{question:"question",status:"status",yes:"yes",no:"no",abstain:"abstain",voted:"voted"},order:["id",false]},
  applications:{cols:{name:"name",email:"email",status:"status"},order:["id",true]},
  donations:{cols:{amount:"amount",memberId:"member_id",status:"status"},order:["id",false]},
  requests:{cols:{status:"status",memberId:"member_id"},order:["id",false]},
  tasks:{cols:{title:"title",col:"col",assignee:"assignee"},order:["id",true]},
};

function dbToRow(table,rec){
  const {cols}=DB_TABLES[table];
  const row={...(rec.extra||{}),id:Number(rec.id)};
  for(const [key,col] of Object.entries(cols)){
    let v=rec[col];
    if(col==="amount"&&v!=null) v=Number(v);
    if(col==="member_id"&&v!=null) v=Number(v);
    if(Array.isArray(v)) v=v.map(Number);
    row[key]=v;
  }
  return row;
}
function rowToDb(table,row){
  const {cols}=DB_TABLES[table];
  const rec={id:row.id},extra={};
  for(const [k,v] of Object.entries(row)){
    if(k==="id") continue;
    if(cols[k]) rec[cols[k]]=v===undefined?null:v;
    else if(v!==undefined) extra[k]=v;
  }
  rec.extra=extra;
  return rec;
}

function dbError(err,fallback="Ndryshimi nuk u ruajt. Provo përsëri."){
  console.error("[supabase]",err);
  const msg=(err&&err.message)||"";
  const text=/already voted/i.test(msg)?"Ke votuar tashmë në këtë sondazh."
    :/no member record/i.test(msg)?"Llogaria jote nuk është e lidhur me një anëtar. Kontakto kryesinë."
    :/row-level security|permission/i.test(msg)?"Nuk ke leje për këtë veprim."
    :/duplicate key/i.test(msg)?"Ky rekord ekziston tashmë (p.sh. email i përsëritur)."
    :/failed to fetch|network/i.test(msg)?"Nuk ka lidhje me serverin. Kontrollo internetin."
    :fallback;
  window.dispatchEvent(new CustomEvent("vv-db-error",{detail:text}));
}

async function syncTableDiff(table,prev,next,hooks={}){
  const prevById=new Map(prev.map(r=>[r.id,r]));
  const nextIds=new Set(next.map(r=>r.id));
  for(const row of next){
    const old=prevById.get(row.id);
    if(!old){
      const {error}=await supabase.from(table).insert(rowToDb(table,row));
      if(error) throw error;
    }else if(old!==row&&JSON.stringify(old)!==JSON.stringify(row)){
      const handled=hooks.onUpdate?await hooks.onUpdate(old,row):false;
      if(handled) continue;
      const rec=rowToDb(table,row);delete rec.id;
      const {error}=await supabase.from(table).update(rec).eq("id",row.id);
      if(error) throw error;
    }
  }
  for(const old of prev){
    if(!nextIds.has(old.id)){
      const {error}=await supabase.from(table).delete().eq("id",old.id);
      if(error) throw error;
    }
  }
}

function useDbTable(table,enabled,hooks){
  const [rows,setRowsState]=useState([]);
  const [loaded,setLoaded]=useState(false);
  const rowsRef=useRef([]);
  const hooksRef=useRef(hooks);
  hooksRef.current=hooks;

  async function reload(){
    const [col,asc]=DB_TABLES[table].order;
    const {data,error}=await supabase.from(table).select("*").order(col,{ascending:asc});
    if(error){dbError(error,"Të dhënat nuk u ngarkuan.");return;}
    const r=(data||[]).map(rec=>dbToRow(table,rec));
    rowsRef.current=r;setRowsState(r);setLoaded(true);
  }

  useEffect(()=>{
    if(!enabled||!supabase){rowsRef.current=[];setRowsState([]);setLoaded(false);return;}
    reload();
  },[table,enabled]);

  // Realtime: reload when anyone changes this table. While our own writes are
  // still being sent, wait and reload once they are done.
  const pendingRef=useRef(0),staleRef=useRef(false);
  useRealtime(table,enabled,()=>{
    if(pendingRef.current){staleRef.current=true;return;}
    reload();
  });

  function setRows(updater){
    const prev=rowsRef.current;
    const next=typeof updater==="function"?updater(prev):updater;
    if(next===prev) return;
    rowsRef.current=next;setRowsState(next);
    pendingRef.current++;
    syncTableDiff(table,prev,next,hooksRef.current||{})
      .catch(err=>{dbError(err);staleRef.current=true;})
      .finally(()=>{
        pendingRef.current--;
        if(!pendingRef.current&&staleRef.current){staleRef.current=false;reload();}
      });
  }
  return [rows,setRows,loaded,reload];
}

// Payments are only reported by members and confirmed by admins, so they get a small dedicated hook.
function usePayments(enabled){
  const [payments,setPayments]=useState([]);
  async function reload(){
    const {data,error}=await supabase.from("payments").select("*").order("created_at",{ascending:false});
    if(error){dbError(error,"Pagesat nuk u ngarkuan.");return;}
    // member_id is null once the member was deleted for good (payment kept for the finances).
    setPayments((data||[]).map(p=>({...p,amount:Number(p.amount),member_id:p.member_id==null?null:Number(p.member_id)})));
  }
  useEffect(()=>{if(enabled&&supabase) reload(); else setPayments([]);},[enabled]);
  useRealtime("payments",enabled,reload);
  async function report(memberId,amount,method="online"){
    const {error}=await supabase.from("payments").insert({member_id:memberId,year:new Date().getFullYear(),amount,method,status:"ne_pritje"});
    if(error){dbError(error,"Pagesa nuk u regjistrua.");return false;}
    await reload();return true;
  }
  async function setStatus(id,status){
    const {error}=await supabase.from("payments").update({status}).eq("id",id);
    if(error){dbError(error);return false;}
    await reload();return true;
  }
  return {payments,report,setStatus,reload};
}

async function sendInvite(email,name){
  const {data,error}=await supabase.functions.invoke("invite-member",{body:{email,name,redirectTo:window.location.origin}});
  if(error){
    let code="";
    try{const body=await error.context.json();code=body.error;}catch{}
    if(code==="already_registered") return {ok:false,text:`${email} ka tashmë llogari.`};
    if(code==="not_admin") return {ok:false,text:"Vetëm administratorët mund të dërgojnë ftesa."};
    console.error("[invite]",error);
    return {ok:false,text:"Ftesa nuk u dërgua. Provo përsëri."};
  }
  return {ok:!!(data&&data.ok),text:`Ftesa u dërgua te ${email}.`};
}

function todayCH(){return new Date().toLocaleDateString("de-CH",{day:"2-digit",month:"2-digit",year:"numeric"});}

function PendingPayments({members,payments,onConfirm,onReject}){
  const pending=payments.filter(p=>p.status==="ne_pritje");
  if(!pending.length) return null;
  const nameOf=id=>id==null?"Anëtar i fshirë":(members.find(m=>m.id===id)||{}).name||`Anëtari #${id}`;
  return(
    <Card p={0} style={{overflow:"hidden",marginBottom:20,border:"1.5px solid #FCD34D"}}>
      <div style={{padding:"14px 18px",background:"#FEF3C7",display:"flex",alignItems:"center",gap:8}}>
        <AlertCircle size={16} color="#92400E"/>
        <b style={{color:"#92400E",fontSize:14}}>Pagesa në pritje të konfirmimit ({pending.length})</b>
      </div>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Anëtari</th><th className="vv-th">Referenca</th><th className="vv-th">Viti</th><th className="vv-th">Shuma</th><th className="vv-th">Mënyra</th><th className="vv-th">Data</th><th className="vv-th"></th></tr></thead>
          <tbody>{pending.map(p=>(
            <tr className="vv-row" key={p.id}>
              <td className="vv-td" style={{fontWeight:600}}>{nameOf(p.member_id)}</td>
              <td className="vv-td" style={{fontFamily:"monospace",fontSize:13}}>{payRef(p.member_id,p.year)}</td>
              <td className="vv-td">{p.year}</td>
              <td className="vv-td" style={{fontWeight:700}}>CHF {p.amount}</td>
              <td className="vv-td" style={{textTransform:"capitalize"}}>{p.method}</td>
              <td className="vv-td" style={{color:C.inkSoft}}>{new Date(p.created_at).toLocaleDateString("de-CH")}</td>
              <td className="vv-td">
                <div style={{display:"flex",gap:6,justifyContent:"flex-end"}}>
                  <button className="vv-btn grn" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>onConfirm(p)}><CheckCircle2 size={13}/>Konfirmo</button>
                  <button className="vv-btn ghost" style={{fontSize:12,padding:"6px 12px"}} onClick={()=>onReject(p)}>Refuzo</button>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </Card>
  );
}

/* ── TWINT to a private number (live mode) ────────────────────────────────
   Members send money in their TWINT app to the number stored in settings,
   with their personal reference as the message, then click "Kam paguar".
   An admin checks the TWINT app and confirms in Pagesat. */
function useSettings(enabled){
  const [settings,setSettings]=useState({});
  useEffect(()=>{
    if(!enabled||!supabase){setSettings({});return;}
    supabase.from("settings").select("key,value").then(({data,error})=>{
      if(error){dbError(error,"Cilësimet nuk u ngarkuan.");return;}
      setSettings(Object.fromEntries((data||[]).map(r=>[r.key,r.value])));
    });
  },[enabled]);
  return settings;
}

function payRef(memberId,year=new Date().getFullYear()){
  const id=Number(memberId)||0;
  return `VV-${id<1000?String(id).padStart(3,"0"):id}-${year}`;
}

function CopyRow({label,value,big=false}){
  const [copied,setCopied]=useState(false);
  async function copy(){
    try{await navigator.clipboard.writeText(value);setCopied(true);setTimeout(()=>setCopied(false),1500);}catch{}
  }
  return(
    <div className="vv-twint-row">
      <div style={{minWidth:0}}>
        <div className="vv-twint-label">{label}</div>
        <div className={big?"vv-twint-value big":"vv-twint-value"}>{value}</div>
      </div>
      <button type="button" className="vv-btn ghost" style={{fontSize:12,padding:"6px 10px",flexShrink:0}} onClick={copy}>
        {copied?<><CheckCircle2 size={13}/>Kopjuar</>:"Kopjo"}
      </button>
    </div>
  );
}

function TwintLivePanel({number,amount,reference,onPaid}){
  // No TWINT number set (e.g. during tests): the member only reports the payment, the board confirms it.
  if(!number) return(
    <div style={{display:"grid",gap:14}}>
      <div style={{background:"#F8F7F3",borderRadius:16,padding:"18px 16px",display:"grid",gap:8}}>
        <CopyRow label="Shuma" value={`CHF ${amount}`}/>
        <CopyRow label="Referenca" value={reference}/>
      </div>
      <div style={{fontSize:13,color:C.inkSoft,lineHeight:1.6}}>Mënyrën e pagesës ta jep kryesia e Pikës. Pasi të kesh paguar, kliko <b>Kam paguar</b>.</div>
      <button className="vv-btn" style={{width:"100%",justifyContent:"center"}} onClick={onPaid}><CheckCircle2 size={15}/>Kam paguar</button>
      <div style={{fontSize:12,color:C.inkSoft,textAlign:"center"}}>Pagesa shfaqet si <b>Paguar</b> pasi kryesia ta konfirmojë.</div>
    </div>
  );
  return(
    <div style={{display:"grid",gap:14}}>
      <div style={{background:"#FF690014",borderRadius:16,padding:"18px 16px"}}>
        <div style={{fontWeight:800,fontSize:18,color:"#FF6900",fontFamily:"'Archivo',sans-serif",marginBottom:12,textAlign:"center"}}>TWINT</div>
        <div style={{display:"grid",gap:8}}>
          <CopyRow label="Dërgo te numri" value={number} big/>
          <CopyRow label="Shuma" value={`CHF ${amount}`}/>
          <CopyRow label="Mesazhi / referenca" value={reference}/>
        </div>
      </div>
      <ol className="vv-twint-steps">
        <li>Hap aplikacionin <b>TWINT</b> dhe zgjidh <b>Dërgo para</b>.</li>
        <li>Shkruaj numrin <b>{number}</b> dhe shumën <b>CHF {amount}</b>.</li>
        <li>Te mesazhi shkruaj <b>{reference}</b> dhe dërgo.</li>
        <li>Kthehu këtu dhe kliko <b>Kam paguar</b>.</li>
      </ol>
      <button className="vv-btn" style={{width:"100%",justifyContent:"center",background:"#FF6900",boxShadow:"0 4px 16px rgba(255,105,0,.30)"}} onClick={onPaid}>
        <CheckCircle2 size={15}/>Kam paguar
      </button>
      <div style={{fontSize:12,color:C.inkSoft,textAlign:"center"}}>Pagesa shfaqet si <b>Paguar</b> pasi kryesia ta konfirmojë.</div>
    </div>
  );
}

/* ── Member self-edit (Profili im + onboarding) ─────────────────────────── */
const SELF_EDIT_FIELDS=["name","phone","kanton","prof","dob"];
const KANTON_OPTIONS=["Zürich","Aargau","Thurgau","St. Gallen","Schaffhausen","Bern","Basel","Luzern","Zug","Schwyz","Solothurn","Graubünden","Ticino","Vaud","Genève","Tjetër"];

function ProfileEditForm({me,onSave,onCancel}){
  const [f,setF]=useState({
    name:me.name||"",phone:me.phone||"",kanton:me.kanton&&me.kanton!=="—"?me.kanton:"",
    prof:me.prof||"",dob:me.dob&&me.dob!=="—"?me.dob:"",
  });
  const [err,setErr]=useState("");
  const set=(k,v)=>setF(x=>({...x,[k]:v}));
  function submit(e){
    e.preventDefault();
    if(f.name.trim().length<2){setErr("Shkruaj emrin dhe mbiemrin.");return;}
    if(f.dob&&!/^\d{2}\.\d{2}\.\d{4}$/.test(f.dob.trim())){setErr("Datëlindja duhet të jetë në formatin dd.mm.vvvv");return;}
    const changed={};
    for(const k of SELF_EDIT_FIELDS){const v=f[k].trim();if(v!==(me[k]||"")) changed[k]=v;}
    if(Object.keys(changed).length&&onSave(changed)===false) return;
    onCancel&&onCancel(true);
  }
  return(
    <form className="vv-login-form" onSubmit={submit} noValidate>
      <div><label htmlFor="pe-name">Emri dhe mbiemri *</label>
        <input id="pe-name" className="vv-input" value={f.name} onChange={e=>set("name",e.target.value)} autoComplete="name"/></div>
      <div><label>Email</label>
        <input className="vv-input" value={me.email||""} disabled/>
        <div style={{fontSize:12,color:C.inkSoft,marginTop:4}}>Email-i përdoret për hyrje. Për ta ndryshuar, kontakto kryesinë.</div></div>
      <div><label htmlFor="pe-phone">Telefon</label>
        <input id="pe-phone" className="vv-input" type="tel" placeholder="+41 XX XXX XX XX" value={f.phone} onChange={e=>set("phone",e.target.value)} autoComplete="tel"/></div>
      <div><label htmlFor="pe-kanton">Kantoni</label>
        <select id="pe-kanton" className="vv-input" value={f.kanton} onChange={e=>set("kanton",e.target.value)}>
          <option value="">Zgjidh kantonin…</option>
          {KANTON_OPTIONS.map(k=><option key={k}>{k}</option>)}
          {f.kanton&&!KANTON_OPTIONS.includes(f.kanton)&&<option>{f.kanton}</option>}
        </select></div>
      <div><label htmlFor="pe-prof">Profesioni</label>
        <input id="pe-prof" className="vv-input" value={f.prof} onChange={e=>set("prof",e.target.value)}/></div>
      <div><label htmlFor="pe-dob">Datëlindja</label>
        <input id="pe-dob" className="vv-input" placeholder="dd.mm.vvvv" value={f.dob} onChange={e=>set("dob",e.target.value)}/></div>
      {err&&<div className="vv-login-err" role="alert">{err}</div>}
      <div style={{display:"flex",gap:10}}>
        {onCancel&&<button type="button" className="vv-btn ghost" style={{flex:1,justifyContent:"center"}} onClick={()=>onCancel(false)}>Anulo</button>}
        <button type="submit" className="vv-btn" style={{flex:2,justifyContent:"center"}}><CheckCircle2 size={15}/>Ruaj</button>
      </div>
    </form>
  );
}


/* ── Check-in, QR camera, reminders, documents (live mode) ───────────────── */

// Who came to an event. setIds works like setState and diff-syncs event_checkins.
function useEventCheckins(eventId){
  const [ids,setIdsState]=useState([]);
  const idsRef=useRef([]);
  async function reload(){
    const {data,error}=await supabase.from("event_checkins").select("member_id").eq("event_id",eventId);
    if(error){dbError(error,"Check-in-et nuk u ngarkuan.");return;}
    const r=(data||[]).map(x=>Number(x.member_id));
    idsRef.current=r;setIdsState(r);
  }
  useEffect(()=>{
    if(!eventId||!supabase){idsRef.current=[];setIdsState([]);return;}
    reload();
  },[eventId]);
  useRealtime("event_checkins",!!eventId,reload);
  function setIds(updater){
    const prev=idsRef.current;
    const next=typeof updater==="function"?updater(prev):updater;
    if(next===prev||!eventId) return;
    idsRef.current=next;setIdsState(next);
    const added=next.filter(id=>!prev.includes(id)),removed=prev.filter(id=>!next.includes(id));
    (async()=>{
      if(added.length){
        const {error}=await supabase.from("event_checkins").upsert(added.map(member_id=>({event_id:eventId,member_id})),{onConflict:"event_id,member_id",ignoreDuplicates:true});
        if(error) throw error;
      }
      if(removed.length){
        const {error}=await supabase.from("event_checkins").delete().eq("event_id",eventId).in("member_id",removed);
        if(error) throw error;
      }
    })().catch(err=>{dbError(err);reload();});
  }
  return {ids,setIds};
}

// Live camera QR reader (getUserMedia + jsQR). The same code is ignored for ~2.5 s.
function QrCameraScanner({onScan}){
  const videoRef=useRef(null),canvasRef=useRef(null);
  const onScanRef=useRef(onScan);onScanRef.current=onScan;
  const [on,setOn]=useState(false);
  const [ready,setReady]=useState(false);
  const [err,setErr]=useState("");
  useEffect(()=>{
    if(!on) return;
    let stream=null,raf=0,stopped=false,last={code:"",t:0};
    setErr("");setReady(false);
    (async()=>{
      try{
        if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) throw Object.assign(new Error("no media"),{name:"Insecure"});
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
        if(stopped){stream.getTracks().forEach(t=>t.stop());return;}
        const v=videoRef.current;v.srcObject=stream;
        // jsQR is only needed here (check-in camera): loaded on demand, not with the app
        const jsQR=(await import("jsqr")).default;
        if(stopped) return;
        await v.play();setReady(true);
        const cv=canvasRef.current,ctx=cv.getContext("2d",{willReadFrequently:true});
        const tick=()=>{
          if(stopped) return;
          if(v.readyState>=2&&v.videoWidth){
            const w=Math.min(640,v.videoWidth),h=Math.round(v.videoHeight*w/v.videoWidth);
            if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
            ctx.drawImage(v,0,0,w,h);
            const res=jsQR(ctx.getImageData(0,0,w,h).data,w,h,{inversionAttempts:"attemptBoth"});
            const now=Date.now();
            if(res&&res.data&&(res.data!==last.code||now-last.t>2500)){
              last={code:res.data,t:now};
              onScanRef.current(res.data);
            }
          }
          raf=requestAnimationFrame(tick);
        };
        raf=requestAnimationFrame(tick);
      }catch(e){
        if(stopped) return;
        console.error("[camera]",e);
        setErr(e&&e.name==="NotAllowedError"?"Leja për kamerën u refuzua. Lejoje te cilësimet e shfletuesit."
          :e&&e.name==="NotFoundError"?"Nuk u gjet asnjë kamerë në këtë pajisje."
          :!window.isSecureContext||(e&&e.name==="Insecure")?"Kamera punon vetëm përmes HTTPS ose localhost."
          :"Kamera nuk u hap. Provo përsëri.");
        setOn(false);
      }
    })();
    return()=>{stopped=true;cancelAnimationFrame(raf);if(stream) stream.getTracks().forEach(t=>t.stop());setReady(false);};
  },[on]);
  return(
    <div>
      <div className="vv-scanner">
        <video ref={videoRef} muted playsInline style={{width:"100%",height:"100%",objectFit:"cover",display:on?"block":"none"}}/>
        {ready&&<div className="vv-scanner-line"/>}
        {!on&&(
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:10,color:"#fff",padding:16,textAlign:"center"}}>
            <QrCode size={40} style={{opacity:.5}}/>
            {err&&<div role="alert" style={{fontSize:12,color:"#FCA5A5"}}>{err}</div>}
          </div>
        )}
      </div>
      <canvas ref={canvasRef} style={{display:"none"}}/>
      <button type="button" className={on?"vv-btn ghost":"vv-btn"} style={{marginTop:12}} onClick={()=>setOn(x=>!x)}>
        <QrCode size={14}/>{on?"Ndalo kamerën":"Hap kamerën"}
      </button>
    </div>
  );
}

// In-app notifications (payment reminders). Admins see all rows, members only their own.
function useNotifications(enabled){
  const [items,setItems]=useState([]);
  async function reload(){
    const {data,error}=await supabase.from("notifications").select("*").order("created_at",{ascending:false});
    if(error){dbError(error,"Njoftimet nuk u ngarkuan.");return;}
    setItems((data||[]).map(n=>({...n,id:Number(n.id),member_id:Number(n.member_id)})));
  }
  useEffect(()=>{if(enabled&&supabase) reload(); else setItems([]);},[enabled]);
  useRealtime("notifications",enabled,reload);
  const remindedIds=useMemo(()=>[...new Set(items.filter(n=>n.kind==="kujtese_pagese"&&!n.read_at).map(n=>n.member_id))],[items]);
  async function notifyPayment(ids){
    if(!ids.length) return true;
    const year=new Date().getFullYear();
    const {error}=await supabase.from("notifications").insert(ids.map(member_id=>({
      member_id,kind:"kujtese_pagese",
      title:`Kujtesë: kuota e anëtarësisë ${year}`,
      body:`Kuota vjetore për ${year} nuk është paguar ende. Paguaje te Faturat me TWINT, me referencën ${payRef(member_id,year)}.`,
    })));
    if(error){dbError(error,"Kujtesa nuk u dërgua.");return false;}
    await reload();return true;
  }
  async function markAllRead(){
    setItems(prev=>prev.map(n=>n.read_at?n:{...n,read_at:new Date().toISOString()}));
    const {error}=await supabase.rpc("mark_my_notifications_read");
    if(error){dbError(error);reload();}
  }
  return {items,remindedIds,notifyPayment,markAllRead,reload};
}

function PaymentReminderBanner({notifs,paid,onPay,onDismiss}){
  if(!notifs.length) return null;
  const n=notifs[0];
  return(
    <Card p={0} style={{overflow:"hidden",marginBottom:20,border:"1.5px solid #FCD34D"}}>
      <div role="status" style={{padding:"16px 18px",background:"#FEF3C7",display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
        <BellRing size={20} color="#92400E" style={{flexShrink:0,marginTop:2}}/>
        <div style={{flex:"1 1 220px",minWidth:0}}>
          <b style={{color:"#92400E",fontSize:14}}>{n.title}</b>
          <div style={{fontSize:13,color:"#78350F",marginTop:4}}>{paid?"Faleminderit, pagesa jote është regjistruar.":n.body}</div>
        </div>
        <div style={{display:"flex",gap:8,flexShrink:0}}>
          {!paid&&<button className="vv-btn" style={{fontSize:12,padding:"7px 12px"}} onClick={onPay}><CreditCard size={13}/>Paguaj tani</button>}
          <button className="vv-btn ghost" style={{fontSize:12,padding:"7px 12px"}} onClick={onDismiss}>OK</button>
        </div>
      </div>
    </Card>
  );
}

// WhatsApp link with a prefilled reminder. Swiss local numbers: 07x... becomes 417x...
function waReminderLink(m){
  let d=String(m.phone||"").replace(/\D/g,"");
  if(d.startsWith("00")) d=d.slice(2);
  else if(d.startsWith("0")) d="41"+d.slice(1);
  const year=new Date().getFullYear();
  const first=(m.name||"").split(" ")[0];
  const text=`Përshëndetje ${first}! Kujtesë miqësore nga VV Pika Zürich: kuota e anëtarësisë ${year} (CHF ${KUOTA}) nuk është paguar ende. Referenca: ${payRef(m.id,year)}. Faleminderit!`;
  return `https://wa.me/${d}?text=${encodeURIComponent(text)}`;
}

// PDF minutes and documents in the private "documents" bucket.
function DocumentsPanel({canManage}){
  const [docs,setDocs]=useState([]);
  const [busy,setBusy]=useState(false);
  const [title,setTitle]=useState("");
  const [kind,setKind]=useState("procesverbal");
  const [file,setFile]=useState(null);
  const [toast,showToast]=useToast();
  const fileRef=useRef(null);
  async function reload(){
    const {data,error}=await supabase.from("documents").select("*").order("created_at",{ascending:false});
    if(error){dbError(error,"Dokumentet nuk u ngarkuan.");return;}
    setDocs(data||[]);
  }
  useEffect(()=>{if(supabase) reload();},[]);
  useRealtime("documents",true,reload);
  async function upload(e){
    e.preventDefault();
    if(!file){showToast("Zgjidh një skedar.");return;}
    if(title.trim().length<2){showToast("Shkruaj titullin.");return;}
    if(file.size>10*1024*1024){showToast("Skedari është më i madh se 10 MB.");return;}
    setBusy(true);
    const safe=file.name.normalize("NFKD").replace(/[^\w.-]+/g,"_").slice(-80);
    const path=`${kind}/${Date.now()}-${safe}`;
    const up=await supabase.storage.from("documents").upload(path,file,{contentType:file.type});
    if(up.error){setBusy(false);dbError(up.error,"Skedari nuk u ngarkua (lejohen PDF, PNG, JPG).");return;}
    const {error}=await supabase.from("documents").insert({title:title.trim(),kind,path,size_bytes:file.size});
    if(error){await supabase.storage.from("documents").remove([path]);setBusy(false);dbError(error);return;}
    setBusy(false);setTitle("");setFile(null);if(fileRef.current) fileRef.current.value="";
    showToast("Dokumenti u ngarkua ✓");reload();
  }
  async function openDoc(d){
    // Open the tab synchronously so pop-up blockers allow it, then point it at the signed URL.
    const w=window.open("","_blank");
    const {data,error}=await supabase.storage.from("documents").createSignedUrl(d.path,120);
    if(error){if(w) w.close();dbError(error,"Dokumenti nuk u hap.");return;}
    if(w){w.opener=null;w.location.href=data.signedUrl;} else window.location.href=data.signedUrl;
  }
  async function remove(d){
    if(!window.confirm(`Fshi "${d.title}"?`)) return;
    const {error}=await supabase.from("documents").delete().eq("id",d.id);
    if(error){dbError(error);return;}
    await supabase.storage.from("documents").remove([d.path]);
    showToast("Dokumenti u fshi.");reload();
  }
  const size=b=>b>1048576?`${(b/1048576).toFixed(1)} MB`:`${Math.max(1,Math.round(b/1024))} KB`;
  const lbl={fontSize:12,fontWeight:700,color:C.inkSoft,display:"block",marginBottom:5};
  return(
    <Card style={{marginBottom:20}}>
      <div className="vv-eyebrow" style={{marginBottom:4}}>Dokumentet</div>
      <h3 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:18,marginBottom:14}}>Procesverbalet dhe dokumentet</h3>
      {canManage&&(
        <form onSubmit={upload} style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"flex-end",marginBottom:16,paddingBottom:16,borderBottom:`1px solid ${C.line}`}}>
          <div style={{flex:"2 1 200px"}}><label htmlFor="doc-title" style={lbl}>Titulli</label>
            <input id="doc-title" className="vv-input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="p.sh. Mbledhja e kryesisë, 12.11.2026"/></div>
          <div style={{flex:"1 1 140px"}}><label htmlFor="doc-kind" style={lbl}>Lloji</label>
            <select id="doc-kind" className="vv-input" value={kind} onChange={e=>setKind(e.target.value)}>
              <option value="procesverbal">Procesverbal</option><option value="dokument">Dokument</option>
            </select></div>
          <div style={{flex:"2 1 200px"}}><label htmlFor="doc-file" style={lbl}>Skedari (PDF, PNG, JPG · maks. 10 MB)</label>
            <input id="doc-file" ref={fileRef} className="vv-input" type="file" accept="application/pdf,image/png,image/jpeg" onChange={e=>setFile(e.target.files[0]||null)}/></div>
          <button type="submit" className="vv-btn" disabled={busy}><Plus size={14}/>{busy?"Duke ngarkuar…":"Ngarko"}</button>
        </form>
      )}
      {!docs.length?<div style={{fontSize:13,color:C.inkSoft}}>Nuk ka ende dokumente.</div>:(
        <div style={{display:"grid",gap:8}}>
          {docs.map(d=>(
            <div key={d.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",border:`1px solid ${C.line}`,borderRadius:10}}>
              <FileText size={18} color={C.red} style={{flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:600,fontSize:14,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.title}</div>
                <div style={{fontSize:12,color:C.inkSoft}}>{d.kind==="procesverbal"?"Procesverbal":"Dokument"} · {new Date(d.created_at).toLocaleDateString("de-CH")}{d.size_bytes?` · ${size(d.size_bytes)}`:""}</div>
              </div>
              <button className="vv-btn ghost" style={{fontSize:12,padding:"6px 10px"}} onClick={()=>openDoc(d)}><Download size={13}/>Hap</button>
              {canManage&&<button className="vv-btn ghost" style={{fontSize:12,padding:"6px 10px",color:C.red}} onClick={()=>remove(d)} aria-label={`Fshi ${d.title}`}><X size={13}/></button>}
            </div>
          ))}
        </div>
      )}
      <Toast msg={toast}/>
    </Card>
  );
}

/* ── Realtime + server functions (Supabase) ───────────────────────────────── */
// Calls onChange (debounced) whenever a row of `table` changes in the database.
function useRealtime(table,enabled,onChange){
  const cbRef=useRef(onChange);
  cbRef.current=onChange;
  useEffect(()=>{
    if(!enabled||!supabase) return;
    let timer;
    const ch=supabase.channel(`rt-${table}-${Math.random().toString(36).slice(2,8)}`)
      .on("postgres_changes",{event:"*",schema:"public",table},()=>{
        clearTimeout(timer);timer=setTimeout(()=>cbRef.current(),400);
      })
      .subscribe();
    return()=>{clearTimeout(timer);supabase.removeChannel(ch);};
  },[table,enabled]);
}

// Calls an Edge Function that returns a file and saves it in the browser.
async function downloadFromFunction(name,body){
  try{
    const {data}=await supabase.auth.getSession();
    const res=await fetch(`${SUPABASE_URL}/functions/v1/${name}`,{
      method:"POST",
      headers:{"Content-Type":"application/json",apikey:SUPABASE_KEY,Authorization:`Bearer ${data.session?.access_token||SUPABASE_KEY}`},
      body:JSON.stringify(body),
    });
    if(!res.ok){console.error(`[${name}]`,res.status,await res.text());return false;}
    const disp=res.headers.get("content-disposition")||"";
    const file=(disp.match(/filename="([^"]+)"/)||[])[1]||`${name}.bin`;
    const url=URL.createObjectURL(await res.blob());
    const a=document.createElement("a");a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
    return true;
  }catch(err){console.error(`[${name}]`,err);return false;}
}

// Calls a Postgres function (RPC) and re-runs it when one of `tables` changes.
function useRpc(fn,args,tables=[]){
  const [data,setData]=useState(null);
  const [error,setError]=useState(null);
  const argsKey=JSON.stringify(args||{});
  async function load(){
    const {data:d,error:e}=await supabase.rpc(fn,args||{});
    if(e){console.error(`[rpc ${fn}]`,e);setError(e);return;}
    setError(null);setData(d);
  }
  useEffect(()=>{if(supabase) load();},[fn,argsKey]);
  useRealtime(tables[0]||"__none",!!tables[0],load);
  useRealtime(tables[1]||"__none",!!tables[1],load);
  useRealtime(tables[2]||"__none",!!tables[2],load);
  return [data,load,error];
}

function LiveBadge(){
  return <span className="vv-chip" style={{background:"#E7F6EC",color:C.green,gap:6}}><span style={{width:7,height:7,borderRadius:99,background:C.green,display:"inline-block"}}/>Live · Supabase</span>;
}

// Admin home: numbers computed in Postgres by public.admin_dashboard_stats().
function LiveDbStats({fullAdmin=true}){
  const [s]=useRpc("admin_dashboard_stats",null,["payments","members","requests","donations"]);
  if(!s) return null;
  const items=[
    ["Arkëtuar "+s.year,`CHF ${Number(s.collected_year).toFixed(0)}`,C.green,<Banknote size={22}/>],
    ["Pagesa në pritje",s.pending_payments,C.amber,<Clock size={22}/>],
    ["Kërkesa të hapura",s.open_requests,C.red,<MessageSquare size={22}/>],
    ["Aplikime të reja",s.new_applications,C.ink,<UserPlus size={22}/>],
    ["Check-in gjithsej",s.checkins_total,C.ink,<UserCheck size={22}/>],
    fullAdmin?["Ndryshime (7 ditë)",s.changes_last_7_days,C.inkSoft,<Activity size={22}/>]:["Donacione në pritje",s.pending_donations??0,C.amber,<Heart size={22}/>],
  ];
  return(
    <div style={{marginBottom:20}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
        <div className="vv-eyebrow">Statistikat nga databaza</div><LiveBadge/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {items.map(([l,v,c,ic])=><StatCard key={l} label={l} value={v} color={c} icon={ic}/>)}
      </div>
    </div>
  );
}

const AUDIT_TABLES={tasks:"Detyrat",members:"Anëtarët",payments:"Pagesat",events:"Eventet",announcements:"Njoftimet",requests:"Kërkesat",documents:"Dokumentet",applications:"Aplikimet",donations:"Donacionet",event_checkins:"Check-in"};
const AUDIT_ACTIONS={INSERT:["shtoi",C.green],UPDATE:["ndryshoi",C.amber],DELETE:["fshiu",C.red]};

// Change history written automatically by the private.log_change() trigger.
function AuditFeed({limit=50,compact=false}){
  const [rows,setRows]=useState(null);
  async function load(){
    const {data,error}=await supabase.from("audit_log").select("*").order("at",{ascending:false}).limit(limit);
    if(error){console.error("[audit]",error);setRows([]);return;}
    setRows(data||[]);
  }
  useEffect(()=>{if(supabase) load();},[limit]);
  useRealtime("audit_log",true,load);
  if(rows===null) return <div style={{padding:compact?0:18,fontSize:13,color:C.inkSoft}}>Duke ngarkuar…</div>;
  if(!rows.length) return <div style={{padding:compact?0:18,fontSize:13,color:C.inkSoft}}>Ende nuk ka ndryshime të regjistruara.</div>;
  const who=r=>r.actor_email||"Sistemi (automatik)";
  const when=r=>new Date(r.at).toLocaleString("de-CH",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
  if(compact) return rows.map(r=>{
    const [verb,col]=AUDIT_ACTIONS[r.action]||[r.action,C.ink];
    return(
      <div key={r.id} style={{padding:"9px 0",borderBottom:`1px solid ${C.line}`,fontSize:13}}>
        <div style={{fontWeight:600,color:C.ink}}>{who(r)}</div>
        <div style={{color:C.inkSoft,marginTop:2}}><b style={{color:col}}>{verb}</b> · {AUDIT_TABLES[r.table_name]||r.table_name}{r.summary?` · ${r.summary}`:""}</div>
        <div style={{fontSize:11,color:C.inkSoft,marginTop:2}}>{when(r)}</div>
      </div>
    );
  });
  return(
    <table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr><th className="vv-th">Koha</th><th className="vv-th">Kush</th><th className="vv-th">Veprimi</th><th className="vv-th">Tabela</th><th className="vv-th">Rekordi</th><th className="vv-th">Fushat</th></tr></thead>
      <tbody>{rows.map(r=>{
        const [verb,col]=AUDIT_ACTIONS[r.action]||[r.action,C.ink];
        return(
          <tr className="vv-row" key={r.id}>
            <td className="vv-td" style={{color:C.inkSoft,whiteSpace:"nowrap"}}>{when(r)}</td>
            <td className="vv-td">{who(r)}</td>
            <td className="vv-td"><span className="vv-chip" style={{background:col+"18",color:col}}>{verb}</span></td>
            <td className="vv-td">{AUDIT_TABLES[r.table_name]||r.table_name}</td>
            <td className="vv-td" style={{fontWeight:600}}>{r.summary||`#${r.record_id}`}</td>
            <td className="vv-td" style={{color:C.inkSoft,fontSize:12}}>{(r.changed||[]).join(", ")||"—"}</td>
          </tr>
        );
      })}</tbody>
    </table>
  );
}

const MUAJT=["Jan","Shk","Mar","Pri","Maj","Qer","Kor","Gus","Sht","Tet","Nën","Dhj"];

// Finance tab in live mode: monthly totals from public.finance_monthly().
function LiveFinance({quotaTarget=FINANCE_TARGET_YEAR}){
  const [year,setYear]=useState(new Date().getFullYear());
  const [rows]=useRpc("finance_monthly",{p_year:year},["payments","donations"]);
  const data=(rows||[]).map(r=>({m:Number(r.month),pay:Number(r.payments),don:Number(r.donations)}));
  const totPay=data.reduce((s,r)=>s+r.pay,0),totDon=data.reduce((s,r)=>s+r.don,0);
  const max=Math.max(1,...data.map(r=>r.pay+r.don));
  const W=560,H=200,pad=30,bw=(W-pad*2)/12;
  return(
    <div>
      <SectionTitle title="Financat" sub={`Kuotat dhe donacionet ${year} — llogaritur në databazë`} action={
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <LiveBadge/>
          <select className="vv-input" style={{width:100}} value={year} onChange={e=>setYear(+e.target.value)}>
            {[0,1,2].map(d=>{const y=new Date().getFullYear()-d;return <option key={y} value={y}>{y}</option>;})}
          </select>
        </div>
      }/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:24}}>
        <StatCard label="Kuota të konfirmuara" value={`CHF ${totPay.toFixed(0)}`} color={C.green} icon={<Banknote size={26}/>}/>
        <StatCard label="Donacione" value={`CHF ${totDon.toFixed(0)}`} color={C.red} icon={<Heart size={26}/>}/>
        <StatCard label="Kuotat nga targeti" value={`${quotaTarget?Math.round(totPay/quotaTarget*100):0}%`} sub={`Target i kuotave: CHF ${quotaTarget}`} icon={<Target size={26}/>}/>
      </div>
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
          <div style={{fontWeight:700,fontSize:15}}>Arkëtimet mujore (CHF)</div>
          <div style={{display:"flex",gap:14,fontSize:12,color:C.inkSoft}}>
            <span><span style={{display:"inline-block",width:10,height:10,borderRadius:2,background:C.green,marginRight:5}}/>Kuota</span>
            <span><span style={{display:"inline-block",width:10,height:10,borderRadius:2,background:C.red,marginRight:5}}/>Donacione</span>
          </div>
        </div>
        {!rows?<div style={{fontSize:13,color:C.inkSoft}}>Duke ngarkuar…</div>:
        <svg width="100%" viewBox={`0 0 ${W} ${H+30}`} role="img" aria-label="Arkëtimet mujore">
          {data.map((r,i)=>{
            const hp=r.pay/max*(H-20),hd=r.don/max*(H-20);
            const x=pad+i*bw+bw*0.18,w=bw*0.64;
            return(
              <g key={r.m}>
                <title>{`${MUAJT[i]}: kuota CHF ${r.pay}, donacione CHF ${r.don}`}</title>
                <rect x={x} y={H-hp} width={w} height={hp} fill={C.green} rx={2}/>
                <rect x={x} y={H-hp-hd} width={w} height={hd} fill={C.red} rx={2}/>
                {r.pay+r.don>0&&<text x={x+w/2} y={H-hp-hd-5} textAnchor="middle" fontSize={10} fill={C.inkSoft}>{r.pay+r.don}</text>}
                <text x={x+w/2} y={H+18} textAnchor="middle" fontSize={11} fill={C.inkSoft}>{MUAJT[i]}</text>
              </g>
            );
          })}
          <line x1={pad} y1={H} x2={W-pad} y2={H} stroke={C.line}/>
        </svg>}
      </Card>
    </div>
  );
}

// Settings: scheduled pg_cron jobs, with a "run now" button for reminders.
function CronJobsCard({onToast}){
  const [jobs,reload]=useRpc("admin_cron_jobs");
  const [busy,setBusy]=useState(false);
  const LABELS={"kujtesa-pagese-mujore":["Kujtesa mujore e pagesës","Çdo muaj, më 1, ora 09:00"],"viti-i-ri-anetaresise":["Fillimi i vitit të anëtarësisë","Çdo 1 janar — të gjithë kalojnë në 'papaguar'"]};
  async function runNow(){
    setBusy(true);
    const {data,error}=await supabase.rpc("admin_run_payment_reminders");
    setBusy(false);
    if(error){dbError(error);return;}
    onToast(data?`✓ U dërguan ${data} kujtesa.`:"Të gjithë kanë marrë kujtesë së fundmi (ose kanë paguar).");
    reload();
  }
  return(
    <Card>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div style={{fontWeight:700,fontSize:15}}>Punët e planifikuara</div>
        <span className="vv-chip" style={{background:C.paper,color:C.inkSoft}}>pg_cron</span>
      </div>
      {!jobs?<div style={{fontSize:13,color:C.inkSoft}}>Duke ngarkuar…</div>:jobs.map(j=>{
        const [t,d]=LABELS[j.jobname]||[j.jobname,j.schedule];
        return(
          <div key={j.jobname} style={{padding:"10px 0",borderBottom:`1px solid ${C.line}`}}>
            <div style={{display:"flex",justifyContent:"space-between",gap:8}}>
              <b style={{fontSize:13}}>{t}</b>
              <span className="vv-chip" style={{background:j.active?"#E7F6EC":C.paper,color:j.active?C.green:C.inkSoft}}>{j.active?"aktive":"joaktive"}</span>
            </div>
            <div style={{fontSize:12,color:C.inkSoft,marginTop:3}}>{d} · <code>{j.schedule}</code></div>
            <div style={{fontSize:12,color:C.inkSoft,marginTop:2}}>Ekzekutimi i fundit: {j.last_run?`${new Date(j.last_run).toLocaleString("de-CH")} (${j.last_status})`:"ende jo"}</div>
          </div>
        );
      })}
      <button className="vv-btn ghost" style={{justifyContent:"center",marginTop:12,width:"100%"}} disabled={busy} onClick={runNow}>
        <BellRing size={14}/>{busy?"Duke dërguar…":"Dërgo kujtesat tani"}
      </button>
    </Card>
  );
}

// Member invoices: PDF receipts generated by the payment-receipt Edge Function.
function ReceiptsCard({payments,onToast}){
  const [busy,setBusy]=useState(null);
  if(!payments.length) return null;
  async function get(p){
    setBusy(p.id);
    const ok=await downloadFromFunction("payment-receipt",{paymentId:p.id});
    setBusy(null);
    onToast(ok?"✓ Vërtetimi u shkarkua.":"Vërtetimi nuk u krijua. Provo përsëri.");
  }
  return(
    <Card style={{marginTop:16}}>
      <div style={{fontWeight:700,fontSize:15,marginBottom:10}}>Vërtetimet e pagesave</div>
      {payments.map(p=>(
        <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${C.line}`,gap:10,flexWrap:"wrap"}}>
          <div>
            <div style={{fontWeight:600,fontSize:14}}>Kuota {p.year} · CHF {p.amount}</div>
            <div style={{fontSize:12,color:C.inkSoft}}>{payRef(p.member_id,p.year)} · {String(p.method).toUpperCase()}</div>
          </div>
          <button className="vv-btn ghost" style={{fontSize:12,padding:"6px 12px"}} disabled={busy===p.id} onClick={()=>get(p)}>
            <FileDown size={13}/>{busy===p.id?"Duke krijuar…":"Shkarko PDF"}
          </button>
        </div>
      ))}
    </Card>
  );
}

/* ── Rolet dhe lejet (2026-11-21) ───────────────────────────────────────────
   Must match private.has_perm() in supabase/migrations/20261121000000_roles.sql.
   The database enforces the permissions; this only decides what the menu shows. */
const STAFF_ROLES={member:"Anëtar",admin:"Administrator",kryetar:"Kryetar",sekretar:"Sekretar",financa:"Financat",komunikimi:"Komunikimi",eventet:"Eventet",studentet:"Studentët",rinia:"Rinia",marredheniet:"Marrëdhëniet SP/VV"};
const ROLE_PERMS={admin:"*",kryetar:"*",sekretar:["members","requests","documents"],financa:["payments","donations"],komunikimi:["comms","requests"],eventet:["events"],studentet:["studentet"],rinia:["rinia"],marredheniet:["marredheniet"],member:[]};
const ROLE_DESC={
  member:"Vetëm të dhënat e veta",
  admin:"Qasje e plotë, cilësimet dhe rolet",
  kryetar:"Qasje e plotë, cilësimet dhe rolet",
  sekretar:"Anëtarët, aplikimet, kërkesat, procesverbalet",
  financa:"Pagesat, kujtesat, donacionet, financat",
  komunikimi:"Njoftimet, sondazhet, kërkesat",
  eventet:"Eventet, kalendari, check-in",
  studentet:"Studentët anëtarë (vetëm kontakti), kontaktet e studentëve, lidhja e anëtarësimit",
  rinia:"Anëtarët e rinj deri 30 vjeç (vetëm kontakti), kontaktet e rinisë, lidhja e anëtarësimit",
  marredheniet:"Kontaktet me SP-në, takimet, eventet e përbashkëta, buxheti (pa të dhënat e anëtarëve)",
};
function hasPerm(role,area){const p=ROLE_PERMS[role]||[];return p==="*"||p.includes(area);}
function isFullAdmin(role){return ROLE_PERMS[role]==="*";}
// Which permission each admin tab needs. Tabs not listed here are for admin/kryetar only.
const TAB_PERM={members:"members",onboarding:"members",payments:"payments",finance:"payments",reminders:"payments",donations:"donations",
  events:"events",calendar:"events",checkin:"events",comms:"comms",polls:"comms",requests:"requests",processverbal:"documents",
  studentet:"studentet",rinia:"rinia",marredheniet:"marredheniet"};
function tabsForRole(role,tabs){
  if(isFullAdmin(role)) return tabs;
  // "Detyrat" (Kanban) is shared by every staff role.
  const out=tabs.filter(t=>t.key==="home"||t.key==="tasks"||(TAB_PERM[t.key]&&hasPerm(role,TAB_PERM[t.key])));
  // Keep section headings readable: the first tab after "home" starts a "Përgjegjësitë" section.
  return out.map((t,i)=>i===1?{...t,section:"Përgjegjësitë"}:i>1?{...t,section:undefined}:t);
}
// "Test Anëtari" -> "Test A."
function shortName(name){
  const parts=String(name||"").trim().split(/\s+/).filter(Boolean);
  if(!parts.length) return "—";
  return parts.length===1?parts[0]:`${parts[0]} ${parts[parts.length-1].charAt(0)}.`;
}

// Cilësimet → Rolet: admin/kryetar give each account its role.
function RoleManager(){
  const [rows,setRows]=useState(null);
  const [err,setErr]=useState("");
  const [busy,setBusy]=useState("");
  const [q,setQ]=useState("");
  const [createOpen,setCreateOpen]=useState(false);
  const [toast,showToast]=useToast();
  async function load(){
    const {data,error}=await supabase.rpc("list_user_roles");
    if(error){setErr("Rolet nuk u ngarkuan.");return;}
    setErr("");setRows(data||[]);
  }
  useEffect(()=>{load();},[]);
  async function change(email,role){
    setBusy(email);
    const {error}=await supabase.rpc("set_user_role",{p_email:email,p_role:role});
    setBusy("");
    if(error){showToast(/own/.test(error.message)?"Nuk mund ta heqësh rolin tënd të administratorit.":"Roli nuk u ndryshua.");return;}
    showToast(`Roli u ndryshua: ${STAFF_ROLES[role]} ✓`);
    load();
  }
  const list=(rows||[]).filter(r=>!q||`${r.email} ${r.full_name||""}`.toLowerCase().includes(q.toLowerCase()));
  return(
    <div style={{marginBottom:24}}>
      <SectionTitle title="Rolet dhe përgjegjësitë" sub="Kush menaxhon çfarë. Ndryshimi i rolit i arrin personit menjëherë." action={
        <button className="vv-btn" onClick={()=>setCreateOpen(true)}><UserPlus size={15}/>Krijo llogari</button>
      }/>
      <CreateAccountModal open={createOpen} onClose={()=>setCreateOpen(false)} onCreated={load}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:10,marginBottom:14}}>
        {Object.keys(STAFF_ROLES).map(k=>(
          <div key={k} className="vv-card" style={{padding:"10px 14px"}}>
            <div style={{fontWeight:700,fontSize:13}}>{STAFF_ROLES[k]}</div>
            <div style={{fontSize:12,color:C.inkSoft,marginTop:2}}>{ROLE_DESC[k]}</div>
          </div>
        ))}
      </div>
      <Card p={0} style={{overflow:"hidden"}}>
        <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.line}`}}>
          <input className="vv-input" placeholder="Kërko me emër ose email…" value={q} onChange={e=>setQ(e.target.value)} style={{width:"100%",maxWidth:320}}/>
        </div>
        {err?<div style={{padding:16,color:C.red,fontSize:14}}>{err}</div>
        :!rows?<div style={{padding:16,color:C.inkSoft,fontSize:14}}>Duke ngarkuar…</div>
        :<div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr><th className="vv-th">Llogaria</th><th className="vv-th">Anëtari</th><th className="vv-th">Roli</th><th className="vv-th"></th></tr></thead>
          <tbody>{list.map(r=>(
            <tr className="vv-row" key={r.email} style={r.deleted_at?{opacity:.75,background:"#FDF2F2"}:undefined}>
              <td className="vv-td"><div style={{fontWeight:600}}>{r.full_name||r.email}</div><div style={{fontSize:12,color:C.inkSoft}}>{r.email}</div></td>
              <td className="vv-td" style={{color:C.inkSoft,fontSize:13}}>{r.member_id?`#${r.member_id}`:"pa lidhje"}</td>
              <td className="vv-td">
                <select className="vv-input" aria-label={`Roli i ${r.email}`} value={r.role} disabled={busy===r.email||!!r.deleted_at} onChange={e=>change(r.email,e.target.value)} style={{minWidth:150}}>
                  {Object.entries(STAFF_ROLES).map(([k,v])=><option key={k} value={k}>{v}</option>)}
                </select>
              </td>
              <td className="vv-td"><div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
                {!r.deleted_at&&<NewPasswordButton email={r.email}/>}
                <DeleteAccountButton row={r} onDone={(text)=>{showToast(text);load();}}/>
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>}
      </Card>
      <div style={{fontSize:12,color:C.inkSoft,marginTop:8}}>Titulli te kartela e anëtarit (p.sh. "Sekretare e Financave") është vetëm etiketë. Lejet vijnë nga roli këtu.</div>
      <Toast msg={toast}/>
    </div>
  );
}

// "2026-11-20T22:33:00Z" -> "5 min" / "3 orë" / "2 ditë" (used by the notification bell)
function timeAgo(iso){
  const s=Math.max(0,(Date.now()-new Date(iso).getTime())/1000);
  if(s<60) return "pak çaste";
  if(s<3600) return `${Math.floor(s/60)} min`;
  if(s<86400) return `${Math.floor(s/3600)} orë`;
  return `${Math.floor(s/86400)} ditë`;
}

// Demo rows have no status; with a real login only confirmed donations count.
function isConfirmedDonation(d){return !d.status||d.status==="konfirmuar";}

// "Test Anëtari", 9001 -> "ZH-TA9001"; "Blerim Gashi", 5 -> "ZH-BG005"
function referralCode(me){
  const ini=String(me.name||"").trim().split(/\s+/).map(w=>w.charAt(0)).join("").slice(0,2).toUpperCase()||"VV";
  const id=Number(me.id)||0;
  return `ZH-${ini}${id<1000?String(id).padStart(3,"0"):id}`;
}

// "27.06.2026", "7.6.2026" or "2026-06-27" -> Date (local midnight); null if it can't be read.
function parseEventDate(str){
  const t=String(str||"").trim();
  let m=t.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if(m) return new Date(+m[3],+m[2]-1,+m[1]);
  m=t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if(m) return new Date(+m[1],+m[2]-1,+m[3]);
  return null;
}
function isPastDate(str){
  const d=parseEventDate(str);
  if(!d) return false;
  const today=new Date();today.setHours(0,0,0,0);
  return d<today;
}

// First day of next month, e.g. "01.12.2026" (when the monthly reminder job runs next).
function nextMonthStart(){
  const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+1);
  return d.toLocaleDateString("de-CH",{day:"2-digit",month:"2-digit",year:"numeric"});
}

/* ── Detyrat e mia (member view of the Kanban) ───────────────────────────────
   Shows only the tasks assigned to this member; they move them between columns.
   Real login: RLS returns only own tasks, the move goes through set_my_task_col. */
function MemberTasks({me,live=null}){
  const [localTasks,setLocalTasks]=useState(()=>seedTasks.filter(t=>t.assignee===me.id));
  const all=live?live.tasks:localTasks, setTasks=live?live.setTasks:setLocalTasks;
  const mine=all.filter(t=>t.assignee===me.id);
  const [toast,showToast]=useToast();
  const NEXT={todo:"doing",doing:"done"};
  const NEXT_LABEL={todo:"Fillo punën",doing:"Shëno si të bërë"};
  function move(t,col){
    setTasks(prev=>prev.map(x=>x.id===t.id?{...x,col}:x));
    showToast(col==="done"?"✓ Faleminderit! Detyra u shënua si e bërë.":`Detyra u zhvendos te "${TASK_COL_LABELS[col]}".`);
  }
  const open=mine.filter(t=>t.col!=="done").length;
  return(
    <div style={{maxWidth:820}}>
      <SectionTitle title="Detyrat e mia" sub={mine.length?`${open} të hapura · ${mine.length-open} të kryera`:"Detyrat që të cakton kryesia e Pikës"}/>
      {mine.length===0?(
        <Card><div style={{textAlign:"center",padding:"28px 0",color:C.inkSoft,fontSize:14}}>
          <ClipboardCheck size={28} style={{marginBottom:8,opacity:.5}}/><div>Nuk ke detyra të caktuara për momentin.</div>
        </div></Card>
      ):TASK_COLS.map(col=>{
        const list=mine.filter(t=>t.col===col);
        if(!list.length) return null;
        return(
          <div key={col} style={{marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:TASK_COL_COLORS[col]}}/>
              <span style={{fontWeight:700,fontSize:14}}>{TASK_COL_LABELS[col]}</span>
              <span className="vv-chip" style={{background:"rgba(23,18,16,.07)",color:C.inkSoft}}>{list.length}</span>
            </div>
            <div style={{display:"grid",gap:10}}>
              {list.map(t=>{
                const p=PRIORITY_CFG[t.priority]||PRIORITY_CFG.mesatare;
                const late=col!=="done"&&isPastDate(t.due);
                return(
                  <Card key={t.id} style={{borderLeft:`3px solid ${p.color}`,opacity:col==="done"?.75:1}}>
                    <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
                      <div style={{flex:"1 1 240px",minWidth:0}}>
                        <div style={{fontWeight:700,fontSize:15,textDecoration:col==="done"?"line-through":"none"}}>{t.title}</div>
                        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8,alignItems:"center"}}>
                          <span className="vv-chip" style={{background:p.bg,color:p.color,fontSize:11}}>{p.label}</span>
                          {t.due&&<span style={{fontSize:12,color:late?C.red:C.inkSoft,fontWeight:late?700:400}}>📅 {t.due}{late?" · ka kaluar afati":""}</span>}
                        </div>
                        {t.note&&<div style={{fontSize:13,color:C.inkSoft,marginTop:8,lineHeight:1.5}}>{t.note}</div>}
                      </div>
                      <div style={{display:"flex",gap:8,flexShrink:0}}>
                        {NEXT[col]&&<button className={`vv-btn${col==="doing"?" grn":""}`} style={{fontSize:13,padding:"8px 14px"}} onClick={()=>move(t,NEXT[col])}>
                          {col==="doing"?<CheckCircle2 size={14}/>:<ChevronRight size={14}/>}{NEXT_LABEL[col]}
                        </button>}
                        {col!=="todo"&&<button className="vv-btn ghost" style={{fontSize:13,padding:"8px 12px"}} onClick={()=>move(t,col==="done"?"doing":"todo")}>Kthe</button>}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
      <Toast msg={toast}/>
    </div>
  );
}

/* ── Accounts: create with password / invite by email, fresh password, live role ── */
// Calls the create-account Edge Function; returns {ok,data} or {ok:false,text} with an Albanian message.
async function callCreateAccount(body){
  const {data,error}=await supabase.functions.invoke("create-account",{body:{redirectTo:window.location.origin,...body}});
  if(!error) return {ok:true,data};
  let code="";
  try{const b=await error.context.json();code=b.error;}catch{}
  const texts={
    already_registered:`${body.email} ka tashmë llogari. Përdor "Fjalëkalim i ri" te lista.`,
    email_rate_limit:"Supabase lejon vetëm pak email-e në orë. Krijoje me fjalëkalim ose konfiguro SMTP-në.",
    invite_failed:"Email-i i ftesës nuk u dërgua. Krijoje me fjalëkalim ose kontrollo SMTP-në.",
    invalid_email:"Email-i nuk është i saktë.",
    missing_name:"Shkruaj emrin.",
    not_admin:"Nuk ke leje për këtë.",
    role_not_allowed:"Mund të krijosh vetëm anëtarë.",
    no_account:"Ky email nuk ka llogari.",
    own_account:"Fjalëkalimin tënd ndryshoje te profili yt.",
  };
  console.error("[create-account]",code,error);
  return {ok:false,text:texts[code]||"Diçka shkoi keq. Provo përsëri."};
}

function credentialsText(email,password){
  return `VV Pika Zürich\nHyrja: ${window.location.origin}\nEmail: ${email}\nFjalëkalimi: ${password}`;
}

function CredentialsBox({email,password}){
  const [copied,setCopied]=useState(false);
  function copy(){
    navigator.clipboard?.writeText(credentialsText(email,password)).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);}).catch(()=>{});
  }
  return(
    <div style={{background:"#E7F4ED",border:`1px solid ${C.green}`,borderRadius:10,padding:14}}>
      <div style={{fontSize:13,color:C.inkSoft,marginBottom:6}}>Jepja personit këto të dhëna:</div>
      <div style={{fontFamily:"monospace",fontSize:14,lineHeight:1.7}}>
        <div>Email: <b>{email}</b></div>
        <div>Fjalëkalimi: <b data-testid="new-password">{password}</b></div>
      </div>
      <button type="button" className="vv-btn grn" style={{marginTop:10}} onClick={copy}>{copied?"U kopjua ✓":"Kopjo të dhënat"}</button>
      <div style={{fontSize:12,color:C.inkSoft,marginTop:8}}>Fjalëkalimi nuk ruhet askund tjetër. Kopjoje tani.</div>
    </div>
  );
}

function CreateAccountModal({open,onClose,onCreated}){
  const empty={name:"",email:"",role:"member",mode:"password"};
  const [f,setF]=useState(empty);
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  const [done,setDone]=useState(null);
  function close(){setF(empty);setErr("");setDone(null);onClose();}
  async function submit(e){
    e.preventDefault();
    setErr("");setBusy(true);
    const r=await callCreateAccount({name:f.name.trim(),email:f.email.trim(),role:f.role,mode:f.mode});
    setBusy(false);
    if(!r.ok){setErr(r.text);return;}
    setDone(r.data);
    onCreated&&onCreated();
  }
  const lbl={display:"block",fontSize:13,fontWeight:600,marginBottom:4};
  return(
    <Modal open={open} onClose={close} title="Krijo llogari">
      {done?(
        <div>
          <div style={{fontWeight:700,marginBottom:10}}>✓ Llogaria u krijua · {STAFF_ROLES[done.role]} · anëtari #{done.memberId}</div>
          {done.mode==="password"
            ?<CredentialsBox email={done.email} password={done.password}/>
            :<div style={{fontSize:14,lineHeight:1.6}}>Ftesa u dërgua te <b>{done.email}</b>. Personi klikon lidhjen në email dhe vendos vetë fjalëkalimin.<br/><span style={{color:C.inkSoft,fontSize:13}}>Nëse email-i nuk arrin, përdor "Fjalëkalim i ri" te lista.</span></div>}
          <div style={{display:"flex",gap:8,marginTop:16}}>
            <button className="vv-btn ghost" onClick={()=>{setF(empty);setDone(null);}}>Krijo një tjetër</button>
            <button className="vv-btn" onClick={close}>Mbyll</button>
          </div>
        </div>
      ):(
        <form onSubmit={submit}>
          <div style={{marginBottom:12}}><label style={lbl}>Emri dhe mbiemri</label>
            <input className="vv-input" aria-label="Emri dhe mbiemri" style={{width:"100%"}} value={f.name} onChange={e=>setF({...f,name:e.target.value})} required/></div>
          <div style={{marginBottom:12}}><label style={lbl}>Email</label>
            <input className="vv-input" aria-label="Email i llogarisë së re" type="email" style={{width:"100%"}} value={f.email} onChange={e=>setF({...f,email:e.target.value})} required/></div>
          <div style={{marginBottom:12}}><label style={lbl}>Roli</label>
            <select className="vv-input" aria-label="Roli i llogarisë së re" style={{width:"100%"}} value={f.role} onChange={e=>setF({...f,role:e.target.value})}>
              {Object.entries(STAFF_ROLES).map(([k,v])=><option key={k} value={k}>{v}</option>)}
            </select>
            <div style={{fontSize:12,color:C.inkSoft,marginTop:4}}>{ROLE_DESC[f.role]}</div></div>
          <div style={{marginBottom:14}}><label style={lbl}>Si hyn personi?</label>
            {[["password","Me fjalëkalim","Ti merr një fjalëkalim dhe ia jep personit. Punon menjëherë."],
              ["invite","Me ftesë në email","Personi merr email dhe vendos vetë fjalëkalimin. Kërkon SMTP."]].map(([k,t,d])=>(
              <label key={k} style={{display:"flex",gap:8,alignItems:"flex-start",padding:"8px 10px",border:`1px solid ${f.mode===k?C.red:C.line}`,borderRadius:8,marginBottom:6,cursor:"pointer"}}>
                <input type="radio" name="acc-mode" checked={f.mode===k} onChange={()=>setF({...f,mode:k})} style={{marginTop:3}}/>
                <span><b style={{fontSize:14}}>{t}</b><br/><span style={{fontSize:12,color:C.inkSoft}}>{d}</span></span>
              </label>
            ))}</div>
          {err&&<div style={{color:C.red,fontSize:13,marginBottom:10}}>{err}</div>}
          <button className="vv-btn" type="submit" disabled={busy} style={{width:"100%"}}>{busy?"Duke krijuar…":"Krijo llogarinë"}</button>
        </form>
      )}
    </Modal>
  );
}

function NewPasswordButton({email}){
  const [ask,setAsk]=useState(false);
  const [busy,setBusy]=useState(false);
  const [res,setRes]=useState(null);
  async function go(){
    setBusy(true);
    const r=await callCreateAccount({email,mode:"new_password"});
    setBusy(false);
    setRes(r.ok?{password:r.data.password}:{err:r.text});
  }
  function close(){setAsk(false);setRes(null);}
  return(<>
    <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12,whiteSpace:"nowrap"}} onClick={()=>setAsk(true)}><KeyRound size={13}/>Fjalëkalim i ri</button>
    <Modal open={ask} onClose={close} title="Fjalëkalim i ri">
      {res&&res.password?<CredentialsBox email={email} password={res.password}/>
      :<div>
        <div style={{fontSize:14,lineHeight:1.6,marginBottom:12}}>Fjalëkalimi i vjetër i <b>{email}</b> nuk do të vlejë më. Vazhdo?</div>
        {res&&res.err&&<div style={{color:C.red,fontSize:13,marginBottom:10}}>{res.err}</div>}
        <div style={{display:"flex",gap:8}}>
          <button className="vv-btn ghost" onClick={close}>Anulo</button>
          <button className="vv-btn" disabled={busy} onClick={go}>{busy?"Duke krijuar…":"Krijo fjalëkalim të ri"}</button>
        </div>
      </div>}
    </Modal>
  </>);
}

// Listens to the logged-in user's own profile row; calls onChange(profile) when their role changes.
function useMyRoleLive(authUser,onChange){
  const cbRef=useRef(onChange);
  cbRef.current=onChange;
  const roleRef=useRef(authUser&&authUser.staffRole);
  roleRef.current=authUser&&authUser.staffRole;
  const uid=authUser&&authUser.id;
  const email=authUser&&authUser.email;
  useEffect(()=>{
    if(!supabase||!uid) return;
    const ch=supabase.channel(`rt-myrole-${Math.random().toString(36).slice(2,8)}`)
      .on("postgres_changes",{event:"UPDATE",schema:"public",table:"profiles",filter:`id=eq.${uid}`},async()=>{
        try{
          const p=await loadProfile({id:uid,email});
          if(!p||p.staffRole!==roleRef.current) cbRef.current(p);
        }catch{}
      })
      .subscribe();
    return()=>{supabase.removeChannel(ch);};
  },[uid,email]);
}

/* ── Soft delete of accounts: blocked at once, kept 30 days, restorable until then ── */
const ACCOUNT_KEEP_DAYS=30;
function purgeDate(deletedAt){
  const d=new Date(deletedAt);d.setDate(d.getDate()+ACCOUNT_KEEP_DAYS);
  return d.toLocaleDateString("de-CH",{day:"2-digit",month:"2-digit",year:"numeric"});
}

function DeleteAccountButton({row,onDone}){
  const [ask,setAsk]=useState(false);
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  const who=row.full_name||row.email;
  async function remove(){
    setBusy(true);setErr("");
    const {error}=await supabase.rpc("admin_delete_user",{p_email:row.email});
    setBusy(false);
    if(error){setErr(/own/.test(error.message)?"Nuk mund ta fshish llogarinë tënde.":"Llogaria nuk u fshi. Provo përsëri.");return;}
    setAsk(false);
    onDone(`${who} u çaktivizua. Fshihet përfundimisht më ${purgeDate(new Date())}.`);
  }
  async function restore(){
    setBusy(true);
    const {error}=await supabase.rpc("admin_restore_user",{p_email:row.email});
    setBusy(false);
    onDone(error?"Llogaria nuk u rikthye. Provo përsëri.":`${who} u rikthye ✓`);
  }
  if(row.deleted_at) return(<>
    <span className="vv-chip" style={{background:"#FDE2E1",color:C.redDark,whiteSpace:"nowrap"}}>Fshihet më {purgeDate(row.deleted_at)}</span>
    <button className="vv-btn grn" style={{padding:"6px 10px",fontSize:12,whiteSpace:"nowrap"}} disabled={busy} onClick={restore}><RotateCcw size={13}/>{busy?"…":"Rikthe"}</button>
  </>);
  return(<>
    <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12,color:C.red,whiteSpace:"nowrap"}} onClick={()=>setAsk(true)}><Trash2 size={13}/>Fshi</button>
    <Modal open={ask} onClose={()=>{setAsk(false);setErr("");}} title="Fshi llogarinë">
      <div style={{fontSize:14,lineHeight:1.6}}>
        <p style={{marginTop:0}}><b>{who}</b> ({row.email}) nuk do të mund të hyjë më, duke filluar nga tani. Nëse është brenda, del menjëherë.</p>
        <p>Llogaria ruhet edhe <b>{ACCOUNT_KEEP_DAYS} ditë</b>, deri më <b>{purgeDate(new Date())}</b>. Deri atëherë mund ta rikthesh në çdo moment me "Rikthe".</p>
        <p style={{color:C.inkSoft,fontSize:13}}>Pas kësaj fshihen përfundimisht llogaria dhe të dhënat personale. Pagesat dhe donacionet mbeten te Financat si "Anëtar i fshirë".</p>
      </div>
      {err&&<div style={{color:C.red,fontSize:13,marginBottom:10}}>{err}</div>}
      <div style={{display:"flex",gap:8}}>
        <button className="vv-btn ghost" onClick={()=>setAsk(false)}>Anulo</button>
        <button className="vv-btn" disabled={busy} onClick={remove}>{busy?"Duke fshirë…":"Po, fshi llogarinë"}</button>
      </div>
    </Modal>
  </>);
}

/* ── Formulari i anëtarësimit (4 hapa) ─────────────────────────────────────
   Public page "Anëtarësohu". Saves to applications (extra), then asks the Edge Function
   notify-application to email the board. On approval (Onboarding → Aprovo, RPC approve_application)
   the answers move to member_details, readable only by the member and admin/kryetar/sekretar. */
const MS_CANTONS=["Zürich","Aargau","Basel","Bern","Graubünden","Luzern","Schaffhausen","Schwyz","Solothurn","St. Gallen","Thurgau","Zug","Tjetër"];
const MEMBERSHIP_STEPS=[
  {title:"Të dhënat personale",fields:[
    {k:"emri",l:"Emri",req:true},
    {k:"prindi",l:"Emri i njërit prind"},
    {k:"mbiemri",l:"Mbiemri",req:true},
    {k:"dobIso",l:"Data e lindjes",type:"date",req:true},
    {k:"gjinia",l:"Gjinia",type:"radio",opts:["M","F"],req:true},
    {k:"martesor",l:"Statusi martesor",type:"radio",opts:["I/E martuar","Beqar/e"]},
    {k:"nrPersonal",l:"Nr. personal",req:true},
    {k:"qendra",l:"Qendra",req:true,def:"Zvicër"},
    {k:"pika",l:"Pika",req:true,def:"Zürich"},
  ]},
  {title:"Adresa dhe kontakti",fields:[
    {k:"rruga",l:"Rruga"},
    {k:"lagjja",l:"Lagjja / Fshati"},
    {k:"kodiPostar",l:"Kodi postar"},
    {k:"qyteti",l:"Qyteti / Komuna"},
    {k:"kanton",l:"Kantoni",type:"select",opts:MS_CANTONS,def:"Zürich"},
    {k:"phone",l:"Nr. i telefonit",type:"tel",req:true},
    {k:"email",l:"Email adresa",type:"email",req:true,hint:"Me këtë email do të hysh në platformë."},
  ]},
  {title:"Arsimi dhe puna",fields:[
    {k:"arsimimi",l:"Arsimimi",type:"select",opts:["","I mesëm","I lartë","Magjistraturë","Doktoraturë"]},
    {k:"universiteti",l:"Universiteti"},
    {k:"fakulteti",l:"Fakulteti"},
    {k:"drejtimi",l:"Drejtimi"},
    {k:"gjuhet",l:"Gjuhë të huaja që i njihni mirë (shkrim & lexim)",type:"multi",opts:["Anglisht","Frëngjisht","Italisht","Gjermanisht","Spanjisht","Turqisht","Tjetër"]},
    {k:"prof",l:"Profesioni"},
    {k:"puna",l:"Vendi dhe pozicioni i punës"},
    {k:"punesimi",l:"Statusi i punësimit",type:"radio",opts:["Student/e","I/E punësuar","I/E papunësuar","I/E vetëpunësuar","Pensionist/e"]},
    {k:"financat",l:"Gjendja financiare në familje",type:"radio",opts:["E dobët","Mesatare","E lartë"]},
    {k:"familjaMbi16",l:"Numri i anëtarëve të familjes mbi 16 vjet",type:"number"},
    {k:"familjaNen16",l:"Numri i anëtarëve të familjes nën 16 vjet",type:"number"},
    {k:"familjare",l:"Familjarë të anëtarësuar"},
  ]},
  {title:"Angazhimi dhe nënshkrimi",fields:[
    {k:"ndihma",l:"Në fushatë zgjedhore apo raste të veçanta, me çka mund ta ndihmoni Lëvizjen?",type:"textarea"},
    {k:"note",l:"Shënime tjera",type:"textarea"},
    {k:"pranoj",l:"Unë, personi i nënshkruar, kam lexuar dhe pranoj të drejtat dhe detyrimet e anëtarit.",type:"check",req:true},
    {k:"dataNenshkrimit",l:"Data",type:"date",req:true,def:"today"},
    {k:"nenshkrimi",l:"Nënshkrimi",type:"signature"},
  ]},
];
const MS_ALL_FIELDS=MEMBERSHIP_STEPS.flatMap(s=>s.fields);

function isoToday(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function isoToCH(iso){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||"");return m?`${m[3]}.${m[2]}.${m[1]}`:(iso||"");}

function SignaturePad({value,onChange}){
  const ref=useRef(null);
  const drawing=useRef(false);
  useEffect(()=>{
    const c=ref.current;if(!c) return;
    const ctx=c.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);
    if(value){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0);img.src=value;}
  },[]);
  function pos(e){const r=ref.current.getBoundingClientRect();return [(e.clientX-r.left)*ref.current.width/r.width,(e.clientY-r.top)*ref.current.height/r.height];}
  function down(e){e.preventDefault();ref.current.setPointerCapture(e.pointerId);drawing.current=true;const ctx=ref.current.getContext("2d");ctx.beginPath();ctx.moveTo(...pos(e));}
  function move(e){if(!drawing.current) return;const ctx=ref.current.getContext("2d");ctx.lineWidth=2.5;ctx.lineCap="round";ctx.strokeStyle=C.ink;ctx.lineTo(...pos(e));ctx.stroke();}
  function up(){if(!drawing.current) return;drawing.current=false;onChange(ref.current.toDataURL("image/png"));}
  function clear(){const c=ref.current,ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);onChange("");}
  return(
    <div>
      <canvas ref={ref} width={600} height={180} aria-label="Fusha e nënshkrimit"
        style={{width:"100%",height:140,border:`1.5px dashed ${C.inkSoft}`,borderRadius:10,background:"#fff",touchAction:"none",cursor:"crosshair",display:"block"}}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}/>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:12,color:C.inkSoft}}>
        <span>Nënshkruaj me gisht ose me maus</span>
        <button type="button" onClick={clear} style={{background:"none",border:"none",color:C.red,cursor:"pointer",fontSize:12,fontWeight:600}}>Fshi nënshkrimin</button>
      </div>
    </div>
  );
}

function MsField({f,value,onChange,error}){
  const lbl=<label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:5}}>{f.l}{f.req?" *":""}</label>;
  const pill=(on)=>({padding:"8px 14px",borderRadius:999,fontSize:13,fontWeight:600,cursor:"pointer",border:`1.5px solid ${on?C.red:"rgba(23,18,16,.15)"}`,background:on?C.red:"#fff",color:on?"#fff":C.ink});
  let input;
  if(f.type==="radio") input=<div style={{display:"flex",gap:8,flexWrap:"wrap"}} role="radiogroup" aria-label={f.l}>
    {f.opts.map(o=><button type="button" key={o} role="radio" aria-checked={value===o} style={pill(value===o)} onClick={()=>onChange(value===o&&!f.req?"":o)}>{o}</button>)}</div>;
  else if(f.type==="multi") input=<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
    {f.opts.map(o=>{const on=(value||[]).includes(o);return <button type="button" key={o} aria-pressed={on} style={pill(on)} onClick={()=>onChange(on?value.filter(x=>x!==o):[...(value||[]),o])}>{o}</button>;})}</div>;
  else if(f.type==="select") input=<select className="vv-input" aria-label={f.l} style={{width:"100%"}} value={value||""} onChange={e=>onChange(e.target.value)}>
    {f.opts.map(o=><option key={o} value={o}>{o||"— Zgjidh —"}</option>)}</select>;
  else if(f.type==="textarea") input=<textarea className="vv-input" aria-label={f.l} rows={3} style={{width:"100%"}} value={value||""} onChange={e=>onChange(e.target.value)}/>;
  else if(f.type==="check") return(
    <div><label style={{display:"flex",gap:10,alignItems:"flex-start",fontSize:14,lineHeight:1.5,cursor:"pointer",background:"#F8F7F3",padding:"12px 14px",borderRadius:10,border:`1.5px solid ${error?C.red:"transparent"}`}}>
      <input type="checkbox" checked={!!value} onChange={e=>onChange(e.target.checked)} style={{marginTop:4}}/><span>{f.l} *</span></label>
      {error&&<div style={{color:C.red,fontSize:12,marginTop:4}}>{error}</div>}</div>);
  else if(f.type==="signature") input=<SignaturePad value={value} onChange={onChange}/>;
  else input=<input className="vv-input" aria-label={f.l} type={f.type||"text"} min={f.type==="number"?0:undefined} style={{width:"100%"}} value={value??""} onChange={e=>onChange(e.target.value)}/>;
  return(
    <div>
      {lbl}{input}
      {f.hint&&<div style={{fontSize:12,color:C.inkSoft,marginTop:4}}>{f.hint}</div>}
      {error&&<div style={{color:C.red,fontSize:12,marginTop:4}}>{error}</div>}
    </div>
  );
}

function MembershipApplyForm({onBack}){
  const [step,setStep]=useState(0);
  const [form,setForm]=useState(()=>Object.fromEntries(MS_ALL_FIELDS.map(f=>[f.k,f.def==="today"?isoToday():f.def??(f.type==="multi"?[]:f.type==="check"?false:"")])));
  const [errors,setErrors]=useState({});
  const [sending,setSending]=useState(false);
  const [done,setDone]=useState(false);
  const [toast,showToast]=useToast();
  const set=(k,v)=>{setForm(p=>({...p,[k]:v}));setErrors(p=>({...p,[k]:undefined}));};

  function check(i){
    const e={};
    for(const f of MEMBERSHIP_STEPS[i].fields){
      const v=form[f.k];
      if(f.req&&(v===""||v===false||v==null)) e[f.k]=f.type==="check"?"Duhet ta pranoni për të aplikuar.":"Kjo fushë është e detyrueshme.";
    }
    if(i===1&&form.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email="Email-i nuk është i saktë.";
    if(i===1&&form.phone&&form.phone.replace(/\D/g,"").length<8) e.phone="Numri i telefonit duket i shkurtër.";
    setErrors(e);
    return !Object.keys(e).length;
  }
  function next(){if(check(step)){setStep(s=>s+1);window.scrollTo(0,0);}}
  async function submit(){
    if(!check(step)) return;
    const name=`${form.emri.trim()} ${form.mbiemri.trim()}`;
    const email=form.email.trim().toLowerCase();
    // Referral link "?anetaresohu&ref=<member id>": the database fills in the referrer's name.
    let ref=null;try{ref=new URLSearchParams(window.location.search).get("ref");}catch{}
    const extra={...form,email:undefined,dob:isoToCH(form.dobIso),applied:new Date().toLocaleDateString("de-CH"),dataNenshkrimit:isoToCH(form.dataNenshkrimit),
      referredBy:null,referredById:/^\d+$/.test(ref||"")?ref:null,formVersion:2};
    delete extra.email;
    const id=Date.now();
    if(supabase){
      setSending(true);
      const {error}=await supabase.from("applications").insert({id,name,email,status:"aplikim",extra});
      setSending(false);
      if(error){console.error("[apply]",error);showToast(formErrorText(error,"Aplikimi nuk u dërgua. Provo përsëri."));return;}
      // Email to the board; the application is saved even if this fails.
      supabase.functions.invoke("notify-application",{body:{id}}).catch(()=>{});
    }
    setDone(true);window.scrollTo(0,0);
  }

  if(done) return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:C.paper,padding:20}}>
      <div style={{maxWidth:460,width:"100%",textAlign:"center"}}>
        <div style={{width:72,height:72,borderRadius:"50%",background:"#E7F4ED",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}><CheckCircle2 size={34} color={C.green}/></div>
        <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:26,marginBottom:10}}>Aplikimi u dërgua!</h2>
        <p style={{color:C.inkSoft,lineHeight:1.6,marginBottom:24}}>Faleminderit, <b>{form.emri}</b>! Kërkesa juaj u regjistrua. Kryesia e Pikës do t'ju kontaktojë së shpejti në <b>{form.email}</b>.</p>
        <button className="vv-btn ghost" onClick={onBack}>← Kthehu</button>
      </div>
    </div>
  );

  const s=MEMBERSHIP_STEPS[step],last=step===MEMBERSHIP_STEPS.length-1;
  return(
    <div style={{minHeight:"100vh",background:C.paper,padding:20,display:"flex",justifyContent:"center"}}>
      <div style={{maxWidth:560,width:"100%"}}>
        <button className="vv-btn ghost" onClick={step?()=>setStep(step-1):onBack} style={{marginBottom:20,fontSize:13}}>← {step?"Hapi i mëparshëm":"Kthehu"}</button>
        <Card p={28}>
          <div className="vv-eyebrow" style={{marginBottom:6}}>Hapi {step+1} nga {MEMBERSHIP_STEPS.length}</div>
          <div style={{display:"flex",gap:6,marginBottom:14}}>
            {MEMBERSHIP_STEPS.map((_,i)=><div key={i} style={{flex:1,height:4,borderRadius:2,background:i<=step?C.red:"#E8E7E3"}}/>)}
          </div>
          <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:22,margin:"0 0 4px"}}>Formular anëtarësimi</h2>
          <div style={{color:C.inkSoft,fontSize:14,marginBottom:20}}>{s.title}</div>
          <div style={{display:"grid",gap:16}}>
            {s.fields.map(f=><MsField key={f.k} f={f} value={form[f.k]} onChange={v=>set(f.k,v)} error={errors[f.k]}/>)}
          </div>
          {Object.values(errors).some(Boolean)&&<div style={{color:C.red,fontSize:13,marginTop:14}}>Plotëso fushat e shënuara me të kuqe.</div>}
          <button className="vv-btn" style={{width:"100%",justifyContent:"center",marginTop:22}} disabled={sending} onClick={last?submit:next}>
            {last?(sending?<><RefreshCw size={15} className="vv-spin"/>Duke dërguar…</>:<><Send size={15}/>Apliko për anëtarësim</>):<>Vazhdo <ChevronRight size={15}/></>}
          </button>
          <div style={{fontSize:12,color:C.inkSoft,marginTop:12,textAlign:"center"}}>Të dhënat i sheh vetëm kryesia e Pikës.</div>
        </Card>
      </div>
      <Toast msg={toast}/>
    </div>
  );
}

// Read-only view of the form answers (Onboarding detail, member profile, member detail).
function MembershipDetailsView({data,title="Formulari i anëtarësimit"}){
  if(!data||!MS_ALL_FIELDS.some(f=>f.k!=="kanton"&&f.k!=="phone"&&f.k!=="prof"&&f.k!=="note"&&data[f.k])) return null;
  const show=(f)=>{
    const v=data[f.k];
    if(f.type==="signature") return v?<img src={v} alt="Nënshkrimi" style={{maxWidth:240,width:"100%",border:`1px solid ${C.line}`,borderRadius:8,background:"#fff"}}/>:null;
    if(f.type==="check") return v?"Po ✓":null;
    if(f.type==="date") return isoToCH(v)||null;
    if(Array.isArray(v)) return v.length?v.join(", "):null;
    return v===""||v==null?null:String(v);
  };
  return(
    <div style={{background:"#F8F7F3",borderRadius:14,padding:"16px 18px"}}>
      <div className="vv-eyebrow" style={{marginBottom:12}}>{title}</div>
      {MEMBERSHIP_STEPS.map(s=>{
        const rows=s.fields.map(f=>[f,show(f)]).filter(([,v])=>v);
        if(!rows.length) return null;
        return(
          <div key={s.title} style={{marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:700,color:C.red,marginBottom:6}}>{s.title}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"8px 18px"}}>
              {rows.map(([f,v])=>(
                <div key={f.k} style={{gridColumn:f.type==="textarea"||f.type==="signature"||f.type==="check"?"1/-1":undefined}}>
                  <div style={{fontSize:10,color:C.inkSoft,fontWeight:600,textTransform:"uppercase",letterSpacing:".05em"}}>{f.l}</div>
                  <div style={{fontSize:13,fontWeight:600,marginTop:1,whiteSpace:"pre-wrap"}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// member_details row for one member (only visible to the member and admin/kryetar/sekretar).
function MemberDetailsCard({memberId,title}){
  const [data,setData]=useState(null);
  useEffect(()=>{
    let alive=true;setData(null);
    if(!supabase||!memberId) return;
    supabase.auth.getSession().then(({data:s})=>{
      if(!s.session) return;
      supabase.from("member_details").select("data").eq("member_id",memberId).maybeSingle()
        .then(({data:r})=>{if(alive&&r) setData(r.data);});
    });
    return()=>{alive=false;};
  },[memberId]);
  return <MembershipDetailsView data={data} title={title}/>;
}

/* ── Studentët / Rinia: outreach pages for the narrow roles "studentet" and "rinia" ──
   Group members (contact fields only, RPC list_group_members), the secretary's contacts
   (outreach_contacts), referrals, group events / news / polls, mentors, student associations. */
const OUTREACH_GROUPS={
  studentet:{title:"Studentët",sub:"Identifikimi dhe kontaktimi i studentëve të Zürich-ut",membersLabel:"Studentët anëtarë",empty:"Ende nuk ka anëtarë që janë shënuar si studentë."},
  rinia:{title:"Rinia",sub:"Anëtarët e rinj (14–30 vjeç) dhe kontaktet e rinisë",membersLabel:"Të rinjtë anëtarë",empty:"Ende nuk ka anëtarë nën 30 vjeç me datëlindje të regjistruar."},
  // Relations between VV (Pika Zürich) and SP (Sozialdemokratische Partei der Schweiz): partner contacts, not recruiting.
  marredheniet:{title:"Marrëdhëniet SP/VV",sub:"Kontaktet dhe bashkëpunimi me SP-në (Sozialdemokratische Partei)",partner:true},
};
const OUTREACH_STATUS=[
  ["identifikuar","I identifikuar","#F3F2EF","#5A524E"],
  ["kontaktuar","I kontaktuar","#E0F2FE","#0369A1"],
  ["interesuar","I interesuar","#FEF3C7","#92400E"],
  ["aplikoi","Aplikoi","#EDE9FF","#6B21A8"],
  ["anetar","U bë anëtar ✓","#E7F4ED","#1E8A4C"],
  ["jo","Nuk është i interesuar","#FDE2E1","#B5170F"],
];
// SP/VV relations use the same steps with partner wording.
const OUTREACH_PARTNER_LABELS={identifikuar:"Kontakt i ri",kontaktuar:"Takim i parë",interesuar:"Në bisedime",aplikoi:"Bashkëpunim aktiv",anetar:"Partner i rregullt",jo:"Pa interes"};
function stList(group){return OUTREACH_GROUPS[group]&&OUTREACH_GROUPS[group].partner?OUTREACH_STATUS.map(([k,l,bg,col])=>[k,OUTREACH_PARTNER_LABELS[k]||l,bg,col]):OUTREACH_STATUS;}
const outreachStatus=(k,group)=>{const l=stList(group);return l.find(s=>s[0]===k)||l[0];};
const APP_STATUS_LABEL={aplikim:"Në shqyrtim",aprovuar:"Aprovuar",pret_pagesen:"Pret pagesën",aktiv:"Anëtar aktiv",refuzuar:"Refuzuar"};
const waToPhone=(phone,text)=>`https://wa.me/${String(phone||"").replace(/[^\d]/g,"").replace(/^0(?=7)/,"41")}?text=${encodeURIComponent(text)}`;
const isDue=c=>["identifikuar","kontaktuar","interesuar"].includes(c.status)&&c.extra&&c.extra.kontakti_radhes&&c.extra.kontakti_radhes<=isoToday();

// Loads everything an outreach page needs; realtime keeps the contacts fresh.
function useOutreach(group,live){
  const [members,setMembers]=useState(null);
  const [contacts,setContacts]=useState(null);
  const [referrals,setReferrals]=useState(null);
  async function loadMembers(){
    // SP/VV (partner group) has no member list: the database refuses it, so don't ask (no error toast).
    if(OUTREACH_GROUPS[group]&&OUTREACH_GROUPS[group].partner){setMembers([]);return;}
    const {data,error}=await supabase.rpc("list_group_members",{p_group:group});
    if(error){dbError(error,"Lista nuk u ngarkua.");setMembers([]);return;}
    setMembers(data||[]);
  }
  async function loadContacts(){
    const {data,error}=await supabase.from("outreach_contacts").select("*").eq("grupi",group).order("updated_at",{ascending:false});
    if(error){dbError(error,"Kontaktet nuk u ngarkuan.");setContacts([]);return;}
    setContacts(data||[]);
  }
  async function loadReferrals(){
    const {data,error}=await supabase.rpc("my_referrals");
    setReferrals(error?[]:data||[]);
  }
  useEffect(()=>{if(live&&supabase){loadMembers();loadContacts();loadReferrals();}},[group,live]);
  useRealtime("outreach_contacts",!!live,loadContacts);
  return {members,contacts,referrals,loadMembers,loadContacts,loadReferrals};
}

// Paneli for the outreach roles: today's follow-ups and their own numbers.
function OutreachHome({group,me,live,onOpen}){
  const g=OUTREACH_GROUPS[group];
  const {members,contacts,referrals}=useOutreach(group,live);
  if(!live) return <div><SectionTitle title={g.title} sub={g.sub}/><Card><div style={{color:C.inkSoft}}>Kjo faqe punon vetëm me hyrje të vërtetë.</div></Card></div>;
  const people=(contacts||[]).filter(c=>(c.extra||{}).lloji!=="shoqate");
  const due=people.filter(isDue);
  const month=isoToday().slice(0,7);
  const thisMonth=people.filter(c=>String(c.created_at).slice(0,7)===month);
  const reached=people.filter(c=>c.status!=="identifikuar").length;
  const joined=people.filter(c=>c.status==="anetar").length;
  const rate=reached?Math.round(joined*100/reached):0;
  const stats=g.partner?[["Kontakte SP",people.length,C.ink],["Në bisedime",people.filter(c=>c.status==="interesuar").length,C.amber],["Bashkëpunime aktive",people.filter(c=>c.status==="aplikoi").length,"#6B21A8"],["Partnerë të rregullt",joined,C.green]]:[["Kontakte gjithsej",people.length,C.ink],["Të kontaktuar",reached,"#0369A1"],["Aplikuan me lidhjen time",(referrals||[]).length,"#6B21A8"],["U bënë anëtarë",joined,C.green],["Shkalla e suksesit",`${rate}%`,C.red],[g.membersLabel,(members||[]).length,C.amber]];
  return(
    <div>
      <SectionTitle title={`Mirë se erdhe, ${String(me&&me.name||"").split(" ")[0]}!`} sub={g.sub} action={<button className="vv-btn" onClick={onOpen}>Hap {g.title}</button>}/>
      <Card style={{marginBottom:18,border:due.length?"1.5px solid #FCD34D":undefined}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><BellRing size={18} color={due.length?"#92400E":C.inkSoft}/><b>Sot duhet të kontaktosh ({due.length})</b></div>
        {!contacts?<div style={{color:C.inkSoft,fontSize:14}}>Duke ngarkuar…</div>
        :!due.length?<div style={{color:C.inkSoft,fontSize:14}}>Asnjë kontakt për sot. 👍</div>
        :due.map(c=>(
          <div key={c.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderTop:`1px solid ${C.line}`}}>
            <div style={{flex:1}}><div style={{fontWeight:600}}>{c.name}</div><div style={{fontSize:12,color:C.inkSoft}}>{outreachStatus(c.status,group)[1]} · afati {isoToCH(c.extra.kontakti_radhes)}</div></div>
            {c.phone&&<a className="vv-btn grn" style={{padding:"6px 10px",fontSize:12,textDecoration:"none"}} href={waToPhone(c.phone,`Përshëndetje ${c.name.split(" ")[0]}! `)} target="_blank" rel="noreferrer">WhatsApp</a>}
          </div>
        ))}
      </Card>
      {contacts&&<OutreachSteps g={g} people={people} referrals={referrals||[]} onOpen={onOpen}/>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:12}}>
        {stats.map(([l,v,col])=>(
          <Card key={l}><div style={{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",color:C.inkSoft}}>{l}</div>
            <div style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:30,color:col,marginTop:4}}>{v}</div></Card>
        ))}
      </div>
      <div style={{marginTop:18}}><OutreachTargets group={group} contacts={contacts}/></div>
      <div style={{fontSize:13,color:C.inkSoft,marginTop:12}}>Këtë muaj ke shtuar {thisMonth.length} kontakte.{!g.partner&&" Shkalla e suksesit = sa nga të kontaktuarit u bënë anëtarë."}</div>
    </div>
  );
}

function AdminOutreach({group,me,live,events=[],announcements=[],polls=[]}){
  const g=OUTREACH_GROUPS[group];
  const o=useOutreach(group,live);
  const [view,setView]=useState("contacts");
  const [edit,setEdit]=useState(null);
  const [msg,setMsg]=useState(null);
  const [toast,showToast]=useToast();
  const link=`${window.location.origin}/?anetaresohu&ref=${me&&me.id||""}`;
  // "Shto kontaktin e parë" on the Paneli opens the add form right away.
  useEffect(()=>{try{if(sessionStorage.getItem("vv-outreach-add")){sessionStorage.removeItem("vv-outreach-add");setEdit({name:"",status:"identifikuar"});}}catch{}},[]);
  // A message sent to a contact goes into its history; a first message marks it "I kontaktuar".
  async function messageSent(kanali,text){
    if(!msg||!msg.grupi) return;
    await addOutreachLog(msg,group,kanali,text.slice(0,200),me);
    if(msg.status==="identifikuar") await supabase.from("outreach_contacts").update({status:"kontaktuar"}).eq("id",msg.id);
    o.loadContacts();
  }

  async function save(c){
    const {id,name,phone,email,status,...rest}=c;
    const extra={};
    for(const k of ["universiteti","fakulteti","ku","shenime","kontakti_radhes","pelqimi","lloji","personi","application_id","tags","burimi","referredById","funksioni","organizata"]) if(rest[k]!==undefined&&rest[k]!=="") extra[k]=rest[k];
    const row={grupi:group,name:name.trim(),phone:(phone||"").trim(),email:(email||"").trim(),status:status||"identifikuar",extra};
    const {error}=id?await supabase.from("outreach_contacts").update(row).eq("id",id):await supabase.from("outreach_contacts").insert(row);
    if(error){dbError(error,"Nuk u ruajt.");return false;}
    showToast(id?"U ruajt ✓":"U shtua ✓");o.loadContacts();return true;
  }
  async function setStatus(c,status){
    const {error}=await supabase.from("outreach_contacts").update({status}).eq("id",c.id);
    if(error){dbError(error);return;}
    o.loadContacts();
  }
  async function remove(c){
    const {error}=await supabase.from("outreach_contacts").delete().eq("id",c.id);
    if(error){dbError(error);return;}
    setEdit(null);showToast("U fshi.");o.loadContacts();
  }
  function report(){
    const month=isoToday().slice(0,7);
    const people=(o.contacts||[]).filter(c=>(c.extra||{}).lloji!=="shoqate");
    const rows=people.map(c=>({"Emri":c.name,"Telefoni":c.phone,"Email":c.email,"Statusi":outreachStatus(c.status,group)[1],
      "Universiteti / Ku":[(c.extra||{}).universiteti,(c.extra||{}).ku].filter(Boolean).join(" · "),"Pëlqim":(c.extra||{}).pelqimi?"Po":"Jo",
      "Shtuar më":new Date(c.created_at).toLocaleDateString("de-CH"),"Këtë muaj":String(c.created_at).slice(0,7)===month?"Po":""}));
    for(const r of o.referrals||[]) rows.push({"Emri":r.name,"Telefoni":"","Email":"","Statusi":"Aplikoi me lidhjen time: "+(APP_STATUS_LABEL[r.status]||r.status),"Universiteti / Ku":"","Pëlqim":"","Shtuar më":r.applied||"","Këtë muaj":""});
    if(!rows.length){showToast("Ende nuk ka të dhëna për raport.");return;}
    exportCSV(rows,`raporti-${group}-${month}.csv`);
  }

  if(!live) return <div><SectionTitle title={g.title} sub={g.sub}/><Card><div style={{color:C.inkSoft,fontSize:14}}>Kjo faqe punon vetëm me hyrje të vërtetë (jo me butonat demo).</div></Card></div>;

  const people=(o.contacts||[]).filter(c=>(c.extra||{}).lloji!=="shoqate");
  const orgs=(o.contacts||[]).filter(c=>(c.extra||{}).lloji==="shoqate");
  const counts=Object.fromEntries(stList(group).map(([k])=>[k,people.filter(c=>c.status===k).length]));
  const myEvents=events.filter(e=>e.grupi===group);
  const tabs=g.partner?[["contacts",`Kontaktet SP (${people.length})`],["kanban","Kanban"],["calendar","Takimet dhe kalendari"],["events",`Eventet e përbashkëta (${myEvents.length})`],["budget","Buxheti"],["helpers","Ndihmësit"]]:[["contacts",`Kontaktet (${people.length})`],["members",`${g.membersLabel} (${(o.members||[]).length})`],["referrals",`Aplikuan me lidhjen time (${(o.referrals||[]).length})`],
    ["kanban","Kanban"],["events",`Eventet (${myEvents.length})`],["news","Njoftime, sondazhe, email"],["calendar","Kalendari"],["budget","Buxheti"],...(group==="studentet"?[["orgs",`Shoqatat studentore (${orgs.length})`]]:[])];
  const invite=`Përshëndetje! Bashkohu me Lëvizjen VETËVENDOSJE! — Pika Zürich. Formulari i anëtarësimit: ${link}`;
  return(
    <div>
      <SectionTitle title={g.title} sub={g.sub} action={<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button className="vv-btn ghost" onClick={report}><Download size={14}/>Raporti (CSV)</button>
        <button className="vv-btn" onClick={()=>setEdit(view==="orgs"?{name:"",lloji:"shoqate",status:"identifikuar"}:{name:"",status:"identifikuar"})}><Plus size={15}/>{view==="orgs"?"Shto shoqatë":g.partner?"Shto kontakt SP":"Shto kontakt"}</button>
      </div>}/>

      {!g.partner&&<><Card style={{marginBottom:18}}>
        <div className="vv-eyebrow" style={{marginBottom:6}}>Lidhja ime për anëtarësim</div>
        <div style={{fontSize:13,color:C.inkSoft,marginBottom:10}}>Kush aplikon me këtë lidhje, del te Onboarding si "Referuar nga {me&&me.name}" dhe te "Aplikuan me lidhjen time".</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
          <input className="vv-input" readOnly value={link} aria-label="Lidhja ime për anëtarësim" style={{flex:"1 1 260px",fontFamily:"monospace",fontSize:13}} onFocus={e=>e.target.select()}/>
          <button className="vv-btn ghost" onClick={()=>navigator.clipboard?.writeText(link).then(()=>showToast("Lidhja u kopjua ✓")).catch(()=>{})}>Kopjo</button>
          <a className="vv-btn grn" href={`https://wa.me/?text=${encodeURIComponent(invite)}`} target="_blank" rel="noreferrer" style={{textDecoration:"none"}}>WhatsApp</a>
        </div>
      </Card>
      <InterestLinkCard group={group} me={me} showToast={showToast}/></>}
      <OutreachTargets group={group} contacts={o.contacts}/>

      {/* Compact status counters (one short row on phones too) */}
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
        {stList(group).map(([k,l,bg,col])=>(
          <div key={k} style={{background:bg,color:col,borderRadius:999,padding:"5px 12px",fontSize:12,fontWeight:700,display:"flex",gap:6,alignItems:"baseline"}}>
            <span style={{fontFamily:"'Archivo',sans-serif",fontWeight:900,fontSize:16}}>{counts[k]}</span>{l}
          </div>
        ))}
      </div>

      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
        {tabs.map(([k,l])=>(
          <button key={k} onClick={()=>setView(k)} style={{padding:"6px 14px",borderRadius:999,fontSize:13,fontWeight:600,cursor:"pointer",border:`1.5px solid ${view===k?C.red:"rgba(23,18,16,.12)"}`,background:view===k?C.red:"transparent",color:view===k?"#fff":C.inkSoft}}>{l}</button>
        ))}
      </div>

      {view==="contacts"&&<OutreachContactsTable group={group} contacts={o.contacts&&people} onStatus={setStatus} onOpen={c=>setEdit({...c,...(c.extra||{})})} onMessage={setMsg}/>}
      {view==="orgs"&&<OutreachOrgsTable orgs={o.contacts&&orgs} onOpen={c=>setEdit({...c,...(c.extra||{})})}/>}
      {view==="members"&&<OutreachMembersTable group={group} g={g} members={o.members} reload={o.loadMembers} showToast={showToast} onMessage={setMsg}/>}
      {view==="referrals"&&<OutreachReferrals referrals={o.referrals}/>}
      {view==="events"&&<OutreachEvents group={group} events={myEvents} showToast={showToast}/>}
      {view==="kanban"&&<OutreachKanban group={group} contacts={o.contacts&&people} onStatus={setStatus} onOpen={c=>setEdit({...c,...(c.extra||{})})}/>}
      {view==="calendar"&&<OutreachCalendar group={group} showToast={showToast}/>}
      {view==="helpers"&&<GroupHelpers group={group} showToast={showToast}/>}
      {view==="budget"&&<OutreachBudget group={group} me={me} events={myEvents} showToast={showToast}/>}
      {view==="news"&&<OutreachNews group={group} g={g} announcements={announcements.filter(a=>a.grupi===group)} polls={polls.filter(p=>p.grupi===group)} showToast={showToast}/>}

      <Modal open={!!edit} onClose={()=>setEdit(null)} title={edit&&edit.lloji==="shoqate"?"Shoqata studentore":edit&&edit.id?"Kontakti":"Shto kontakt"}>
        {edit&&<OutreachContactForm group={group} initial={edit} all={o.contacts||[]} me={me} onSave={async c=>{if(await save(c)) setEdit(null);}} onDelete={edit.id?()=>remove(edit):null}/>}
      </Modal>
      <OutreachMessageModal target={msg} group={group} me={me} onClose={()=>setMsg(null)} onSent={msg&&msg.grupi?messageSent:null}/>
      <Toast msg={toast}/>
    </div>
  );
}

function OutreachContactsTable({group,contacts:all,onStatus,onOpen,onMessage}){
  const [q,setQ]=useState("");
  const [tag,setTag]=useState("");
  const [st,setSt]=useState("");
  if(!all) return <Card><div style={{color:C.inkSoft}}>Duke ngarkuar…</div></Card>;
  if(!all.length) return <Card><div style={{color:C.inkSoft,fontSize:14,textAlign:"center"}}>Ende nuk ke shtuar kontakte. Kliko "Shto kontakt" ose ndaj formularin "Dua të informohem".</div></Card>;
  const usedTags=[...new Set(all.flatMap(c=>(c.extra||{}).tags||[]))];
  const ql=q.trim().toLowerCase();
  const contacts=all.filter(c=>{const x=c.extra||{};
    if(st&&c.status!==st) return false;
    if(tag&&!(x.tags||[]).includes(tag)) return false;
    return !ql||[c.name,c.phone,c.email,x.universiteti,x.fakulteti,x.ku,x.shenime].some(v=>String(v||"").toLowerCase().includes(ql));});
  return(<>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
      <input className="vv-input" aria-label="Kërko kontakte" placeholder="Kërko emër, telefon, universitet…" value={q} onChange={e=>setQ(e.target.value)} style={{flex:"1 1 220px"}}/>
      <select className="vv-input" aria-label="Filtro statusin" value={st} onChange={e=>setSt(e.target.value)}><option value="">Të gjitha statuset</option>{stList(group).map(([k,l])=><option key={k} value={k}>{l}</option>)}</select>
      {usedTags.length>0&&<select className="vv-input" aria-label="Filtro etiketën" value={tag} onChange={e=>setTag(e.target.value)}><option value="">Të gjitha etiketat</option>{usedTags.map(t=><option key={t}>{t}</option>)}</select>}
    </div>
    <Card p={0} style={{overflow:"hidden"}}><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr><th className="vv-th">Emri</th><th className="vv-th">{group==="studentet"?"Universiteti":group==="marredheniet"?"Seksioni · funksioni":"Ku u takuam"}</th><th className="vv-th">Statusi</th><th className="vv-th">Kontakti i radhës</th><th className="vv-th"></th></tr></thead>
      <tbody>{contacts.map(c=>{const x=c.extra||{};return(
        <tr className="vv-row" key={c.id}>
          <td className="vv-td"><div style={{fontWeight:600}}>{c.name}</div>
            <div style={{fontSize:12,color:C.inkSoft}}>{[c.phone,c.email].filter(Boolean).join(" · ")}</div>
            {!x.pelqimi&&<div style={{fontSize:11,color:C.amber,marginTop:2}}>Pa pëlqim për kontakt</div>}
            {x.burimi==="formulari"&&<span className="vv-chip" style={{fontSize:10,background:"#EDE9FF",color:"#6B21A8",marginRight:4}}>nga formulari</span>}
            {(x.tags||[]).map(t=><span key={t} className="vv-chip" style={{fontSize:10,marginRight:4}}>{t}</span>)}</td>
          <td className="vv-td" style={{fontSize:13}}>{group==="studentet"?[x.universiteti,x.fakulteti].filter(Boolean).join(" · ")||"—":group==="marredheniet"?[x.organizata,x.funksioni].filter(Boolean).join(" · ")||"—":x.ku||"—"}</td>
          <td className="vv-td"><select className="vv-input" aria-label={`Statusi i ${c.name}`} value={c.status} onChange={e=>onStatus(c,e.target.value)} style={{minWidth:170,background:outreachStatus(c.status,group)[2]}}>
            {stList(group).map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></td>
          <td className="vv-td" style={{fontSize:13,color:isDue(c)?C.red:undefined,fontWeight:isDue(c)?700:400}}>{x.kontakti_radhes?isoToCH(x.kontakti_radhes):"—"}</td>
          <td className="vv-td"><div style={{display:"flex",gap:6}}>
            {(c.phone||c.email)&&<button className="vv-btn grn" style={{padding:"6px 10px",fontSize:12}} onClick={()=>onMessage(c)}>Mesazh</button>}
            <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} onClick={()=>onOpen(c)}>Hap</button>
          </div></td>
        </tr>);})}</tbody>
    </table></div>
    {!contacts.length&&<div style={{padding:16,color:C.inkSoft,fontSize:14,textAlign:"center"}}>Asnjë kontakt nuk përputhet me kërkimin.</div>}
    </Card>
  </>);
}

function OutreachOrgsTable({orgs,onOpen}){
  if(!orgs) return <Card><div style={{color:C.inkSoft}}>Duke ngarkuar…</div></Card>;
  if(!orgs.length) return <Card><div style={{color:C.inkSoft,fontSize:14,textAlign:"center"}}>Shto shoqatat studentore të universiteteve dhe personat e kontaktit.</div></Card>;
  return(
    <Card p={0} style={{overflow:"hidden"}}><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr><th className="vv-th">Shoqata</th><th className="vv-th">Universiteti</th><th className="vv-th">Personi i kontaktit</th><th className="vv-th"></th></tr></thead>
      <tbody>{orgs.map(c=>{const x=c.extra||{};return(
        <tr className="vv-row" key={c.id}>
          <td className="vv-td" style={{fontWeight:600}}>{c.name}</td>
          <td className="vv-td" style={{fontSize:13}}>{x.universiteti||"—"}</td>
          <td className="vv-td" style={{fontSize:13}}>{[x.personi,c.phone,c.email].filter(Boolean).join(" · ")||"—"}</td>
          <td className="vv-td"><button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} onClick={()=>onOpen(c)}>Hap</button></td>
        </tr>);})}</tbody>
    </table></div></Card>
  );
}

function OutreachMembersTable({group,g,members,reload,showToast,onMessage}){
  const [mailOpen,setMailOpen]=useState(false);
  async function setMentor(m,mentorId){
    const {error}=mentorId
      ?await supabase.from("outreach_mentors").upsert({member_id:m.id,mentor_id:Number(mentorId),grupi:group})
      :await supabase.from("outreach_mentors").delete().eq("member_id",m.id);
    if(error){dbError(error,"Mentori nuk u ruajt.");return;}
    showToast(mentorId?"Mentori u caktua ✓":"Mentori u hoq.");reload();
  }
  if(!members) return <Card><div style={{color:C.inkSoft}}>Duke ngarkuar…</div></Card>;
  const phones=members.map(m=>m.phone).filter(Boolean);
  return(<>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:12}}>
      <button className="vv-btn ghost" disabled={!phones.length} onClick={()=>navigator.clipboard?.writeText(phones.join("\n")).then(()=>showToast(`${phones.length} numra u kopjuan ✓ (për grupin WhatsApp)`)).catch(()=>{})}>Kopjo numrat</button>
      <button className="vv-btn ghost" disabled={!members.length} onClick={()=>exportCSV(members.map(m=>({"Emri":m.name,"Telefoni":m.phone,"Email":m.email,...(group==="studentet"?{"Universiteti":m.universiteti,"Fakulteti":m.fakulteti,"Drejtimi":m.drejtimi}:{"Mosha":m.age??""})})),`${group}-anetaret.csv`)}><Download size={14}/>CSV</button>
      <button className="vv-btn" disabled={!members.length} onClick={()=>setMailOpen(true)}><Mail size={14}/>Email të gjithëve</button>
    </div>
    {!members.length?<Card><div style={{color:C.inkSoft,fontSize:14,textAlign:"center"}}>{g.empty}</div></Card>:
    <Card p={0} style={{overflow:"hidden"}}><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr><th className="vv-th">Anëtari</th><th className="vv-th">{group==="studentet"?"Studimet":"Mosha"}</th><th className="vv-th">Kontakti</th><th className="vv-th">Mentori</th><th className="vv-th"></th></tr></thead>
      <tbody>{members.map(m=>(
        <tr className="vv-row" key={m.id}>
          <td className="vv-td"><div style={{fontWeight:600}}>{m.name}</div>{m.punesimi==="Student/e"&&<span className="vv-chip" style={{background:"#E0F2FE",color:"#0369A1",fontSize:11}}>Student/e</span>}</td>
          <td className="vv-td" style={{fontSize:13}}>{group==="studentet"?[m.universiteti,m.fakulteti,m.drejtimi].filter(Boolean).join(" · ")||"—":m.age!=null?`${m.age} vjeç`:"—"}</td>
          <td className="vv-td" style={{fontSize:13}}>{[m.phone,m.email].filter(Boolean).join(" · ")}</td>
          <td className="vv-td"><select className="vv-input" aria-label={`Mentori i ${m.name}`} value={m.mentor_id||""} onChange={e=>setMentor(m,e.target.value)} style={{minWidth:150}}>
            <option value="">— Pa mentor —</option>
            {members.filter(x=>x.id!==m.id).map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></td>
          <td className="vv-td">{(m.phone||m.email)&&<button className="vv-btn grn" style={{padding:"6px 10px",fontSize:12}} onClick={()=>onMessage(m)}>Mesazh</button>}</td>
        </tr>))}</tbody>
    </table></div></Card>}
    <GroupEmailModal open={mailOpen} onClose={()=>setMailOpen(false)} group={group} count={members.filter(m=>m.email).length} showToast={showToast}/>
  </>);
}

function OutreachReferrals({referrals}){
  if(!referrals) return <Card><div style={{color:C.inkSoft}}>Duke ngarkuar…</div></Card>;
  if(!referrals.length) return <Card><div style={{color:C.inkSoft,fontSize:14,textAlign:"center"}}>Ende askush nuk ka aplikuar me lidhjen tënde. Ndaje lidhjen me WhatsApp.</div></Card>;
  return(
    <Card p={0} style={{overflow:"hidden"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
      <thead><tr><th className="vv-th">Emri</th><th className="vv-th">Aplikoi më</th><th className="vv-th">Statusi</th></tr></thead>
      <tbody>{referrals.map((r,i)=>(
        <tr className="vv-row" key={i}><td className="vv-td" style={{fontWeight:600}}>{r.name}</td><td className="vv-td" style={{fontSize:13}}>{r.applied||"—"}</td>
          <td className="vv-td"><span className="vv-chip" style={{background:r.status==="refuzuar"?"#FDE2E1":r.status==="aplikim"?"#FEF3C7":"#E7F4ED",color:r.status==="refuzuar"?C.redDark:r.status==="aplikim"?"#92400E":C.green}}>{APP_STATUS_LABEL[r.status]||r.status}</span></td></tr>
      ))}</tbody>
    </table></Card>
  );
}

function GroupEmailModal({open,onClose,group,count,showToast}){
  const [f,setF]=useState({subject:"",message:""});
  const [busy,setBusy]=useState(false);
  const [err,setErr]=useState("");
  async function send(e){
    e.preventDefault();setErr("");setBusy(true);
    const {data,error}=await supabase.functions.invoke("group-email",{body:{grupi:group,subject:f.subject,message:f.message}});
    setBusy(false);
    if(error){let code="";try{code=(await error.context.json()).error;}catch{}
      setErr(code==="no_recipients"?"Askush në grup nuk ka email.":code==="smtp_not_configured"?"Email-i nuk është konfiguruar.":"Email-i nuk u dërgua. Provo përsëri.");return;}
    showToast(`Email-i u dërgua te ${data.sent} anëtarë ✓`);setF({subject:"",message:""});onClose();
  }
  return(
    <Modal open={open} onClose={onClose} title="Email për të gjithë grupin">
      <form onSubmit={send}>
        <div style={{fontSize:13,color:C.inkSoft,marginBottom:12}}>Shkon te {count!=null?`${count} anëtarë`:"të gjithë anëtarët e grupit"} (secili sheh vetëm adresën e vet). Përgjigjet vijnë te email-i yt.</div>
        <label style={{display:"block",fontSize:13,fontWeight:600,marginBottom:4}}>Titulli</label>
        <input className="vv-input" aria-label="Titulli i email-it" style={{width:"100%",marginBottom:12}} value={f.subject} onChange={e=>setF({...f,subject:e.target.value})} required/>
        <label style={{display:"block",fontSize:13,fontWeight:600,marginBottom:4}}>Mesazhi</label>
        <textarea className="vv-input" aria-label="Mesazhi" rows={6} style={{width:"100%"}} value={f.message} onChange={e=>setF({...f,message:e.target.value})} required/>
        {err&&<div style={{color:C.red,fontSize:13,marginTop:8}}>{err}</div>}
        <button className="vv-btn" type="submit" disabled={busy} style={{marginTop:14,width:"100%",justifyContent:"center"}}>{busy?"Duke dërguar…":<><Send size={14}/>Dërgo</>}</button>
      </form>
    </Modal>
  );
}

// Group events: created by the secretary, shown to members only after events/admin approve them.
// Joint SP/VV events (marredheniet) are published right away — only budget requests need approval.
function OutreachEvents({group,events,showToast}){
  const joint=group==="marredheniet";
  const empty={title:"",dateIso:"",time:"18:00",place:"",max:"40",desc:""};
  const [open,setOpen]=useState(false);
  const [f,setF]=useState(empty);
  const [names,setNames]=useState(null);
  async function create(e){
    e.preventDefault();
    if(f.dateIso<isoToday()){showToast("Data e eventit nuk mund të jetë në të kaluarën.");return;}
    const {error}=await supabase.from("events").insert({id:Date.now(),title:f.title.trim(),public:joint,rsvp:[],
      extra:{date:isoToCH(f.dateIso),time:f.time,place:f.place.trim(),type:"Takim",max:Number(f.max)||40,past:false,desc:f.desc.trim(),grupi:group,miratuar:joint}});
    if(error){dbError(error,"Eventi nuk u krijua.");return;}
    showToast(joint?"Eventi u publikua ✓ · e shohin të gjithë anëtarët":"Eventi u krijua · pret aprovimin e kryesisë");setF(empty);setOpen(false);
  }
  async function remove(ev){
    const {error}=await supabase.from("events").delete().eq("id",ev.id);
    if(error){dbError(error,"Vetëm eventet që presin aprovim mund të fshihen.");return;}
    showToast("Eventi u fshi.");
  }
  async function who(ev){
    const {data,error}=await supabase.rpc("event_rsvp_names",{p_event:ev.id});
    setNames({title:ev.title,list:error?[]:(data||[]).map(r=>r.name)});
  }
  return(<>
    <button className="vv-btn" style={{marginBottom:12}} onClick={()=>setOpen(true)}><Plus size={15}/>Krijo event për grupin</button>
    {!events.length?<Card><div style={{color:C.inkSoft,fontSize:14,textAlign:"center"}}>Ende nuk ka evente për këtë grup.</div></Card>:
    <div style={{display:"grid",gap:10}}>{events.map(ev=>(
      <Card key={ev.id}><div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:200}}><div style={{fontWeight:700}}>{ev.title}</div>
          <div style={{fontSize:13,color:C.inkSoft}}>{ev.date} · {ev.time} · {ev.place}</div></div>
        {ev.miratuar===false?<span className="vv-chip" style={{background:"#FEF3C7",color:"#92400E"}}>Pret aprovimin</span>:<span className="vv-chip" style={{background:"#E7F4ED",color:C.green}}>{joint?"Publikuar":"Aprovuar"}</span>}
        <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} onClick={()=>who(ev)}>Kush vjen ({(ev.rsvp||[]).length})</button>
        {ev.miratuar!==false&&<EventFeedbackButton ev={ev}/>}
        {(joint||ev.miratuar===false)&&<button className="vv-btn ghost" aria-label="Fshi eventin" style={{padding:"6px 10px",fontSize:12,color:C.red}} onClick={()=>remove(ev)}><Trash2 size={13}/></button>}
      </div></Card>))}</div>}
    <Modal open={open} onClose={()=>setOpen(false)} title="Krijo event për grupin">
      <form onSubmit={create} style={{display:"grid",gap:12}}>
        {[["title","Titulli","text"],["dateIso","Data","date"],["time","Ora","time"],["place","Vendi","text"],["max","Numri maksimal","number"]].map(([k,l,t])=>(
          <div key={k}><label style={{display:"block",fontSize:13,fontWeight:600,marginBottom:4}}>{l}</label>
            <input className="vv-input" aria-label={l} type={t} min={t==="date"?isoToday():t==="number"?1:undefined} style={{width:"100%"}} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} required={k!=="max"}/></div>))}
        <div><label style={{display:"block",fontSize:13,fontWeight:600,marginBottom:4}}>Përshkrimi</label>
          <textarea className="vv-input" aria-label="Përshkrimi" rows={3} style={{width:"100%"}} value={f.desc} onChange={e=>setF({...f,desc:e.target.value})}/></div>
        <div style={{fontSize:12,color:C.inkSoft}}>{joint?"Eventi publikohet menjëherë dhe e shohin të gjithë anëtarët. Nëse të duhen para, dërgo kërkesë te Buxheti (aprovohet nga kryesia).":"Eventi u shfaqet anëtarëve të grupit pasi ta aprovojë kryesia (Eventet)."}</div>
        <button className="vv-btn" type="submit">Krijo</button>
      </form>
    </Modal>
    <Modal open={!!names} onClose={()=>setNames(null)} title={names?`Kush vjen: ${names.title}`:""}>
      {names&&(names.list.length?<ul style={{margin:0,paddingLeft:18,lineHeight:1.8}}>{names.list.map(n=><li key={n}>{n}</li>)}</ul>:<div style={{color:C.inkSoft}}>Ende askush.</div>)}
    </Modal>
  </>);
}

// Announcements and polls only for the group (members outside the group don't see them).
function OutreachNews({group,g,announcements,polls,showToast}){
  const [a,setA]=useState({title:"",body:""});
  const [p,setP]=useState({question:"",deadlineIso:""});
  const [mailOpen,setMailOpen]=useState(false);
  async function addNews(e){
    e.preventDefault();
    const {error}=await supabase.from("announcements").insert({id:Date.now(),title:a.title.trim(),extra:{body:a.body.trim(),date:todayCH(),pinned:false,grupi:group}});
    if(error){dbError(error,"Njoftimi nuk u publikua.");return;}
    showToast("Njoftimi u publikua për grupin ✓");setA({title:"",body:""});
  }
  async function addPoll(e){
    e.preventDefault();
    const {error}=await supabase.from("polls").insert({id:Date.now(),question:p.question.trim(),status:"aktiv",yes:0,no:0,abstain:0,voted:[],extra:{deadline:isoToCH(p.deadlineIso),grupi:group}});
    if(error){dbError(error,"Sondazhi nuk u krijua.");return;}
    showToast("Sondazhi u hap për grupin ✓");setP({question:"",deadlineIso:""});
  }
  async function del(table,id){
    const {error}=await supabase.from(table).delete().eq("id",id);
    if(error){dbError(error);return;}
    showToast("U fshi.");
  }
  async function closePoll(id){
    const {error}=await supabase.from("polls").update({status:"mbyllur"}).eq("id",id);
    if(error){dbError(error);return;}
    showToast("Sondazhi u mbyll.");
  }
  const lbl={display:"block",fontSize:13,fontWeight:600,marginBottom:4};
  return(
    <div style={{display:"grid",gap:16}}>
      <Card><div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
        <div style={{flex:1,fontSize:14}}><b>Email për të gjithë grupin</b><div style={{fontSize:13,color:C.inkSoft}}>Mesazh me email te të gjithë {g.membersLabel.toLowerCase()}.</div></div>
        <button className="vv-btn" onClick={()=>setMailOpen(true)}><Mail size={14}/>Shkruaj email</button></div></Card>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
        <Card><form onSubmit={addNews}>
          <div style={{fontWeight:700,marginBottom:10}}>Njoftim për grupin</div>
          <label style={lbl}>Titulli</label><input className="vv-input" aria-label="Titulli i njoftimit" style={{width:"100%",marginBottom:10}} value={a.title} onChange={e=>setA({...a,title:e.target.value})} required/>
          <label style={lbl}>Teksti</label><textarea className="vv-input" aria-label="Teksti i njoftimit" rows={4} style={{width:"100%"}} value={a.body} onChange={e=>setA({...a,body:e.target.value})} required/>
          <button className="vv-btn" type="submit" style={{marginTop:10}}>Publiko</button>
        </form></Card>
        <Card><form onSubmit={addPoll}>
          <div style={{fontWeight:700,marginBottom:10}}>Sondazh për grupin</div>
          <label style={lbl}>Pyetja</label><input className="vv-input" aria-label="Pyetja e sondazhit" style={{width:"100%",marginBottom:10}} value={p.question} onChange={e=>setP({...p,question:e.target.value})} required/>
          <label style={lbl}>Afati</label><input className="vv-input" aria-label="Afati i sondazhit" type="date" style={{width:"100%"}} value={p.deadlineIso} onChange={e=>setP({...p,deadlineIso:e.target.value})} required/>
          <button className="vv-btn" type="submit" style={{marginTop:10}}>Hap sondazhin</button>
        </form></Card>
      </div>
      {(announcements.length>0||polls.length>0)&&<Card p={0} style={{overflow:"hidden"}}>
        {announcements.map(x=>(
          <div key={"a"+x.id} className="vv-row" style={{display:"flex",gap:10,alignItems:"center",padding:"10px 16px"}}>
            <Megaphone size={15} color={C.inkSoft}/><div style={{flex:1}}><b>{x.title}</b><div style={{fontSize:12,color:C.inkSoft}}>{x.date}</div></div>
            <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12,color:C.red}} onClick={()=>del("announcements",x.id)}><Trash2 size={13}/></button></div>))}
        {polls.map(x=>(
          <div key={"p"+x.id} className="vv-row" style={{display:"flex",gap:10,alignItems:"center",padding:"10px 16px"}}>
            <ClipboardList size={15} color={C.inkSoft}/><div style={{flex:1}}><b>{x.question}</b>
              <div style={{fontSize:12,color:C.inkSoft}}>Po {x.yes} · Jo {x.no} · Abstenim {x.abstain} · {x.status==="aktiv"?`afati ${x.deadline}`:"mbyllur"}</div></div>
            {x.status==="aktiv"&&<button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} onClick={()=>closePoll(x.id)}>Mbyll</button>}
            <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12,color:C.red}} onClick={()=>del("polls",x.id)}><Trash2 size={13}/></button></div>))}
      </Card>}
      <GroupEmailModal open={mailOpen} onClose={()=>setMailOpen(false)} group={group} count={null} showToast={showToast}/>
    </div>
  );
}

function OutreachContactForm({group,initial,onSave,onDelete,all=[],me}){
  const [c,setC]=useState(initial);
  // Same person already in the list? (email, phone or exact name)
  const dup=(c.name||c.phone||c.email)?all.find(x=>x.id!==c.id&&(
    (c.email&&x.email&&x.email.toLowerCase()===c.email.trim().toLowerCase())||
    (c.phone&&x.phone&&x.phone.replace(/\D/g,"").slice(-9)===c.phone.replace(/\D/g,"").slice(-9)&&c.phone.replace(/\D/g,"").length>=9)||
    (c.name&&x.name.trim().toLowerCase()===c.name.trim().toLowerCase()))):null;
  const toggleTag=t=>setC(p=>{const tags=p.tags||[];return {...p,tags:tags.includes(t)?tags.filter(x=>x!==t):[...tags,t]};});
  const [busy,setBusy]=useState(false);
  const [ask,setAsk]=useState(false);
  const set=(k,v)=>setC(p=>({...p,[k]:v}));
  const org=c.lloji==="shoqate";
  const lbl={display:"block",fontSize:13,fontWeight:600,marginBottom:4};
  const fields=org
    ?[["name","Emri i shoqatës *","text"],["universiteti","Universiteti","text"],["personi","Personi i kontaktit","text"],["phone","Telefoni","tel"],["email","Email","email"]]
    :[["name","Emri dhe mbiemri *","text"],["phone","Telefoni","tel"],["email","Email","email"],
      ...(group==="studentet"?[["universiteti","Universiteti","text"],["fakulteti","Fakulteti / drejtimi","text"]]:[]),
      ...(group==="marredheniet"?[["organizata","Seksioni / organizata (p.sh. SP Stadt Zürich, JUSO)","text"],["funksioni","Funksioni (p.sh. Kantonsrätin, Co-Präsident)","text"]]:[]),
      ["ku","Ku u takuat / si u identifikua","text"],["kontakti_radhes","Kontakti i radhës","date"]];
  return(<>
    <form onSubmit={async e=>{e.preventDefault();if(!c.name||!c.name.trim()) return;setBusy(true);await onSave(c);setBusy(false);}}>
      <div style={{display:"grid",gap:12}}>
        {fields.map(([k,l,t])=>(
          <div key={k}><label style={lbl}>{l}</label>
            <input className="vv-input" aria-label={l.replace(" *","")} type={t} style={{width:"100%"}} value={c[k]||""} onChange={e=>set(k,e.target.value)} required={k==="name"}/></div>))}
        {dup&&<div role="alert" style={{fontSize:13,background:"#FEF3C7",color:"#92400E",padding:"8px 12px",borderRadius:8}}>Kujdes: <b>{dup.name}</b> është tashmë në listë ({outreachStatus(dup.status,group)[1]}).</div>}
        {!org&&<div><label style={lbl}>Etiketat</label>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{(group==="marredheniet"?OUTREACH_PARTNER_TAGS:OUTREACH_TAGS).map(t=>{const on=(c.tags||[]).includes(t);return(
            <button type="button" key={t} aria-pressed={on} onClick={()=>toggleTag(t)} style={{padding:"4px 10px",borderRadius:999,fontSize:12,fontWeight:600,cursor:"pointer",border:`1.5px solid ${on?C.red:"rgba(23,18,16,.15)"}`,background:on?C.red:"#fff",color:on?"#fff":C.ink}}>{t}</button>);})}</div></div>}
        {!org&&<div><label style={lbl}>Statusi</label>
          <select className="vv-input" aria-label="Statusi" style={{width:"100%"}} value={c.status} onChange={e=>set("status",e.target.value)}>
            {stList(group).map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></div>}
        {!org&&<label style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:13,lineHeight:1.5,background:"#F8F7F3",padding:"10px 12px",borderRadius:10,cursor:"pointer"}}>
          <input type="checkbox" checked={!!c.pelqimi} onChange={e=>set("pelqimi",e.target.checked)} style={{marginTop:3}}/>
          <span><b>Ka pranuar të kontaktohet</b> nga Pika Zürich (pëlqim). Kontaktet pa aktivitet fshihen automatikisht pas 12 muajsh.</span></label>}
        <div><label style={lbl}>Shënime</label>
          <textarea className="vv-input" aria-label="Shënime" rows={3} style={{width:"100%"}} value={c.shenime||""} onChange={e=>set("shenime",e.target.value)}/></div>
      </div>
      <div className={c.id?undefined:"vv-modal-actions"} style={{display:"flex",gap:8,marginTop:16,flexWrap:"wrap"}}>
        <button className="vv-btn" type="submit" disabled={busy}>{busy?"Duke ruajtur…":"Ruaj"}</button>
        {onDelete&&(ask
          ?<><span style={{fontSize:13,alignSelf:"center"}}>Ta fshij?</span><button type="button" className="vv-btn ghost" style={{color:C.red}} onClick={onDelete}>Po, fshije</button><button type="button" className="vv-btn ghost" onClick={()=>setAsk(false)}>Jo</button></>
          :<button type="button" className="vv-btn ghost" style={{color:C.red}} onClick={()=>setAsk(true)}><Trash2 size={13}/>Fshi</button>)}
      </div>
    </form>
    {c.id&&!org&&<OutreachLog contact={c} group={group} me={me}/>}
  </>);
}

// Eventet (admin / events role): group events waiting for approval.
function PendingGroupEvents({events,setEvents}){
  const pending=events.filter(e=>e.miratuar===false);
  if(!pending.length) return null;
  return(
    <Card p={0} style={{overflow:"hidden",marginBottom:20,border:"1.5px solid #FCD34D"}}>
      <div style={{padding:"12px 18px",background:"#FEF3C7",fontWeight:700,color:"#92400E"}}>Evente të grupeve që presin aprovim ({pending.length})</div>
      {pending.map(ev=>(
        <div key={ev.id} className="vv-row" style={{display:"flex",gap:10,alignItems:"center",padding:"10px 18px",flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:200}}><b>{ev.title}</b> <span className="vv-chip" style={{fontSize:11}}>{(OUTREACH_GROUPS[ev.grupi]||{}).title||ev.grupi}</span>
            <div style={{fontSize:13,color:C.inkSoft}}>{ev.date} · {ev.time} · {ev.place}{ev.desc?` — ${ev.desc}`:""}</div></div>
          <button className="vv-btn grn" style={{padding:"6px 12px",fontSize:13}} onClick={()=>setEvents(prev=>prev.map(x=>x.id===ev.id?{...x,miratuar:true,public:true}:x))}>Aprovo</button>
          <button className="vv-btn ghost" style={{padding:"6px 12px",fontSize:13,color:C.red}} onClick={()=>setEvents(prev=>prev.filter(x=>x.id!==ev.id))}>Refuzo</button>
        </div>))}
    </Card>
  );
}

// Profili im: the member's mentor (set by the Studentët / Rinia secretary).
function MyMentorCard(){
  const [m,setM]=useState(null);
  useEffect(()=>{
    if(!supabase) return;
    supabase.auth.getSession().then(({data})=>{
      if(!data.session) return;
      supabase.rpc("my_mentor").then(({data:r})=>{if(r&&r.length) setM(r[0]);});
    });
  },[]);
  if(!m) return null;
  return(
    <Card style={{marginTop:20}}>
      <div className="vv-eyebrow" style={{marginBottom:8}}>Mentori yt · {(OUTREACH_GROUPS[m.grupi]||{}).title||""}</div>
      <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <div className="vv-emblem">{m.name[0]}</div>
        <div style={{flex:1}}><b>{m.name}</b><div style={{fontSize:13,color:C.inkSoft}}>{[m.phone,m.email].filter(Boolean).join(" · ")}</div></div>
        {m.phone&&<a className="vv-btn grn" style={{textDecoration:"none"}} href={waToPhone(m.phone,`Përshëndetje ${m.name.split(" ")[0]}! `)} target="_blank" rel="noreferrer">WhatsApp</a>}
      </div>
    </Card>
  );
}

// Groups of the logged-in member (["studentet","rinia"]): decides which group news/polls/events they see.
function useMyGroups(live){
  const [groups,setGroups]=useState([]);
  useEffect(()=>{
    if(!live||!supabase){setGroups([]);return;}
    supabase.rpc("my_groups").then(({data})=>setGroups(Array.isArray(data)?data:[]));
  },[live]);
  return groups;
}
// Group items are shown only to members of that group; unapproved group events to nobody.
function visibleToMember(item,groups){
  if(item.miratuar===false) return false;
  return !item.grupi||item.grupi==="marredheniet"||groups.includes(item.grupi);
}

/* ── Outreach v3: "Dua të informohem" form, message templates, contact history, targets ── */
const OUTREACH_TAGS=["ETH","UZH","ZHAW","PHZH","ZHdK","politikë","sport","kulturë","vullnetar","takim"];
const OUTREACH_CHANNELS=["WhatsApp","Telefon","Email","Takim","Instagram","Tjetër"];
const OUTREACH_TEMPLATES=[
  {k:"takim",l:"Ftesë për takim",t:"Përshëndetje {emri}! Jam {une} nga Lëvizja VETËVENDOSJE! — Pika Zürich. Po organizojmë një takim me {grupi} dhe do të na gëzonte shumë të vish. A ke kohë?"},
  {k:"aplikim",l:"Kujtesë për anëtarësim",t:"Përshëndetje {emri}! Siç folëm, këtu është formulari i anëtarësimit të Pikës Zürich: {lidhja}\nNëse ke pyetje, më shkruaj këtu."},
  {k:"miresevjen",l:"Mirë se erdhe",t:"Mirë se erdhe në Pikën Zürich, {emri}! 🎉 Jam {une}, kontakti yt për {grupi}. Për çdo gjë, më shkruaj këtu."},
  {k:"faleminderit",l:"Faleminderit pas takimit",t:"Faleminderit që erdhe sot, {emri}! Ishte kënaqësi. Nëse do të angazhohesh më shumë, formulari i anëtarësimit është këtu: {lidhja}"},
  {k:"lire",l:"Mesazh i lirë",t:"Përshëndetje {emri}! "},
];
function fillTemplate(t,vars){return t.replace(/\{(\w+)\}/g,(m,k)=>vars[k]!=null?vars[k]:m);}

// Public page "?informohu=studentet|rinia&ref=<id>": name, phone/email, university, consent.
function OutreachInterestForm({group,onBack}){
  const g=OUTREACH_GROUPS[group]||OUTREACH_GROUPS.studentet;
  const [f,setF]=useState({name:"",phone:"",email:"",uni:"",consent:false});
  const [err,setErr]=useState("");
  const [busy,setBusy]=useState(false);
  const [done,setDone]=useState(false);
  async function send(e){
    e.preventDefault();setErr("");
    if(!f.name.trim()||(!f.phone.trim()&&!f.email.trim())){setErr("Shkruaj emrin dhe telefonin ose email-in.");return;}
    if(!f.consent){setErr("Duhet të pranosh që të të kontaktojmë.");return;}
    let ref=null;try{ref=new URLSearchParams(window.location.search).get("ref");}catch{}
    setBusy(true);
    const {error}=supabase?await supabase.rpc("outreach_signup",{p_group:group,p_name:f.name,p_phone:f.phone,p_email:f.email,p_universiteti:f.uni,p_consent:true,p_ref:ref}):{error:null};
    setBusy(false);
    if(error){console.error("[informohu]",error);setErr(formErrorText(error,"Nuk u dërgua. Provo përsëri."));return;}
    setDone(true);
  }
  const lbl={display:"block",fontSize:13,fontWeight:600,marginBottom:5};
  return(
    <div style={{minHeight:"100vh",background:C.paper,padding:20,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:440,width:"100%"}}>
        <Card p={28}>
          <div className="vv-eyebrow" style={{marginBottom:6}}>Lëvizja VETËVENDOSJE! · Pika Zürich</div>
          {done?<>
            <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:24,margin:"0 0 10px"}}>Faleminderit, {f.name.split(" ")[0]}!</h2>
            <p style={{color:C.inkSoft,lineHeight:1.6}}>Do të të kontaktojmë së shpejti me informata për {g.title.toLowerCase()} e Pikës Zürich.</p>
            <button className="vv-btn ghost" onClick={()=>{setF({name:"",phone:"",email:"",uni:"",consent:false});setDone(false);}}>Regjistro dikë tjetër</button>
          </>:<form onSubmit={send}>
            <h2 style={{fontFamily:"'Archivo',sans-serif",fontWeight:800,fontSize:24,margin:"0 0 6px"}}>Dua të informohem</h2>
            <p style={{color:C.inkSoft,fontSize:14,margin:"0 0 18px"}}>{group==="studentet"?"Për studentët shqiptarë në Zürich.":"Për të rinjtë shqiptarë në Zürich."} Lëre kontaktin dhe të shkruajmë ne.</p>
            <div style={{display:"grid",gap:12}}>
              <div><label style={lbl}>Emri dhe mbiemri *</label><input className="vv-input" aria-label="Emri dhe mbiemri" style={{width:"100%"}} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></div>
              <div><label style={lbl}>Telefoni (WhatsApp)</label><input className="vv-input" aria-label="Telefoni" type="tel" style={{width:"100%"}} value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/></div>
              <div><label style={lbl}>Email</label><input className="vv-input" aria-label="Email" type="email" style={{width:"100%"}} value={f.email} onChange={e=>setF({...f,email:e.target.value})}/></div>
              {group==="studentet"&&<div><label style={lbl}>Universiteti / shkolla</label><input className="vv-input" aria-label="Universiteti" style={{width:"100%"}} value={f.uni} onChange={e=>setF({...f,uni:e.target.value})}/></div>}
              <label style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:13,lineHeight:1.5,background:"#F8F7F3",padding:"10px 12px",borderRadius:10,cursor:"pointer"}}>
                <input type="checkbox" checked={f.consent} onChange={e=>setF({...f,consent:e.target.checked})} style={{marginTop:3}}/>
                <span>Pranoj që Pika Zürich e VETËVENDOSJE! të më kontaktojë për aktivitetet e saj. Të dhënat nuk u jepen të tjerëve. *</span></label>
            </div>
            {err&&<div style={{color:C.red,fontSize:13,marginTop:10}}>{err}</div>}
            <button className="vv-btn" type="submit" disabled={busy} style={{width:"100%",justifyContent:"center",marginTop:16}}>{busy?"Duke dërguar…":"Dërgo"}</button>
          </form>}
        </Card>
        {onBack&&<button className="vv-btn ghost" onClick={onBack} style={{marginTop:14,fontSize:13}}>← Faqja kryesore</button>}
      </div>
    </div>
  );
}

// Template picker: fills {emri}, {une}, {grupi}, {lidhja}; send by WhatsApp / email or copy.
function OutreachMessageModal({target,group,me,onClose,onSent}){
  const tpls=group==="marredheniet"?OUTREACH_PARTNER_TEMPLATES:OUTREACH_TEMPLATES;
  const [tpl,setTpl]=useState(tpls[0].k);
  const [text,setText]=useState("");
  const vars=target?{emri:String(target.name||"").split(" ")[0],une:String(me&&me.name||"").split(" ")[0],grupi:group==="studentet"?"studentët":"të rinjtë",
    lidhja:`${window.location.origin}/?anetaresohu&ref=${me&&me.id||""}`}:{};
  useEffect(()=>{if(target) setText(fillTemplate(tpls.find(x=>x.k===tpl).t,vars));},[tpl,target&&target.name]);
  if(!target) return null;
  const done=(kanali)=>{onSent&&onSent(kanali,text);onClose();};
  return(
    <Modal open onClose={onClose} title={`Mesazh për ${target.name}`}>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
        {tpls.map(x=><button key={x.k} type="button" onClick={()=>setTpl(x.k)} style={{padding:"5px 12px",borderRadius:999,fontSize:12,fontWeight:600,cursor:"pointer",border:`1.5px solid ${tpl===x.k?C.red:"rgba(23,18,16,.12)"}`,background:tpl===x.k?C.red:"#fff",color:tpl===x.k?"#fff":C.ink}}>{x.l}</button>)}
      </div>
      <textarea className="vv-input" aria-label="Teksti i mesazhit" rows={6} style={{width:"100%"}} value={text} onChange={e=>setText(e.target.value)}/>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:12}}>
        {target.phone&&<a className="vv-btn grn" style={{textDecoration:"none"}} href={waToPhone(target.phone,text)} target="_blank" rel="noreferrer" onClick={()=>done("WhatsApp")}>WhatsApp</a>}
        {target.email&&<a className="vv-btn ghost" style={{textDecoration:"none"}} href={`mailto:${target.email}?subject=${encodeURIComponent("VV Pika Zürich")}&body=${encodeURIComponent(text)}`} onClick={()=>done("Email")}>Email</a>}
        <button type="button" className="vv-btn ghost" onClick={()=>navigator.clipboard?.writeText(text).then(()=>done("Tjetër")).catch(()=>{})}>Kopjo</button>
      </div>
      {onSent&&<div style={{fontSize:12,color:C.inkSoft,marginTop:8}}>Mesazhi shënohet vetë te historiku i kontaktit.</div>}
    </Modal>
  );
}

// History of one contact (calls, messages, meetings).
async function addOutreachLog(contact,group,kanali,shenim,me){
  const {error}=await supabase.from("outreach_log").insert({contact_id:contact.id,grupi:group,kanali,shenim:String(shenim||"").slice(0,1000),author:me&&me.name||""});
  if(error){dbError(error,"Historiku nuk u ruajt.");return false;}
  return true;
}
function OutreachLog({contact,group,me}){
  const [items,setItems]=useState(null);
  const [f,setF]=useState({kanali:"WhatsApp",shenim:""});
  async function load(){
    const {data}=await supabase.from("outreach_log").select("*").eq("contact_id",contact.id).order("created_at",{ascending:false});
    setItems(data||[]);
  }
  useEffect(()=>{load();},[contact.id]);
  async function add(){
    if(!f.shenim.trim()) return;
    if(await addOutreachLog(contact,group,f.kanali,f.shenim.trim(),me)){setF({...f,shenim:""});load();}
  }
  return(
    <div style={{marginTop:18,borderTop:`1px solid ${C.line}`,paddingTop:14}}>
      <div style={{fontWeight:700,marginBottom:8}}>Historiku</div>
      <div style={{display:"flex",gap:6,marginBottom:10,flexWrap:"wrap"}}>
        <select className="vv-input" aria-label="Kanali" value={f.kanali} onChange={e=>setF({...f,kanali:e.target.value})} style={{width:120}}>
          {OUTREACH_CHANNELS.map(k=><option key={k}>{k}</option>)}</select>
        <input className="vv-input" aria-label="Çfarë u fol" placeholder="Çfarë u fol / rezultati" style={{flex:1,minWidth:160}} value={f.shenim} onChange={e=>setF({...f,shenim:e.target.value})} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();add();}}}/>
        <button type="button" className="vv-btn ghost" onClick={add}>Shto</button>
      </div>
      {!items?<div style={{fontSize:13,color:C.inkSoft}}>Duke ngarkuar…</div>
      :!items.length?<div style={{fontSize:13,color:C.inkSoft}}>Ende pa histori.</div>
      :<div style={{maxHeight:200,overflowY:"auto"}}>{items.map(x=>(
        <div key={x.id} style={{fontSize:13,padding:"6px 0",borderBottom:`1px solid ${C.line}`}}>
          <b>{new Date(x.created_at).toLocaleDateString("de-CH")}</b> · {x.kanali} — {x.shenim}
          {x.author&&<span style={{color:C.inkSoft}}> ({x.author.split(" ")[0]})</span>}
        </div>))}</div>}
    </div>
  );
}

// QR + link for the public "Dua të informohem" form.
function InterestLinkCard({group,me,showToast}){
  const link=`${window.location.origin}/?informohu=${group}&ref=${me&&me.id||""}`;
  const [qr,setQr]=useState("");
  useEffect(()=>{QRCode.toDataURL(link,{margin:1,width:240}).then(setQr).catch(()=>{});},[link]);
  return(
    <Card style={{marginBottom:18}}>
      <div style={{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
        {qr&&<img src={qr} alt="Kodi QR i formularit Dua të informohem" style={{width:120,height:120,borderRadius:8,border:`1px solid ${C.line}`}}/>}
        <div style={{flex:"1 1 240px"}}>
          <div className="vv-eyebrow" style={{marginBottom:6}}>Formulari "Dua të informohem"</div>
          <div style={{fontSize:13,color:C.inkSoft,marginBottom:10}}>Trego QR-në në takime ose ndaje lidhjen. Kush e plotëson, del vetë te kontaktet e tua, me pëlqim të dhënë.</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <button className="vv-btn ghost" onClick={()=>navigator.clipboard?.writeText(link).then(()=>showToast("Lidhja u kopjua ✓")).catch(()=>{})}>Kopjo lidhjen</button>
            {qr&&<a className="vv-btn ghost" href={qr} download={`qr-informohu-${group}.png`} style={{textDecoration:"none"}}><Download size={14}/>Shkarko QR</a>}
          </div>
        </div>
      </div>
    </Card>
  );
}

// Monthly targets (settings.outreach_targets) — progress bars for the secretary.
function useOutreachTargets(){
  const [t,setT]=useState(null);
  async function load(){const {data}=await supabase.from("settings").select("value").eq("key","outreach_targets").maybeSingle();setT(data?data.value:{});}
  useEffect(()=>{if(supabase) load();},[]);
  return [t,load];
}
function OutreachTargets({group,contacts}){
  const [targets]=useOutreachTargets();
  const t=targets&&targets[group];
  if(!t||!contacts) return null;
  const month=isoToday().slice(0,7);
  const people=contacts.filter(c=>(c.extra||{}).lloji!=="shoqate");
  const rows=[["Kontakte të reja këtë muaj",people.filter(c=>String(c.created_at).slice(0,7)===month).length,t.kontakte],
    ["Anëtarë të rinj këtë muaj",people.filter(c=>c.status==="anetar"&&String(c.updated_at).slice(0,7)===month).length,t.anetare]];
  return(
    <Card style={{marginBottom:18}}>
      <div className="vv-eyebrow" style={{marginBottom:10}}>Objektivat e muajit</div>
      {rows.map(([l,v,goal])=>{const pct=goal?Math.min(100,Math.round(v*100/goal)):0;return(
        <div key={l} style={{marginBottom:10}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4}}><span>{l}</span><b>{v} / {goal||"—"}</b></div>
          <div style={{height:8,background:"#E8E7E3",borderRadius:4,overflow:"hidden"}}><div style={{width:`${pct}%`,height:"100%",background:pct>=100?C.green:C.red}}/></div>
        </div>);})}
    </Card>
  );
}

// Admin / kryetar Paneli: both groups at a glance, and the monthly targets.
function OutreachOverviewCard(){
  const [rows,setRows]=useState(null);
  const [targets,reloadTargets]=useOutreachTargets();
  const [edit,setEdit]=useState(null);
  const [toast,showToast]=useToast();
  useEffect(()=>{supabase.rpc("outreach_overview").then(({data})=>setRows(data||[]));},[]);
  async function saveTargets(){
    const {error}=await supabase.from("settings").upsert({key:"outreach_targets",value:edit});
    if(error){dbError(error,"Objektivat nuk u ruajtën.");return;}
    setEdit(null);reloadTargets();showToast("Objektivat u ruajtën ✓");
  }
  if(!rows||!rows.length) return null;
  return(
    <Card style={{marginBottom:20}}>
      <div style={{display:"flex",alignItems:"center",marginBottom:12,gap:8}}>
        <div style={{flex:1,fontWeight:700}}>Rinia, Studentët & SP/VV</div>
        {targets&&<button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} onClick={()=>setEdit(JSON.parse(JSON.stringify(targets)))}>Objektivat</button>}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:12}}>
        {rows.map(r=>{const t=(targets||{})[r.grupi]||{};return(
          <div key={r.grupi} style={{background:"#F8F7F3",borderRadius:12,padding:"12px 14px"}}>
            <div style={{fontWeight:700,marginBottom:6}}>{OUTREACH_GROUPS[r.grupi].title}</div>
            <div style={{fontSize:13,lineHeight:1.8}}>
              Kontakte këtë muaj: <b>{r.kontakte_muaj}{t.kontakte?` / ${t.kontakte}`:""}</b><br/>
              Anëtarë të rinj këtë muaj: <b>{r.anetare_muaj}{t.anetare?` / ${t.anetare}`:""}</b><br/>
              Gjithsej: {r.kontakte} kontakte · {r.kontaktuar} të kontaktuar · {r.anetare} anëtarë<br/>
              {r.te_vonuara>0?<span style={{color:C.red,fontWeight:700}}>{r.te_vonuara} kontakte të vonuara</span>:<span style={{color:C.green}}>Asnjë kontakt i vonuar</span>}
            </div>
          </div>);})}
      </div>
      <Modal open={!!edit} onClose={()=>setEdit(null)} title="Objektivat mujore">
        {edit&&<div style={{display:"grid",gap:12}}>
          {["studentet","rinia"].map(gk=>(
            <div key={gk}><div style={{fontWeight:700,marginBottom:6}}>{OUTREACH_GROUPS[gk].title}</div>
              <div style={{display:"flex",gap:10}}>
                {[["kontakte","Kontakte"],["anetare","Anëtarë"]].map(([k,l])=>(
                  <label key={k} style={{fontSize:13,flex:1}}>{l}<input className="vv-input" type="number" min={0} aria-label={`${l} ${OUTREACH_GROUPS[gk].title}`} style={{width:"100%"}}
                    value={(edit[gk]||{})[k]??""} onChange={e=>setEdit({...edit,[gk]:{...(edit[gk]||{}),[k]:Number(e.target.value)}})}/></label>))}
              </div></div>))}
          <button className="vv-btn" onClick={saveTargets}>Ruaj</button>
        </div>}
      </Modal>
      <Toast msg={toast}/>
    </Card>
  );
}

/* ── Outreach v4: contacts Kanban, academic calendar, budget requests, event feedback ── */
// Kanban of contacts: drag a card to another column (or use the select on phones).
function OutreachKanban({group,contacts,onStatus,onOpen}){
  const [over,setOver]=useState(null);
  if(!contacts) return <Card><div style={{color:C.inkSoft}}>Duke ngarkuar…</div></Card>;
  return(
    <div style={{display:"flex",gap:10,overflowX:"auto",paddingBottom:8}}>
      {stList(group).map(([k,l,bg,col])=>{const items=contacts.filter(c=>c.status===k);return(
        <div key={k} onDragOver={e=>{e.preventDefault();setOver(k);}} onDragLeave={()=>setOver(null)}
          onDrop={e=>{e.preventDefault();setOver(null);const id=Number(e.dataTransfer.getData("text/plain"));const c=contacts.find(x=>x.id===id);if(c&&c.status!==k) onStatus(c,k);}}
          style={{flex:"0 0 210px",background:over===k?bg:"#F3F2EF",borderRadius:12,padding:10,minHeight:180,outline:over===k?`2px dashed ${col}`:"none"}}>
          <div style={{fontSize:12,fontWeight:700,color:col,textTransform:"uppercase",letterSpacing:".04em",marginBottom:8}}>{l} ({items.length})</div>
          {items.map(c=>(
            <div key={c.id} draggable onDragStart={e=>e.dataTransfer.setData("text/plain",String(c.id))} onClick={()=>onOpen(c)}
              className="vv-card" style={{padding:"8px 10px",marginBottom:8,cursor:"grab",fontSize:13}}>
              <div style={{fontWeight:600}}>{c.name}</div>
              <div style={{fontSize:11,color:C.inkSoft}}>{[(c.extra||{}).universiteti,(c.extra||{}).kontakti_radhes&&`→ ${isoToCH(c.extra.kontakti_radhes)}`].filter(Boolean).join(" · ")}</div>
            </div>))}
        </div>);})}
    </div>
  );
}

// Academic calendar (semester start, exams, holidays); reminders 7 days before and on the day.
function OutreachCalendar({group,showToast}){
  const [items,setItems]=useState(null);
  const [f,setF]=useState({date:"",title:"",note:""});
  async function load(){
    const {data,error}=await supabase.from("outreach_calendar").select("*").eq("grupi",group).order("date");
    setItems(error?[]:data||[]);
  }
  useEffect(()=>{load();},[group]);
  async function add(e){
    e.preventDefault();
    const {error}=await supabase.from("outreach_calendar").insert({grupi:group,date:f.date,title:f.title.trim(),note:f.note.trim()});
    if(error){dbError(error,"Data nuk u ruajt.");return;}
    setF({date:"",title:"",note:""});showToast("U shtua në kalendar ✓");load();
  }
  async function del(id){await supabase.from("outreach_calendar").delete().eq("id",id);load();}
  const today=isoToday();
  const presets=group==="marredheniet"?["Takim me SP Zürich","Asambleja e seksionit SP","Event i përbashkët SP/VV","Takim me JUSO","Zgjedhjet komunale/kantonale"]:group==="studentet"?["Fillimi i semestrit","Java e mirëseardhjes (Erstsemestrigen)","Sesioni i provimeve","Pushimet e semestrit","Panairi i shoqatave studentore"]:["Pushimet shkollore","Fillimi i vitit shkollor","Festa e Flamurit","Takim i rinisë"];
  return(
    <div style={{display:"grid",gap:14}}>
      <Card><form onSubmit={add} style={{display:"grid",gap:10}}>
        <div style={{fontWeight:700}}>Shto datë</div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{presets.map(p=><button type="button" key={p} className="vv-chip" style={{cursor:"pointer",border:"none"}} onClick={()=>setF({...f,title:p})}>{p}</button>)}</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <input className="vv-input" type="date" aria-label="Data e kalendarit" value={f.date} onChange={e=>setF({...f,date:e.target.value})} required/>
          <input className="vv-input" aria-label="Titulli i datës" placeholder="Titulli" style={{flex:"1 1 200px"}} value={f.title} onChange={e=>setF({...f,title:e.target.value})} required/>
        </div>
        <input className="vv-input" aria-label="Shënim i datës" placeholder="Shënim (opsional), p.sh. ETH dhe UZH" value={f.note} onChange={e=>setF({...f,note:e.target.value})}/>
        <button className="vv-btn" type="submit" style={{justifySelf:"start"}}>Shto</button>
        <div style={{fontSize:12,color:C.inkSoft}}>Të vjen njoftim 7 ditë para dhe në ditën e datës.</div>
      </form></Card>
      <Card p={0} style={{overflow:"hidden"}}>
        {!items?<div style={{padding:16,color:C.inkSoft}}>Duke ngarkuar…</div>
        :!items.length?<div style={{padding:16,color:C.inkSoft,fontSize:14,textAlign:"center"}}>Kalendari është bosh.</div>
        :items.map(x=>(
          <div key={x.id} className="vv-row" style={{display:"flex",gap:12,alignItems:"center",padding:"10px 16px",opacity:x.date<today?.55:1}}>
            <div style={{width:92,fontWeight:700,fontSize:13}}>{isoToCH(x.date)}</div>
            <div style={{flex:1}}><b>{x.title}</b>{x.note&&<div style={{fontSize:12,color:C.inkSoft}}>{x.note}</div>}</div>
            <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12,color:C.red}} onClick={()=>del(x.id)} aria-label={`Fshi ${x.title}`}><Trash2 size={13}/></button>
          </div>))}
      </Card>
    </div>
  );
}

const BUDGET_STATUS={ne_pritje:["Në pritje","#FEF3C7","#92400E"],aprovuar:["Aprovuar","#E7F4ED","#1E8A4C"],refuzuar:["Refuzuar","#FDE2E1","#B5170F"]};

// Studentët / Rinia: ask Financat for money (optionally for one of the group's events).
function OutreachBudget({group,me,events,showToast}){
  const [items,setItems]=useState(null);
  const [f,setF]=useState({amount:"",description:"",event_id:""});
  async function load(){
    const {data,error}=await supabase.from("budget_requests").select("*").eq("grupi",group).order("created_at",{ascending:false});
    setItems(error?[]:data||[]);
  }
  useEffect(()=>{load();},[group]);
  useRealtime("budget_requests",true,load);
  async function send(e){
    e.preventDefault();
    const amount=Number(String(f.amount).replace(",","."));
    if(!(amount>0)){showToast("Shkruaj shumën.");return;}
    const {error}=await supabase.from("budget_requests").insert({grupi:group,amount,description:f.description.trim(),event_id:f.event_id?Number(f.event_id):null,author:me&&me.name||""});
    if(error){dbError(error,"Kërkesa nuk u dërgua.");return;}
    setF({amount:"",description:"",event_id:""});showToast("Kërkesa u dërgua te Financat ✓");load();
  }
  async function del(id){await supabase.from("budget_requests").delete().eq("id",id);load();}
  const evName=id=>(events.find(e=>e.id===id)||{}).title;
  return(
    <div style={{display:"grid",gap:14}}>
      <Card><form onSubmit={send} style={{display:"grid",gap:10}}>
        <div style={{fontWeight:700}}>Kërkesë për buxhet</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <input className="vv-input" aria-label="Shuma në CHF" inputMode="decimal" placeholder="Shuma (CHF)" style={{width:140}} value={f.amount} onChange={e=>setF({...f,amount:e.target.value})} required/>
          <select className="vv-input" aria-label="Për eventin" value={f.event_id} onChange={e=>setF({...f,event_id:e.target.value})} style={{flex:"1 1 200px"}}>
            <option value="">— Pa event —</option>{events.map(ev=><option key={ev.id} value={ev.id}>{ev.title} ({ev.date})</option>)}</select>
        </div>
        <textarea className="vv-input" aria-label="Për çfarë" rows={3} placeholder="Për çfarë? p.sh. ushqim e pije për 30 veta, printimi i fletushkave" value={f.description} onChange={e=>setF({...f,description:e.target.value})} required/>
        <button className="vv-btn" type="submit" style={{justifySelf:"start"}}>Dërgo te Financat</button>
      </form></Card>
      {items&&items.length>0&&<Card p={0} style={{overflow:"hidden"}}>{items.map(x=>{const [l,bg,col]=BUDGET_STATUS[x.status];return(
        <div key={x.id} className="vv-row" style={{display:"flex",gap:12,alignItems:"center",padding:"10px 16px",flexWrap:"wrap"}}>
          <div style={{width:90,fontWeight:800}}>CHF {Number(x.amount).toFixed(2)}</div>
          <div style={{flex:"1 1 200px"}}>{x.description}<div style={{fontSize:12,color:C.inkSoft}}>{new Date(x.created_at).toLocaleDateString("de-CH")}{x.event_id&&evName(x.event_id)?` · ${evName(x.event_id)}`:""}{x.answer?` · Përgjigja: ${x.answer}`:""}</div></div>
          <span className="vv-chip" style={{background:bg,color:col}}>{l}</span>
          {x.status==="ne_pritje"&&<button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12,color:C.red}} onClick={()=>del(x.id)} aria-label="Tërhiq kërkesën"><Trash2 size={13}/></button>}
        </div>);})}</Card>}
    </div>
  );
}

// Financat / admin: decide the budget requests.
function BudgetRequestsCard(){
  const [items,setItems]=useState(null);
  const [answer,setAnswer]=useState({});
  async function load(){
    const {data,error}=await supabase.from("budget_requests").select("*").order("created_at",{ascending:false}).limit(30);
    setItems(error?[]:data||[]);
  }
  useEffect(()=>{load();},[]);
  useRealtime("budget_requests",true,load);
  async function decide(x,status){
    const {error}=await supabase.from("budget_requests").update({status,answer:(answer[x.id]||"").trim()}).eq("id",x.id);
    if(error){dbError(error);return;}
    load();
  }
  if(!items||!items.length) return null;
  const pending=items.filter(x=>x.status==="ne_pritje");
  return(
    <Card p={0} style={{overflow:"hidden",marginBottom:20,border:pending.length?"1.5px solid #FCD34D":undefined}}>
      <div style={{padding:"12px 18px",background:pending.length?"#FEF3C7":"#F8F7F3",fontWeight:700,color:pending.length?"#92400E":C.ink}}>Kërkesat për buxhet nga Studentët / Rinia{pending.length?` (${pending.length} në pritje)`:""}</div>
      {items.map(x=>{const [l,bg,col]=BUDGET_STATUS[x.status];return(
        <div key={x.id} className="vv-row" style={{display:"flex",gap:10,alignItems:"center",padding:"10px 18px",flexWrap:"wrap"}}>
          <div style={{width:90,fontWeight:800}}>CHF {Number(x.amount).toFixed(2)}</div>
          <div style={{flex:"1 1 220px"}}>{x.description}<div style={{fontSize:12,color:C.inkSoft}}>{(OUTREACH_GROUPS[x.grupi]||{}).title} · {x.author} · {new Date(x.created_at).toLocaleDateString("de-CH")}{x.answer?` · ${x.answer}`:""}</div></div>
          {x.status==="ne_pritje"?<>
            <input className="vv-input" aria-label="Përgjigja" placeholder="Përgjigja (opsionale)" style={{width:170}} value={answer[x.id]||""} onChange={e=>setAnswer({...answer,[x.id]:e.target.value})}/>
            <button className="vv-btn grn" style={{padding:"6px 12px",fontSize:13}} onClick={()=>decide(x,"aprovuar")}>Aprovo</button>
            <button className="vv-btn ghost" style={{padding:"6px 12px",fontSize:13,color:C.red}} onClick={()=>decide(x,"refuzuar")}>Refuzo</button>
          </>:<span className="vv-chip" style={{background:bg,color:col}}>{l}</span>}
        </div>);})}
    </Card>
  );
}

// Member view: rate past events they said they'd attend (last 21 days), once each.
function EventFeedbackPrompt({me,events}){
  const [answered,setAnswered]=useState(null);
  const [form,setForm]=useState({});
  useEffect(()=>{
    if(!supabase||!me||!me.id) return;
    supabase.from("event_feedback").select("event_id").eq("member_id",me.id).then(({data})=>setAnswered((data||[]).map(r=>Number(r.event_id))));
  },[me&&me.id]);
  if(!answered) return null;
  const recent=events.filter(e=>e.past&&(e.rsvp||[]).includes(me.id)&&!answered.includes(e.id)&&daysSince(e.date)<=21);
  if(!recent.length) return null;
  const ev=recent[0];
  const f=form[ev.id]||{rating:0,liked:"",next:""};
  const set=(k,v)=>setForm({...form,[ev.id]:{...f,[k]:v}});
  async function send(){
    if(!f.rating) return;
    const {error}=await supabase.from("event_feedback").insert({event_id:ev.id,member_id:me.id,rating:f.rating,liked:f.liked.trim(),next:f.next.trim()});
    if(error&&!/duplicate/i.test(error.message)){dbError(error,"Vlerësimi nuk u ruajt.");return;}
    setAnswered([...answered,ev.id]);
  }
  return(
    <Card style={{marginBottom:20,border:"1.5px solid #C4B5FD"}}>
      <div className="vv-eyebrow" style={{marginBottom:6}}>Si ishte eventi?</div>
      <div style={{fontWeight:700,marginBottom:10}}>{ev.title} · {ev.date}</div>
      <div style={{display:"flex",gap:4,marginBottom:10}} role="radiogroup" aria-label="Vlerësimi">
        {[1,2,3,4,5].map(n=><button key={n} type="button" role="radio" aria-checked={f.rating===n} aria-label={`${n} yje`} onClick={()=>set("rating",n)}
          style={{fontSize:26,background:"none",border:"none",cursor:"pointer",color:n<=f.rating?"#F59E0B":"#D6D3CE",padding:0}}>★</button>)}
      </div>
      <input className="vv-input" aria-label="Çfarë të pëlqeu" placeholder="Çfarë të pëlqeu?" style={{width:"100%",marginBottom:8}} value={f.liked} onChange={e=>set("liked",e.target.value)}/>
      <input className="vv-input" aria-label="Çfarë do të doje më pas" placeholder="Çfarë do të doje më pas?" style={{width:"100%",marginBottom:10}} value={f.next} onChange={e=>set("next",e.target.value)}/>
      <div style={{display:"flex",gap:8}}>
        <button className="vv-btn" disabled={!f.rating} onClick={send}>Dërgo</button>
        <button className="vv-btn ghost" onClick={()=>setAnswered([...answered,ev.id])}>Më vonë</button>
      </div>
    </Card>
  );
}
function daysSince(dateCH){const d=parseEventDate(dateCH);return d?Math.floor((Date.now()-d.getTime())/86400000):999;}

// Staff: anonymous feedback summary of one event.
function EventFeedbackButton({ev}){
  const [s,setS]=useState(null);
  async function open(){const {data,error}=await supabase.rpc("event_feedback_summary",{p_event:ev.id});setS(error?{answers:0}:(data||[])[0]||{answers:0});}
  return(<>
    <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} onClick={open}>Vlerësimet</button>
    <Modal open={!!s} onClose={()=>setS(null)} title={`Vlerësimet: ${ev.title}`}>
      {s&&(!s.answers?<div style={{color:C.inkSoft}}>Ende pa vlerësime.</div>:<div style={{fontSize:14,lineHeight:1.6}}>
        <div style={{fontSize:28,fontWeight:900,color:"#F59E0B"}}>★ {s.avg_rating} <span style={{fontSize:14,color:C.inkSoft,fontWeight:600}}>nga {s.answers} përgjigje</span></div>
        {(s.liked||[]).length>0&&<><b>Çfarë u pëlqeu</b><ul style={{marginTop:4}}>{s.liked.map((t,i)=><li key={i}>{t}</li>)}</ul></>}
        {(s.next||[]).length>0&&<><b>Çfarë duan më pas</b><ul style={{marginTop:4}}>{s.next.map((t,i)=><li key={i}>{t}</li>)}</ul></>}
      </div>)}
    </Modal>
  </>);
}

// Eventet (admin / events role): feedback of the last past events.
function PastEventsFeedback({events}){
  const past=events.filter(e=>e.past&&e.miratuar!==false).slice(-5).reverse();
  if(!past.length) return null;
  return(
    <Card style={{marginBottom:20}}>
      <div style={{fontWeight:700,marginBottom:8}}>Vlerësimet e eventeve të fundit</div>
      {past.map(ev=>(
        <div key={ev.id} style={{display:"flex",alignItems:"center",gap:10,padding:"6px 0",borderTop:`1px solid ${C.line}`}}>
          <div style={{flex:1,fontSize:14}}><b>{ev.title}</b> <span style={{color:C.inkSoft,fontSize:12}}>{ev.date}</span></div>
          <EventFeedbackButton ev={ev}/>
        </div>))}
    </Card>
  );
}

/* ── Real data instead of demo (after the user test: "everything should be actual") ── */
// Public home page: public events, news (not group-only) and counts from the database.
function usePublicContent(){
  const [state,setState]=useState(()=>supabase?{events:[],news:[],stats:null}:{events:seedEvents,news:seedAnnouncements,stats:{members:seedMembers.length,events:seedEvents.length}});
  useEffect(()=>{
    if(!supabase) return;
    (async()=>{
      const [ev,an,st]=await Promise.all([
        supabase.from("events").select("*").eq("public",true).order("id",{ascending:true}),
        supabase.from("announcements").select("*").order("id",{ascending:false}).limit(5),
        supabase.rpc("public_stats"),
      ]);
      const events=(ev.data||[]).map(r=>dbToRow("events",r)).filter(e=>(!e.grupi||e.grupi==="marredheniet")&&e.miratuar!==false);
      const news=(an.data||[]).map(r=>dbToRow("announcements",r)).filter(a=>!a.grupi);
      setState({events,news,stats:st.data||{members:0,events:0}});
    })().catch(()=>{});
  },[]);
  return state;
}

// Harta: members per canton, from the real member list.
function liveCantonData(members){
  const counts={};
  for(const m of members) if(m.id<9000&&m.status==="aktiv"){const k=(m.kanton&&m.kanton!=="—")?m.kanton:"Pa kanton";counts[k]=(counts[k]||0)+1;}
  return Object.entries(counts).map(([kanton,count])=>({kanton,count})).sort((a,b)=>b.count-a.count);
}

// Rritja: members by year joined ("joined" dd.mm.yyyy), cumulative.
function liveGrowthData(members){
  const byYear={};
  for(const m of members){if(m.id>=9000) continue;const y=Number(String(m.joined||"").slice(-4));if(y>2000) byYear[y]=(byYear[y]||0)+1;}
  const years=Object.keys(byYear).map(Number).sort();
  let total=0;
  return years.map(y=>({year:String(y),count:(total+=byYear[y])}));
}

// Rekrutimi: who brought new members (applications with "Referuar nga").
function liveReferrals(apps){
  const by={};
  for(const a of apps){if(!a.referredBy) continue;(by[a.referredBy]=by[a.referredBy]||[]).push(a.name);}
  return Object.entries(by).map(([name,names],i)=>({id:i+1,name,code:"",referred:names.length,names})).sort((a,b)=>b.referred-a.referred);
}

// Report PDF: confirmed payments of this year per month (Jan … current month).
function monthsFromPayments(payments){
  const names=["Jan","Shk","Mar","Pri","Maj","Qer","Kor","Gus","Sht","Tet","Nën","Dhj"];
  const y=new Date().getFullYear(), now=new Date().getMonth();
  const out=names.slice(0,now+1).map(m=>({m,collected:0}));
  for(const p of payments){
    if(p.status!=="konfirmuar"||Number(p.year)!==y) continue;
    const d=new Date(p.updated_at||p.created_at);
    if(d.getFullYear()===y&&out[d.getMonth()]) out[d.getMonth()].collected+=Number(p.amount)||0;
  }
  return out;
}

// Lists the testers asked for: newest first (ids are creation timestamps / sequence numbers).
function newestFirst(list){return [...list].sort((a,b)=>Number(b.id)-Number(a.id));}
// Polls: active ones first, then newest first.
function sortPolls(list){return [...list].sort((a,b)=>((a.status==="aktiv"?0:1)-(b.status==="aktiv"?0:1))||(Number(b.id)-Number(a.id)));}

// SP/VV relations: tags and German message templates for Swiss SP contacts.
const OUTREACH_PARTNER_TAGS=["SP Stadt Zürich","SP Kanton Zürich","JUSO","Gemeinderat","Kantonsrat","Nationalrat","Migration","Gewerkschaft","Event"];
const OUTREACH_PARTNER_TEMPLATES=[
  {k:"kennenlernen",l:"Einladung zum Kennenlernen",t:"Guten Tag {emri}\n\nIch bin {une} von der Lëvizja VETËVENDOSJE! – Pika Zürich. Wir würden uns freuen, Sie zu einem Kennenlern-Treffen einzuladen, um mögliche Zusammenarbeit zwischen SP und VV zu besprechen.\n\nFreundliche Grüsse\n{une}"},
  {k:"dank",l:"Dank für das Treffen",t:"Guten Tag {emri}\n\nHerzlichen Dank für das gute Gespräch. Wie besprochen melden wir uns mit den nächsten Schritten.\n\nFreundliche Grüsse\n{une}"},
  {k:"event",l:"Gemeinsame Veranstaltung",t:"Guten Tag {emri}\n\nWir planen eine gemeinsame Veranstaltung von SP und VV in Zürich. Hätten Sie Interesse, mitzuwirken oder ein Grusswort zu halten?\n\nFreundliche Grüsse\n{une}"},
  {k:"lire",l:"Freier Text",t:"Guten Tag {emri}\n\n"},
];

// ── Ndihmësit e grupit (2026-11-22) ─────────────────────────────────────────
// Personi përgjegjës (p.sh. Fikreti te SP/VV) zgjedh anëtarë që e ndihmojnë, i aktivizon/çaktivizon
// dhe u cakton detyra. Ndihmësit e shohin detyrën te "Detyrat e mia"; nuk marrin qasje në faqen e grupit.
function useGroupHelpers(group){
  const [helpers,setHelpers]=useState(null);
  const load=React.useCallback(async()=>{
    const {data,error}=await supabase.rpc("group_helpers_list",{p_grupi:group});
    setHelpers(error?[]:(data||[]).map(h=>({...h,member_id:Number(h.member_id)})));
  },[group]);
  useEffect(()=>{load();},[load]);
  useRealtime("group_helpers",true,load);
  return [helpers,load];
}

function GroupHelpers({group,showToast}){
  const [helpers,load]=useGroupHelpers(group);
  const [tasks,setTasks]=useState([]);
  const [q,setQ]=useState("");
  const [found,setFound]=useState([]);
  const [taskFor,setTaskFor]=useState(null);
  const emptyTask={title:"",dueIso:"",priority:"mesatare",note:""};
  const [t,setT]=useState(emptyTask);
  const idKey=(helpers||[]).map(h=>h.member_id).join(",");
  const loadTasks=React.useCallback(async()=>{
    const ids=idKey?idKey.split(",").map(Number):[];
    if(!ids.length){setTasks([]);return;}
    const {data}=await supabase.from("tasks").select("*").in("assignee",ids).order("id",{ascending:false});
    setTasks((data||[]).map(r=>dbToRow("tasks",r)));
  },[idKey]);
  useEffect(()=>{loadTasks();},[loadTasks]);
  useRealtime("tasks",true,loadTasks);
  useEffect(()=>{
    if(q.trim().length<2){setFound([]);return;}
    const id=setTimeout(async()=>{
      const {data,error}=await supabase.rpc("helper_candidates",{p_grupi:group,p_q:q.trim()});
      setFound(error?[]:(data||[]).map(r=>({...r,id:Number(r.id)})));
    },250);
    return()=>clearTimeout(id);
  },[q,group]);

  async function add(m){
    const {error}=await supabase.from("group_helpers").insert({grupi:group,member_id:m.id});
    if(error){dbError(error,"Ndihmësi nuk u shtua.");return;}
    setQ("");setFound([]);showToast(`${m.name} u shtua si ndihmës ✓`);load();
  }
  async function patch(h,vals,msg){
    const {error}=await supabase.from("group_helpers").update(vals).eq("grupi",group).eq("member_id",h.member_id);
    if(error){dbError(error);return;}
    if(msg) showToast(msg);
    load();
  }
  async function removeHelper(h){
    const {error}=await supabase.from("group_helpers").delete().eq("grupi",group).eq("member_id",h.member_id);
    if(error){dbError(error);return;}
    showToast(`${h.name} u hoq nga ndihmësit.`);load();
  }
  async function addTask(e){
    e.preventDefault();
    if(t.title.trim().length<2) return;
    const {error}=await supabase.from("tasks").insert({id:Date.now(),title:t.title.trim(),col:"todo",assignee:taskFor.member_id,
      extra:{priority:t.priority,due:isoToCH(t.dueIso),note:t.note.trim(),grupi:group}});
    if(error){dbError(error,"Detyra nuk u ruajt.");return;}
    showToast(`Detyra iu caktua ${taskFor.name} ✓`);setTaskFor(null);setT(emptyTask);loadTasks();
  }
  const lbl={display:"block",fontSize:13,fontWeight:600,marginBottom:4};
  const nameOf=id=>(helpers||[]).find(h=>h.member_id===id)?.name||"—";

  return(<div style={{display:"grid",gap:16}}>
    <Card>
      <div className="vv-eyebrow" style={{marginBottom:6}}>Shto ndihmës</div>
      <div style={{fontSize:13,color:C.inkSoft,marginBottom:10}}>Kërko anëtarin me emër. Ndihmësit aktivë mund të marrin detyra prej teje dhe i shohin te "Detyrat e mia".</div>
      <div style={{position:"relative"}}>
        <Search size={15} style={{position:"absolute",left:12,top:12,color:C.inkSoft}}/>
        <input className="vv-input" aria-label="Kërko anëtarin" placeholder="Emri i anëtarit (min. 2 shkronja)" value={q} onChange={e=>setQ(e.target.value)} style={{width:"100%",paddingLeft:34}}/>
      </div>
      {q.trim().length>=2&&<div style={{marginTop:8,display:"grid",gap:6}}>
        {found.length?found.map(m=>(
          <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:"rgba(23,18,16,.04)",borderRadius:10}}>
            <span style={{flex:1,fontWeight:600}}>{m.name}</span>
            <button className="vv-btn" style={{padding:"6px 12px",fontSize:13}} onClick={()=>add(m)}><UserPlus size={14}/>Shto</button>
          </div>)):<div style={{fontSize:13,color:C.inkSoft}}>Asnjë anëtar aktiv me këtë emër (ose është tashmë ndihmës).</div>}
      </div>}
    </Card>

    <Card p={0} style={{overflow:"hidden"}}>
      <div style={{padding:"14px 18px",fontWeight:700,borderBottom:"1px solid rgba(23,18,16,.07)"}}>Ndihmësit ({(helpers||[]).filter(h=>h.active).length} aktivë nga {(helpers||[]).length})</div>
      {helpers===null?<div style={{padding:18,color:C.inkSoft}}>Duke ngarkuar…</div>:
       !helpers.length?<div style={{padding:18,color:C.inkSoft,fontSize:14}}>Ende nuk ke ndihmës. Kërko një anëtar më lart.</div>:
       helpers.map(h=>{const open=tasks.filter(x=>x.assignee===h.member_id&&x.col!=="done").length;return(
        <div key={h.member_id} className="vv-row" style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",padding:"12px 18px",opacity:h.active?1:.6}}>
          <div style={{flex:"1 1 180px",minWidth:0}}>
            <div style={{fontWeight:700}}>{h.name}</div>
            <input className="vv-input" aria-label={`Detyra kryesore e ${h.name}`} placeholder="p.sh. Përkthime, foto/video, logjistika" defaultValue={h.roli||""}
              onBlur={e=>{const v=e.target.value.trim().slice(0,80);if(v!==(h.roli||"")) patch(h,{roli:v},"U ruajt ✓");}} style={{marginTop:6,width:"100%",fontSize:13,padding:"6px 10px"}}/>
          </div>
          <span style={{fontSize:12,color:C.inkSoft}}>{open} detyra të hapura</span>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:13,fontWeight:600,cursor:"pointer"}}>
            <input type="checkbox" checked={h.active} onChange={e=>patch(h,{active:e.target.checked},e.target.checked?`${h.name} u aktivizua ✓`:`${h.name} u çaktivizua.`)}/>{h.active?"Aktiv":"Joaktiv"}</label>
          <button className="vv-btn ghost" style={{padding:"6px 10px",fontSize:12}} disabled={!h.active} title={h.active?"":"Aktivizoje ndihmësin për t'i caktuar detyra"} onClick={()=>setTaskFor(h)}><ClipboardList size={13}/>Cakto detyrë</button>
          <button className="vv-btn ghost" aria-label={`Hiq ${h.name}`} style={{padding:"6px 10px",fontSize:12,color:C.red}} onClick={()=>removeHelper(h)}><Trash2 size={13}/></button>
        </div>);})}
    </Card>

    {tasks.length>0&&<Card p={0} style={{overflow:"hidden"}}>
      <div style={{padding:"14px 18px",fontWeight:700,borderBottom:"1px solid rgba(23,18,16,.07)"}}>Detyrat e ndihmësve</div>
      {tasks.map(x=>{const pr=PRIORITY_CFG[x.priority]||PRIORITY_CFG.mesatare;return(
        <div key={x.id} className="vv-row" style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",padding:"10px 18px"}}>
          <div style={{flex:"1 1 200px",minWidth:0}}><div style={{fontWeight:600,textDecoration:x.col==="done"?"line-through":"none"}}>{x.title}</div>
            <div style={{fontSize:12,color:C.inkSoft}}>{nameOf(x.assignee)}{x.due?` · afati ${x.due}`:""}{x.note?` · ${x.note}`:""}</div></div>
          <span className="vv-chip" style={{background:pr.bg,color:pr.color}}>{pr.label}</span>
          <span className="vv-chip" style={{background:x.col==="done"?"#E7F4ED":"#F1EFEA",color:x.col==="done"?C.green:C.inkSoft}}>{TASK_COL_LABELS[x.col]||x.col}</span>
        </div>);})}
    </Card>}

    <Modal open={!!taskFor} onClose={()=>setTaskFor(null)} title={taskFor?`Detyrë për ${taskFor.name}`:""}>
      <form onSubmit={addTask} style={{display:"grid",gap:12}}>
        <div><label style={lbl}>Titulli *</label>
          <input className="vv-input" aria-label="Titulli i detyrës" required minLength={2} style={{width:"100%"}} value={t.title} onChange={e=>setT({...t,title:e.target.value})} placeholder="p.sh. Përkthe ftesën në gjermanisht"/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><label style={lbl}>Afati</label>
            <input className="vv-input" aria-label="Afati" type="date" style={{width:"100%"}} value={t.dueIso} onChange={e=>setT({...t,dueIso:e.target.value})}/></div>
          <div><label style={lbl}>Prioriteti</label>
            <select className="vv-input" aria-label="Prioriteti" style={{width:"100%"}} value={t.priority} onChange={e=>setT({...t,priority:e.target.value})}>
              {Object.entries(PRIORITY_CFG).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select></div>
        </div>
        <div><label style={lbl}>Shënim</label>
          <textarea className="vv-input" aria-label="Shënim" rows={3} style={{width:"100%"}} value={t.note} onChange={e=>setT({...t,note:e.target.value})}/></div>
        <div className="vv-modal-actions" style={{display:"flex",gap:8}}><button className="vv-btn" type="submit"><Plus size={14}/>Cakto detyrën</button></div>
      </form>
    </Modal>
  </div>);
}

// Detyrat (Kanban) për rolet e grupeve: përveç vetes, mund t'u caktojnë detyra ndihmësve aktivë.
function GroupTasks({group,members,meId,live}){
  const [helpers]=useGroupHelpers(group);
  const people=useMemo(()=>{
    const list=[...members];
    for(const h of helpers||[]) if(!list.some(m=>m.id===h.member_id)) list.push({id:h.member_id,name:h.name,status:h.active?"aktiv":"joaktiv"});
    return list;
  },[members,helpers]);
  return <AdminTasks members={people} meId={meId} live={live}/>;
}

/* Public forms: readable messages for the database limits (migration public_forms_rate_limit). */
function formErrorText(error,fallback){
  const msg=(error&&error.message)||"";
  if(/too_many_requests/.test(msg)) return "Shumë dërgime për momentin. Provo përsëri pas pak minutash.";
  if(/invalid email/.test(msg)) return "Email-i nuk është i vlefshëm.";
  if(/invalid name/.test(msg)) return "Shkruaj emrin dhe mbiemrin.";
  if(/invalid signature/.test(msg)) return "Nënshkrimi nuk është i vlefshëm. Nënshkruaj përsëri.";
  if(/too large/.test(msg)) return "Të dhënat janë shumë të mëdha.";
  return fallback;
}

/* Escapes text for the HTML print/share windows (shareEventCard, printMemberCard, generateReport):
   they are opened with document.write in the app's origin, so names/titles must never become markup. */
function escH(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

/* CSV: a cell that starts with = + - @ (or tab/CR) is run as a formula by Excel ("CSV injection").
   Such cells get a leading ' so they stay text; phone numbers like +41 79 … are left as they are. */
function csvSafe(v){
  const s=String(v??"");
  return /^[=@\t\r]/.test(s)||/^[+-](?![\d\s()]*$)/.test(s)?"'"+s:s;
}


/* "Shto në kalendar": Google Calendar link + .ics file (Apple, Outlook, Android). Events store
   the date as dd.mm.yyyy and the time as HH:MM (Zürich local time); default length 2 hours. */
function eventIcsTimes(ev){
  const m=String(ev.date||"").match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  if(!m) return null;
  const tm=String(ev.time||"").match(/(\d{1,2}):(\d{2})/);
  const p=n=>String(n).padStart(2,"0");
  const ymd=x=>`${x.getFullYear()}${p(x.getMonth()+1)}${p(x.getDate())}`;
  if(!tm){const s=new Date(+m[3],+m[2]-1,+m[1]);return {allDay:true,start:ymd(s),end:ymd(new Date(+m[3],+m[2]-1,+m[1]+1))};}
  const s=new Date(+m[3],+m[2]-1,+m[1],+tm[1],+tm[2]);const e=new Date(s.getTime()+2*3600e3);
  const f=x=>`${ymd(x)}T${p(x.getHours())}${p(x.getMinutes())}00`;
  return {allDay:false,start:f(s),end:f(e)};
}
function icsEscape(v){return String(v??"").replace(/\\/g,"\\\\").replace(/[,;]/g,c=>"\\"+c).replace(/\r?\n/g,"\\n");}
function downloadEventIcs(ev){
  const tt=eventIcsTimes(ev);if(!tt) return;
  const dt=(k,v)=>tt.allDay?`${k};VALUE=DATE:${v}`:`${k};TZID=Europe/Zurich:${v}`;
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//VV Pika Zurich//SQ","CALSCALE:GREGORIAN","BEGIN:VEVENT",
    `UID:event-${ev.id}@vv-pika-zurich`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,
    dt("DTSTART",tt.start),dt("DTEND",tt.end),`SUMMARY:${icsEscape(ev.title)}`,`LOCATION:${icsEscape(ev.place)}`,
    `DESCRIPTION:${icsEscape("Lëvizja VETËVENDOSJE! Pika Zürich")}`,
    "BEGIN:VALARM","TRIGGER:-PT2H","ACTION:DISPLAY",`DESCRIPTION:${icsEscape(ev.title)}`,"END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
  const url=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;
  a.download=`${String(ev.title||"").replace(/[^\wÀ-ſ -]/g,"").trim().slice(0,60)||"eventi"}.ics`;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function googleCalendarUrl(ev){
  const tt=eventIcsTimes(ev);if(!tt) return null;
  const q=new URLSearchParams({action:"TEMPLATE",text:ev.title||"",dates:`${tt.start}/${tt.end}`,location:ev.place||"",details:"Lëvizja VETËVENDOSJE! Pika Zürich",ctz:"Europe/Zurich"});
  return "https://calendar.google.com/calendar/render?"+q.toString();
}
function AddToCalendar({ev}){
  const t=useT();
  const [open,setOpen]=useState(false);
  const g=googleCalendarUrl(ev);
  if(!g) return null;
  const item={display:"block",width:"100%",textAlign:"left",padding:"9px 12px",borderRadius:8,border:0,background:"none",color:C.ink,fontSize:14,cursor:"pointer",textDecoration:"none"};
  return(
    <div style={{position:"relative"}}>
      <button className="vv-btn ghost" style={{width:"100%",justifyContent:"center",fontSize:13}} onClick={()=>setOpen(o=>!o)} aria-expanded={open}>
        <Calendar size={14}/>{t("Shto në kalendar")}
      </button>
      {open&&<div style={{position:"absolute",right:0,top:"calc(100% + 6px)",zIndex:20,background:"#fff",border:`1px solid ${C.line}`,borderRadius:10,boxShadow:"0 8px 24px rgba(0,0,0,.12)",padding:6,minWidth:210}}>
        <a href={g} target="_blank" rel="noreferrer" onClick={()=>setOpen(false)} style={item}>Google Calendar</a>
        <button onClick={()=>{downloadEventIcs(ev);setOpen(false);}} style={item}>iPhone / Outlook (.ics)</button>
      </div>}
    </div>
  );
}


/* ── Push notifications on the phone ──
   public/sw.js shows them; the database sends one for every row in notifications (Edge Function
   send-push). The VAPID public key is not secret (the private one is in Supabase Vault).
   iPhone: only works when the app is added to the home screen (iOS 16.4+). */
const VAPID_PUBLIC_KEY="BAN1JY33nWj89Kped0mqVEUb5nzE6qpFKJvovBdzKfRPKa3Uq2aFArN4gVYvUBDMm2nqOo4ANN77fv6cEjt5js0";
const MEMBER_NOTIF_TAB={kujtese_pagese:"invoices",event_i_ri:"events",njoftim_i_ri:"news",sondazh_i_ri:"polls"};
const MEMBER_TAB_KEYS=["home","profile","invoices","events","news","card","donate","polls","messages","minutes","meso","tasks"];
function pushSupported(){return typeof window!=="undefined"&&"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;}
function isIos(){return /iphone|ipad|ipod/i.test(navigator.userAgent||"");}
function isStandalone(){try{return window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;}catch{return false;}}
function b64urlToBytes(s){const p="=".repeat((4-s.length%4)%4);const b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0));}
async function swRegistration(){
  if(!("serviceWorker" in navigator)) return null;
  return (await navigator.serviceWorker.getRegistration("/"))||navigator.serviceWorker.register("/sw.js");
}
function usePushOpenTab(live,open){
  const pending=useRef(null);
  const openRef=useRef(open);openRef.current=open;
  useEffect(()=>{
    try{
      const sp=new URLSearchParams(window.location.search);const t=sp.get("tab");
      if(t&&MEMBER_TAB_KEYS.includes(t)){pending.current=t;sp.delete("tab");
        const q=sp.toString();window.history.replaceState(null,"",window.location.pathname+(q?"?"+q:"")+window.location.hash);}
    }catch{}
    if(!("serviceWorker" in navigator)) return;
    // keep the worker registered so pushes keep arriving
    navigator.serviceWorker.getRegistration("/").then(r=>{if(r) r.update().catch(()=>{});}).catch(()=>{});
    const onMsg=e=>{const t=e.data&&e.data.type==="open-tab"&&e.data.tab;if(t&&MEMBER_TAB_KEYS.includes(t)) openRef.current(t);};
    navigator.serviceWorker.addEventListener("message",onMsg);
    return()=>navigator.serviceWorker.removeEventListener("message",onMsg);
  },[]);
  useEffect(()=>{if(live&&pending.current){const t=pending.current;pending.current=null;openRef.current(t);}},[live]);
}
function usePushState(){
  const [state,setState]=useState("loading"); // loading | unsupported | ios-install | denied | off | on
  async function check(){
    if(!pushSupported()){setState(isIos()&&!isStandalone()?"ios-install":"unsupported");return;}
    if(Notification.permission==="denied"){setState("denied");return;}
    try{const reg=await navigator.serviceWorker.getRegistration("/");const sub=reg&&await reg.pushManager.getSubscription();setState(sub?"on":"off");}
    catch{setState("off");}
  }
  useEffect(()=>{check();},[]);
  async function enable(){
    try{
      const perm=await Notification.requestPermission();
      if(perm!=="granted"){setState(perm==="denied"?"denied":"off");return false;}
      const reg=await swRegistration();await navigator.serviceWorker.ready;
      const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64urlToBytes(VAPID_PUBLIC_KEY)});
      const j=sub.toJSON();
      const {error}=await supabase.from("push_subscriptions").upsert({endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,user_agent:navigator.userAgent.slice(0,200)},{onConflict:"endpoint",ignoreDuplicates:true});
      if(error){dbError(error,"Njoftimet nuk u aktivizuan.");return false;}
      setState("on");return true;
    }catch(e){console.warn("push",e);dbError(e,"Njoftimet nuk u aktivizuan në këtë pajisje.");return false;}
  }
  async function disable(){
    try{
      const reg=await navigator.serviceWorker.getRegistration("/");const sub=reg&&await reg.pushManager.getSubscription();
      if(sub){await supabase.from("push_subscriptions").delete().eq("endpoint",sub.endpoint);await sub.unsubscribe();}
      setState("off");
    }catch{setState("off");}
  }
  return {state,enable,disable};
}
function PushPrompt({compact=false}){
  const t=useT();
  const {state,enable,disable}=usePushState();
  const [hidden,setHidden]=useState(()=>{try{return compact&&localStorage.getItem("vv-push-hide")==="1";}catch{return false;}});
  const [busy,setBusy]=useState(false);
  if(state==="loading"||hidden) return null;
  if(compact&&!["off","ios-install"].includes(state)) return null;
  const hide=()=>{try{localStorage.setItem("vv-push-hide","1");}catch{}setHidden(true);};
  const text={
    off:"Merr njoftim në telefon kur ka event të ri, njoftim, sondazh ose kujtesë pagese.",
    on:"Njoftimet janë aktive në këtë pajisje.",
    denied:"Njoftimet janë bllokuar për këtë faqe. Lejoji te cilësimet e shfletuesit (ikona e drynit pranë adresës).",
    "ios-install":"Në iPhone njoftimet punojnë vetëm kur aplikacioni është në ekranin kryesor: Safari → Ndaj (katrori me shigjetë) → \"Shto në ekranin kryesor\", pastaj hape prej andej.",
    unsupported:"Ky shfletues nuk i mbështet njoftimet. Provo me Chrome, Edge, Firefox ose Safari (iPhone: nga ekrani kryesor).",
  }[state];
  return(
    <Card style={{marginBottom:18,border:state==="off"&&compact?`1.5px solid ${C.red}`:undefined}}>
      <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
        <BellRing size={20} color={state==="on"?C.green:C.red} style={{flexShrink:0,marginTop:2}}/>
        <div style={{flex:"1 1 220px",minWidth:0}}>
          <b style={{fontSize:14}}>{t(state==="on"?"Njoftimet në telefon: aktive":"Njoftimet në telefon")}</b>
          <div style={{fontSize:13,color:C.inkSoft,marginTop:4,lineHeight:1.5}}>{t(text)}</div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {state==="off"&&<button className="vv-btn" disabled={busy} onClick={async()=>{setBusy(true);await enable();setBusy(false);}}><Bell size={15}/>{t("Aktivizo njoftimet")}</button>}
          {state==="on"&&!compact&&<button className="vv-btn ghost" disabled={busy} onClick={async()=>{setBusy(true);await disable();setBusy(false);}}>{t("Çaktivizo")}</button>}
          {compact&&<button className="vv-btn ghost" onClick={hide} aria-label="Mbyll">{t("Më vonë")}</button>}
        </div>
      </div>
    </Card>
  );
}


/* "Fillo këtu" for Studentët / Rinia / SP-VV: 3 steps with a ✓ as each is done (from real data).
   It stays on the dashboard until all three are done (the secretaries did not use the page in the
   2026-11-21 test, so it now guides step by step instead of disappearing after the first contact). */
function OutreachSteps({g,people,referrals,onOpen}){
  const reached=people.some(c=>c.status!=="identifikuar");
  const steps=g.partner?[
    {done:people.length>0,title:"Shto kontaktet e SP-së",text:"që i njeh (emri, funksioni, seksioni, kontakti)."},
    {done:reached,title:"Regjistro takimin e parë",text:"te “Takimet dhe kalendari” dhe ndrysho statusin e kontaktit."},
    {done:people.some(c=>["aplikoi","anetar"].includes(c.status)),title:"Planifiko një event të përbashkët",text:"dhe ndiq statusin deri te “Partner i rregullt”."},
  ]:[
    {done:people.length>0,title:"Shto kontaktin e parë",text:`të ${g.title==="Rinia"?"një të riu":"një studenti"} që e njeh (emri, telefoni, pëlqimi).`},
    {done:people.some(c=>(c.extra||{}).burimi==="formulari")||referrals.length>0,title:"Ndaj QR-në “Dua të informohem”",text:"në grupet tuaja (WhatsApp, Instagram): kush e plotëson, del vetë këtu."},
    {done:reached,title:"Kontakto dikë",text:"me butonin “Mesazh” dhe ndrysho statusin deri te “U bë anëtar”."},
  ];
  const n=steps.filter(s=>s.done).length;
  if(n===steps.length) return null;
  return(
    <Card style={{marginBottom:18,border:`2px solid ${C.red}`,background:"#FFF7F6"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8,flexWrap:"wrap"}}>
        <div className="vv-eyebrow" style={{marginBottom:6}}>Fillo këtu</div>
        <div style={{fontSize:12,fontWeight:700,color:C.inkSoft}}>{n} nga {steps.length} hapa</div>
      </div>
      <div style={{fontWeight:800,fontSize:18,marginBottom:10}}>{g.partner?"Marrëdhëniet SP/VV në 3 hapa":<>Puna jote si sekretare e {g.title==="Rinia"?"Rinisë":"Studentëve"} në 3 hapa</>}</div>
      <div style={{height:6,background:"#F3D9D6",borderRadius:4,overflow:"hidden",marginBottom:12}}><div style={{height:"100%",width:`${n*100/steps.length}%`,background:C.green,transition:"width .4s"}}/></div>
      <div style={{display:"grid",gap:10,marginBottom:14}}>
        {steps.map((s,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",opacity:s.done?.6:1}}>
            <div style={{width:24,height:24,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,
              background:s.done?C.green:"#fff",color:s.done?"#fff":C.red,border:s.done?"none":`2px solid ${C.red}`}}>{s.done?"✓":i+1}</div>
            <div style={{fontSize:14,lineHeight:1.5}}><b style={{textDecoration:s.done?"line-through":"none"}}>{s.title}</b> {s.text}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {!steps[0].done&&<button className="vv-btn" onClick={()=>{try{sessionStorage.setItem("vv-outreach-add","1");}catch{}onOpen();}}><Plus size={15}/>Shto kontaktin e parë</button>}
        {steps[0].done&&<button className="vv-btn" onClick={onOpen}>Vazhdo te {g.title}</button>}
        {!g.partner&&!steps[1].done&&<button className="vv-btn ghost" onClick={onOpen}><QrCode size={15}/>Ndaj formularin me QR</button>}
      </div>
    </Card>
  );
}


/* ── Two-step verification (TOTP: Google Authenticator, Microsoft Authenticator, 1Password …) ──
   For staff accounts. Once active, the database only grants staff rights to a session that passed
   the 6-digit code (private.my_role checks JWT aal2); with only the password the account is a member. */
function MfaChallengeScreen({onDone,onCancel}){
  const [code,setCode]=useState("");
  const [err,setErr]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(e){
    e.preventDefault();setErr("");
    if(!/^\d{6}$/.test(code.trim())){setErr("Shkruaj kodin me 6 shifra nga aplikacioni.");return;}
    setBusy(true);
    try{
      const {data:f,error:fe}=await supabase.auth.mfa.listFactors();
      if(fe) throw fe;
      const factor=(f&&f.totp||[])[0];
      if(!factor) throw new Error("no factor");
      const {error}=await supabase.auth.mfa.challengeAndVerify({factorId:factor.id,code:code.trim()});
      if(error) throw error;
      await onDone();
    }catch(e2){
      setErr(/invalid|expired/i.test((e2&&e2.message)||"")?"Kodi është i gabuar ose ka skaduar. Provo kodin e ri.":/rate|too many/i.test((e2&&e2.message)||"")?"Shumë tentativa. Prit pak minuta.":"Verifikimi nuk u krye. Provo përsëri.");
    }
    setBusy(false);
  }
  return(
    <div style={{minHeight:"100dvh",display:"flex",alignItems:"center",justifyContent:"center",padding:16,background:C.paper}}>
      <Card style={{maxWidth:400,width:"100%"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><ShieldCheck size={24} color={C.red}/><b style={{fontSize:18}}>Verifikimi me dy hapa</b></div>
        <p style={{fontSize:14,color:C.inkSoft,lineHeight:1.5,margin:"0 0 16px"}}>Hap aplikacionin Authenticator në telefon dhe shkruaj kodin me 6 shifra për <b>VV Pika Zürich</b>.</p>
        <form onSubmit={submit}>
          <input className="vv-input" inputMode="numeric" autoComplete="one-time-code" maxLength={6} autoFocus placeholder="123456"
            value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,""))} disabled={busy}
            style={{fontSize:24,letterSpacing:8,textAlign:"center",width:"100%",marginBottom:12}}/>
          {err&&<div role="alert" style={{color:C.red,fontSize:13,marginBottom:12}}>{err}</div>}
          <button type="submit" className="vv-btn" style={{width:"100%",justifyContent:"center"}} disabled={busy}>{busy?"Duke verifikuar…":"Verifiko"}</button>
          <button type="button" className="vv-login-link" style={{marginTop:12}} onClick={onCancel}>Dil</button>
        </form>
      </Card>
    </div>
  );
}

function MfaSetupCard(){
  const [factor,setFactor]=useState(undefined); // undefined = loading, null = none
  const [enroll,setEnroll]=useState(null);      // {id, qr, secret} while setting up
  const [code,setCode]=useState("");
  const [msg,setMsg]=useState("");
  const [busy,setBusy]=useState(false);
  async function load(){
    try{const {data}=await supabase.auth.mfa.listFactors();setFactor((data&&data.totp||[])[0]||null);}catch{setFactor(null);}
  }
  useEffect(()=>{load();},[]);
  async function start(){
    setMsg("");setBusy(true);
    try{
      const {data:all}=await supabase.auth.mfa.listFactors();
      for(const f of (all&&all.all||[]).filter(f=>f.status!=="verified")) await supabase.auth.mfa.unenroll({factorId:f.id});
      const {data,error}=await supabase.auth.mfa.enroll({factorType:"totp",friendlyName:"VV Pika Zürich "+new Date().toISOString().slice(0,10)});
      if(error) throw error;
      setEnroll({id:data.id,qr:data.totp.qr_code,secret:data.totp.secret});
    }catch(e){setMsg("Aktivizimi nuk filloi. Provo përsëri.");console.warn(e);}
    setBusy(false);
  }
  async function confirm(e){
    e.preventDefault();setMsg("");
    if(!/^\d{6}$/.test(code)){setMsg("Shkruaj kodin me 6 shifra.");return;}
    setBusy(true);
    const {error}=await supabase.auth.mfa.challengeAndVerify({factorId:enroll.id,code});
    setBusy(false);
    if(error){setMsg("Kodi është i gabuar. Kontrollo orën e telefonit dhe provo kodin e ri.");return;}
    setEnroll(null);setCode("");setMsg("✓ Verifikimi me dy hapa u aktivizua. Herën tjetër do të të kërkohet kodi pas fjalëkalimit.");load();
  }
  async function remove(){
    if(!factor) return;
    setBusy(true);setMsg("");
    const {error}=await supabase.auth.mfa.unenroll({factorId:factor.id});
    setBusy(false);
    if(error){setMsg("Çaktivizimi kërkon një hyrje të re me kod. Dil dhe hyr përsëri, pastaj provo.");return;}
    setMsg("Verifikimi me dy hapa u çaktivizua.");load();
  }
  if(factor===undefined) return null;
  return(
    <Card style={{marginBottom:18,border:!factor&&!enroll?"1.5px solid #FCD34D":undefined}}>
      <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
        <ShieldCheck size={20} color={factor?C.green:C.amber} style={{flexShrink:0,marginTop:2}}/>
        <div style={{flex:"1 1 240px",minWidth:0}}>
          <b style={{fontSize:14}}>Verifikimi me dy hapa {factor?"· aktiv":"(i rekomanduar për stafin)"}</b>
          <div style={{fontSize:13,color:C.inkSoft,marginTop:4,lineHeight:1.5}}>
            {factor?"Pas fjalëkalimit kërkohet edhe kodi nga aplikacioni Authenticator. Pa kod, llogaria jote nuk ka të drejta stafi.":"Llogaria jote ka qasje në të dhënat e anëtarëve. Me një kod nga telefoni, një fjalëkalim i vjedhur nuk mjafton për të hyrë."}
          </div>
        </div>
        {!enroll&&(factor
          ?<button className="vv-btn ghost" disabled={busy} onClick={remove}>Çaktivizo</button>
          :<button className="vv-btn" disabled={busy} onClick={start}><KeyRound size={15}/>Aktivizo</button>)}
      </div>
      {enroll&&(
        <form onSubmit={confirm} style={{marginTop:16,borderTop:`1px solid ${C.line}`,paddingTop:16}}>
          <ol style={{margin:"0 0 12px",paddingLeft:20,fontSize:14,lineHeight:1.7}}>
            <li>Instalo <b>Google Authenticator</b> ose <b>Microsoft Authenticator</b> në telefon.</li>
            <li>Në aplikacion: “+” → skano këtë kod QR.</li>
            <li>Shkruaj këtu kodin me 6 shifra që shfaqet.</li>
          </ol>
          <div style={{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center",marginBottom:12}}>
            <img src={enroll.qr} alt="Kodi QR për aplikacionin Authenticator" width={180} height={180} style={{background:"#fff",padding:6,borderRadius:8,border:`1px solid ${C.line}`}}/>
            <div style={{fontSize:12,color:C.inkSoft,maxWidth:260,wordBreak:"break-all"}}>Nuk mund të skanosh? Shkruaje me dorë këtë çelës:<br/><code style={{fontSize:13,color:C.ink}}>{enroll.secret}</code></div>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <input className="vv-input" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" value={code}
              onChange={e=>setCode(e.target.value.replace(/\D/g,""))} style={{width:140,fontSize:18,letterSpacing:4,textAlign:"center"}}/>
            <button type="submit" className="vv-btn grn" disabled={busy}>Konfirmo</button>
            <button type="button" className="vv-btn ghost" disabled={busy} onClick={async()=>{try{await supabase.auth.mfa.unenroll({factorId:enroll.id});}catch{}setEnroll(null);setCode("");}}>Anulo</button>
          </div>
        </form>
      )}
      {msg&&<div role="status" style={{fontSize:13,marginTop:12,color:msg.startsWith("✓")?C.green:C.inkSoft}}>{msg}</div>}
    </Card>
  );
}
