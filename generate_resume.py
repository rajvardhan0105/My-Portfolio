"""
Generate Rajvardhan Singh's professional resume as a styled PDF.
Run: python3 generate_resume.py
Output: assets/resume/Rajvardhan_Singh_Resume.pdf
"""

from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm, cm
from reportlab.pdfgen import canvas
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle, KeepTogether
)
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
from reportlab.platypus.flowables import Flowable
import os

# ─── Palette ────────────────────────────────────────────────────────────────
C_PRIMARY    = colors.HexColor('#4F46E5')
C_SECONDARY  = colors.HexColor('#4F46E5')
C_ACCENT     = colors.HexColor('#10B981')
C_BG_DARK    = colors.HexColor('#09090B')
C_TEXT       = colors.HexColor('#0F172A')
C_MUTED      = colors.HexColor('#475569')
C_BORDER     = colors.HexColor('#CBD5E1')
C_SECTION_BG = colors.HexColor('#EEF2FF')
C_WHITE      = colors.white


# ─── Custom flowable: a full-width colored section header bar ────────────────
class SectionHeader(Flowable):
    """Renders a pill-shaped section label with a primary color left bar."""
    def __init__(self, text, width, height=18):
        super().__init__()
        self.text = text
        self._w = width
        self._h = height

    def wrap(self, *args):
        return (self._w, self._h + 6)

    def draw(self):
        c = self.canv
        # Left accent stripe
        c.setFillColor(C_PRIMARY)
        c.rect(0, 3, 4, self._h, fill=True, stroke=False)
        # Section label text
        c.setFillColor(C_PRIMARY)
        c.setFont('Helvetica-Bold', 10)
        c.drawString(10, 5, self.text.upper())
        # Hairline rule to the right
        c.setStrokeColor(C_BORDER)
        c.setLineWidth(0.5)
        c.line(10 + c.stringWidth(self.text.upper(), 'Helvetica-Bold', 10) + 8, 10,
               self._w, 10)


class TagRow(Flowable):
    """A horizontal row of pill-shaped tag chips."""
    def __init__(self, tags, width, h=16, gap=6):
        super().__init__()
        self.tags = tags
        self._w = width
        self._h = h
        self._gap = gap

    def wrap(self, *args):
        return (self._w, self._h + self._gap)

    def draw(self):
        c = self.canv
        x = 0
        for tag in self.tags:
            # Measure text
            font = 'Helvetica-Bold'
            fsize = 7.5
            tw = c.stringWidth(tag, font, fsize)
            pw = tw + 12  # horizontal padding
            ph = self._h
            # Draw pill background
            c.setFillColor(C_SECTION_BG)
            c.roundRect(x, 1, pw, ph - 2, 4, fill=True, stroke=False)
            # Border
            c.setStrokeColor(C_PRIMARY)
            c.setLineWidth(0.6)
            c.roundRect(x, 1, pw, ph - 2, 4, fill=False, stroke=True)
            # Text
            c.setFillColor(C_PRIMARY)
            c.setFont(font, fsize)
            c.drawString(x + 6, 5, tag)
            x += pw + 6
            if x > self._w:
                break  # safety: don't overflow


def build_resume(output_path: str):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=10 * mm,
        bottomMargin=10 * mm,
        title='Rajvardhan Singh — Resume',
        author='Rajvardhan Singh',
        subject='Full Stack Developer · Python · AI/ML',
    )

    W = A4[0] - 32 * mm  # usable width

    styles = getSampleStyleSheet()

    # ── Custom paragraph styles ───────────────────────────────────────────────
    name_style = ParagraphStyle(
        'Name',
        fontName='Helvetica-Bold',
        fontSize=24,
        textColor=C_TEXT,
        spaceAfter=2,
        leading=26,
    )
    title_style = ParagraphStyle(
        'Title',
        fontName='Helvetica',
        fontSize=11,
        textColor=C_PRIMARY,
        spaceAfter=4,
        leading=14,
    )
    contact_style = ParagraphStyle(
        'Contact',
        fontName='Helvetica',
        fontSize=8.5,
        textColor=C_MUTED,
        spaceAfter=0,
        leading=12,
    )
    body_style = ParagraphStyle(
        'Body',
        fontName='Helvetica',
        fontSize=9,
        textColor=C_TEXT,
        spaceAfter=3,
        leading=13,
    )
    job_title_style = ParagraphStyle(
        'JobTitle',
        fontName='Helvetica-Bold',
        fontSize=9.5,
        textColor=C_TEXT,
        spaceAfter=1,
        leading=13,
    )
    org_style = ParagraphStyle(
        'Org',
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        textColor=C_MUTED,
        spaceAfter=2,
        leading=12,
    )
    bullet_style = ParagraphStyle(
        'Bullet',
        fontName='Helvetica',
        fontSize=8.8,
        textColor=C_TEXT,
        leading=13,
        leftIndent=10,
        bulletIndent=2,
        spaceAfter=1,
    )

    story = []

    # ════════════════════════════════════════════════════════════════════════
    # HEADER — Name, title, contact row
    # ════════════════════════════════════════════════════════════════════════
    header_data = [
        [
            Paragraph('Rajvardhan Singh', name_style),
            Paragraph('India', ParagraphStyle(
                'Loc', fontName='Helvetica', fontSize=8.5, textColor=C_MUTED, alignment=TA_RIGHT
            )),
        ]
    ]
    header_table = Table(header_data, colWidths=[W * 0.7, W * 0.3])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(header_table)
    story.append(Spacer(1, 2))
    story.append(Paragraph('Full Stack Developer  ·  Python Developer  ·  AI &amp; Machine Learning Enthusiast', title_style))
    story.append(Spacer(1, 3))

    # Contact line
    contact_info = (
        'rajvardhanrajput965@gmail.com  ·  +91 90682 81460  ·  '
        'github.com/rajvardhan0105  ·  linkedin.com/in/rajvardhan-singh-'
    )
    story.append(Paragraph(contact_info, contact_style))
    story.append(Spacer(1, 4))

    # Full-width rule below header
    story.append(HRFlowable(width=W, thickness=1.5, color=C_PRIMARY, spaceAfter=10))

    # ════════════════════════════════════════════════════════════════════════
    # PROFESSIONAL SUMMARY
    # ════════════════════════════════════════════════════════════════════════
    story.append(SectionHeader('Professional Summary', W))
    story.append(Spacer(1, 5))
    story.append(Paragraph(
        'Full stack developer specializing in Python, Flask, and AI/ML-driven applications, '
        'paired with a strong eye for interface design. Experienced across the full product '
        'lifecycle — from data and backend architecture to polished, responsive frontends. '
        'Passionate about building products that are both technically sound and genuinely '
        'delightful to use.',
        body_style
    ))
    story.append(Spacer(1, 6))

    # ════════════════════════════════════════════════════════════════════════
    # SKILLS (split two-column layout)
    # ════════════════════════════════════════════════════════════════════════
    story.append(SectionHeader('Technical Skills', W))
    story.append(Spacer(1, 6))

    skills_col1 = [
        ('Languages', 'Python, JavaScript (ES6+), SQL, HTML5, CSS3'),
        ('Frameworks', 'Flask, Tailwind CSS'),
        ('AI / ML', 'Scikit-Learn, TensorFlow, OpenCV, Pandas, NumPy'),
    ]
    skills_col2 = [
        ('Tools &amp; Platforms', 'Git, GitHub, VS Code, PyInstaller, Render'),
        ('APIs &amp; Data', 'REST APIs, JSON, OCR &amp; PDF Analysis'),
        ('Engineering', 'Responsive UI, Auth &amp; Sessions, File Handling'),
    ]

    skill_label_style = ParagraphStyle(
        'SkillLabel', fontName='Helvetica-Bold', fontSize=8.5, textColor=C_TEXT, leading=12
    )
    skill_val_style = ParagraphStyle(
        'SkillVal', fontName='Helvetica', fontSize=8.5, textColor=C_MUTED, leading=12
    )

    def make_skill_col(items):
        rows = []
        for label, val in items:
            rows.append(Paragraph(f'<b>{label}:</b>', skill_label_style))
            rows.append(Paragraph(val, skill_val_style))
            rows.append(Spacer(1, 3))
        return rows

    skills_table_data = [[make_skill_col(skills_col1), make_skill_col(skills_col2)]]
    skills_table = Table(skills_table_data, colWidths=[W / 2 - 4, W / 2 - 4])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 6))

    # Skill tags (visual row)
    all_tags = [
        'Python', 'AI & ML', 'JavaScript', 'HTML5', 'CSS3',
        'Tailwind CSS', 'Flask', 'REST APIs', 'SQL', 'Git', 'GitHub',
    ]
    story.append(TagRow(all_tags, W))
    story.append(Spacer(1, 8))

    # ════════════════════════════════════════════════════════════════════════
    # PROJECTS (featured)
    # ════════════════════════════════════════════════════════════════════════
    story.append(SectionHeader('Featured Projects', W))
    story.append(Spacer(1, 6))

    projects = [
        {
            'name': 'VeloxAI — AI-Powered Productivity Platform',
            'date': '2024 – Present',
            'tech': 'Python · Flask · HTML/CSS/JS · SQL · AI/ML',
            'bullets': [
                'Developed VeloxAI, an AI-powered productivity platform with secure user authentication and admin controls.',
                'Integrated AI chat assistant, OCR, PDF document analysis engine, and database management features.',
                'Designed a scalable, modular application architecture with a fully responsive user interface.',
                'Implemented secure file handling, session management, and a deployment-ready backend structure.',
            ],
        },
        {
            'name': 'EchoMusic — Spotify-Inspired Streaming Interface',
            'date': '2023 – 2024',
            'tech': 'HTML5 · CSS3 · JavaScript · GitHub Pages',
            'bullets': [
                'Built a modern Spotify-inspired music streaming interface with playlist browsing and dynamic controls.',
                'Designed a responsive UI layout system that adapts cleanly across desktop and mobile viewports.',
                'Implemented an interactive music player with custom progress, volume, and playback controls.',
            ],
        },
        {
            'name': 'Applied ML &amp; Computer Vision Projects',
            'date': '2022 – 2024',
            'tech': 'Python · Scikit-Learn · OpenCV · Pandas · NumPy',
            'bullets': [
                'Built Diamond Price Prediction and Student Performance Prediction regression/analytics pipelines.',
                'Created an interactive Image Annotation Tool using OpenCV for computer vision dataset labeling.',
            ],
        },
    ]

    for proj in projects:
        proj_data = [
            [Paragraph(proj['name'], job_title_style),
             Paragraph(proj['date'], ParagraphStyle(
                 'ProjDate', fontName='Helvetica', fontSize=8.5, textColor=C_MUTED, alignment=TA_RIGHT
             ))],
        ]
        proj_table = Table(proj_data, colWidths=[W * 0.72, W * 0.28])
        proj_table.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 0),
            ('TOPPADDING', (0, 0), (-1, -1), 0),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ]))
        story.append(KeepTogether([
            proj_table,
            Paragraph(f'<i>Tech Stack: {proj["tech"]}</i>', org_style),
            *[Paragraph(f'\u2023  {b}', bullet_style) for b in proj['bullets']],
            Spacer(1, 5),
        ]))

    # ════════════════════════════════════════════════════════════════════════
    # EXPERIENCE
    # ════════════════════════════════════════════════════════════════════════
    story.append(SectionHeader('Experience', W))
    story.append(Spacer(1, 6))

    exp_header = Table(
        [[
            Paragraph('Full Stack &amp; AI/ML Developer', job_title_style),
            Paragraph('2023 – Present', ParagraphStyle(
                'ExpDate', fontName='Helvetica', fontSize=8.5, textColor=C_MUTED, alignment=TA_RIGHT
            ))
        ]],
        colWidths=[W * 0.72, W * 0.28]
    )
    exp_header.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(KeepTogether([
        exp_header,
        Paragraph('Independent Projects · India', org_style),
        Paragraph('\u2023  Built and deployed end-to-end applications — VeloxAI, EchoMusic, and applied ML tools — '
                  'spanning frontend design, Flask backend, database integration, and AI/ML layer.', bullet_style),
        Paragraph('\u2023  Maintained full ownership across the product lifecycle: requirements, architecture, '
                  'implementation, testing, and deployment preparation.', bullet_style),
        Paragraph('\u2023  Applied machine learning techniques to build AI-driven features, including document '
                  'analysis and an AI chat assistant with context management.', bullet_style),
        Spacer(1, 6),
    ]))

    # ════════════════════════════════════════════════════════════════════════
    # EDUCATION
    # ════════════════════════════════════════════════════════════════════════
    story.append(SectionHeader('Education', W))
    story.append(Spacer(1, 6))

    edu_header = Table(
        [[
            Paragraph('Computer Science &amp; Engineering', job_title_style),
            Paragraph('2022 – Present', ParagraphStyle(
                'EduDate', fontName='Helvetica', fontSize=8.5, textColor=C_MUTED, alignment=TA_RIGHT
            ))
        ]],
        colWidths=[W * 0.72, W * 0.28]
    )
    edu_header.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(KeepTogether([
        edu_header,
        Paragraph('Focus: Software Development, Data Structures &amp; Algorithms, AI/ML · India', org_style),
        Paragraph('\u2023  Developed strong foundations in data structures, algorithms, and applied machine learning '
                  'alongside hands-on full stack development experience.', bullet_style),
        Spacer(1, 6),
    ]))

    # ════════════════════════════════════════════════════════════════════════
    # FOOTER strip
    # ════════════════════════════════════════════════════════════════════════
    story.append(HRFlowable(width=W, thickness=0.5, color=C_BORDER, spaceAfter=6))
    story.append(Paragraph(
        'github.com/rajvardhan0105  ·  linkedin.com/in/rajvardhan-singh-  ·  '
        'rajvardhanrajput965@gmail.com  ·  +91 90682 81460',
        ParagraphStyle(
            'Footer', fontName='Helvetica', fontSize=7.5, textColor=C_MUTED,
            alignment=TA_CENTER, leading=11
        )
    ))

    # ────────────────────────────────────────────────────────────────────────
    doc.build(story)
    print(f'OK: Resume written to {output_path}')


if __name__ == '__main__':
    base_dir = os.path.dirname(os.path.abspath(__file__))
    out_dir = os.path.join(base_dir, 'assets', 'resume')
    os.makedirs(out_dir, exist_ok=True)
    build_resume(os.path.join(out_dir, 'Rajvardhan_Singh_Resume.pdf'))
