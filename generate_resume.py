"""
Generate Rajvardhan Singh's 1-page professional resume PDF.
Faithfully matches the approved B.Tech CSE (AI/ML & Full Stack) resume
with the corrected LinkedIn URL (linkedin.com/in/rajvardhan-singh-) and
clickable hyperlinks.

Run: python generate_resume.py
Output: assets/resume/Rajvardhan_Singh_Resume.pdf
"""

import os
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

# ─── Palette (clean executive navy / slate) ──────────────────────────────────
C_NAVY = colors.HexColor('#132238')
C_ACCENT = colors.HexColor('#1E3A5F')
C_TEXT = colors.HexColor('#1F2937')
C_MUTED = colors.HexColor('#4B5563')
C_RULE = colors.HexColor('#94A3B8')
C_LINK = colors.HexColor('#1E40AF')


def section_header(title: str, width: float):
    style = ParagraphStyle(
        f'Sec_{title}',
        fontName='Helvetica-Bold',
        fontSize=9.2,
        textColor=C_NAVY,
        spaceBefore=10,
        spaceAfter=2,
        leading=12,
    )
    return [
        Paragraph(title.upper(), style),
        HRFlowable(width=width, thickness=1.0, color=C_ACCENT, spaceBefore=0, spaceAfter=5),
    ]


def split_row(left_html: str, right_html: str, left_style, right_style, width: float, space_after: float = 0):
    t = Table(
        [[Paragraph(left_html, left_style), Paragraph(right_html, right_style)]],
        colWidths=[width * 0.72, width * 0.28],
    )
    t.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), space_after),
    ]))
    return t


def build_resume(output_path: str):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=13 * mm,
        rightMargin=13 * mm,
        topMargin=13 * mm,
        bottomMargin=12 * mm,
        title='Rajvardhan Singh — Resume',
        author='Rajvardhan Singh',
        subject='B.Tech CSE Undergraduate | Python, Full Stack & Applied AI/ML',
    )

    W = A4[0] - 26 * mm

    # Styles
    name_style = ParagraphStyle(
        'Name',
        fontName='Times-Bold',
        fontSize=21,
        textColor=C_NAVY,
        alignment=TA_CENTER,
        leading=23,
        spaceAfter=2,
    )
    subtitle_style = ParagraphStyle(
        'Subtitle',
        fontName='Helvetica-Bold',
        fontSize=8.8,
        textColor=C_TEXT,
        alignment=TA_CENTER,
        leading=11.5,
        spaceAfter=2.5,
    )
    contact_style = ParagraphStyle(
        'Contact',
        fontName='Helvetica',
        fontSize=8.0,
        textColor=C_MUTED,
        alignment=TA_CENTER,
        leading=11,
        spaceAfter=1,
    )
    body_style = ParagraphStyle(
        'Body',
        fontName='Helvetica',
        fontSize=8.6,
        textColor=C_TEXT,
        leading=12.6,
        spaceAfter=3,
    )
    skill_style = ParagraphStyle(
        'Skill',
        fontName='Helvetica',
        fontSize=8.5,
        textColor=C_TEXT,
        leading=12.4,
        spaceAfter=2.5,
    )
    item_title = ParagraphStyle(
        'ItemTitle',
        fontName='Helvetica-Bold',
        fontSize=9.1,
        textColor=C_NAVY,
        leading=12,
    )
    item_date = ParagraphStyle(
        'ItemDate',
        fontName='Helvetica-Bold',
        fontSize=8.5,
        textColor=C_TEXT,
        alignment=TA_RIGHT,
        leading=12,
    )
    item_sub = ParagraphStyle(
        'ItemSub',
        fontName='Helvetica-Oblique',
        fontSize=8.3,
        textColor=C_MUTED,
        leading=11.5,
    )
    item_sub_r = ParagraphStyle(
        'ItemSubR',
        fontName='Helvetica-Oblique',
        fontSize=8.3,
        textColor=C_MUTED,
        alignment=TA_RIGHT,
        leading=11.5,
    )
    bullet_style = ParagraphStyle(
        'Bullet',
        fontName='Helvetica',
        fontSize=8.45,
        textColor=C_TEXT,
        leading=12.2,
        leftIndent=11,
        bulletIndent=2,
        spaceAfter=2.8,
    )

    story = []

    # ── Header ───────────────────────────────────────────────────────────────
    story.append(Paragraph('RAJVARDHAN SINGH', name_style))
    story.append(Paragraph('B.Tech CSE Undergraduate  |  Python, Full Stack &amp; Applied AI/ML', subtitle_style))
    story.append(Paragraph(
        'Jalandhar, Punjab, India  |  +91 90682 81460  |  '
        f'<a href="mailto:rajvardhanrajput965@gmail.com" color="{C_LINK.hexval()}">rajvardhanrajput965@gmail.com</a>',
        contact_style,
    ))
    story.append(Paragraph(
        f'<a href="https://github.com/rajvardhan0105" color="{C_LINK.hexval()}">github.com/rajvardhan0105</a>'
        '  |  '
        f'<a href="https://www.linkedin.com/in/rajvardhan-singh-" color="{C_LINK.hexval()}">linkedin.com/in/rajvardhan-singh-</a>'
        '  |  '
        f'<a href="https://rajvardhan0105.github.io/My-Portfolio/" color="{C_LINK.hexval()}">rajvardhan0105.github.io/My-Portfolio</a>',
        contact_style,
    ))
    story.append(Spacer(1, 2))

    # ── Summary ──────────────────────────────────────────────────────────────
    story.extend(section_header('Summary', W))
    story.append(Paragraph(
        'B.Tech Computer Science and Engineering student (2024–2028) focused on Python backend development, '
        'full-stack web apps, and applied machine learning. Built data analytics dashboards, React/Firebase platforms, '
        'and computer vision tools through academic work and summer training at NIELIT Ropar.',
        body_style,
    ))

    # ── Education ────────────────────────────────────────────────────────────
    story.extend(section_header('Education', W))
    story.append(split_row(
        'I.K. Gujral Punjab Technical University (IKGPTU)',
        '2024 – 2028 (Expected)',
        item_title, item_date, W, space_after=0.5,
    ))
    story.append(split_row(
        'Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering',
        'Punjab, India',
        item_sub, item_sub_r, W, space_after=1.5,
    ))
    story.append(Paragraph(
        '<b>Coursework:</b> Data Structures &amp; Algorithms, Database Management Systems (DBMS), '
        'Software Engineering, AI &amp; Machine Learning',
        body_style,
    ))

    # ── Technical Skills ─────────────────────────────────────────────────────
    story.extend(section_header('Technical Skills', W))
    skills = [
        ('Languages', 'Python, TypeScript, JavaScript, SQL, HTML5, CSS3'),
        ('Web &amp; UI', 'React, Flask, Streamlit, Gradio, Tailwind CSS, Leaflet, Recharts'),
        ('Data &amp; AI/ML', 'NumPy, Pandas, Scikit-learn, OpenAI / Gemini API, OpenCV, Florence-2, RapidOCR'),
        ('Databases &amp; Cloud', 'MySQL, SQLite, Firebase (Auth, Firestore, Storage, Cloud Functions), REST APIs'),
        ('Testing &amp; Deployment', 'Pytest, Vitest, Git, GitHub, Render, Vercel'),
    ]
    for label, values in skills:
        story.append(Paragraph(f'<b>{label}:</b> {values}', skill_style))

    # ── Internship Experience ────────────────────────────────────────────────
    story.extend(section_header('Internship Experience', W))
    story.append(split_row(
        'AI &amp; ML Python Intern',
        'June 2026',
        item_title, item_date, W, space_after=0.5,
    ))
    story.append(split_row(
        'National Institute of Electronics &amp; Information Technology (NIELIT), Ropar, Punjab (Summer Training)',
        'Project: VisionAI',
        item_sub, item_sub_r, W, space_after=2,
    ))
    intern_bullets = [
        'Developed VisionAI, a Python and Gradio assistive vision system integrating Florence-2 and RapidOCR (PP-OCRv4 ONNX) '
        'for scene captioning, obstacle detection, and skewed text OCR across images and live camera feeds.',
        'Implemented an OpenCV preprocessing pipeline for blur and brightness assessment, adaptive gamma correction, and '
        'contrast enhancement, paired with frame-drift filtering to suppress redundant inference on static scenes.',
        'Integrated dual-mode voice synthesis (Microsoft Edge-TTS with offline Windows SAPI5 fallback), keyboard accessibility '
        'shortcuts, and visual HUD overlays mapping Left, Center, and Right walking corridors.',
        'Built an automated unit and integration test suite in pytest validating image quality enhancement, OCR reading-order '
        'sorting, spatial corridor logic, and session state management.',
    ]
    for b in intern_bullets:
        story.append(Paragraph(b, bullet_style, bulletText='•'))

    # ── Projects ─────────────────────────────────────────────────────────────
    story.extend(section_header('Projects', W))

    projects = [
        (
            'AgriInsight Analytics  |  Academic &amp; Personal Project',
            'November 2026',
            'Python, Streamlit, MySQL / SQLite, Pandas, NumPy, Scikit-learn, Plotly, Pytest',
            [
                'Built a 10-page Streamlit analytics platform consolidating crop production, weather, soil health, and mandi '
                'market prices inside a normalized SQLite and MySQL database schema.',
                'Implemented CSV and Excel ingestion with schema validation, unit standardization, and explicit NULL preservation '
                'so missing values are never silently converted to zeroes.',
                'Added Argon2 password hashing with Admin, Analyst, and Viewer roles, chronological yield and price forecasting '
                'comparisons against baseline models, and downloadable PDF (ReportLab) and Excel (OpenPyXL) reports.',
                'Wrote an automated pytest suite covering file validation, unit cleaning, KPI calculations, RBAC rules, and report exports.',
            ],
        ),
        (
            'CityCare  |  Smart City Issue Reporting &amp; Management System',
            'Personal Project',
            'React 18, TypeScript, Vite, Tailwind CSS, Leaflet, Recharts, Firebase, Vitest',
            [
                'Built a full-stack civic issue reporting platform using React, TypeScript, Tailwind CSS, and Firebase '
                '(Auth, Firestore, Storage, and Cloud Functions) with separate Citizen and Municipal Admin portals.',
                'Implemented geo-tagged complaint submission with interactive Leaflet maps, multi-image uploads, live status '
                'history timelines, SLA countdown tracking, and CSV/chart views via TanStack Table and Recharts.',
                'Added role-based routing (citizen vs admin), Zod form validation, Firestore security rules, an offline demo '
                'workspace store, and automated unit/component tests using Vitest.',
            ],
        ),
    ]

    for idx, (title, date, tech, bullets) in enumerate(projects):
        if idx > 0:
            story.append(Spacer(1, 3.5))
        story.append(split_row(title, date, item_title, item_date, W, space_after=0.5))
        story.append(Paragraph(f'<i>{tech}</i>', ParagraphStyle(
            'ProjTech', fontName='Helvetica-Oblique', fontSize=7.8, textColor=C_MUTED, leading=10.5, spaceAfter=2,
        )))
        for b in bullets:
            story.append(Paragraph(b, bullet_style, bulletText='•'))

    doc.build(story)
    print(f'OK: Resume written to {output_path}')


if __name__ == '__main__':
    base_dir = os.path.dirname(os.path.abspath(__file__))
    out_dir = os.path.join(base_dir, 'assets', 'resume')
    os.makedirs(out_dir, exist_ok=True)
    build_resume(os.path.join(out_dir, 'Rajvardhan_Singh_Resume.pdf'))
