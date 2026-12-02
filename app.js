// Photos dédiées par marque (photos automobiles réalistes)
const PHOTOS_PAR_MARQUE = {
    "Volkswagen": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
    "Renault": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=85",
    "Peugeot": "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=85",
    "Citroën": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=85",
    "Mercedes": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85",
    "BMW": "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85",
    "Kia": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
    "Hyundai": "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=85",
    "Toyota": "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=900&q=85",
    "Dacia": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=85",
    "Seat": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    "Audi": "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85"
};

const PHOTO_DEFAUT = PHOTOS_PAR_MARQUE["Volkswagen"];
const PHOTO_EXPERT_DEFAUT = "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=85";

const voituresBase = [
    // VOLKSWAGEN
    { id: 1, marque: "Volkswagen", nom: "Golf 7", query: "Volkswagen Golf Mk7 front", prix: 48500, annee: 2018, km: 92000, ville: "Tunis", carburant: "Essence", boite: "Automatique", tel: "22145890", image: PHOTOS_PAR_MARQUE["Volkswagen"] },
    { id: 2, marque: "Volkswagen", nom: "Golf 8", query: "Volkswagen Golf Mk8 front", prix: 79000, annee: 2021, km: 54000, ville: "Ariana", carburant: "Essence", boite: "Automatique", tel: "50112233", image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&q=85" },
    { id: 3, marque: "Volkswagen", nom: "Golf 6", query: "Volkswagen Golf Mk6 front", prix: 29500, annee: 2013, km: 145000, ville: "Sfax", carburant: "Essence", boite: "Manuelle", tel: "25112233", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=85" },
    { id: 4, marque: "Volkswagen", nom: "Polo", query: "Volkswagen Polo front", prix: 43000, annee: 2020, km: 68000, ville: "Tunis", carburant: "Essence", boite: "Manuelle", tel: "50321478", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=85" },
    { id: 5, marque: "Volkswagen", nom: "Passat", query: "Volkswagen Passat B8 front", prix: 54000, annee: 2017, km: 118000, ville: "Bizerte", carburant: "Diesel", boite: "Automatique", tel: "99889900", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=85" },
    { id: 6, marque: "Volkswagen", nom: "Tiguan", query: "Volkswagen Tiguan SUV front", prix: 76000, annee: 2019, km: 81000, ville: "Ben Arous", carburant: "Diesel", boite: "Automatique", tel: "53741852", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85" },
    { id: 7, marque: "Volkswagen", nom: "Golf 7 GTI", query: "Volkswagen Golf GTI front", prix: 64500, annee: 2019, km: 77000, ville: "Tunis", carburant: "Essence", boite: "Automatique", tel: "98114422", image: PHOTOS_PAR_MARQUE["Volkswagen"] },

    // RENAULT
    { id: 8, marque: "Renault", nom: "Clio 4", query: "Renault Clio IV front", prix: 31500, annee: 2018, km: 88000, ville: "Bizerte", carburant: "Essence", boite: "Manuelle", tel: "27456980", image: PHOTOS_PAR_MARQUE["Renault"] },
    { id: 9, marque: "Renault", nom: "Clio 5", query: "Renault Clio V front", prix: 49500, annee: 2021, km: 51000, ville: "Tunis", carburant: "Essence", boite: "Manuelle", tel: "21456987", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=85" },
    { id: 10, marque: "Renault", nom: "Megane 4", query: "Renault Megane IV front", prix: 47500, annee: 2018, km: 102000, ville: "Ariana", carburant: "Diesel", boite: "Manuelle", tel: "94556677", image: "https://images.unsplash.com/photo-1542362567-891b3e244e6b?auto=format&fit=crop&w=900&q=85" },
    { id: 11, marque: "Renault", nom: "Symbol", query: "Renault Symbol sedan front", prix: 27500, annee: 2019, km: 94000, ville: "Kairouan", carburant: "Essence", boite: "Manuelle", tel: "55441122", image: PHOTOS_PAR_MARQUE["Renault"] },
    { id: 12, marque: "Renault", nom: "Clio RS", query: "Renault Clio RS front", prix: 56000, annee: 2018, km: 69000, ville: "Sousse", carburant: "Essence", boite: "Automatique", tel: "26778811", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=85" },

    // PEUGEOT & CITROEN
    { id: 13, marque: "Peugeot", nom: "208", query: "Peugeot 208 II front", prix: 38500, annee: 2020, km: 67000, ville: "Sousse", carburant: "Essence", boite: "Manuelle", tel: "52369874", image: PHOTOS_PAR_MARQUE["Peugeot"] },
    { id: 14, marque: "Peugeot", nom: "308", query: "Peugeot 308 front", prix: 51500, annee: 2019, km: 84000, ville: "Monastir", carburant: "Diesel", boite: "Automatique", tel: "22667788", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=85" },
    { id: 15, marque: "Peugeot", nom: "301", query: "Peugeot 301 sedan front", prix: 33000, annee: 2019, km: 89000, ville: "Sfax", carburant: "Essence", boite: "Manuelle", tel: "90123456", image: PHOTOS_PAR_MARQUE["Peugeot"] },
    { id: 16, marque: "Peugeot", nom: "2008", query: "Peugeot 2008 SUV front", prix: 59000, annee: 2020, km: 72000, ville: "Tunis", carburant: "Essence", boite: "Automatique", tel: "24987654", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=85" },
    { id: 17, marque: "Peugeot", nom: "3008", query: "Peugeot 3008 SUV front", prix: 78500, annee: 2020, km: 61000, ville: "Nabeul", carburant: "Essence", boite: "Automatique", tel: "54223399", image: PHOTOS_PAR_MARQUE["Peugeot"] },
    { id: 18, marque: "Citroën", nom: "C3", query: "Citroen C3 front", prix: 37000, annee: 2020, km: 63000, ville: "Nabeul", carburant: "Essence", boite: "Manuelle", tel: "51987321", image: PHOTOS_PAR_MARQUE["Citroën"] },
    { id: 19, marque: "Citroën", nom: "C4", query: "Citroen C4 front", prix: 45000, annee: 2018, km: 97000, ville: "Sousse", carburant: "Diesel", boite: "Manuelle", tel: "97456123", image: PHOTOS_PAR_MARQUE["Citroën"] },

    // MERCEDES
    { id: 20, marque: "Mercedes", nom: "Classe A", query: "Mercedes-Benz A-Class front", prix: 69000, annee: 2017, km: 110000, ville: "Sousse", carburant: "Diesel", boite: "Automatique", tel: "98456123", image: PHOTOS_PAR_MARQUE["Mercedes"] },
    { id: 21, marque: "Mercedes", nom: "Classe C", query: "Mercedes-Benz C-Class front", prix: 84000, annee: 2018, km: 105000, ville: "Tunis", carburant: "Diesel", boite: "Automatique", tel: "24789654", image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=85" },
    { id: 22, marque: "Mercedes", nom: "Classe E", query: "Mercedes-Benz E-Class front", prix: 108000, annee: 2018, km: 112000, ville: "Tunis", carburant: "Diesel", boite: "Automatique", tel: "20114477", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=85" },
    { id: 23, marque: "Mercedes", nom: "CLA", query: "Mercedes-Benz CLA front", prix: 92000, annee: 2019, km: 78000, ville: "Ariana", carburant: "Essence", boite: "Automatique", tel: "28990011", image: PHOTOS_PAR_MARQUE["Mercedes"] },

    // BMW
    { id: 24, marque: "BMW", nom: "Série 1", query: "BMW 1 Series front", prix: 61000, annee: 2017, km: 96000, ville: "Tunis", carburant: "Essence", boite: "Automatique", tel: "98223344", image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=900&q=85" },
    { id: 25, marque: "BMW", nom: "Série 3", query: "BMW 3 Series front", prix: 86000, annee: 2018, km: 98000, ville: "Sfax", carburant: "Diesel", boite: "Automatique", tel: "55987412", image: PHOTOS_PAR_MARQUE["BMW"] },
    { id: 26, marque: "BMW", nom: "X1", query: "BMW X1 SUV front", prix: 82000, annee: 2018, km: 91000, ville: "Ariana", carburant: "Diesel", boite: "Automatique", tel: "22778899", image: "https://images.unsplash.com/photo-1555215858-9698a8225ea6?auto=format&fit=crop&w=900&q=85" },
    { id: 27, marque: "BMW", nom: "X3", query: "BMW X3 SUV front", prix: 105000, annee: 2019, km: 79000, ville: "Tunis", carburant: "Diesel", boite: "Automatique", tel: "21112244", image: PHOTOS_PAR_MARQUE["BMW"] },
    { id: 28, marque: "BMW", nom: "X5", query: "BMW X5 SUV front", prix: 138000, annee: 2019, km: 83000, ville: "Sousse", carburant: "Diesel", boite: "Automatique", tel: "99665544", image: "https://images.unsplash.com/photo-1555215858-9698a8225ea6?auto=format&fit=crop&w=900&q=85" },

    // KIA & HYUNDAI
    { id: 29, marque: "Kia", nom: "Picanto", query: "Kia Picanto front", prix: 29500, annee: 2021, km: 48000, ville: "Nabeul", carburant: "Essence", boite: "Manuelle", tel: "54334455", image: PHOTOS_PAR_MARQUE["Kia"] },
    { id: 30, marque: "Kia", nom: "Rio", query: "Kia Rio front", prix: 38500, annee: 2019, km: 74000, ville: "Monastir", carburant: "Essence", boite: "Manuelle", tel: "29445566", image: PHOTOS_PAR_MARQUE["Kia"] },
    { id: 31, marque: "Kia", nom: "Sportage", query: "Kia Sportage SUV front", prix: 75000, annee: 2020, km: 64000, ville: "Nabeul", carburant: "Essence", boite: "Automatique", tel: "20654321", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85" },
    { id: 32, marque: "Kia", nom: "Seltos", query: "Kia Seltos SUV front", prix: 71000, annee: 2021, km: 49000, ville: "Tunis", carburant: "Essence", boite: "Automatique", tel: "52441188", image: PHOTOS_PAR_MARQUE["Kia"] },
    { id: 33, marque: "Hyundai", nom: "i10", query: "Hyundai i10 front", prix: 28000, annee: 2020, km: 56000, ville: "Tunis", carburant: "Essence", boite: "Manuelle", tel: "50998877", image: PHOTOS_PAR_MARQUE["Hyundai"] },
    { id: 34, marque: "Hyundai", nom: "i20", query: "Hyundai i20 front", prix: 35500, annee: 2020, km: 62000, ville: "Sousse", carburant: "Essence", boite: "Manuelle", tel: "20445566", image: PHOTOS_PAR_MARQUE["Hyundai"] },
    { id: 35, marque: "Hyundai", nom: "Accent", query: "Hyundai Accent sedan front", prix: 41000, annee: 2020, km: 63000, ville: "Nabeul", carburant: "Essence", boite: "Automatique", tel: "24445588", image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=85" },
    { id: 36, marque: "Hyundai", nom: "Tucson", query: "Hyundai Tucson SUV front", prix: 83000, annee: 2021, km: 55000, ville: "Monastir", carburant: "Essence", boite: "Automatique", tel: "94123987", image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=85" },
    { id: 37, marque: "Hyundai", nom: "Kona", query: "Hyundai Kona SUV front", prix: 74500, annee: 2020, km: 58000, ville: "Sfax", carburant: "Essence", boite: "Automatique", tel: "23887766", image: PHOTOS_PAR_MARQUE["Hyundai"] },

    // TOYOTA, DACIA, SEAT & AUDI
    { id: 38, marque: "Toyota", nom: "Yaris", query: "Toyota Yaris front", prix: 44000, annee: 2020, km: 59000, ville: "Tunis", carburant: "Hybride", boite: "Automatique", tel: "90852741", image: PHOTOS_PAR_MARQUE["Toyota"] },
    { id: 39, marque: "Toyota", nom: "Corolla", query: "Toyota Corolla front", prix: 58500, annee: 2020, km: 71000, ville: "Sfax", carburant: "Hybride", boite: "Automatique", tel: "50778899", image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=900&q=85" },
    { id: 40, marque: "Toyota", nom: "C-HR", query: "Toyota C-HR SUV front", prix: 77000, annee: 2020, km: 65000, ville: "Ariana", carburant: "Hybride", boite: "Automatique", tel: "27332211", image: PHOTOS_PAR_MARQUE["Toyota"] },
    { id: 41, marque: "Dacia", nom: "Duster", query: "Dacia Duster SUV front", prix: 54000, annee: 2020, km: 74000, ville: "Kairouan", carburant: "Diesel", boite: "Manuelle", tel: "21963852", image: PHOTOS_PAR_MARQUE["Dacia"] },
    { id: 42, marque: "Dacia", nom: "Sandero Stepway", query: "Dacia Sandero Stepway front", prix: 36500, annee: 2020, km: 66000, ville: "Gafsa", carburant: "Essence", boite: "Manuelle", tel: "95112233", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=85" },
    { id: 43, marque: "Seat", nom: "Ibiza", query: "SEAT Ibiza front", prix: 39000, annee: 2019, km: 75000, ville: "Tunis", carburant: "Essence", boite: "Manuelle", tel: "23654789", image: PHOTOS_PAR_MARQUE["Seat"] },
    { id: 44, marque: "Audi", nom: "A3", query: "Audi A3 front", prix: 72000, annee: 2018, km: 94000, ville: "Tunis", carburant: "Diesel", boite: "Automatique", tel: "98741236", image: PHOTOS_PAR_MARQUE["Audi"] }
];

const expertsListe = [
    { nom: "Karim Ben Ali", type: "Mécanicien", specialite: "Moteur, boîte & diagnostic", ville: "Tunis", exp: 14, note: 4.9, tarif: 60, tel: "22145890", photo: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=85" },
    { nom: "Hichem Trabelsi", type: "Expert auto", specialite: "Expertise avant achat & châssis", ville: "Tunis", exp: 18, note: 5.0, tarif: 110, tel: "98412305", photo: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=85" },
    { nom: "Walid Chaabane", type: "Mécanicien", specialite: "Diesel, injecteurs & freinage", ville: "Sousse", exp: 13, note: 4.9, tarif: 55, tel: "24789312", photo: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=800&q=85" },
    { nom: "Nabil Sfaxi", type: "Mécanicien", specialite: "Mécanique générale & diagnostic", ville: "Sfax", exp: 15, note: 4.9, tarif: 50, tel: "94610277", photo: "https://images.unsplash.com/photo-1632823471565-1ecdf5c6da46?auto=format&fit=crop&w=800&q=85" },
    { nom: "Slim Jaziri", type: "Diagnostic & Tôlerie", specialite: "Peinture, tôlerie & contrôle OBD", ville: "Ariana", exp: 11, note: 4.8, tarif: 75, tel: "55209184", photo: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=85" }
];

let annoncesPerso = JSON.parse(localStorage.getItem("autotn_perso") || "[]");
let favoris = JSON.parse(localStorage.getItem("autotn_fav") || "[]");
let modeFavoris = false;
const cachePhotosModeles = {};

function toutesLesVoitures() {
    return [...annoncesPerso, ...voituresBase];
}

function photoSecoursMarque(marque) {
    return PHOTOS_PAR_MARQUE[marque] || PHOTO_DEFAUT;
}

function escapeHTML(valeur) {
    return String(valeur ?? "").replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

// Charge une photo réelle correspondant au modèle exact si disponible, sinon garde la photo dédiée de la marque
async function chargerPhotoModele(voiture) {
    const imgEl = document.getElementById("img-car-" + voiture.id);
    if (!imgEl || !voiture.query) return;

    const cle = `${voiture.marque}_${voiture.nom}`.toLowerCase();
    if (cachePhotosModeles[cle]) {
        imgEl.src = cachePhotosModeles[cle];
        return;
    }

    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(voiture.query)}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|size&iiurlwidth=800&format=json&origin=*`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {});
        const interdits = ["logo", "badge", "emblem", "svg", "interior", "cockpit", "diagram", "blueprint"];
        const valide = pages.find(p => {
            const info = p.imageinfo?.[0];
            const titre = (p.title || "").toLowerCase();
            return info?.thumburl && (info.width || 0) >= 500 && !interdits.some(m => titre.includes(m));
        });

        if (valide) {
            const urlTrouvee = valide.imageinfo[0].thumburl;
            cachePhotosModeles[cle] = urlTrouvee;
            imgEl.src = urlTrouvee;
        }
    } catch {
        // Garde la photo dédiée de la marque en cas d'absence d'accès réseau
    }
}

function initAccueil() {
    const grille = document.getElementById("grilleVoitures");
    if (!grille) return;

    const liste = toutesLesVoitures();
    const selMarque = document.getElementById("filtreMarque");
    const selVille = document.getElementById("filtreVille");

    [...new Set(liste.map(v => v.marque))].sort().forEach(m => selMarque.add(new Option(m, m)));
    [...new Set(liste.map(v => v.ville))].sort().forEach(v => selVille.add(new Option(v, v)));

    ["recherche", "filtreMarque", "filtreVille", "filtreBudget"].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener("input", afficherVoitures);
        el.addEventListener("change", afficherVoitures);
    });

    majCompteurFavoris();
    afficherVoitures();
}

function afficherVoitures() {
    const grille = document.getElementById("grilleVoitures");
    if (!grille) return;

    const q = document.getElementById("recherche").value.toLowerCase().trim();
    const marque = document.getElementById("filtreMarque").value;
    const ville = document.getElementById("filtreVille").value;
    const budget = Number(document.getElementById("filtreBudget").value) || 0;

    const filtrees = toutesLesVoitures().filter(v => {
        const texte = `${v.marque} ${v.nom} ${v.ville} ${v.carburant}`.toLowerCase();
        return (q === "" || texte.includes(q)) &&
               (marque === "" || v.marque === marque) &&
               (ville === "" || v.ville === ville) &&
               (budget === 0 || v.prix <= budget) &&
               (!modeFavoris || favoris.includes(v.id));
    });

    document.getElementById("compteurVoitures").textContent = `${filtrees.length} voiture(s)`;

    if (filtrees.length === 0) {
        grille.innerHTML = "<p>Aucune voiture trouvée.</p>";
        return;
    }

    grille.innerHTML = filtrees.map(v => {
        const secours = escapeHTML(photoSecoursMarque(v.marque));
        const cle = `${v.marque}_${v.nom}`.toLowerCase();
        const imgInitiale = escapeHTML(cachePhotosModeles[cle] || v.image || secours);
        const marqueSafe = escapeHTML(v.marque);
        const nomSafe = escapeHTML(v.nom);
        const villeSafe = escapeHTML(v.ville);
        const carburantSafe = escapeHTML(v.carburant);

        return `
            <article class="carte-v1">
                <div class="carte-photo-v1">
                    <img id="img-car-${v.id}" src="${imgInitiale}" alt="${marqueSafe} ${nomSafe}" onerror="this.onerror=null;this.src='${secours}'">
                    <span class="badge-v1">${v.perso ? "NOUVELLE" : "OCCASION"}</span>
                </div>
                <div class="carte-corps-v1">
                    <h3>${marqueSafe} ${nomSafe}</h3>
                    <div class="prix-v1">${Number(v.prix).toLocaleString("fr-FR")} DT</div>
                    <p class="meta-v1">${Number(v.annee)} • ${Number(v.km).toLocaleString("fr-FR")} km • ${villeSafe} • ${carburantSafe}</p>
                    <button type="button" class="btn-sombre-v1" onclick="ouvrirDetails(${v.id})">Détails</button>
                    <button type="button" class="btn-sombre-v1" onclick="toggleFavori(${v.id})">${favoris.includes(v.id) ? "❤️" : "🤍"}</button>
                </div>
            </article>
        `;
    }).join("");

    filtrees.forEach(v => chargerPhotoModele(v));
}

function toggleFavori(id) {
    favoris = favoris.includes(id) ? favoris.filter(x => x !== id) : [...favoris, id];
    localStorage.setItem("autotn_fav", JSON.stringify(favoris));
    majCompteurFavoris();
    afficherVoitures();
}

function toggleModeFavoris() {
    modeFavoris = !modeFavoris;
    afficherVoitures();
}

function majCompteurFavoris() {
    const el = document.getElementById("nbFavoris");
    if (el) el.textContent = favoris.length;
}

function resetFiltres() {
    document.getElementById("recherche").value = "";
    document.getElementById("filtreMarque").value = "";
    document.getElementById("filtreVille").value = "";
    document.getElementById("filtreBudget").value = "";
    modeFavoris = false;
    afficherVoitures();
}

function ouvrirDetails(id) {
    const v = toutesLesVoitures().find(x => x.id === id);
    if (!v) return;
    const secours = escapeHTML(photoSecoursMarque(v.marque));
    const imgActuelle = escapeHTML(document.getElementById("img-car-" + v.id)?.src || v.image || secours);
    const marqueSafe = escapeHTML(v.marque);
    const nomSafe = escapeHTML(v.nom);
    const villeSafe = escapeHTML(v.ville);
    const carburantSafe = escapeHTML(v.carburant);
    const boiteSafe = escapeHTML(v.boite);
    const telSafe = escapeHTML(v.tel);

    document.getElementById("contenuModal").innerHTML = `
        <h2>${marqueSafe} ${nomSafe}</h2>
        <div class="prix-v1">${Number(v.prix).toLocaleString("fr-FR")} DT</div>
        <img src="${imgActuelle}" alt="${marqueSafe} ${nomSafe}" onerror="this.onerror=null;this.src='${secours}'">
        <p><strong>Année :</strong> ${Number(v.annee)}</p>
        <p><strong>Kilométrage :</strong> ${Number(v.km).toLocaleString("fr-FR")} km</p>
        <p><strong>Ville :</strong> ${villeSafe}</p>
        <p><strong>Carburant :</strong> ${carburantSafe} • <strong>Boîte :</strong> ${boiteSafe}</p>
        <p><strong>Téléphone :</strong> ${telSafe}</p>
        <div style="margin-top:1rem;">
            <a class="btn-vert-v1" href="tel:${telSafe}">Appeler (${telSafe})</a>
            <a class="btn-sombre-v1" href="experts.html">Voir mécaniciens</a>
        </div>
    `;
    document.getElementById("modalDetails").style.display = "block";
}

function fermerModal() {
    document.getElementById("modalDetails").style.display = "none";
}

function initExperts() {
    const grille = document.getElementById("grilleExperts");
    if (!grille) return;

    const selVille = document.getElementById("filtreVilleExpert");
    const selType = document.getElementById("filtreTypeExpert");

    [...new Set(expertsListe.map(e => e.ville))].sort().forEach(v => selVille.add(new Option(v, v)));
    selVille.addEventListener("change", afficherExperts);
    selType.addEventListener("change", afficherExperts);

    afficherExperts();
}

function resetFiltresExperts() {
    document.getElementById("filtreVilleExpert").value = "";
    document.getElementById("filtreTypeExpert").value = "";
    afficherExperts();
}

function afficherExperts() {
    const grille = document.getElementById("grilleExperts");
    if (!grille) return;

    const ville = document.getElementById("filtreVilleExpert").value;
    const type = document.getElementById("filtreTypeExpert").value;

    const liste = expertsListe.filter(e =>
        (ville === "" || e.ville === ville) &&
        (type === "" || e.type === type)
    );

    document.getElementById("compteurExperts").textContent = `${liste.length} spécialiste(s)`;

    grille.innerHTML = liste.map(e => `
        <article class="carte-v1">
            <div class="carte-photo-v1">
                <img src="${escapeHTML(e.photo)}" alt="${escapeHTML(e.nom)}" onerror="this.onerror=null;this.src='${PHOTO_EXPERT_DEFAUT}'">
                <span class="badge-v1">${escapeHTML(e.type)}</span>
            </div>
            <div class="carte-corps-v1">
                <h3>${escapeHTML(e.nom)}</h3>
                <div class="prix-v1">${Number(e.tarif)} DT / visite</div>
                <p class="meta-v1">${escapeHTML(e.ville)} • ⭐ ${Number(e.note)}/5 • ${Number(e.exp)} ans exp.</p>
                <p class="meta-v1">${escapeHTML(e.specialite)}</p>
                <a class="btn-vert-v1" href="tel:${escapeHTML(e.tel)}">Appeler (${escapeHTML(e.tel)})</a>
            </div>
        </article>
    `).join("");
}

function initVendre() {
    const form = document.getElementById("formVendre");
    if (!form) return;

    afficherMesAnnonces();

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const tel = document.getElementById("vTel").value.trim();
        if (!/^[0-9]{8}$/.test(tel)) {
            alert("Le téléphone doit contenir 8 chiffres.");
            return;
        }

        const marque = document.getElementById("vMarque").value;
        const fichier = document.getElementById("vFichierPhoto").files[0];
        const urlPhoto = document.getElementById("vUrlPhoto").value.trim();

        const sauvegarder = (imgFinale) => {
            annoncesPerso.unshift({
                id: Date.now(),
                marque,
                nom: document.getElementById("vNom").value.trim(),
                prix: Number(document.getElementById("vPrix").value),
                annee: Number(document.getElementById("vAnnee").value),
                km: Number(document.getElementById("vKm").value),
                ville: document.getElementById("vVille").value,
                carburant: document.getElementById("vCarburant").value,
                boite: document.getElementById("vBoite").value,
                tel,
                image: imgFinale || urlPhoto || photoSecoursMarque(marque),
                perso: true
            });
            localStorage.setItem("autotn_perso", JSON.stringify(annoncesPerso));
            form.reset();
            afficherMesAnnonces();
            alert("Annonce publiée !");
        };

        if (fichier) {
            const reader = new FileReader();
            reader.onload = () => sauvegarder(reader.result);
            reader.readAsDataURL(fichier);
        } else {
            sauvegarder("");
        }
    });
}

function afficherMesAnnonces() {
    const grille = document.getElementById("grilleMesAnnonces");
    if (!grille) return;

    document.getElementById("compteurMesAnnonces").textContent = `${annoncesPerso.length} annonce(s)`;
    grille.innerHTML = annoncesPerso.map(v => {
        const secours = escapeHTML(photoSecoursMarque(v.marque));
        return `
            <article class="carte-v1">
                <div class="carte-photo-v1">
                    <img src="${escapeHTML(v.image || secours)}" alt="${escapeHTML(v.marque)} ${escapeHTML(v.nom)}" onerror="this.onerror=null;this.src='${secours}'">
                    <span class="badge-v1">MON ANNONCE</span>
                </div>
                <div class="carte-corps-v1">
                    <h3>${escapeHTML(v.marque)} ${escapeHTML(v.nom)}</h3>
                    <div class="prix-v1">${Number(v.prix).toLocaleString("fr-FR")} DT</div>
                    <p class="meta-v1">${Number(v.annee)} • ${Number(v.km).toLocaleString("fr-FR")} km • ${escapeHTML(v.ville)}</p>
                    <a class="btn-sombre-v1" href="accueil.html">Voir Accueil</a>
                    <button type="button" class="btn-sombre-v1" onclick="supprimerAnnonce(${Number(v.id)})">Supprimer</button>
                </div>
            </article>
        `;
    }).join("");
}

function supprimerAnnonce(id) {
    annoncesPerso = annoncesPerso.filter(v => v.id !== id);
    localStorage.setItem("autotn_perso", JSON.stringify(annoncesPerso));
    afficherMesAnnonces();
}

document.addEventListener("DOMContentLoaded", () => {
    initAccueil();
    initExperts();
    initVendre();
});
