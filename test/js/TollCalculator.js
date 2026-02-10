import { Route } from './Route.js';
import { RouteAnalysis } from './RouteAnalysis.js';
import { SegmentDetail } from './SegmentDetail.js';

export class TollCalculator {
    static tollNetworkCar = new Map();
    static tollNetworkTruck = new Map();
    static tollNetworkFuso = new Map();

    static OFFICIAL_SECTIONS = new Map();
    static POINT_TO_SECTIONS = new Map();
    static SECTION_TOTAL_COSTS = new Map();

    static {
        this.initializeTollNetworks();
        this.initializeTollSections();
    }

    static initializeTollSections() {
       // Official section distances
       this.OFFICIAL_SECTIONS.set("Surabaya-Kertosono", 76.5);
       this.OFFICIAL_SECTIONS.set("Kertosono-Klitik", 87.05);
       this.OFFICIAL_SECTIONS.set("Klitik-Kartasura", 90.12);
       this.OFFICIAL_SECTIONS.set("Kartasura-Prambanan", 32.0);
       this.OFFICIAL_SECTIONS.set("Kartasura-Semarang", 72.95);
       this.OFFICIAL_SECTIONS.set("Surabaya-Gempol", 48.89);
       this.OFFICIAL_SECTIONS.set("Gempol-Gending", 74.38);
       this.OFFICIAL_SECTIONS.set("Gempol-Malang", 52.07);
       this.OFFICIAL_SECTIONS.set("Semarang-Kalikangkung", 24.75);
       this.OFFICIAL_SECTIONS.set("Kalikangkung-Batang", 75.0);
       this.OFFICIAL_SECTIONS.set("Batang-Pemalang", 39.2);
       this.OFFICIAL_SECTIONS.set("Pemalang-Pejagan", 57.5);
       this.OFFICIAL_SECTIONS.set("Pejagan-Kanci", 35.0);
       this.OFFICIAL_SECTIONS.set("Kanci-Palimanan", 26.3);
       this.OFFICIAL_SECTIONS.set("Palimanan-JC Dawuan", 35.0);
       this.OFFICIAL_SECTIONS.set("JC Dawuan-SS Dawuan", 82.0);
       this.OFFICIAL_SECTIONS.set("SS Dawuan-Jakarta", 121.0);
       this.OFFICIAL_SECTIONS.set("JC Dawuan-Cileunyi", 59.0);
       this.OFFICIAL_SECTIONS.set("Cileunyi-SS Padalarang", 35.2);
       this.OFFICIAL_SECTIONS.set("SS Padalarang-SS Dawuan", 58.5);
       
       // Point to section mappings
       // Surabaya - Kertosono
       this.addPointToSection("Surabaya", "Surabaya-Kertosono");
       this.addPointToSection("Warugunung", "Surabaya-Kertosono");
       this.addPointToSection("Mojokerto", "Surabaya-Kertosono");
       this.addPointToSection("Mojokerto Barat", "Surabaya-Kertosono");
       this.addPointToSection("Jombang", "Surabaya-Kertosono");
       this.addPointToSection("Kertosono", "Surabaya-Kertosono");
       // Kertosono - Klitik
       this.addPointToSection("Kertosono",            "Kertosono-Klitik");
       this.addPointToSection("Nganjuk",              "Kertosono-Klitik");
       this.addPointToSection("Caruban",              "Kertosono-Klitik");
       this.addPointToSection("Madiun",               "Kertosono-Klitik");
       this.addPointToSection("Klitik",               "Kertosono-Klitik");
       // Klitik - Kartasura
       this.addPointToSection("Klitik",               "Klitik-Kartasura");
       this.addPointToSection("Ngawi",                "Klitik-Kartasura");
       this.addPointToSection("Sragen Timur",         "Klitik-Kartasura");
       this.addPointToSection("Sragen",               "Klitik-Kartasura");
       this.addPointToSection("Karanganyar",          "Klitik-Kartasura");
       this.addPointToSection("Purwodadi",            "Klitik-Kartasura");
       this.addPointToSection("Solo",                 "Klitik-Kartasura");
       this.addPointToSection("Bandara Adi Soemarmo", "Klitik-Kartasura");
       this.addPointToSection("Colomadu",             "Klitik-Kartasura");
       this.addPointToSection("Kartasura",            "Klitik-Kartasura");
       // Kartasura - Prambanan
       this.addPointToSection("Kartasura",            "Kartasura-Prambanan");
       this.addPointToSection("Klaten",               "Kartasura-Prambanan");
       this.addPointToSection("Prambanan",            "Kartasura-Prambanan");
       // Kartasura - Semarang
       this.addPointToSection("Kartasura",            "Kartasura-Semarang");
       this.addPointToSection("Klaten",               "Kartasura-Semarang");
       this.addPointToSection("Semarang",             "Kartasura-Semarang");
       // Surabaya - Gempol
       this.addPointToSection("Surabaya",  "Surabaya-Gempol");
       this.addPointToSection("Porong",    "Surabaya-Gempol");
       this.addPointToSection("Kejapanan", "Surabaya-Gempol");
       this.addPointToSection("Gempol",    "Surabaya-Gempol");
       // Gempol - Gending
       this.addPointToSection("Gempol",            "Gempol-Gending");
       this.addPointToSection("Gempol",            "Gempol-Malang");
       this.addPointToSection("Pasuruan",          "Gempol-Gending");
       this.addPointToSection("Grati",             "Gempol-Gending");
       this.addPointToSection("Tongas",            "Gempol-Gending");
       this.addPointToSection("Probolinggo Barat", "Gempol-Gending");
       this.addPointToSection("Probolinggo Timur", "Gempol-Gending");
       this.addPointToSection("Gending",           "Gempol-Gending");
       // Gempol - Malang
       this.addPointToSection("Pandaan",           "Gempol-Malang");
       this.addPointToSection("Lawang",            "Gempol-Malang");
       this.addPointToSection("Singosari",         "Gempol-Malang");
       this.addPointToSection("Malang",            "Gempol-Malang");
       // Semarang - Kalikangkung
       this.addPointToSection("Semarang",             "Semarang-Kalikangkung");
       this.addPointToSection("Kalikangkung",         "Semarang-Kalikangkung");
       // Kalikangkung - Batang  
       this.addPointToSection("Batang",                 "Kalikangkung-Batang");
       this.addPointToSection("Weleri",                 "Kalikangkung-Batang");
       this.addPointToSection("Kendal",                 "Kalikangkung-Batang");
       this.addPointToSection("Kaliwungu",              "Kalikangkung-Batang");
       this.addPointToSection("Kalikangkung",           "Kalikangkung-Batang");
       // Batang - Pemalang   
       this.addPointToSection("Batang",                     "Batang-Pemalang");
       this.addPointToSection("Pekalongan",                 "Batang-Pemalang");
       this.addPointToSection("Pemalang",                   "Batang-Pemalang");
       // Pemalang - Pejagan  
       this.addPointToSection("Pemalang",                  "Pemalang-Pejagan");
       this.addPointToSection("Tegal Timur",               "Pemalang-Pejagan");
       this.addPointToSection("Brebes Timur",              "Pemalang-Pejagan");
       this.addPointToSection("Pejagan",                   "Pemalang-Pejagan");
       // Pejagan - Kanci  
       this.addPointToSection("Pejagan",                      "Pejagan-Kanci");
       this.addPointToSection("Kanci",                        "Pejagan-Kanci");
       // Kanci - Palimanan  
       this.addPointToSection("Kanci",                      "Kanci-Palimanan");
       this.addPointToSection("Cirebon",                    "Kanci-Palimanan");
       this.addPointToSection("Palimanan",                  "Kanci-Palimanan");
       // Palimanan - JC Dawuan  
       this.addPointToSection("Palimanan",              "Palimanan-JC Dawuan");
       this.addPointToSection("Kertajati",              "Palimanan-JC Dawuan");
       this.addPointToSection("JC Dawuan",              "Palimanan-JC Dawuan");
       // JC Dawuan - SS Dawuan
       this.addPointToSection("JC Dawuan",              "JC Dawuan-SS Dawuan");
       this.addPointToSection("Subang",                 "JC Dawuan-SS Dawuan");
       this.addPointToSection("Kalijati",               "JC Dawuan-SS Dawuan");
       this.addPointToSection("SS Dawuan",              "JC Dawuan-SS Dawuan");
       // SS Dawuan - Jakarta
       this.addPointToSection("SS Dawuan",                "SS Dawuan-Jakarta");
       this.addPointToSection("Jakarta",                  "SS Dawuan-Jakarta");
       // JC Dawuan - Cileunyi 
       this.addPointToSection("JC Dawuan",               "JC Dawuan-Cileunyi");
       this.addPointToSection("Sumedang",                "JC Dawuan-Cileunyi");
       this.addPointToSection("Cileunyi",                "JC Dawuan-Cileunyi");
       // Cileunyi - SS Padalarang
       this.addPointToSection("Cileunyi",            "Cileunyi-SS Padalarang");
       this.addPointToSection("Bandung",             "Cileunyi-SS Padalarang");
       this.addPointToSection("SS Padalarang",       "Cileunyi-SS Padalarang");
       // SS Padalarang - SS Dawuan
       this.addPointToSection("SS Padalarang",      "SS Padalarang-SS Dawuan");
       this.addPointToSection("Purwakarta",         "SS Padalarang-SS Dawuan");
       this.addPointToSection("SS Dawuan",          "SS Padalarang-SS Dawuan");

        // Calculate section total costs based on Car prices (Golongan 1)
        this.SECTION_TOTAL_COSTS.set("Surabaya-Kertosono", 97500);
        this.SECTION_TOTAL_COSTS.set("Kertosono-Klitik", 102500);
        this.SECTION_TOTAL_COSTS.set("Klitik-Kartasura", 163000);
        this.SECTION_TOTAL_COSTS.set("Kartasura-Prambanan", 57000);
        this.SECTION_TOTAL_COSTS.set("Kartasura-Semarang", 35000);
        this.SECTION_TOTAL_COSTS.set("Surabaya-Gempol", 19500);
        this.SECTION_TOTAL_COSTS.set("Gempol-Gending", 98500);
        this.SECTION_TOTAL_COSTS.set("Gempol-Malang", 53000);
        this.SECTION_TOTAL_COSTS.set("Semarang-Kalikangkung", 6000);
        this.SECTION_TOTAL_COSTS.set("Kalikangkung-Batang", 11500);
        this.SECTION_TOTAL_COSTS.set("Batang-Pemalang", 53000);
        this.SECTION_TOTAL_COSTS.set("Pemalang-Pejagan", 66000);
        this.SECTION_TOTAL_COSTS.set("Pejagan-Kanci", 31500);
        this.SECTION_TOTAL_COSTS.set("Kanci-Palimanan", 13500);
        this.SECTION_TOTAL_COSTS.set("Palimanan-JC Dawuan", 42000);
        this.SECTION_TOTAL_COSTS.set("JC Dawuan-SS Dawuan", 90000);
        this.SECTION_TOTAL_COSTS.set("SS Dawuan-Jakarta", 27000);
        this.SECTION_TOTAL_COSTS.set("JC Dawuan-Cileunyi", 79000);
        this.SECTION_TOTAL_COSTS.set("Cileunyi-SS Padalarang", 10500);
        this.SECTION_TOTAL_COSTS.set("SS Padalarang-SS Dawuan", 45000);
    }

    static addPointToSection(point, section) {
        if (!this.POINT_TO_SECTIONS.has(point)) {
            this.POINT_TO_SECTIONS.set(point, []);
        }
        this.POINT_TO_SECTIONS.get(point).push(section);
    }

    static initializeTollNetworks() {
        this.tollNetworkCar = new Map();
        this.tollNetworkTruck = new Map();
        this.tollNetworkFuso = new Map();
        
        this.initializeCarNetwork();
        this.initializeTruckNetwork();
        this.initializeFusoNetwork();
    }
    
    static initializeCarNetwork() {
        // CAR (Golongan 1) - From Java file
        // Forward routes
        this.addRouteCar("Surabaya", "Warugunung", 8500);
        this.addRouteCar("Warugunung", "Mojokerto", 35000);
        this.addRouteCar("Mojokerto", "Mojokerto Barat", 7000);
        this.addRouteCar("Mojokerto Barat", "Jombang", 27000);
        this.addRouteCar("Jombang", "Kertosono", 20000);
        this.addRouteCar("Kertosono", "Nganjuk", 28500);
        this.addRouteCar("Nganjuk", "Caruban", 41000);
        this.addRouteCar("Caruban", "Madiun", 10000);
        this.addRouteCar("Madiun", "Klitik", 23000);
        this.addRouteCar("Klitik", "Ngawi", 7000);
        this.addRouteCar("Ngawi", "Sragen Timur", 62000);
        this.addRouteCar("Sragen Timur", "Sragen", 30000);
        this.addRouteCar("Sragen", "Karanganyar", 25000);
        this.addRouteCar("Karanganyar", "Purwodadi", 13500);
        this.addRouteCar("Purwodadi", "Solo", 4500);
        this.addRouteCar("Solo", "Bandara Adi Soemarmo", 11500);
        this.addRouteCar("Bandara Adi Soemarmo", "Colomadu", 8500);
        this.addRouteCar("Colomadu", "Kartasura", 1000);
        this.addRouteCar("Kartasura", "Klaten", 42000);
        this.addRouteCar("Klaten", "Prambanan", 15000);

        // Reverse routes
        this.addRouteCar("Warugunung", "Surabaya", 8500);
        this.addRouteCar("Mojokerto", "Warugunung", 35000);
        this.addRouteCar("Mojokerto Barat", "Mojokerto", 7000);
        this.addRouteCar("Jombang", "Mojokerto Barat", 27000);
        this.addRouteCar("Kertosono", "Jombang", 20000);
        this.addRouteCar("Nganjuk", "Kertosono", 28500);
        this.addRouteCar("Caruban", "Nganjuk", 41000);
        this.addRouteCar("Madiun", "Caruban", 10000);
        this.addRouteCar("Klitik", "Madiun", 23000);
        this.addRouteCar("Ngawi", "Klitik", 15000);
        this.addRouteCar("Sragen Timur", "Ngawi", 17000);
        this.addRouteCar("Sragen", "Sragen Timur", 19000);
        this.addRouteCar("Karanganyar", "Sragen", 19000);
        this.addRouteCar("Purwodadi", "Karanganyar", 17000);
        this.addRouteCar("Solo", "Purwodadi", 19000);
        this.addRouteCar("Bandara Adi Soemarmo", "Solo", 15000);
        this.addRouteCar("Colomadu", "Bandara Adi Soemarmo", 10000);
        this.addRouteCar("Kartasura", "Colomadu", 12000);
        this.addRouteCar("Klaten", "Kartasura", 42000);
        this.addRouteCar("Prambanan", "Klaten", 15000);

        // Kartasura-Semarang
        this.addRouteCar("Kartasura", "Semarang", 92000);
        this.addRouteCar("Semarang", "Kartasura", 92000);
        this.addRouteCar("Klaten", "Semarang", 134500);
        this.addRouteCar("Semarang", "Klaten", 134500);

        // Surabaya-Gempol
        this.addRouteCar("Surabaya", "Porong", 10000);
        this.addRouteCar("Porong", "Kejapanan", 6000);
        this.addRouteCar("Kejapanan", "Gempol", 3500);
        this.addRouteCar("Gempol", "Pasuruan", 28000);
        this.addRouteCar("Pasuruan", "Grati", 18500);
        this.addRouteCar("Grati", "Tongas", 17000);
        this.addRouteCar("Tongas", "Probolinggo Barat", 9000);
        this.addRouteCar("Probolinggo Barat", "Probolinggo Timur", 14000);
        this.addRouteCar("Probolinggo Timur", "Gending", 12000);

        // Bidirectional
        this.addRouteCar("Porong", "Surabaya", 10000);
        this.addRouteCar("Kejapanan", "Porong", 6000);
        this.addRouteCar("Gempol", "Kejapanan", 3500);
        this.addRouteCar("Pasuruan", "Gempol", 28000);
        this.addRouteCar("Grati", "Pasuruan", 18500);
        this.addRouteCar("Tongas", "Grati", 17000);
        this.addRouteCar("Probolinggo Barat", "Tongas", 9000);
        this.addRouteCar("Probolinggo Timur", "Probolinggo Barat", 14000);
        this.addRouteCar("Gending", "Probolinggo Timur", 12000);

        // Gempol-Malang
        this.addRouteCar("Gempol", "Pandaan", 14500);
        this.addRouteCar("Pandaan", "Gempol", 14500);
        this.addRouteCar("Pandaan", "Lawang", 23500);
        this.addRouteCar("Lawang", "Singosari", 7000);
        this.addRouteCar("Singosari", "Malang", 8000);
        this.addRouteCar("Lawang", "Pandaan", 23500);
        this.addRouteCar("Singosari", "Lawang", 7000);
        this.addRouteCar("Malang", "Singosari", 8000);

        // Alternative Pasuruan-Pandaan
        this.addRouteCar("Pasuruan", "Pandaan", 38500);
        this.addRouteCar("Pandaan", "Pasuruan", 38500);

        // Semarang - Kalikangkung 24.75 km
	    this.addRouteCar("Semarang", "Kalikangkung", 6000);
	    
	    // Semarang - Kalikangkung bidirectly
	    this.addRouteCar("Kalikangkung", "Semarang", 6000);
	    
	    // Kalikangkung - Batang 75.00 km
	    this.addRouteCar("Batang", "Weleri", 58500);
	    this.addRouteCar("Weleri", "Kendal", 16500);
	    this.addRouteCar("Kendal", "Kaliwungu", 20000);
	    this.addRouteCar("Kaliwungu", "Kalikangkung", 16500);
	    
	    // Kalikangkung - Batang bidirectly
	    this.addRouteCar("Weleri", "Batang", 58500);
	    this.addRouteCar("Kendal", "Weleri", 16500);
	    this.addRouteCar("Kaliwungu", "Kendal", 20000);
	    this.addRouteCar("Kalikangkung", "Kaliwungu", 16500);
	    
	    // Batang - Pemalang 39.20 km
	    this.addRouteCar("Pemalang", "Pekalongan", 33000);
	    this.addRouteCar("Pekalongan", "Batang", 20000);
	    
	    // Batang - Pemalang bidirectly
	    this.addRouteCar("Pekalongan", "Pemalang", 33000);
	    this.addRouteCar("Batang", "Pekalongan", 20000);
	    
	    // Pejagan - Pemalang 57.50 km
	    this.addRouteCar("Pejagan", "Brebes Timur", 23000);
	    this.addRouteCar("Brebes Timur", "Tegal Timur", 12000);
	    this.addRouteCar("Tegal Timur", "Pemalang", 31000);
	    
	    // Pejagan - Pemalang bidirectly
	    this.addRouteCar("Brebes Timur", "Pejagan", 23000);
	    this.addRouteCar("Tegal Timur", "Brebes Timur", 12000);
	    this.addRouteCar("Pemalang", "Tegal Timur", 31000);
	    
	    // Kanci - Pejagan 35 km
	    this.addRouteCar("Kanci", "Pejagan", 31500);
	    
	    // Kanci - Pejagan bidirectly
	    this.addRouteCar("Pejagan", "Kanci", 31500);
	    
	    // Palimanan - Kanci 26.30 km
	    this.addRouteCar("Palimanan", "Cirebon", 7000);
	    this.addRouteCar("Cirebon", "Kanci", 6500);
	    
	    // Palimanan - Kanci bidirectly
	    this.addRouteCar("Cirebon", "Palimanan", 7000);
	    this.addRouteCar("Kanci", "Cirebon", 6500);
	    
	    // Cikopo (SS Dawuan) - Palimanan 116.75 km
	    this.addRouteCar("SS Dawuan", "Kalijati", 30500);
	    this.addRouteCar("Kalijati", "Subang", 12500);
	    this.addRouteCar("Subang", "JC Dawuan", 47000);
	    this.addRouteCar("JC Dawuan", "Kertajati", 7000);
	    this.addRouteCar("Kertajati", "Palimanan", 35000);
	    
	    // Cikopo (SS Dawuan) - Palimanan bidirectly
	    this.addRouteCar("Kalijati", "SS Dawuan", 30500);
	    this.addRouteCar("Subang", "Kalijati", 12500);
	    this.addRouteCar("JC Dawuan", "Subang", 47000);
	    this.addRouteCar("Kertajati", "JC Dawuan", 7000);
	    this.addRouteCar("Palimanan", "Kertajati", 35000);
	    
	    // Jakarta (Cawang) - Cikampek (SS Dawuan) 121.00 km
	    this.addRouteCar("Jakarta", "SS Dawuan", 27000);
	    
	    // Jakarta (Cawang) - Cikampek (SS Dawuan) bidirectly
	    this.addRouteCar("SS Dawuan", "Jakarta", 27000);
	    
        // ========== Branching at JC Dawuan Intersection ==========
	    // JC Dawuan - Cileunyi 59.0 km
	    this.addRouteCar("JC Dawuan", "Sumedang", 42500);
	    this.addRouteCar("Sumedang", "Cileunyi", 36500);
	    
	    // JC Dawuan - Cileunyi bidirectly
	    this.addRouteCar("Sumedang", "JC Dawuan", 42500);
	    this.addRouteCar("Cileunyi", "Sumedang", 36500);
	    
	    // Cileunyi - SS Padalarang 35.20 km
	    this.addRouteCar("Cileunyi", "Bandung", 8000); // 29 km
	    this.addRouteCar("Bandung", "SS Padalarang", 2500); // 6.2 km
	    
	    // Cileunyi - SS Padalarang Bidirectly
	    this.addRouteCar("Bandung", "Cileunyi", 8000);
	    this.addRouteCar("SS Padalarang", "Bandung", 2500);
	    
	    // SS Padalarang - SS Dawuan (Simpang 3 Cikampek) 58.50 km
	    this.addRouteCar("SS Padalarang", "Purwakarta", 30500);
	    this.addRouteCar("Purwakarta", "SS Dawuan", 14500);
	    
	    // SS Padalarang - SS Dawuan (Simpang 3 Cikampek) bidirectly
	    this.addRouteCar("Purwakarta", "SS Padalarang", 30500);
	    this.addRouteCar("SS Dawuan", "Purwakarta", 14500);
    }
    
    static initializeTruckNetwork() {
        // TRUCK (Golongan 2) - From Java file
        // Forward routes
        this.addRouteTruck("Surabaya", "Warugunung", 14000);
        this.addRouteTruck("Warugunung", "Mojokerto", 57000);
        this.addRouteTruck("Mojokerto", "Mojokerto Barat", 11500);
        this.addRouteTruck("Mojokerto Barat", "Jombang", 45500);
        this.addRouteTruck("Jombang", "Kertosono", 33500);
        this.addRouteTruck("Kertosono", "Nganjuk", 42500);
        this.addRouteTruck("Nganjuk", "Caruban", 61000);
        this.addRouteTruck("Caruban", "Madiun", 14500);
        this.addRouteTruck("Madiun", "Klitik", 34500);
        this.addRouteTruck("Klitik", "Ngawi", 10500);
        this.addRouteTruck("Ngawi", "Sragen Timur", 93000);
        this.addRouteTruck("Sragen Timur", "Sragen", 45000);
        this.addRouteTruck("Sragen", "Karanganyar", 37500);
        this.addRouteTruck("Karanganyar", "Purwodadi", 20500);
        this.addRouteTruck("Purwodadi", "Solo", 7000);
        this.addRouteTruck("Solo", "Bandara Adi Soemarmo", 17500);
        this.addRouteTruck("Bandara Adi Soemarmo", "Colomadu", 13000);
        this.addRouteTruck("Colomadu", "Kartasura", 1500);
        this.addRouteTruck("Kartasura", "Klaten", 63000);
        this.addRouteTruck("Klaten", "Prambanan", 22500);

        // Reverse routes
        this.addRouteTruck("Warugunung", "Surabaya", 14000);
        this.addRouteTruck("Mojokerto", "Warugunung", 57000);
        this.addRouteTruck("Mojokerto Barat", "Mojokerto", 11500);
        this.addRouteTruck("Jombang", "Mojokerto Barat", 45500);
        this.addRouteTruck("Kertosono", "Jombang", 33500);
        this.addRouteTruck("Nganjuk", "Kertosono", 42500);
        this.addRouteTruck("Caruban", "Nganjuk", 61000);
        this.addRouteTruck("Madiun", "Caruban", 14500);
        this.addRouteTruck("Klitik", "Madiun", 34500);
        this.addRouteTruck("Ngawi", "Klitik", 10500);
        this.addRouteTruck("Sragen Timur", "Ngawi", 93000);
        this.addRouteTruck("Sragen", "Sragen Timur", 45000);
        this.addRouteTruck("Karanganyar", "Sragen", 37500);
        this.addRouteTruck("Purwodadi", "Karanganyar", 20500);
        this.addRouteTruck("Solo", "Purwodadi", 7000);
        this.addRouteTruck("Bandara Adi Soemarmo", "Solo", 17500);
        this.addRouteTruck("Colomadu", "Bandara Adi Soemarmo", 13000);
        this.addRouteTruck("Kartasura", "Colomadu", 1500);
        this.addRouteTruck("Klaten", "Kartasura", 63000);
        this.addRouteTruck("Prambanan", "Klaten", 22500);

        // Kartasura-Semarang
        this.addRouteTruck("Kartasura", "Semarang", 127500);
        this.addRouteTruck("Semarang", "Kartasura", 127500);
        this.addRouteTruck("Klaten", "Semarang", 190500);
        this.addRouteTruck("Semarang", "Klaten", 190500);

        // Surabaya-Gempol
        this.addRouteTruck("Surabaya", "Porong", 16500);
        this.addRouteTruck("Porong", "Kejapanan", 10000);
        this.addRouteTruck("Kejapanan", "Gempol", 6000);
        this.addRouteTruck("Gempol", "Pasuruan", 46500);
        this.addRouteTruck("Pasuruan", "Grati", 30500);
        this.addRouteTruck("Grati", "Tongas", 25500);
        this.addRouteTruck("Tongas", "Probolinggo Barat", 14000);
        this.addRouteTruck("Probolinggo Barat", "Probolinggo Timur", 21000);
        this.addRouteTruck("Probolinggo Timur", "Gending", 18000);

        // Bidirectional
        this.addRouteTruck("Porong", "Surabaya", 16500);
        this.addRouteTruck("Kejapanan", "Porong", 10000);
        this.addRouteTruck("Gempol", "Kejapanan", 6000);
        this.addRouteTruck("Pasuruan", "Gempol", 46500);
        this.addRouteTruck("Grati", "Pasuruan", 30500);
        this.addRouteTruck("Tongas", "Grati", 25500);
        this.addRouteTruck("Probolinggo Barat", "Tongas", 14000);
        this.addRouteTruck("Probolinggo Timur", "Probolinggo Barat", 21000);
        this.addRouteTruck("Gending", "Probolinggo Timur", 18000);

        // Gempol-Malang
        this.addRouteTruck("Gempol", "Pandaan", 23500);
        this.addRouteTruck("Pandaan", "Gempol", 23500);
        this.addRouteTruck("Pandaan", "Lawang", 35000);
        this.addRouteTruck("Lawang", "Singosari", 10500);
        this.addRouteTruck("Singosari", "Malang", 11500);
        this.addRouteTruck("Lawang", "Pandaan", 35000);
        this.addRouteTruck("Singosari", "Lawang", 10500);
        this.addRouteTruck("Malang", "Singosari", 11500);

        // Alternative Pasuruan-Pandaan
        this.addRouteTruck("Pasuruan", "Pandaan", 38500);
        this.addRouteTruck("Pandaan", "Pasuruan", 38500);

        // Semarang - Kalikangkung 24.75 km
     	this.addRouteTruck("Semarang", "Kalikangkung", 8500);
     	
     	// Semarang - Kalikangkung bidirectly
     	this.addRouteTruck("Kalikangkung", "Semarang", 8500);
     
     	// Kalikangkung - Batang 75.00 km
     	this.addRouteTruck("Batang", "Weleri", 88000);
     	this.addRouteTruck("Weleri", "Kendal", 24500);
     	this.addRouteTruck("Kendal", "kaliwungu", 30000);
     	this.addRouteTruck("Kaliwungu", "Kalikangkung", 25000);
     	
     	// Kalikangkung - Batang bidirectly
     	this.addRouteTruck("Weleri", "Batang", 88000);
     	this.addRouteTruck("Kendal", "Weleri", 24500);
     	this.addRouteTruck("Kaliwungu", "Kendal", 30000);
     	this.addRouteTruck("Kalikangkung", "Kaliwungu", 25000);
     	
     	// Batang - Pemalang 39.20 km
     	this.addRouteTruck("Pemalang", "Pekalongan", 49500);
     	this.addRouteTruck("Pekalongan", "Batang", 30500);
     	
     	// Batang - Pemalang bidirectly
     	this.addRouteTruck("Pekalongan", "Pemalang", 49500);
     	this.addRouteTruck("Batang", "Pekalongan", 30500);
     	
     	// Pejagan - Pemalang 57.50 km
     	this.addRouteTruck("Pejagan", "Brebes Timur", 35000);
     	this.addRouteTruck("Brebes Timur", "Tegal Timur", 18000);
     	this.addRouteTruck("Tegal Timur", "Pemalang", 46500);
     	
     	// Pejagan - Pemalang bidirectly
     	this.addRouteTruck("Brebes Timur", "Pejagan", 35000);
     	this.addRouteTruck("Tegal Timur", "Brebes Timur", 18000);
     	this.addRouteTruck("Pemalang", "Tegal Timur", 46500);
     	
     	// Kanci - Pejagan 35 km
     	this.addRouteTruck("Kanci", "Pejagan", 47500);
     	
     	// Kanci - Pejagan bidirectly
     	this.addRouteTruck("Pejagan", "Kanci", 47500);
     	
     	// Palimanan - Kanci 26.30 km
     	this.addRouteTruck("Palimanan", "Cirebon", 10000);
     	this.addRouteTruck("Cirebon", "Kanci", 9500);
     	
     	// Palimanan - Kanci bidirectly
     	this.addRouteTruck("Cirebon", "Palimanan", 10000);
     	this.addRouteTruck("Kanci", "Cirebon", 9500);
     	
     	// Cikopo (SS Dawuan) - Palimanan 116.75 km
     	this.addRouteTruck("SS Dawuan", "kalijati", 50500);
     	this.addRouteTruck("Kalijati", "Subang", 21000);
     	this.addRouteTruck("Subang", "JC Dawuan", 77500);
     	this.addRouteTruck("JC Dawuan", "Kertajati", 11000);
     	this.addRouteTruck("Kertajati", "Palimanan", 57500);
     	
     	// Cikopo (SS Dawuan) - Palimanan bidirectly
     	this.addRouteTruck("Kalijati", "SS Dawuan", 50500);
     	this.addRouteTruck("Subang", "Kalijati", 21000);
     	this.addRouteTruck("JC Dawuan", "Subang", 77500);
     	this.addRouteTruck("Kertajati", "JC Dawuan", 11000);
     	this.addRouteTruck("Palimanan", "Kertajati", 57500);
     	
     	// Jakarta (Cawang) - Cikampek (SS Dawuan) 121.00 km
     	this.addRouteTruck("Jakarta", "SS Dawuan", 40500);
     	
     	// Jakarta (Cawang) - Cikampek (SS Dawuan) bidirectly
     	this.addRouteTruck("SS Dawuan", "Jakarta", 40500);
     	
        // ========== Branching at JC Dawuan Intersection ==========
     	// JC Dawuan - Cileunyi 59.0 km
     	this.addRouteTruck("JC Dawuan", "Sumedang", 63500); 
     	this.addRouteTruck("Sumedang", "Cileunyi", 54500); 
     	
     	// JC Dawuan - Cileunyi bidirectly
     	this.addRouteTruck("Sumedang", "JC Dawuan", 63500);
     	this.addRouteTruck("Cileunyi", "Sumedang", 54500);
     	
     	// Cileunyi - SS Padalarang 35.20 km
     	this.addRouteTruck("Cileunyi", "Bandung", 14000); 
     	this.addRouteTruck("Bandung", "SS Padalarang", 4000); 
     	
     	// Cileunyi - SS Padalarang Bidirectly
     	this.addRouteTruck("Bandung", "Cileunyi", 14000);
     	this.addRouteTruck("SS Padalarang", "Bandung", 4000);
     	
     	// SS Padalarang - SS Dawuan (Simpang 3 Cikampek) 58.50 km
     	this.addRouteTruck("SS Padalarang", "Purwakarta", 51500); 
     	this.addRouteTruck("Purwakarta", "SS Dawuan", 24500); 
     	
     	// SS Padalarang - SS Dawuan (Simpang 3 Cikampek) bidirectly
     	this.addRouteTruck("Purwakarta", "SS Padalarang", 51500); 
     	this.addRouteTruck("SS Dawuan", "Purwakarta", 24500); 
    }
    
    static initializeFusoNetwork() {
        // FUSO (Golongan 3) - From Java file
        // Forward routes
        this.addRouteFuso("Surabaya", "Warugunung", 21000);
        this.addRouteFuso("Warugunung", "Mojokerto", 86500);
        this.addRouteFuso("Mojokerto", "Mojokerto Barat", 13500);
        this.addRouteFuso("Mojokerto Barat", "Jombang", 54000);
        this.addRouteFuso("Jombang", "Kertosono", 40000);
        this.addRouteFuso("Kertosono", "Nganjuk", 56500);
        this.addRouteFuso("Nganjuk", "Caruban", 81500);
        this.addRouteFuso("Caruban", "Madiun", 19500);
        this.addRouteFuso("Madiun", "Klitik", 46500);
        this.addRouteFuso("Klitik", "Ngawi", 14500);
        this.addRouteFuso("Ngawi", "Sragen Timur", 124000);
        this.addRouteFuso("Sragen Timur", "Sragen", 59500);
        this.addRouteFuso("Sragen", "Karanganyar", 49500);
        this.addRouteFuso("Karanganyar", "Purwodadi", 27000);
        this.addRouteFuso("Purwodadi", "Solo", 9500);
        this.addRouteFuso("Solo", "Bandara Adi Soemarmo", 23000);
        this.addRouteFuso("Bandara Adi Soemarmo", "Colomadu", 17500);
        this.addRouteFuso("Colomadu", "Kartasura", 2500);
        this.addRouteFuso("Kartasura", "Klaten", 84500);
        this.addRouteFuso("Klaten", "Prambanan", 30000);

        // Reverse routes
        this.addRouteFuso("Warugunung", "Surabaya", 21000);
        this.addRouteFuso("Mojokerto", "Warugunung", 86500);
        this.addRouteFuso("Mojokerto Barat", "Mojokerto", 13500);
        this.addRouteFuso("Jombang", "Mojokerto Barat", 54000);
        this.addRouteFuso("Kertosono", "Jombang", 40000);
        this.addRouteFuso("Nganjuk", "Kertosono", 56500);
        this.addRouteFuso("Caruban", "Nganjuk", 81500);
        this.addRouteFuso("Madiun", "Caruban", 19500);
        this.addRouteFuso("Klitik", "Madiun", 46500);
        this.addRouteFuso("Ngawi", "Klitik", 14500);
        this.addRouteFuso("Sragen Timur", "Ngawi", 124000);
        this.addRouteFuso("Sragen", "Sragen Timur", 59500);
        this.addRouteFuso("Karanganyar", "Sragen", 49500);
        this.addRouteFuso("Purwodadi", "Karanganyar", 27000);
        this.addRouteFuso("Solo", "Purwodadi", 9500);
        this.addRouteFuso("Bandara Adi Soemarmo", "Solo", 23000);
        this.addRouteFuso("Colomadu", "Bandara Adi Soemarmo", 17500);
        this.addRouteFuso("Kartasura", "Colomadu", 2500);
        this.addRouteFuso("Klaten", "Kartasura", 84500);
        this.addRouteFuso("Prambanan", "Klaten", 30000);

        // Kartasura-Semarang
        this.addRouteFuso("Kartasura", "Semarang", 184500);
        this.addRouteFuso("Semarang", "Kartasura", 184500);
        this.addRouteFuso("Klaten", "Semarang", 269000);
        this.addRouteFuso("Semarang", "Klaten", 269000);

        // Surabaya-Gempol
        this.addRouteFuso("Surabaya", "Porong", 20500);
        //this.addRouteFuso("Surabaya", "Sidoarjo", 13500);
        this.addRouteFuso("Porong", "Kejapanan", 12000);
        this.addRouteFuso("Kejapanan", "Gempol", 7000);
        this.addRouteFuso("Gempol", "Pasuruan", 56000);
        this.addRouteFuso("Pasuruan", "Grati", 37000);
        this.addRouteFuso("Grati", "Tongas", 34000);
        this.addRouteFuso("Tongas", "Probolinggo Barat", 18500);
        this.addRouteFuso("Probolinggo Barat", "Probolinggo Timur", 28000);
        this.addRouteFuso("Probolinggo Timur", "Gending", 23500);

        // Bidirectional
        this.addRouteFuso("Porong", "Surabaya", 20500);
        //this.addRouteFuso("Sidoarjo", "Surabaya", 13500);
        this.addRouteFuso("Kejapanan", "Porong", 12000);
        this.addRouteFuso("Gempol", "Kejapanan", 7000);
        this.addRouteFuso("Pasuruan", "Gempol", 56000);
        this.addRouteFuso("Grati", "Pasuruan", 37000);
        this.addRouteFuso("Tongas", "Grati", 34000);
        this.addRouteFuso("Probolinggo Barat", "Tongas", 18500);
        this.addRouteFuso("Probolinggo Timur", "Probolinggo Barat", 28000);
        this.addRouteFuso("Gending", "Probolinggo Timur", 23500);

        // Gempol-Malang
        this.addRouteFuso("Gempol", "Pandaan", 29500);
        this.addRouteFuso("Pandaan", "Gempol", 29500);
        this.addRouteFuso("Pandaan", "Lawang", 46500);
        this.addRouteFuso("Lawang", "Singosari", 14000);
        this.addRouteFuso("Singosari", "Malang", 15500);
        this.addRouteFuso("Lawang", "Pandaan", 46500);
        this.addRouteFuso("Singosari", "Lawang", 14000);
        this.addRouteFuso("Malang", "Singosari", 15500);

        // Alternative Pasuruan-Pandaan
        this.addRouteFuso("Pasuruan", "Pandaan", 38500);
        this.addRouteFuso("Pandaan", "Pasuruan", 38500);

        // Semarang - Kalikangkung 24.75 km
    	this.addRouteFuso("Semarang", "Kalikangkung", 11500);
    	
    	// Semarang - Kalikangkung bidirectly
    	this.addRouteFuso("Kalikangkung", "Semarang", 11500);
    
    	// Kalikangkung - Batang 75.00 km
    	this.addRouteFuso("Batang", "Weleri", 117000);
    	this.addRouteFuso("Weleri", "Kendal", 33000);
    	this.addRouteFuso("Kendal", "kaliwungu", 40000);
    	this.addRouteFuso("Kaliwungu", "Kalikangkung", 33000);
    	
    	// Kalikangkung - Batang bidirectly
    	this.addRouteFuso("Weleri", "Batang", 117000);
    	this.addRouteFuso("Kendal", "Weleri", 33000);
    	this.addRouteFuso("Kaliwungu", "Kendal", 40000);
    	this.addRouteFuso("Kalikangkung", "Kaliwungu", 33000);
    	
    	// Batang - Pemalang 39.20 km
    	this.addRouteFuso("Pemalang", "Pekalongan", 66000);
    	this.addRouteFuso("Pekalongan", "Batang", 40500);
    	
    	// Batang - Pemalang bidirectly
    	this.addRouteFuso("Pekalongan", "Pemalang", 66000);
    	this.addRouteFuso("Batang", "Pekalongan", 40500);
    	
    	// Pejagan - Pemalang 57.50 km
    	this.addRouteFuso("Pejagan", "Brebes Timur", 46500);
    	this.addRouteFuso("Brebes Timur", "Tegal Timur", 24000);
    	this.addRouteFuso("Tegal Timur", "Pemalang", 62000);
    	
    	// Pejagan - Pemalang bidirectly
    	this.addRouteFuso("Brebes Timur", "Pejagan", 46500);
    	this.addRouteFuso("Tegal Timur", "Brebes Timur", 24000);
    	this.addRouteFuso("Pemalang", "Tegal Timur", 62000);
    	
    	// Kanci - Pejagan 35 km
    	this.addRouteFuso("Kanci", "Pejagan", 63500);
    	
    	// Kanci - Pejagan bidirectly
    	this.addRouteFuso("Pejagan", "Kanci", 63500);
    	
    	// Palimanan - Kanci 26.30 km
    	this.addRouteFuso("Palimanan", "Cirebon", 16000);
    	this.addRouteFuso("Cirebon", "Kanci", 16000);
    	
    	// Palimanan - Kanci bidirectly
    	this.addRouteFuso("Cirebon", "Palimanan", 16000);
    	this.addRouteFuso("Kanci", "Cirebon", 16000);
    	
    	// Cikopo (SS Dawuan) - Palimanan 116.75 km
    	this.addRouteFuso("SS Dawuan", "kalijati", 63500);
    	this.addRouteFuso("Kalijati", "Subang", 26000);
    	this.addRouteFuso("Subang", " JC Dawuan", 97500);
    	this.addRouteFuso("JC Dawuan", "Kertajati", 14000);
    	this.addRouteFuso("Kertajati", "Palimanan", 72000);
    	
    	// Cikopo (SS Dawuan) - Palimanan bidirectly
    	this.addRouteFuso("Kalijati", "SS Dawuan", 63500);
    	this.addRouteFuso("Subang", "Kalijati", 26000);
    	this.addRouteFuso("JC Dawuan", " Subang", 97500);
    	this.addRouteFuso("Kertajati", "JC Dawuan", 14000);
    	this.addRouteFuso("Palimanan", "Kertajati", 72000);
    	
    	// Jakarta (Cawang) - Cikampek (SS Dawuan) 121.00 km
    	this.addRouteFuso("Jakarta", "SS Dawuan", 54000);
    	
    	// Jakarta (Cawang) - Cikampek (SS Dawuan) bidirectly
    	this.addRouteFuso("SS Dawuan", "Jakarta", 54000);
    	
        // ========== Branching at JC Dawuan Intersection ==========
    	// JC Dawuan - Cileunyi 59.0 km
    	this.addRouteFuso("JC Dawuan", "Sumedang", 85000);
    	this.addRouteFuso("Sumedang", "Cileunyi", 72500);
    	
    	// JC Dawuan - Cileunyi bidirectly
    	this.addRouteFuso("Sumedang", "JC Dawuan", 85000);
    	this.addRouteFuso("Cileunyi", "Sumedang", 72500);
    	
    	// Cileunyi - SS Padalarang 35.20 km
    	this.addRouteFuso("Cileunyi", "Bandung", 19000);
    	this.addRouteFuso("Bandung", "SS Padalarang",5500);
    	
    	// Cileunyi - SS Padalarang Bidirectly
    	this.addRouteFuso("Bandung", "Cileunyi", 19000);
    	this.addRouteFuso("SS Padalarang", "Bandung", 5500);
    	
    	// SS Padalarang - SS Dawuan (Simpang 3 Cikampek) 58.50 km
    	this.addRouteFuso("SS Padalarang", "Purwakarta", 74500); 
    	this.addRouteFuso("Purwakarta", "SS Dawuan", 35500);
    	
    	// SS Padalarang - SS Dawuan (Simpang 3 Cikampek) bidirectly
    	this.addRouteFuso("Purwakarta", "SS Padalarang", 74500); 
    	this.addRouteFuso("SS Dawuan", "Purwakarta", 35500);
    }
    
    static addRouteCar(origin, destination, cost) {
        if (!this.tollNetworkCar.has(origin)) {
            this.tollNetworkCar.set(origin, []);
        }
        this.tollNetworkCar.get(origin).push(new Route(destination, cost));
    }
    
    static addRouteTruck(origin, destination, cost) {
        if (!this.tollNetworkTruck.has(origin)) {
            this.tollNetworkTruck.set(origin, []);
        }
        this.tollNetworkTruck.get(origin).push(new Route(destination, cost));
    }
    
    static addRouteFuso(origin, destination, cost) {
        if (!this.tollNetworkFuso.has(origin)) {
            this.tollNetworkFuso.set(origin, []);
        }
        this.tollNetworkFuso.get(origin).push(new Route(destination, cost));
    }
    
    static getNormalizedCity(inputCity, network) {

        const cityLower = inputCity.toLowerCase();
        // Try exact match first
        // if (network.has(inputCity)) {
        //     return inputCity;
        // }
        
        // // Try case-insensitive match
        // for (const city of network.keys()) {
        //     if (city.toLowerCase() === inputCity.toLowerCase()) {
        //         return city;
        //     }
        // }

        for(const origin of network.keys()){
            if (origin.toLowerCase() === cityLower){
                return origin;
            }
        }

        for(const routes of network.values()){
            for(const route of routes){
                if(route.destination.toLowerCase() === cityLower){
                    return route.destination;
                }
            }
        }
        
        return null; // City not found
    }

    static analyzeRoute(origin, destination, vehicleType) {
        let network;
        
        if (vehicleType.name === "FUSO") {
            network = this.tollNetworkFuso;
        } else if (vehicleType.name === "Box Truck") {
            network = this.tollNetworkTruck;
        } else {
            network = this.tollNetworkCar;
        }
        
        // Normalize city names to handle case-insensitivity
        const normalizedOrigin = this.getNormalizedCity(origin, network);
        const normalizedDestination = this.getNormalizedCity(destination, network);
        
        if (!normalizedOrigin || !normalizedDestination) {
            return null;
        }
        
        const result = this.calculateRoute(normalizedOrigin, normalizedDestination, network);
        
        if (result === null) {
            return null;
        }
        
        const path = result.path;
        const totalCost = result.cost;
        
        const analysis = new RouteAnalysis(path, totalCost, vehicleType);
        
        for (let i = 0; i < path.length - 1; i++) {
            const from = path[i];
            const to = path[i + 1];
            const segmentCost = this.getTollCostBetween(from, to, network);
            const distance = this.getSegmentDistance(from, to);
            
            const commonSections = this.findCommonSections(from, to);
            let sectionName = "Unknown Section";
            let sectionType = "Point-to-Point";
            
            if (commonSections.length > 0) {
                sectionName = commonSections[0];
                sectionType = "Section";
            }
            
            const segment = new SegmentDetail(from, to, segmentCost, distance, 
                                             sectionType, sectionName);
            analysis.segments.push(segment);
        }
        
        return analysis;
    }
    
    static findCommonSections(from, to) {
        const fromSections = this.POINT_TO_SECTIONS.get(from) || [];
        const toSections = this.POINT_TO_SECTIONS.get(to) || [];
        
        return fromSections.filter(section => toSections.includes(section));
    }
    
    static getSegmentDistance(from, to) {
        const commonSections = this.findCommonSections(from, to);
        
        if (commonSections.length > 0) {
            const sectionName = commonSections[0];
            const totalSectionDistance = this.OFFICIAL_SECTIONS.get(sectionName) || 0;
            const sectionTotalCost = this.SECTION_TOTAL_COSTS.get(sectionName) || 1;
            const segmentCost = this.getTollCostBetween(from, to, this.tollNetworkCar);
            
            if (sectionTotalCost > 0) {
                const proportionalDistance = (segmentCost / sectionTotalCost) * totalSectionDistance;
                return Math.round(proportionalDistance * 100) / 100;
            }
        }
        
        return 0;
    }
    
    static calculateSegmentDistanceForPath(path) {
        let totalDistance = 0.0;
        for (let i = 0; i < path.length - 1; i++) {
            totalDistance += this.getSegmentDistance(path[i], path[i + 1]);
        }
        return totalDistance;
    }
    
    static getTollCostBetween(from, to, network = null) {
        if (network === null) {
            network = this.tollNetworkCar;
        }
        
        if (network.has(from)) {
            const routes = network.get(from);
            for (const route of routes) {
                if (route.destination === to) {
                    return route.cost;
                }
            }
        }
        return 0;
    }

    static calculateRoute(origin, destination, network) {
        // BFS to find a path from origin to destination
        const queue = [];
        const visited = new Set();
        const parent = new Map();
        const cost = new Map();
        
        queue.push(origin);
        visited.add(origin);
        cost.set(origin, 0);
        parent.set(origin, null);
        
        while (queue.length > 0) {
            const currentCity = queue.shift();
            
            if (currentCity === destination) {
                // Reconstruct path
                const path = [];
                let city = destination;
                let totalCost = 0;
                
                while (city !== null) {
                    path.unshift(city);
                    if (parent.get(city) !== null) {
                        // Find the cost of edge from parent to current city
                        const parentCity = parent.get(city);
                        const routes = network.get(parentCity);
                        for (const route of routes) {
                            if (route.destination === city) {
                                totalCost += route.cost;
                                break;
                            }
                        }
                    }
                    city = parent.get(city);
                }
                
                return {
                    path: path,
                    cost: totalCost
                };
            }
            
            if (!network.has(currentCity)) {
                continue;
            }
            
            const routes = network.get(currentCity);
            for (const route of routes) {
                if (!visited.has(route.destination)) {
                    visited.add(route.destination);
                    parent.set(route.destination, currentCity);
                    queue.push(route.destination);
                }
            }
        }
        
        return null; // No path found
    }
    
    static getAvailableCities() {
        const cities = Array.from(this.tollNetworkCar.keys());
        cities.sort();
        return cities;
    }
    
    static isValidCity(city) {
        return this.tollNetworkCar.has(city);
    }
    
    static formatCurrency(amount) {
        return amount.toLocaleString('id-ID');
    }
    
    static formatDoubleCurrency(amount) {
        return Math.round(amount).toLocaleString('id-ID');
    }

    static getDriverSalary(vehicleName) {
        if (vehicleName === "Blind Van") {
            return 100000;
        } else if (vehicleName === "Box Truck") {
            return 150000;
        } else if (vehicleName === "FUSO") {
            return 180000;
        }
        return 0;
    }
}

export default TollCalculator;