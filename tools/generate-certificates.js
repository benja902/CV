const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

const pdfDir = path.join(ROOT, "certificados", "pdfs");
const thumbDir = path.join(ROOT, "certificados", "thumbs");
const dataDir = path.join(ROOT, "data");

[pdfDir, thumbDir, dataDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const categories = [
  "Tecnologia",
  "Diseno UX",
  "Desarrollo Web",
  "Ciencia de datos",
  "Nube",
];

const issuers = [
  "CodeLab Academy",
  "DataNova Institute",
  "CloudForge School",
  "PixelMind Studio",
  "BusinessCore Academy",
  "DevPath Institute",
  "NovaTech Learning",
  "SkillBridge Academy",
];

const courses = [
  "JavaScript Fundamentals",
  "HTML and CSS Professional Layouts",
  "Responsive Web Design",
  "Frontend Developer Essentials",
  "Node.js Backend Basics",
  "REST API Development",
  "Database Foundations",
  "MySQL for Developers",
  "Git and GitHub Workflow",
  "Cloud Computing Introduction",
  "Data Analysis with Python",
  "Business Analytics Fundamentals",
  "UI Design Essentials",
  "Creative Portfolio Design",
  "Cybersecurity Awareness",
  "Software Testing Basics",
  "Agile Project Management",
  "React Components Fundamentals",
  "Web Performance Optimization",
  "Digital Product Strategy",
];

function pad(num) {
  return String(num).padStart(3, "0");
}

function buildCertData(i) {
  const issuer = issuers[(i - 1) % issuers.length];
  const course = courses[(i - 1) % courses.length];
  const category = categories[(i - 1) % categories.length];
  const year = 2022 + (i % 5);
  const code = `${issuer
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()}-${year}-${pad(i)}`;

  return {
    id: i,
    issuer,
    name: course,
    date: `${year} · ID: ${code}`,
    category,
    student: "BENJAMIN ISRAEL DURAN NIETO",
    code,
    thumb: `certificados/thumbs/cert-${pad(i)}.png`,
    pdf: `certificados/pdfs/cert-${pad(i)}.pdf`,
  };
}

function certificateHTML(cert) {
  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      width: 1123px;
      height: 794px;
      font-family: Arial, Helvetica, sans-serif;
      background: #111827;
    }

    .certificate {
      width: 1123px;
      height: 794px;
      padding: 58px;
      background:
        radial-gradient(circle at top left, rgba(56,189,248,.18), transparent 32%),
        radial-gradient(circle at bottom right, rgba(168,85,247,.16), transparent 30%),
        linear-gradient(135deg, #f8fafc 0%, #ffffff 48%, #eef2ff 100%);
      position: relative;
      overflow: hidden;
      border: 18px solid #0f172a;
    }

    .inner-border {
      width: 100%;
      height: 100%;
      border: 3px solid #1e293b;
      padding: 52px;
      position: relative;
      background: rgba(255,255,255,.62);
    }

    .content {
      position: relative;
      z-index: 2;
      text-align: center;
    }

    .issuer {
      font-size: 26px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 40px;
    }

    .certifies {
      font-size: 22px;
      color: #475569;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-bottom: 20px;
    }

    .student {
      font-size: 46px;
      font-weight: 800;
      color: #1e40af;
      margin: 15px 0 10px 0;
    }

    .line {
      width: 680px;
      height: 3px;
      background: linear-gradient(to right, transparent, #334155, transparent);
      margin: 25px auto;
    }

    .course-text {
      font-size: 21px;
      color: #334155;
      line-height: 1.5;
      margin-bottom: 12px;
    }

    .course-name {
      font-size: 32px;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.3;
    }

    .footer {
      position: absolute;
      left: 52px;
      right: 52px;
      bottom: 42px;
      display: flex;
      justify-content: space-between;
      align-items: end;
      color: #334155;
      font-size: 16px;
    }

    .signature {
      text-align: center;
    }

    .sig-line {
      width: 230px;
      height: 2px;
      background: #334155;
      margin-bottom: 8px;
    }

    .badge {
      width: 118px;
      height: 118px;
      border-radius: 50%;
      border: 8px solid #2563eb;
      display: grid;
      place-items: center;
      font-weight: 900;
      color: #2563eb;
      font-size: 32px;
      margin: auto;
    }
  </style>
</head>
<body>
  <section class="certificate">
    <div class="inner-border">
      <div class="content">
        <div class="issuer">${cert.issuer}</div>
        
        <div class="certifies">CERTIFICA QUE</div>
        
        <div class="student">${cert.student}</div>
        
        <div class="course-text">
          ha completado satisfactoriamente el programa académico
        </div>
        
        <div class="course-name">${cert.name}</div>

        <div class="line"></div>
      </div>

      <div class="footer">
        <div>
          <strong>Categoría:</strong> ${cert.category}<br>
          <strong>Fecha:</strong> ${cert.date}<br>
          <strong>Código de verificación:</strong> ${cert.code}
        </div>

        <div>
          <div class="badge">✓</div>
        </div>

        <div class="signature">
          <div class="sig-line"></div>
          Dirección Académica
        </div>
      </div>
    </div>
  </section>
</body>
</html>
`;
}
async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1123, height: 794 },
    deviceScaleFactor: 1,
  });

  const certificates = [];

  for (let i = 1; i <= 50; i++) {
    const cert = buildCertData(i);
    const html = certificateHTML(cert);

    await page.setContent(html, { waitUntil: "load" });

    const pdfPath = path.join(pdfDir, `cert-${pad(i)}.pdf`);
    const thumbPath = path.join(thumbDir, `cert-${pad(i)}.png`);

    await page.pdf({ path: pdfPath, width: "1123px", height: "794px", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    await page.screenshot({ path: thumbPath, type: "png", fullPage: false });

    certificates.push({
      id: cert.id,
      issuer: cert.issuer,
      name: cert.name,
      date: cert.date,
      category: cert.category,
      thumb: cert.thumb,
      pdf: cert.pdf,
    });

    console.log(`✅ Generado: cert-${pad(i)}`);
  }

  await browser.close();

  fs.writeFileSync(
    path.join(dataDir, "certificates.json"),
    JSON.stringify(certificates, null, 2),
    "utf8"
  );

  console.log("\n🎉 ¡Listo! 50 certificados generados en versión limpia.");
}

main().catch(console.error);