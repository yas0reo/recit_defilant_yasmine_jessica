// optimiser-images.js
// Convertit les images de src-images/ en WebP, dans assets/images/.
// Les sous-dossiers sont conservés :
// src-images/ch-01/ -> assets/images/ch-01/
// npm run images         : conversion en WebP seulement
// npm run images-reduire : conversion, et largeur réduite à MAX_WIDTH

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SOURCE = "src-images";
const DESTINATION = "assets/images";
const MAX_WIDTH = 2000; // largeur maximale, en pixels : modifiable
const RESIZE = process.argv.includes("--reduire"); // images-reduire
const QUALITY = 80; // qualité WebP, de 0 à 100

const TO_CONVERT = [".jpg", ".jpeg", ".png", ".webp"];
const TO_COPY = [".svg", ".gif"]; // copiés tels quels

// Tous les fichiers d'un dossier, sous-dossiers compris
function listFiles(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(folder, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

async function optimize() {
  // Le dossier des originaux doit être à la racine, à côté d'index.html
  if (!fs.existsSync(SOURCE)) {
    console.error("Dossier " + SOURCE + "/ introuvable.");
    console.error("Il doit être à la racine, à côté d'index.html.");
    if (fs.existsSync(path.join("assets", SOURCE))) {
      console.error("Il est dans assets/ : déplacez-le à la racine.");
    }
    process.exitCode = 1;
    return;
  }

  for (const file of listFiles(SOURCE)) {
    const ext = path.extname(file).toLowerCase();
    const relative = path.relative(SOURCE, file);
    const target = path.join(DESTINATION, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });

    if (TO_COPY.includes(ext)) {
      fs.copyFileSync(file, target);
      console.log("copié     ", relative);
      continue;
    }
    if (!TO_CONVERT.includes(ext)) continue;

    const output = target.replace(/\.\w+$/, ".webp");
    // Une spritesheet garde sa taille : ses calculs en pixels en dépendent
    const isSprite = path.basename(file).toLowerCase().includes("sprite");
    let image = sharp(file);
    if (RESIZE && !isSprite) {
      image = image.resize({ width: MAX_WIDTH, withoutEnlargement: true });
    }
    try {
      await image.webp({ quality: QUALITY }).toFile(output);
    } catch (error) {
      // Ex. une image de plus de 16 383 px : trop grande pour le WebP
      console.error("ERREUR    ", relative, ":", error.message);
      continue;
    }

    const before = fs.statSync(file).size;
    const after = fs.statSync(output).size;
    const ko = (n) => Math.round(n / 1024) + " Ko";
    console.log("optimisé  ", relative, ko(before), "->", ko(after));
  }
}

optimize();
