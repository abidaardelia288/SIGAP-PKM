import { jsPDF } from 'jspdf';
import { getGuideById } from '../data/scenarios';
import { SessionRecord } from '../types/game';

/**
 * Renders a crisp stylized representation of the player's customized avatar
 * onto an offscreen canvas so it can be embedded inside the PDF certificate.
 */
function renderAvatarToDataUrl(session: SessionRecord): string {
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const { avatar } = session;

  // Soft circular backdrop
  ctx.fillStyle = '#E6EEF8';
  ctx.beginPath();
  ctx.arc(120, 120, 114, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#55C6B0';
  ctx.stroke();

  // Back hair for ponytail/bob/hijab
  ctx.fillStyle = avatar.hairColor;
  if (avatar.hairStyle === 'hijab') {
    ctx.beginPath();
    ctx.arc(120, 104, 58, Math.PI, Math.PI * 2);
    ctx.lineTo(178, 178);
    ctx.quadraticCurveTo(120, 198, 62, 178);
    ctx.closePath();
    ctx.fill();
  } else if (avatar.hairStyle === 'bob') {
    ctx.beginPath();
    ctx.arc(120, 102, 54, Math.PI, Math.PI * 2);
    ctx.lineTo(174, 152);
    ctx.lineTo(66, 152);
    ctx.closePath();
    ctx.fill();
  } else if (avatar.hairStyle === 'long_wavy') {
    ctx.beginPath();
    ctx.arc(120, 100, 56, Math.PI, Math.PI * 2);
    ctx.lineTo(178, 174);
    ctx.lineTo(62, 174);
    ctx.closePath();
    ctx.fill();
  } else if (avatar.hairStyle === 'curly_bob') {
    [70, 170].forEach((cx) => {
      [110, 134].forEach((cy) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  } else if (avatar.hairStyle === 'ponytail') {
    ctx.beginPath();
    ctx.arc(166, 98, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shoulders / Shirt
  ctx.fillStyle = avatar.shirtColor;
  ctx.beginPath();
  ctx.moveTo(56, 206);
  ctx.quadraticCurveTo(120, 158, 184, 206);
  ctx.lineTo(184, 228);
  ctx.lineTo(56, 228);
  ctx.closePath();
  ctx.fill();

  // Collar
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(96, 175);
  ctx.lineTo(120, 192);
  ctx.lineTo(144, 175);
  ctx.closePath();
  ctx.fill();

  // Neck
  ctx.fillStyle = avatar.skinTone;
  ctx.fillRect(108, 148, 24, 28);

  // Face
  ctx.fillStyle = avatar.skinTone;
  ctx.beginPath();
  ctx.arc(120, 106, 46, 0, Math.PI * 2);
  ctx.fill();

  // Cheek blush
  ctx.fillStyle = 'rgba(243, 166, 184, 0.5)';
  ctx.beginPath();
  ctx.arc(92, 118, 8, 0, Math.PI * 2);
  ctx.arc(148, 118, 8, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#173D69';
  ctx.beginPath();
  ctx.arc(102, 104, 5, 0, Math.PI * 2);
  ctx.arc(138, 104, 5, 0, Math.PI * 2);
  ctx.fill();

  // Happy smile
  ctx.strokeStyle = '#173D69';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(120, 118, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Front hair
  ctx.fillStyle = avatar.hairColor;
  if (
    avatar.hairStyle === 'short' ||
    avatar.hairStyle === 'parted' ||
    avatar.hairStyle === 'ponytail' ||
    avatar.hairStyle === 'bob' ||
    avatar.hairStyle === 'long_wavy'
  ) {
    ctx.beginPath();
    ctx.arc(120, 92, 47, Math.PI, Math.PI * 2);
    ctx.fill();
  } else if (avatar.hairStyle === 'spiky') {
    ctx.beginPath();
    ctx.moveTo(74, 92);
    ctx.lineTo(88, 52);
    ctx.lineTo(106, 72);
    ctx.lineTo(124, 46);
    ctx.lineTo(140, 72);
    ctx.lineTo(160, 56);
    ctx.lineTo(166, 92);
    ctx.closePath();
    ctx.fill();
  } else if (avatar.hairStyle === 'curly' || avatar.hairStyle === 'curly_bob') {
    [82, 100, 120, 140, 158].forEach((cx, i) => {
      ctx.beginPath();
      ctx.arc(cx, i % 2 === 0 ? 64 : 58, 16, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Accessories
  if (avatar.accessory === 'glasses') {
    ctx.strokeStyle = '#173D69';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(102, 104, 12, 0, Math.PI * 2);
    ctx.moveTo(114, 104);
    ctx.lineTo(126, 104);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(138, 104, 12, 0, Math.PI * 2);
    ctx.stroke();
  } else if (avatar.accessory === 'cap') {
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(120, 72, 46, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(72, 68, 114, 10);
  } else if (avatar.accessory === 'headband') {
    ctx.strokeStyle = '#F3A6B8';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(120, 102, 47, 1.15 * Math.PI, 1.85 * Math.PI);
    ctx.stroke();
  } else if (avatar.accessory === 'pin') {
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(146, 194, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas.toDataURL('image/png');
}

export function downloadDutaSigapCertificate(session: SessionRecord): void {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const width = doc.internal.pageSize.getWidth(); // 297
  const height = doc.internal.pageSize.getHeight(); // 210

  // Soft canvas background
  doc.setFillColor(245, 248, 252);
  doc.rect(0, 0, width, height, 'F');

  // Outer Navy border
  doc.setDrawColor(23, 61, 105);
  doc.setLineWidth(3);
  doc.roundedRect(10, 10, width - 20, height - 20, 6, 6, 'S');

  // Inner Mint border
  doc.setDrawColor(85, 198, 176);
  doc.setLineWidth(1.2);
  doc.roundedRect(14, 14, width - 28, height - 28, 4, 4, 'S');

  // Top decorative banner ribbon
  doc.setFillColor(23, 61, 105);
  doc.roundedRect(width / 2 - 75, 22, 150, 14, 4, 4, 'F');
  doc.setTextColor(255, 209, 102);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('SIGAP · SISTEM INTERAKTIF GAME ANTI-PERUNDUNGAN', width / 2, 31, { align: 'center' });

  // Main Certificate Heading
  doc.setTextColor(23, 61, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text('SERTIFIKAT APRESIASI DUTA SIGAP', width / 2, 52, { align: 'center' });

  doc.setTextColor(85, 198, 176);
  doc.setFontSize(13);
  doc.text('Berani Peduli, Berani Bertindak dengan Aman!', width / 2, 60, { align: 'center' });

  // Avatar portrait
  const avatarDataUrl = renderAvatarToDataUrl(session);
  if (avatarDataUrl) {
    doc.addImage(avatarDataUrl, 'PNG', width / 2 - 21, 66, 42, 42);
  }

  // Recipient text
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text('Diberikan dengan bangga kepada:', width / 2, 118, { align: 'center' });

  const guide = getGuideById(session.guideId);

  doc.setTextColor(23, 61, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text(session.nickname, width / 2, 132, { align: 'center' });

  doc.setTextColor(45, 155, 134);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Didampingi oleh Pemandu SIGAP: ${guide.name}`, width / 2, 140, { align: 'center' });

  // Achievement summary
  doc.setTextColor(23, 61, 105);
  doc.setFontSize(12);
  doc.text(
    'Telah menyelesaikan seluruh misi edukasi SIGAP (Kantin, Ruang Kelas, serta Lorong & Grup Chat)',
    width / 2,
    149,
    { align: 'center' }
  );
  doc.text(
    'dan berlatih memilih langkah aman untuk membantu teman yang menghadapi perundungan.',
    width / 2,
    156,
    { align: 'center' }
  );

  // Inspirational quote box
  doc.setFillColor(255, 248, 225);
  doc.setDrawColor(255, 209, 102);
  doc.setLineWidth(0.8);
  doc.roundedRect(36, 163, width - 72, 16, 3, 3, 'FD');
  doc.setTextColor(23, 61, 105);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(11);
  doc.text(
    '"Anak hebat bukanlah anak yang selalu menang, tetapi anak yang berani peduli dan membantu dengan cara yang aman."',
    width / 2,
    173,
    { align: 'center' }
  );

  // Footer info & non-clinical disclaimer
  const formattedDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Diselesaikan pada ${formattedDate}`, 26, 190);
  doc.text(
    'Catatan: Sertifikat ini merupakan apresiasi penyelesaian permainan edukasi, bukan sertifikasi kompetensi psikologis.',
    width - 26,
    190,
    { align: 'right' }
  );

  const safeName = (session.nickname || session.participantCode).replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Sertifikat_Duta_SIGAP_${safeName}.pdf`);
}
