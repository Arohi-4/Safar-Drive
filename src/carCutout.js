// Pure Vanilla JS Offscreen Canvas Engine:
// 1. Clean Studio Background Removal (transparent real car cutout, zero rectangular box!)
// 2. 3D-Perspective Elliptical Real Wheel Extraction (for smooth non-wobbling tyre spin!)
// 3. Real Side Door Panel Extraction (for 3D hinge-swing "Gate Khule" animation!)
// 4. Real Circular Steering Wheel Extraction (for scroll-synced "Steering Ghume" rotation!)

export const CAR_GEOMETRY = {
  ertiga: {
    rearWheel: { x: 0.217, y: 0.713, rx: 0.052, ry: 0.104 },
    frontWheel: { x: 0.668, y: 0.728, rx: 0.059, ry: 0.114 },
    exhaust: { x: 0.114, y: 0.682 },
    groundY: 0.838,
    doorBox: { x: 0.422, y: 0.282, w: 0.175, h: 0.442, hingeSide: 'right' },
    poly: [
      [0.114, 0.705], [0.109, 0.610], [0.123, 0.500], [0.121, 0.438],
      [0.168, 0.308], [0.195, 0.252], [0.340, 0.232], [0.495, 0.242],
      [0.620, 0.294], [0.745, 0.434], [0.866, 0.484], [0.894, 0.555],
      [0.901, 0.696], [0.896, 0.742], [0.838, 0.785], [0.766, 0.808],
      [0.730, 0.772], [0.708, 0.826], [0.666, 0.844], [0.624, 0.824],
      [0.602, 0.764], [0.426, 0.750], [0.406, 0.786], [0.352, 0.786],
      [0.332, 0.746], [0.276, 0.752], [0.256, 0.808], [0.215, 0.820],
      [0.178, 0.802], [0.162, 0.734],
    ],
  },
  tavera: {
    rearWheel: { x: 0.295, y: 0.672, rx: 0.038, ry: 0.090 },
    frontWheel: { x: 0.620, y: 0.733, rx: 0.056, ry: 0.118 },
    exhaust: { x: 0.220, y: 0.640 },
    groundY: 0.850,
    doorBox: { x: 0.404, y: 0.278, w: 0.154, h: 0.418, hingeSide: 'right' },
    poly: [
      [0.218, 0.628], [0.214, 0.545], [0.222, 0.428], [0.246, 0.305],
      [0.285, 0.258], [0.455, 0.228], [0.585, 0.266], [0.738, 0.428],
      [0.858, 0.478], [0.876, 0.560], [0.891, 0.626], [0.880, 0.718],
      [0.838, 0.778], [0.788, 0.802], [0.748, 0.768], [0.684, 0.768],
      [0.660, 0.840], [0.618, 0.854], [0.576, 0.826], [0.562, 0.730],
      [0.494, 0.718], [0.468, 0.738], [0.432, 0.720], [0.342, 0.698],
      [0.334, 0.752], [0.296, 0.766], [0.266, 0.744], [0.254, 0.676],
    ],
  },
  traveller: {
    rearWheel: { x: 0.284, y: 0.718, rx: 0.041, ry: 0.082 },
    frontWheel: { x: 0.684, y: 0.742, rx: 0.049, ry: 0.095 },
    exhaust: { x: 0.168, y: 0.682 },
    groundY: 0.836,
    doorBox: { x: 0.548, y: 0.305, w: 0.136, h: 0.428, hingeSide: 'right' },
    poly: [
      [0.165, 0.695], [0.165, 0.495], [0.184, 0.295], [0.214, 0.238],
      [0.242, 0.192], [0.356, 0.192], [0.475, 0.172], [0.595, 0.176],
      [0.692, 0.238], [0.745, 0.305], [0.788, 0.468], [0.856, 0.505],
      [0.869, 0.610], [0.873, 0.706], [0.858, 0.746], [0.812, 0.790],
      [0.766, 0.806], [0.738, 0.775], [0.734, 0.794], [0.708, 0.834],
      [0.664, 0.834], [0.634, 0.795], [0.620, 0.765], [0.550, 0.765],
      [0.440, 0.738], [0.422, 0.776], [0.384, 0.776], [0.366, 0.735],
      [0.328, 0.772], [0.298, 0.802], [0.262, 0.800], [0.246, 0.750],
      [0.230, 0.708],
    ],
  },
  xuv: {
    rearWheel: { x: 0.191, y: 0.698, rx: 0.055, ry: 0.120 },
    frontWheel: { x: 0.608, y: 0.720, rx: 0.063, ry: 0.136 },
    exhaust: { x: 0.104, y: 0.664 },
    groundY: 0.860,
    doorBox: { x: 0.352, y: 0.256, w: 0.174, h: 0.456, hingeSide: 'right' },
    poly: [
      [0.098, 0.666], [0.096, 0.560], [0.100, 0.420], [0.145, 0.285],
      [0.215, 0.232], [0.375, 0.218], [0.575, 0.252], [0.728, 0.412],
      [0.872, 0.448], [0.902, 0.540], [0.908, 0.695], [0.892, 0.740],
      [0.848, 0.796], [0.792, 0.826], [0.742, 0.802], [0.725, 0.760],
      [0.682, 0.785], [0.654, 0.856], [0.598, 0.864], [0.554, 0.822],
      [0.542, 0.752], [0.442, 0.746], [0.415, 0.794], [0.368, 0.796],
      [0.340, 0.742], [0.255, 0.758], [0.228, 0.820], [0.184, 0.824],
      [0.146, 0.782], [0.136, 0.715],
    ],
  },
  jeep: {
    rearWheel: { x: 0.270, y: 0.664, rx: 0.048, ry: 0.116 },
    frontWheel: { x: 0.585, y: 0.710, rx: 0.067, ry: 0.142 },
    exhaust: { x: 0.205, y: 0.622 },
    groundY: 0.852,
    doorBox: { x: 0.344, y: 0.252, w: 0.125, h: 0.402, hingeSide: 'right' },
    poly: [
      [0.205, 0.626], [0.202, 0.558], [0.215, 0.445], [0.226, 0.265],
      [0.255, 0.238], [0.458, 0.226], [0.622, 0.258], [0.650, 0.402],
      [0.795, 0.436], [0.826, 0.520], [0.848, 0.618], [0.844, 0.672],
      [0.822, 0.742], [0.778, 0.794], [0.730, 0.796], [0.704, 0.758],
      [0.664, 0.752], [0.642, 0.838], [0.588, 0.856], [0.538, 0.828],
      [0.518, 0.735], [0.498, 0.708], [0.478, 0.742], [0.434, 0.740],
      [0.418, 0.698], [0.335, 0.688], [0.326, 0.755], [0.292, 0.784],
      [0.252, 0.776], [0.228, 0.730], [0.222, 0.655],
    ],
  },
};

const spriteCache = new Map();

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function buildPolygonPath(ctx, poly, w, h) {
  ctx.beginPath();
  for (let i = 0; i < poly.length; i++) {
    const px = poly[i][0] * w;
    const py = poly[i][1] * h;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// Extract an un-foreshortened circular wheel sprite so rotating it inside
// an elliptical transform produces realistic 3D-perspective tyre rotation!
function extractWheelSprite(img, wheel) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const cx = wheel.x * iw;
  const cy = wheel.y * ih;
  const rx = wheel.rx * iw;
  const ry = wheel.ry * ih;

  // Square canvas sized to 2 * ry (clean resolution for alloy spokes + rubber tread)
  const size = Math.max(96, Math.round(ry * 2));
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Clip to smooth circle with subtle feathered edge
  ctx.save();
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, size * 0.495, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  // Stretch elliptical source (2*rx × 2*ry) into square (size × size) so spokes are circular
  ctx.drawImage(
    img,
    cx - rx,
    cy - ry,
    rx * 2,
    ry * 2,
    0,
    0,
    size,
    size
  );
  ctx.restore();

  // Soft radial edge anti-aliasing mask so rotating wheel blends cleanly into wheel arch
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const maskGrad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.5,
    size * 0.44,
    size * 0.5,
    size * 0.5,
    size * 0.5
  );
  maskGrad.addColorStop(0, 'rgba(0,0,0,1)');
  maskGrad.addColorStop(0.85, 'rgba(0,0,0,0.96)');
  maskGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = maskGrad;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  return canvas;
}

// Extract clean BG-removed car body + dark wheel-well backing + side door cutout
export async function prepareCarSprites(car) {
  if (spriteCache.has(car.id)) {
    return spriteCache.get(car.id);
  }

  const promise = (async () => {
    const img = await loadImage(car.image);
    const geom = CAR_GEOMETRY[car.id] || CAR_GEOMETRY.xuv;

    // Work at crisp 1200px width for fast, sharp rendering across all screens
    const w = 1200;
    const h = Math.round((img.naturalHeight / img.naturalWidth) * w);

    // 1. Clean Transparent Cutout Canvas (studio background completely stripped!)
    const bodyCanvas = document.createElement('canvas');
    bodyCanvas.width = w;
    bodyCanvas.height = h;
    const ctx = bodyCanvas.getContext('2d');

    // Create soft-feathered polygon alpha mask first
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = w;
    maskCanvas.height = h;
    const mctx = maskCanvas.getContext('2d');
    mctx.filter = 'blur(1.6px)';
    mctx.fillStyle = '#000000';
    buildPolygonPath(mctx, geom.poly, w, h);
    mctx.fill();
    mctx.filter = 'none';

    // Draw original car photo and apply polygon mask
    ctx.drawImage(img, 0, 0, w, h);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(maskCanvas, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Fine edge-connected gray studio cleanup strictly in the outer 12px margin
    // (removes tiny studio gray slivers near mirrors/roof rails without touching white bodywork!)
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Sample average studio wall color from top-middle of original image
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 40;
    sampleCanvas.height = 10;
    const sctx = sampleCanvas.getContext('2d');
    sctx.drawImage(img, img.naturalWidth * 0.35, 10, img.naturalWidth * 0.3, 12, 0, 0, 40, 10);
    const sd = sctx.getImageData(0, 0, 40, 10).data;
    let bgR = 0, bgG = 0, bgB = 0;
    const sCount = 400;
    for (let i = 0; i < sd.length; i += 4) {
      bgR += sd[i];
      bgG += sd[i + 1];
      bgB += sd[i + 2];
    }
    bgR /= sCount;
    bgG /= sCount;
    bgB /= sCount;

    // Softly trim any edge pixel matching studio gray within 10px of transparency
    const isTransparent = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (data[i * 4 + 3] < 20) isTransparent[i] = 1;
    }

    const queue = new Int32Array(w * h);
    const depth = new Uint8Array(w * h);
    let head = 0;
    let tail = 0;

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (isTransparent[idx]) continue;
        if (
          isTransparent[idx - 1] ||
          isTransparent[idx + 1] ||
          isTransparent[idx - w] ||
          isTransparent[idx + w]
        ) {
          queue[tail++] = idx;
          depth[idx] = 1;
        }
      }
    }

    const dirs = [-1, 1, -w, w];
    while (head < tail) {
      const idx = queue[head++];
      const d = depth[idx];
      if (d > 14) continue;
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      const dist = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);

      // Only trim neutral gray pixels closely matching the studio wall
      if (sat < 16 && dist < 44) {
        data[p + 3] = 0;
        isTransparent[idx] = 1;
        for (let k = 0; k < 4; k++) {
          const ni = idx + dirs[k];
          if (ni > w && ni < w * (h - 1) && !isTransparent[ni] && depth[ni] === 0) {
            depth[ni] = d + 1;
            queue[tail++] = ni;
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // Export transparent-background full car PNG (with real alloy rims intact) for full-page Stage 01 & 02!
    const bodyDataUrl = bodyCanvas.toDataURL('image/png');

    // Paint subtle dark wheel-well backing on bodyCanvas under the 2 rotating wheels
    // so zero static spokes ever peek behind the spinning wheel sprites during Nitro launch!
    const paintWheelWell = (wh) => {
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      ctx.beginPath();
      ctx.ellipse(wh.x * w, wh.y * h, wh.rx * w * 0.96, wh.ry * h * 0.96, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#0d0f12';
      ctx.fill();
      ctx.restore();
    };
    paintWheelWell(geom.rearWheel);
    paintWheelWell(geom.frontWheel);

    // 2. Extract both 3D-perspective wheel sprites from untouched original photo
    const rearWheelCanvas = extractWheelSprite(img, geom.rearWheel);
    const frontWheelCanvas = extractWheelSprite(img, geom.frontWheel);

    // 3. Extract Real Side Door Panel (cropped cleanly for 3D rotateY "Gate Khule" swing!)
    const db = geom.doorBox;
    const doorCanvas = document.createElement('canvas');
    const dw = Math.round(db.w * w);
    const dh = Math.round(db.h * h);
    doorCanvas.width = dw;
    doorCanvas.height = dh;
    const dctx = doorCanvas.getContext('2d');
    dctx.drawImage(
      img,
      db.x * img.naturalWidth,
      db.y * img.naturalHeight,
      db.w * img.naturalWidth,
      db.h * img.naturalHeight,
      0,
      0,
      dw,
      dh
    );

    // Add realistic inner door bevel highlight along the cut edge
    dctx.strokeStyle = 'rgba(255,255,255,0.22)';
    dctx.lineWidth = 2;
    dctx.strokeRect(1, 1, dw - 2, dh - 2);

    return {
      width: w,
      height: h,
      geom,
      bodyCanvas,
      rearWheelCanvas,
      frontWheelCanvas,
      doorDataUrl: doorCanvas.toDataURL('image/png'),
      bodyDataUrl,
    };
  })();

  spriteCache.set(car.id, promise);
  return promise;
}

// Helper to draw a BG-removed car with BOTH real tyres physically spinning in 3D perspective!
export function drawCarWithSpinningWheels(ctx, sprites, drawX, drawY, drawW, drawH, wheelAngle, wheelBlur = 0) {
  const { bodyCanvas, rearWheelCanvas, frontWheelCanvas, geom } = sprites;

  // 1. Draw transparent-background car body
  ctx.drawImage(bodyCanvas, drawX, drawY, drawW, drawH);

  // 2. Draw both spinning real alloy wheels inside their exact elliptical perspective bounds
  const drawWheel = (wheelCanvas, wh) => {
    const cx = drawX + wh.x * drawW;
    const cy = drawY + wh.y * drawH;
    const rx = wh.rx * drawW;
    const ry = wh.ry * drawH;

    ctx.save();
    ctx.translate(cx, cy);
    // Perspective foreshortening: squash horizontal axis to match camera angle!
    ctx.scale(rx / ry, 1);
    ctx.rotate(wheelAngle);
    ctx.drawImage(wheelCanvas, -ry, -ry, ry * 2, ry * 2);

    // At high launch speeds, blend subtle rotational motion-blur ring on spokes
    if (wheelBlur > 0.08) {
      ctx.rotate(-wheelAngle * 0.35);
      ctx.globalAlpha = Math.min(0.42, wheelBlur * 0.45);
      ctx.drawImage(wheelCanvas, -ry, -ry, ry * 2, ry * 2);
      ctx.rotate(-wheelAngle * 0.35);
      ctx.globalAlpha = Math.min(0.28, wheelBlur * 0.3);
      ctx.drawImage(wheelCanvas, -ry, -ry, ry * 2, ry * 2);
    }
    ctx.restore();
  };

  drawWheel(rearWheelCanvas, geom.rearWheel);
  drawWheel(frontWheelCanvas, geom.frontWheel);
}

const steeringSpriteCache = new Map();

// ==========================================================================
// PER-CAR REAL STEERING WHEEL EXTRACTOR ("Steering Ghume" Stage)
// Extracts ONLY the circular rim + spokes + center airbag hub from EACH car's
// own real cockpit photo, keeping the speedometer/gauges behind 100% untouched!
// ==========================================================================
export function prepareSteeringSprite(carId, cockpitUrl, spec) {
  if (steeringSpriteCache.has(carId)) {
    return steeringSpriteCache.get(carId);
  }

  const promise = (async () => {
    const img = await loadImage(cockpitUrl);
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const cxNorm = spec.cx;
    const cyNorm = spec.cy;
    const outerRNormW = spec.outerR;
    const innerRatio = spec.innerRatio || 0.815;
    const hubRatio = spec.hubRatio || 0.44;
    const spokeLayout = spec.spokes || '3-spoke';

    const cx = cxNorm * iw;
    const cy = cyNorm * ih;
    const outerR = outerRNormW * iw;
    const innerR = outerR * innerRatio;
    const hubR = outerR * hubRatio;

    const size = Math.round(outerR * 2.08);
    const half = size * 0.5;

    const wheelCanvas = document.createElement('canvas');
    wheelCanvas.width = size;
    wheelCanvas.height = size;
    const ctx = wheelCanvas.getContext('2d');

    // Build precise mask for outer rim + center hub + exact spoke layout (3-spoke or 4-spoke)
    const mask = document.createElement('canvas');
    mask.width = size;
    mask.height = size;
    const mctx = mask.getContext('2d');
    mctx.fillStyle = '#ffffff';

    // 1. Outer leather/urethane rim (donut)
    mctx.beginPath();
    mctx.arc(half, half, outerR, 0, Math.PI * 2);
    mctx.arc(half, half, innerR, 0, Math.PI * 2, true);
    mctx.fill('evenodd');

    // 2. Center airbag hub
    mctx.beginPath();
    mctx.arc(half, half, hubR, 0, Math.PI * 2);
    mctx.fill();

    // 3. Left & right horizontal spokes (9 & 3 o'clock)
    mctx.beginPath();
    mctx.moveTo(half - innerR * 1.03, half - outerR * 0.14);
    mctx.lineTo(half - hubR * 0.62, half - outerR * 0.24);
    mctx.lineTo(half - hubR * 0.62, half + outerR * 0.28);
    mctx.lineTo(half - innerR * 1.03, half + outerR * 0.22);
    mctx.closePath();
    mctx.fill();

    mctx.beginPath();
    mctx.moveTo(half + innerR * 1.03, half - outerR * 0.14);
    mctx.lineTo(half + hubR * 0.62, half - outerR * 0.24);
    mctx.lineTo(half + hubR * 0.62, half + outerR * 0.28);
    mctx.lineTo(half + innerR * 1.03, half + outerR * 0.22);
    mctx.closePath();
    mctx.fill();

    // 4. Lower spoke(s)
    if (spokeLayout === '4-spoke') {
      // Tempo Traveller dual lower spokes (7 o'clock & 5 o'clock)
      [1, -1].forEach((side) => {
        mctx.beginPath();
        mctx.moveTo(half + side * hubR * 0.28, half + hubR * 0.68);
        mctx.lineTo(half + side * hubR * 0.72, half + hubR * 0.48);
        mctx.lineTo(half + side * innerR * 0.62, half + innerR * 0.86);
        mctx.lineTo(half + side * innerR * 0.24, half + innerR * 0.98);
        mctx.closePath();
        mctx.fill();
      });
    } else {
      // Standard 3-spoke lower bar (6 o'clock — generous width for flat-bottom / U-spoke styles)
      mctx.beginPath();
      mctx.moveTo(half - outerR * 0.28, half + hubR * 0.62);
      mctx.lineTo(half + outerR * 0.28, half + hubR * 0.62);
      mctx.lineTo(half + outerR * 0.22, half + innerR * 1.03);
      mctx.lineTo(half - outerR * 0.22, half + innerR * 1.03);
      mctx.closePath();
      mctx.fill();
    }

    ctx.drawImage(
      img,
      cx - half,
      cy - half,
      size,
      size,
      0,
      0,
      size,
      size
    );
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    return {
      img,
      wheelCanvas,
      cxNorm,
      cyNorm,
      sizeNormW: size / iw,
      outerRNormW,
      innerRatio,
      hubRatio,
      spokeLayout,
    };
  })();

  steeringSpriteCache.set(carId, promise);
  return promise;
}
