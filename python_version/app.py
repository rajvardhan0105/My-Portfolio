"""
Rajvardhan Singh — Desktop Portfolio
A native Tkinter desktop application that mirrors the web portfolio
and can be packaged into a single Windows/macOS/Linux executable
using PyInstaller.

Requirements: Python 3.9+, standard library only (tkinter + webbrowser).
To build an EXE on Windows:
    pip install pyinstaller
    pyinstaller --onefile --windowed --icon=icon.ico --name=RajvardhanPortfolio app.py

Run in development:
    python3 app.py
"""

import tkinter as tk
from tkinter import ttk, messagebox
import webbrowser
import threading
import subprocess
import sys
import os
import time

# ─── Constants ───────────────────────────────────────────────────────────────
APP_TITLE  = "Rajvardhan Singh — Portfolio"
APP_W, APP_H = 1100, 720

# Palette (hex strings for Tkinter)
C_BG         = "#050816"
C_BG_ALT     = "#0A0F23"
C_BG_CARD    = "#0D1128"
C_PRIMARY    = "#4F46E5"
C_SECONDARY  = "#00E5FF"
C_ACCENT     = "#FFB800"
C_TEXT       = "#F1F3FC"
C_MUTED      = "#8B93B8"
C_BORDER     = "#1E2246"
C_INPUT_BG   = "#0E1432"

DATA = {
    "name": "Rajvardhan Singh",
    "title": "Full Stack Developer | Python Developer | AI & Machine Learning Enthusiast",
    "tagline": "Building intelligent applications with beautiful user experiences.",
    "location": "India",
    "email": "rajvardhanrajput965@gmail.com",
    "phone": "+91 90682 81460",
    "github": "https://github.com/rajvardhan0105",
    "linkedin": "https://www.linkedin.com/in/rajvardhan-singh-",

    "about": (
        "Full stack developer based in India who builds software at the intersection of "
        "clean engineering and applied machine learning. My work spans from pixel-level "
        "frontend interactions to Flask-powered backends and the AI systems behind them.\n\n"
        "I care equally about two things: whether the code is architected well enough to "
        "scale, and whether the person using it actually enjoys the experience."
    ),

    "skills": [
        ("Python",        92),
        ("AI & ML",       85),
        ("JavaScript",    90),
        ("HTML5",         96),
        ("CSS3",          94),
        ("Tailwind CSS",  88),
        ("Flask",         87),
        ("REST APIs",     89),
        ("SQL",           83),
        ("Git / GitHub",  92),
    ],

    "projects": [
        {
            "name": "VisionAI",
            "subtitle": "Assistive Computer Vision & OCR System",
            "tech": "Python · Gradio · Florence-2 · RapidOCR · OpenCV · Pytest",
            "description": (
                "Assistive computer vision and OCR studio built during NIELIT Ropar summer training, "
                "combining Florence-2 scene captioning, RapidOCR PP-OCRv4, OpenCV enhancement, "
                "spatial HUD corridors, and dual-mode voice narration.\n\n"
                "• OpenCV blur/brightness assessment & adaptive gamma correction\n"
                "• Edge-TTS + offline Windows SAPI5 voice synthesis\n"
                "• Verified with automated pytest unit & integration tests"
            ),
            "url": "https://github.com/rajvardhan0105/VisionAI",
        },
        {
            "name": "AgriInsight Analytics",
            "subtitle": "10-Page Agriculture & Mandi Intelligence Platform",
            "tech": "Python · Streamlit · SQLite/MySQL · Plotly · Scikit-learn · Docker",
            "description": (
                "Auto-seeding SQLite/MySQL agricultural analytics platform unifying crop production, "
                "rainfall anomalies, soil NPK adequacy, mandi seasonal indices, and chronological ML forecasts.\n\n"
                "• Punjab vs Rest-of-India yield benchmark & monsoon deficit/excess classifier\n"
                "• Argon2 RBAC, ReportLab PDF & OpenPyXL Excel report exports\n"
                "• Verified with 21 automated pytest checks & Dockerfile"
            ),
            "url": "https://github.com/rajvardhan0105/AgriInsight-Analytics",
        },
        {
            "name": "CityCare",
            "subtitle": "Smart City Issue Reporting & Management System",
            "tech": "React 18 · TypeScript · Tailwind · Leaflet · Recharts · Firebase",
            "description": (
                "Full-stack civic issue reporting platform with Public Live Map (/explore), "
                "Public Tracker (/track), Citizen Portal, and Municipal Admin Console.\n\n"
                "• Interactive Leaflet geo-tagging with ward presets & evidence gallery\n"
                "• SLA Overdue triage, Recharts analytics & TanStack Table CSV exports\n"
                "• Live Instant Demo deployed on GitHub Pages + Vitest suite"
            ),
            "url": "https://rajvardhan0105.github.io/CityCare/",
        },
        {
            "name": "EchoMusic",
            "subtitle": "Spotify-Inspired Music Streaming Interface",
            "tech": "HTML · CSS · JavaScript",
            "description": (
                "A modern Spotify-inspired music streaming interface with responsive playlist "
                "browsing and an interactive music player, built as a fully dynamic frontend experience.\n\n"
                "• Modern Spotify-inspired music streaming interface\n"
                "• Responsive UI with playlist browsing\n"
                "• Interactive music player with custom controls\n"
                "• Dynamic frontend built using HTML, CSS and JavaScript"
            ),
            "url": "https://rajvardhan0105.github.io/EchoMusic/",
        },
        {
            "name": "VeloxAI",
            "subtitle": "AI-Powered Productivity Platform",
            "tech": "Python · Flask · HTML · CSS · JS · AI/ML",
            "description": (
                "An AI-powered productivity platform with secure authentication, AI chat, "
                "document analysis, and database management.\n\n"
                "• Developed VeloxAI with secure user authentication\n"
                "• Integrated AI chat, document analysis, and database management\n"
                "• Designed a scalable, modular application with responsive UI\n"
                "• Implemented secure file handling, session management, and deployment-ready architecture"
            ),
            "url": "https://github.com/rajvardhan0105",
        },
    ],

    "timeline": [
        ("2024 – Present", "AI-Powered Platform Development",
         "VeloxAI · Independent Project",
         "Architected and built VeloxAI end to end — AI productivity platform with secure auth, "
         "AI chat, document analysis, and a modular backend."),
        ("2023 – 2024", "Frontend Craft & Interactive UI",
         "EchoMusic · Independent Project",
         "Designed and built a Spotify-inspired streaming interface focused on responsive layout "
         "systems and an interactive, dynamic music player."),
        ("2022 – 2023", "Foundations in Software & AI/ML",
         "Computer Science & Engineering",
         "Built core fundamentals in data structures, algorithms, databases, and machine learning."),
    ],

    "achievements": [
        ("15+", "Projects Completed"),
        ("12+", "Technologies Learned"),
        ("30+", "GitHub Repositories"),
        ("1200+", "Coding Hours"),
    ],
}


# ─── Helpers ─────────────────────────────────────────────────────────────────

def open_url(url: str) -> None:
    webbrowser.open(url)


def copy_to_clipboard(root: tk.Tk, text: str) -> None:
    root.clipboard_clear()
    root.clipboard_append(text)
    root.update()


def open_email() -> None:
    webbrowser.open(f"mailto:{DATA['email']}")


# ─── Styled widget helpers ────────────────────────────────────────────────────

def label(parent, text, fg=C_TEXT, bg=C_BG, font=("Helvetica", 10), **kw) -> tk.Label:
    return tk.Label(parent, text=text, fg=fg, bg=bg, font=font, **kw)


def btn(parent, text, command, fg=C_BG, bg=C_PRIMARY, font=("Helvetica", 9, "bold"),
        padx=14, pady=6, **kw) -> tk.Button:
    b = tk.Button(
        parent, text=text, command=command,
        fg=fg, bg=bg, activeforeground=fg, activebackground=C_BG_ALT,
        font=font, padx=padx, pady=pady,
        relief="flat", cursor="hand2",
        borderwidth=0, **kw
    )
    b.bind("<Enter>", lambda e: b.config(bg=C_BG_ALT if bg == C_BG_CARD else C_PRIMARY))
    b.bind("<Leave>", lambda e: b.config(bg=bg))
    return b


def card_frame(parent, **kw) -> tk.Frame:
    return tk.Frame(parent, bg=C_BG_CARD, relief="flat", bd=0, **kw)


def separator(parent) -> tk.Frame:
    return tk.Frame(parent, bg=C_BORDER, height=1)


# ─── Animated progress bar ────────────────────────────────────────────────────

class AnimatedBar(tk.Canvas):
    def __init__(self, parent, target_pct: int, width=220, height=7, **kw):
        super().__init__(parent, width=width, height=height,
                         bg=C_BG_CARD, highlightthickness=0, **kw)
        self._w = width
        self._h = height
        self._target = target_pct
        self._current = 0
        self._draw()

    def _draw(self):
        self.delete("all")
        # Track
        self.create_rectangle(0, 0, self._w, self._h, fill="#1A1E3A", outline="")
        # Fill
        fill_w = int(self._w * self._current / 100)
        if fill_w > 0:
            self.create_rectangle(0, 0, fill_w, self._h, fill=C_PRIMARY, outline="")
            # Highlight shimmer (static approximation)
            self.create_rectangle(max(0, fill_w - 20), 0, fill_w, self._h // 2,
                                  fill="#8B85F0", outline="")

    def animate(self):
        def step():
            val = 0
            while val < self._target:
                val = min(val + 2, self._target)
                self._current = val
                self._draw()
                time.sleep(0.018)
        t = threading.Thread(target=step, daemon=True)
        t.start()


# ─── Main application window ─────────────────────────────────────────────────

class PortfolioApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title(APP_TITLE)
        self.geometry(f"{APP_W}x{APP_H}")
        self.minsize(900, 620)
        self.configure(bg=C_BG)
        self.resizable(True, True)

        self._setup_ttk_style()
        self._build_layout()
        self._show_section("home")

    # ── TTK style for the notebook tabs ──────────────────────────────────────

    def _setup_ttk_style(self):
        style = ttk.Style(self)
        style.theme_use("default")
        style.configure(
            "Sidebar.TButton",
            background=C_BG_ALT,
            foreground=C_MUTED,
            font=("Helvetica", 10),
            borderwidth=0,
            focuscolor="none",
            padding=(14, 10),
        )
        style.map("Sidebar.TButton",
                  background=[("active", C_BG_CARD), ("selected", C_BG_CARD)],
                  foreground=[("active", C_TEXT), ("selected", C_SECONDARY)])

    # ── Layout skeleton: sidebar + content area ────────────────────────────

    def _build_layout(self):
        # ─ Sidebar ─────────────────────────────────────────────────────────
        self.sidebar = tk.Frame(self, bg=C_BG_ALT, width=200)
        self.sidebar.pack(side="left", fill="y")
        self.sidebar.pack_propagate(False)

        # Logo / name
        logo_frame = tk.Frame(self.sidebar, bg=C_BG_ALT, pady=20)
        logo_frame.pack(fill="x")
        label(logo_frame, "<RS/>", fg=C_TEXT, bg=C_BG_ALT,
              font=("Courier", 18, "bold")).pack()
        label(logo_frame, "Portfolio", fg=C_MUTED, bg=C_BG_ALT,
              font=("Helvetica", 9)).pack()

        separator(self.sidebar).pack(fill="x", padx=16, pady=4)

        # Nav buttons
        self._nav_btns = {}
        sections = [
            ("home",        "  🏠  Home"),
            ("about",       "  👤  About"),
            ("skills",      "  ⚡  Skills"),
            ("projects",    "  🚀  Projects"),
            ("experience",  "  📅  Experience"),
            ("achievements","  🏆  Achievements"),
            ("contact",     "  ✉️   Contact"),
        ]
        for key, label_text in sections:
            b = tk.Button(
                self.sidebar, text=label_text,
                command=lambda k=key: self._show_section(k),
                fg=C_MUTED, bg=C_BG_ALT, activeforeground=C_TEXT,
                activebackground=C_BG_CARD,
                font=("Helvetica", 10), padx=10, pady=8,
                relief="flat", cursor="hand2",
                borderwidth=0, anchor="w", width=22,
            )
            b.pack(fill="x")
            self._nav_btns[key] = b

        # Bottom: social links
        separator(self.sidebar).pack(fill="x", padx=16, pady=8, side="bottom")
        socials_frame = tk.Frame(self.sidebar, bg=C_BG_ALT)
        socials_frame.pack(side="bottom", pady=8)
        btn(socials_frame, "GitHub", lambda: open_url(DATA["github"]),
            bg=C_BG_CARD, fg=C_TEXT, padx=10, pady=4).pack(fill="x", padx=10, pady=2)
        btn(socials_frame, "LinkedIn", lambda: open_url(DATA["linkedin"]),
            bg=C_BG_CARD, fg=C_TEXT, padx=10, pady=4).pack(fill="x", padx=10, pady=2)
        btn(socials_frame, "Email", open_email,
            bg=C_BG_CARD, fg=C_TEXT, padx=10, pady=4).pack(fill="x", padx=10, pady=2)

        # ─ Content area ─────────────────────────────────────────────────────
        self.content_area = tk.Frame(self, bg=C_BG)
        self.content_area.pack(side="left", fill="both", expand=True)

    # ── Section router ────────────────────────────────────────────────────────

    def _show_section(self, key: str):
        # Highlight active nav button
        for k, b in self._nav_btns.items():
            is_active = k == key
            b.config(
                fg=C_SECONDARY if is_active else C_MUTED,
                bg=C_BG_CARD if is_active else C_BG_ALT,
            )

        # Clear content
        for w in self.content_area.winfo_children():
            w.destroy()

        builders = {
            "home":         self._section_home,
            "about":        self._section_about,
            "skills":       self._section_skills,
            "projects":     self._section_projects,
            "experience":   self._section_experience,
            "achievements": self._section_achievements,
            "contact":      self._section_contact,
        }
        builder = builders.get(key, self._section_home)
        builder(self.content_area)

    # ── Scrollable wrapper ────────────────────────────────────────────────────

    def _scrollable(self, parent) -> tk.Frame:
        canvas = tk.Canvas(parent, bg=C_BG, highlightthickness=0, bd=0)
        scrollbar = ttk.Scrollbar(parent, orient="vertical", command=canvas.yview)
        inner = tk.Frame(canvas, bg=C_BG)

        inner_id = canvas.create_window((0, 0), window=inner, anchor="nw")
        canvas.configure(yscrollcommand=scrollbar.set)

        canvas.pack(side="left", fill="both", expand=True)
        scrollbar.pack(side="right", fill="y")

        def on_frame_configure(event):
            canvas.configure(scrollregion=canvas.bbox("all"))
        inner.bind("<Configure>", on_frame_configure)

        def on_canvas_configure(event):
            canvas.itemconfig(inner_id, width=event.width)
        canvas.bind("<Configure>", on_canvas_configure)

        def on_mousewheel(event):
            canvas.yview_scroll(int(-1 * (event.delta / 120)), "units")
        canvas.bind_all("<MouseWheel>", on_mousewheel)

        return inner

    # ── Section: HOME ─────────────────────────────────────────────────────────

    def _section_home(self, parent: tk.Frame):
        frame = tk.Frame(parent, bg=C_BG)
        frame.pack(fill="both", expand=True, padx=40, pady=40)

        # Name + title
        label(frame, DATA["name"],
              fg=C_TEXT, bg=C_BG, font=("Helvetica", 32, "bold")).pack(anchor="w")
        label(frame, DATA["title"],
              fg=C_SECONDARY, bg=C_BG, font=("Helvetica", 12)).pack(anchor="w", pady=(4, 0))
        label(frame, DATA["tagline"],
              fg=C_MUTED, bg=C_BG, font=("Helvetica", 10, "italic")).pack(anchor="w", pady=(4, 20))

        separator(frame).pack(fill="x", pady=8)

        # Quick facts
        facts_frame = tk.Frame(frame, bg=C_BG)
        facts_frame.pack(anchor="w", pady=8)

        facts = [
            ("📍  Location", DATA["location"]),
            ("✉️   Email", DATA["email"]),
            ("📞  Phone", DATA["phone"]),
        ]
        for lbl_txt, val in facts:
            row = tk.Frame(facts_frame, bg=C_BG)
            row.pack(anchor="w", pady=3)
            label(row, f"{lbl_txt}:  ", fg=C_MUTED, bg=C_BG,
                  font=("Helvetica", 10, "bold")).pack(side="left")
            label(row, val, fg=C_TEXT, bg=C_BG, font=("Helvetica", 10)).pack(side="left")

        separator(frame).pack(fill="x", pady=16)

        # CTA buttons
        cta_frame = tk.Frame(frame, bg=C_BG)
        cta_frame.pack(anchor="w")

        btn(cta_frame, "🚀  View Projects",
            lambda: self._show_section("projects"),
            bg=C_PRIMARY, fg="white", padx=18, pady=8).pack(side="left", padx=(0, 10))
        btn(cta_frame, "👤  About Me",
            lambda: self._show_section("about"),
            bg=C_BG_CARD, fg=C_TEXT, padx=18, pady=8).pack(side="left", padx=(0, 10))
        btn(cta_frame, "✉️   Contact",
            lambda: self._show_section("contact"),
            bg=C_BG_CARD, fg=C_TEXT, padx=18, pady=8).pack(side="left")

        separator(frame).pack(fill="x", pady=24)

        # Quick achievement numbers
        ach_frame = tk.Frame(frame, bg=C_BG)
        ach_frame.pack(anchor="w")
        for val, lbl_txt in DATA["achievements"]:
            box = card_frame(ach_frame, padx=20, pady=14)
            box.pack(side="left", padx=(0, 14))
            label(box, val, fg=C_SECONDARY, bg=C_BG_CARD,
                  font=("Helvetica", 20, "bold")).pack()
            label(box, lbl_txt, fg=C_MUTED, bg=C_BG_CARD,
                  font=("Helvetica", 8)).pack()

    # ── Section: ABOUT ────────────────────────────────────────────────────────

    def _section_about(self, parent: tk.Frame):
        inner = self._scrollable(parent)
        inner.configure(padx=40, pady=32)

        label(inner, "About Me", fg=C_TEXT, bg=C_BG,
              font=("Helvetica", 22, "bold")).pack(anchor="w")
        separator(inner).pack(fill="x", pady=12)

        text = tk.Text(inner, bg=C_BG, fg=C_MUTED, font=("Helvetica", 10),
                       relief="flat", wrap="word", height=6, state="normal",
                       highlightthickness=0, bd=0)
        text.insert("1.0", DATA["about"])
        text.configure(state="disabled")
        text.pack(fill="x", pady=(0, 20))

        # Info grid
        grid = tk.Frame(inner, bg=C_BG)
        grid.pack(anchor="w", pady=8)
        info = [
            ("Name", DATA["name"]),
            ("Location", DATA["location"]),
            ("Role", "Full Stack Developer · AI/ML"),
            ("Email", DATA["email"]),
        ]
        for i, (k, v) in enumerate(info):
            row = i // 2
            col = (i % 2) * 2
            label(grid, f"{k}:", fg=C_SECONDARY, bg=C_BG,
                  font=("Helvetica", 9, "bold")).grid(row=row, column=col, sticky="w",
                                                       padx=(0, 8), pady=4)
            label(grid, v, fg=C_TEXT, bg=C_BG,
                  font=("Helvetica", 9)).grid(row=row, column=col + 1, sticky="w",
                                               padx=(0, 40), pady=4)

        separator(inner).pack(fill="x", pady=16)

        btn(inner, "Open Web Portfolio", lambda: open_url("http://localhost:8080"),
            bg=C_PRIMARY, fg="white", padx=16, pady=8).pack(anchor="w")

    # ── Section: SKILLS ───────────────────────────────────────────────────────

    def _section_skills(self, parent: tk.Frame):
        inner = self._scrollable(parent)
        inner.configure(padx=40, pady=32)

        label(inner, "Skills & Technologies", fg=C_TEXT, bg=C_BG,
              font=("Helvetica", 22, "bold")).pack(anchor="w")
        separator(inner).pack(fill="x", pady=12)

        bars = []
        for skill, pct in DATA["skills"]:
            row_frame = card_frame(inner, padx=16, pady=10)
            row_frame.pack(fill="x", pady=4)

            header = tk.Frame(row_frame, bg=C_BG_CARD)
            header.pack(fill="x")
            label(header, skill, fg=C_TEXT, bg=C_BG_CARD,
                  font=("Helvetica", 10, "bold")).pack(side="left")
            label(header, f"{pct}%", fg=C_SECONDARY, bg=C_BG_CARD,
                  font=("Courier", 9)).pack(side="right")

            bar = AnimatedBar(row_frame, pct, width=500, height=7)
            bar.pack(fill="x", expand=True, pady=(6, 0))
            bars.append(bar)

        # Start animations after a short delay
        def start_all():
            time.sleep(0.3)
            for b in bars:
                b.animate()
                time.sleep(0.08)
        threading.Thread(target=start_all, daemon=True).start()

    # ── Section: PROJECTS ─────────────────────────────────────────────────────

    def _section_projects(self, parent: tk.Frame):
        inner = self._scrollable(parent)
        inner.configure(padx=40, pady=32)

        label(inner, "Featured Projects", fg=C_TEXT, bg=C_BG,
              font=("Helvetica", 22, "bold")).pack(anchor="w")
        separator(inner).pack(fill="x", pady=12)

        for proj in DATA["projects"]:
            card = card_frame(inner, padx=20, pady=16)
            card.pack(fill="x", pady=(0, 16))

            label(card, proj["name"], fg=C_SECONDARY, bg=C_BG_CARD,
                  font=("Helvetica", 14, "bold")).pack(anchor="w")
            label(card, proj["subtitle"], fg=C_MUTED, bg=C_BG_CARD,
                  font=("Helvetica", 9, "italic")).pack(anchor="w", pady=(2, 6))

            label(card, f"Stack: {proj['tech']}", fg=C_ACCENT, bg=C_BG_CARD,
                  font=("Helvetica", 8, "bold")).pack(anchor="w")

            separator(card).pack(fill="x", pady=8)

            text = tk.Text(card, bg=C_BG_CARD, fg=C_MUTED, font=("Helvetica", 9),
                           relief="flat", wrap="word", height=6, state="normal",
                           highlightthickness=0, bd=0)
            text.insert("1.0", proj["description"])
            text.configure(state="disabled")
            text.pack(fill="x")

            actions = tk.Frame(card, bg=C_BG_CARD)
            actions.pack(anchor="w", pady=(10, 0))
            btn(actions, "View on GitHub", lambda url=proj["url"]: open_url(url),
                bg=C_PRIMARY, fg="white", padx=14, pady=6).pack(side="left", padx=(0, 8))

    # ── Section: EXPERIENCE ───────────────────────────────────────────────────

    def _section_experience(self, parent: tk.Frame):
        inner = self._scrollable(parent)
        inner.configure(padx=40, pady=32)

        label(inner, "Experience & Timeline", fg=C_TEXT, bg=C_BG,
              font=("Helvetica", 22, "bold")).pack(anchor="w")
        separator(inner).pack(fill="x", pady=12)

        for date, title_txt, org, desc in DATA["timeline"]:
            row = tk.Frame(inner, bg=C_BG)
            row.pack(fill="x", pady=(0, 12))

            # Dot + line
            marker_col = tk.Frame(row, bg=C_BG, width=24)
            marker_col.pack(side="left", fill="y", padx=(0, 12))
            marker_col.pack_propagate(False)
            dot = tk.Frame(marker_col, bg=C_SECONDARY, width=10, height=10)
            dot.place(x=7, y=6)

            line = tk.Frame(marker_col, bg=C_BORDER, width=2)
            line.place(x=11, y=16, height=120)

            # Content
            content = card_frame(row, padx=16, pady=12)
            content.pack(side="left", fill="x", expand=True)

            label(content, date, fg=C_ACCENT, bg=C_BG_CARD,
                  font=("Courier", 8, "bold")).pack(anchor="w")
            label(content, title_txt, fg=C_TEXT, bg=C_BG_CARD,
                  font=("Helvetica", 11, "bold")).pack(anchor="w", pady=(2, 0))
            label(content, org, fg=C_SECONDARY, bg=C_BG_CARD,
                  font=("Helvetica", 9, "italic")).pack(anchor="w", pady=(0, 6))

            text = tk.Text(content, bg=C_BG_CARD, fg=C_MUTED, font=("Helvetica", 9),
                           relief="flat", wrap="word", height=3, state="normal",
                           highlightthickness=0, bd=0)
            text.insert("1.0", desc)
            text.configure(state="disabled")
            text.pack(fill="x")

    # ── Section: ACHIEVEMENTS ─────────────────────────────────────────────────

    def _section_achievements(self, parent: tk.Frame):
        frame = tk.Frame(parent, bg=C_BG)
        frame.pack(fill="both", expand=True, padx=40, pady=32)

        label(frame, "Achievements", fg=C_TEXT, bg=C_BG,
              font=("Helvetica", 22, "bold")).pack(anchor="w")
        separator(frame).pack(fill="x", pady=12)

        grid = tk.Frame(frame, bg=C_BG)
        grid.pack(anchor="w", pady=20)

        for i, (val, lbl_txt) in enumerate(DATA["achievements"]):
            col = i % 2
            row = i // 2
            box = card_frame(grid, padx=30, pady=24)
            box.grid(row=row, column=col, padx=10, pady=10, sticky="ew")

            label(box, val, fg=C_SECONDARY, bg=C_BG_CARD,
                  font=("Helvetica", 28, "bold")).pack()
            label(box, lbl_txt, fg=C_MUTED, bg=C_BG_CARD,
                  font=("Helvetica", 9)).pack(pady=(4, 0))

    # ── Section: CONTACT ──────────────────────────────────────────────────────

    def _section_contact(self, parent: tk.Frame):
        frame = tk.Frame(parent, bg=C_BG)
        frame.pack(fill="both", expand=True, padx=40, pady=32)

        label(frame, "Let's Build Something Great", fg=C_TEXT, bg=C_BG,
              font=("Helvetica", 20, "bold")).pack(anchor="w")
        label(frame, "Have a project in mind? My inbox is open.", fg=C_MUTED, bg=C_BG,
              font=("Helvetica", 10)).pack(anchor="w", pady=(4, 20))
        separator(frame).pack(fill="x", pady=8)

        # Contact buttons
        contact_methods = [
            ("✉️  Send Email", open_email, C_PRIMARY),
            ("💼  GitHub", lambda: open_url(DATA["github"]), C_BG_CARD),
            ("🔗  LinkedIn", lambda: open_url(DATA["linkedin"]), C_BG_CARD),
        ]
        cta_row = tk.Frame(frame, bg=C_BG)
        cta_row.pack(anchor="w", pady=10)
        for txt, cmd, bg_c in contact_methods:
            btn(cta_row, txt, cmd, bg=bg_c, fg=C_TEXT if bg_c != C_PRIMARY else "white",
                padx=16, pady=8).pack(side="left", padx=(0, 10))

        separator(frame).pack(fill="x", pady=20)

        # Info rows
        info_items = [
            ("Email", DATA["email"]),
            ("Phone", DATA["phone"]),
            ("GitHub", DATA["github"]),
            ("LinkedIn", DATA["linkedin"]),
        ]
        for lbl_txt, val in info_items:
            row = card_frame(frame, padx=16, pady=12)
            row.pack(fill="x", pady=4)
            label(row, lbl_txt, fg=C_MUTED, bg=C_BG_CARD,
                  font=("Helvetica", 8, "bold")).pack(side="left")
            value_label = label(row, val, fg=C_SECONDARY, bg=C_BG_CARD,
                                font=("Helvetica", 9, "underline"))
            value_label.pack(side="left", padx=12)
            value_label.bind("<Button-1>",
                             lambda e, v=val: (open_url(v) if v.startswith("http") else
                                               open_email()))
            value_label.configure(cursor="hand2")

            # Copy button
            btn(row, "Copy", lambda v=val: copy_to_clipboard(self, v),
                bg=C_BG_CARD, fg=C_MUTED, padx=8, pady=3,
                font=("Helvetica", 8)).pack(side="right")


# ─── Entry point ─────────────────────────────────────────────────────────────

def main():
    app = PortfolioApp()
    app.mainloop()


if __name__ == "__main__":
    main()
