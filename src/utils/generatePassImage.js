/**
 * HIVE 2K27 • High-Resolution Official CyberPass Canvas Generator
 * Renders a crisp 1200x680 px retina PNG ticket pass for instant download.
 */

function loadImageSafe(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), 1200);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

export async function generateAndDownloadPass({ ticketId, formData }) {
  const width = 1200;
  const height = 680;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) return;

  // 1. Background Gradient (Deep Cyber Obsidian)
  const bgGradient = ctx.createLinearGradient(0, 0, width, height);
  bgGradient.addColorStop(0, '#080C14');
  bgGradient.addColorStop(0.5, '#0F172A');
  bgGradient.addColorStop(1, '#080C14');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);

  // 2. Cyber Grid Pattern
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // 3. Radial Glows
  const glow1 = ctx.createRadialGradient(100, 100, 10, 100, 100, 300);
  glow1.addColorStop(0, 'rgba(0, 240, 255, 0.15)');
  glow1.addColorStop(1, 'transparent');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(width - 150, height - 150, 10, width - 150, height - 150, 350);
  glow2.addColorStop(0, 'rgba(129, 140, 248, 0.15)');
  glow2.addColorStop(1, 'transparent');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // 4. Outer Glowing Cyan Border (Rounded)
  ctx.strokeStyle = '#00F0FF';
  ctx.lineWidth = 4;
  ctx.shadowColor = '#00F0FF';
  ctx.shadowBlur = 20;
  roundRect(ctx, 24, 24, width - 48, height - 48, 24);
  ctx.stroke();
  ctx.shadowBlur = 0; // reset shadow

  // Inner Subtle Border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1;
  roundRect(ctx, 32, 32, width - 64, height - 64, 18);
  ctx.stroke();

  // 5. Header Bar (Top Section)
  // HIVE Circuit Monogram Box
  ctx.fillStyle = '#0F172A';
  roundRect(ctx, 50, 50, 64, 64, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const logoImg = await loadImageSafe('/images/hive-monogram-dark.png');
  if (logoImg) {
    ctx.drawImage(logoImg, 58, 58, 48, 48);
  } else {
    ctx.font = '36px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🐝', 82, 82);
  }

  // Brand Titles
  ctx.textAlign = 'left';
  ctx.font = '900 32px Montserrat, -apple-system, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('HIVE', 130, 72);

  ctx.font = '900 32px Montserrat, -apple-system, sans-serif';
  ctx.fillStyle = '#00F0FF';
  ctx.fillText('2K27', 222, 72);

  ctx.font = '600 12px monospace';
  ctx.fillStyle = '#818CF8';
  ctx.fillText('HEALTH INNOVATION VETERINARY ENGINEERING • PASHUVAANI × GADVASU', 130, 98);

  // Header Right Badge: Official Entry Pass
  ctx.fillStyle = 'rgba(0, 240, 255, 0.12)';
  roundRect(ctx, width - 360, 52, 310, 56, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = '800 13px monospace';
  ctx.fillStyle = '#00F0FF';
  ctx.textAlign = 'center';
  ctx.fillText('OFFICIAL ALL-ACCESS PASS', width - 205, 74);
  ctx.font = '600 11px monospace';
  ctx.fillStyle = '#34D399';
  ctx.fillText('✓ VERIFIED PARTICIPATION SQUAD', width - 205, 94);

  // Horizontal Divider Line
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(50, 134);
  ctx.lineTo(width - 50, 134);
  ctx.stroke();

  // 6. Main Content Area (2-Column Grid)
  // Left Column: Team & Institutional Details
  ctx.textAlign = 'left';

  // Team Name
  ctx.font = '700 11px monospace';
  ctx.fillStyle = '#818CF8';
  ctx.fillText('REGISTERED TEAM SQUAD', 55, 175);

  ctx.font = '900 34px Montserrat, -apple-system, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  const teamNameDisplay = (formData.teamName || 'HIVE INNOVATORS').toUpperCase();
  ctx.fillText(truncateText(ctx, teamNameDisplay, 500), 55, 215);

  // Team Leader
  ctx.font = '700 11px monospace';
  ctx.fillStyle = '#818CF8';
  ctx.fillText('TEAM LEADER / POINT OF CONTACT', 55, 270);

  ctx.font = '800 20px Montserrat, -apple-system, sans-serif';
  ctx.fillStyle = '#00F0FF';
  ctx.fillText(formData.teamLeadName || 'Squad Leader', 55, 298);

  ctx.font = '500 14px monospace';
  ctx.fillStyle = '#CBD5E1';
  const contactLine = `${formData.teamLeadPhone || ''}  •  ${formData.teamLeadEmail || formData.email || ''}`;
  ctx.fillText(contactLine, 55, 322);

  // Institution / College
  ctx.font = '700 11px monospace';
  ctx.fillStyle = '#818CF8';
  ctx.fillText('INSTITUTION / UNIVERSITY', 55, 375);

  ctx.font = '700 18px Montserrat, -apple-system, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  const collegeDisplay = `${formData.collegeName || 'GADVASU'} (${formData.cityState || 'Punjab'})`;
  ctx.fillText(truncateText(ctx, collegeDisplay, 550), 55, 404);

  // Discipline Stream & Team Size Badges
  drawPill(ctx, 55, 435, `TRACK: ${(formData.departmentStream || 'VETERINARY & TECH').toUpperCase()}`, '#818CF8');
  drawPill(ctx, 340, 435, `SQUAD: ${formData.teamSize || '4'} MEMBERS`, '#00F0FF');
  drawPill(ctx, 520, 435, `TYPE: ${(formData.collegeType || 'GOVERNMENT').toUpperCase()}`, '#34D399');

  // Vertical Separator
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(710, 150);
  ctx.lineTo(710, 520);
  ctx.stroke();

  // Right Column: Ticket Box + QR Code
  // Ticket ID Big Box
  ctx.fillStyle = '#080C14';
  roundRect(ctx, 745, 160, 405, 120, 18);
  ctx.fill();
  ctx.strokeStyle = '#00F0FF';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '700 11px monospace';
  ctx.fillStyle = '#818CF8';
  ctx.textAlign = 'center';
  ctx.fillText('OFFICIAL TICKET IDENTIFIER', 947, 192);

  ctx.font = '900 32px monospace';
  ctx.fillStyle = '#00F0FF';
  ctx.fillText(ticketId || 'HIVE-2K27-000000', 947, 235);

  ctx.font = '600 11px monospace';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('KEEP FOR IN-PERSON CHECK-IN AT VENUE', 947, 260);

  // Procedural QR Code Box
  const qrX = 745;
  const qrY = 305;
  const qrSize = 140;

  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, qrX, qrY, qrSize, qrSize, 14);
  ctx.fill();

  // Draw simulated QR modules
  drawSimulatedQRCode(ctx, qrX + 10, qrY + 10, qrSize - 20, ticketId);

  // QR Meta Text
  ctx.textAlign = 'left';
  ctx.font = '700 12px monospace';
  ctx.fillStyle = '#00F0FF';
  ctx.fillText('DIGITAL ENTRY PROTOCOL', qrX + qrSize + 20, qrY + 30);

  ctx.font = '500 11px monospace';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('• Scan at GADVASU Gate 1 Registration Desk', qrX + qrSize + 20, qrY + 54);
  ctx.fillText('• Valid for 48-Hour Hackathon Arena Access', qrX + qrSize + 20, qrY + 74);
  ctx.fillText('• Hardware & Diagnostic Lab clearance granted', qrX + qrSize + 20, qrY + 94);
  ctx.fillText(`• Issued: ${new Date().toLocaleDateString('en-IN')}`, qrX + qrSize + 20, qrY + 114);

  // 7. Footer Bar (Bottom Area)
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(50, 550);
  ctx.lineTo(width - 50, 550);
  ctx.stroke();

  // Barcode pattern across bottom
  drawBarcode(ctx, 55, 575, 400, 30);

  ctx.textAlign = 'right';
  ctx.font = '700 12px monospace';
  ctx.fillStyle = '#00F0FF';
  ctx.fillText('DATES: TBA • 48 HOURS NON-STOP', width - 55, 580);

  ctx.font = '500 11px monospace';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('VENUE: Guru Angad Dev Veterinary & Animal Sciences University, Ludhiana', width - 55, 602);

  // 8. Trigger Automatic File Download
  const dataUrl = canvas.toDataURL('image/png');
  const downloadLink = document.createElement('a');
  downloadLink.href = dataUrl;
  downloadLink.download = `HIVE-2K27-Pass-${ticketId || 'Pass'}.png`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  return true;
}

/** Helper to draw rounded rectangle */
function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/** Helper to draw pill tag */
function drawPill(ctx, x, y, text, color) {
  ctx.font = '700 10px monospace';
  const textWidth = ctx.measureText(text).width;
  const pillWidth = textWidth + 20;
  const pillHeight = 24;

  ctx.fillStyle = 'rgba(8, 12, 20, 0.9)';
  roundRect(ctx, x, y, pillWidth, pillHeight, 8);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, x + pillWidth / 2, y + 16);
  ctx.textAlign = 'left';
}

/** Helper to draw barcode lines */
function drawBarcode(ctx, x, y, width, height) {
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  const pattern = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1, 2, 4, 2, 1, 3, 1, 1, 2, 1, 4, 2, 1, 3, 1, 2];
  let curX = x;
  pattern.forEach((barWidth) => {
    ctx.fillRect(curX, y, barWidth, height);
    curX += barWidth + 3;
  });
}

/** Helper to draw simulated QR code */
function drawSimulatedQRCode(ctx, x, y, size, seedStr) {
  ctx.fillStyle = '#080C14';
  const grid = 21;
  const cellSize = size / grid;

  // Corner markers (Finder patterns)
  drawFinderPattern(ctx, x, y, cellSize);
  drawFinderPattern(ctx, x + (grid - 7) * cellSize, y, cellSize);
  drawFinderPattern(ctx, x, y + (grid - 7) * cellSize, cellSize);

  // Deterministic modules based on ticketId seed
  const seed = (seedStr || 'HIVE2K27').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      // Skip finder corners
      if ((r < 8 && c < 8) || (r < 8 && c >= grid - 8) || (r >= grid - 8 && c < 8)) {
        continue;
      }
      if (((r * 7 + c * 13 + seed) % 3) === 0) {
        ctx.fillRect(x + c * cellSize, y + r * cellSize, cellSize - 0.5, cellSize - 0.5);
      }
    }
  }
}

function drawFinderPattern(ctx, x, y, cellSize) {
  ctx.fillRect(x, y, 7 * cellSize, 7 * cellSize);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x + cellSize, y + cellSize, 5 * cellSize, 5 * cellSize);
  ctx.fillStyle = '#080C14';
  ctx.fillRect(x + 2 * cellSize, y + 2 * cellSize, 3 * cellSize, 3 * cellSize);
}

function truncateText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let truncated = text;
  while (truncated.length > 0 && ctx.measureText(truncated + '...').width > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  return truncated + '...';
}
