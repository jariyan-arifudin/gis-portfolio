/*
  DATA & KONFIGURASI KONTEN (ID / EN)
  Edit file ini untuk menambah/mengubah proyek, profil, atau riwayat pengalaman.
*/
window.UI = {
  id: {
    pageTitle: "Jariyan Arifudin | Portofolio GIS, Penginderaan Jauh & Pemetaan UAV",
    navProjects: "Proyek",
    navAbout: "Tentang",
    navContact: "Kontak",
    navCv: "Unduh CV ↓",
    themeDark: "Gelap",
    themeLight: "Terang",
    specFieldDt: "Bidang Keahlian",
    specFieldDd: "GIS, Penginderaan Jauh, Pemetaan UAV",
    specBgDt: "Pendidikan",
    specBgDd: "Geografi Lingkungan, UGM",
    specCountDt: "Total Proyek",
    secProjects: "Proyek Pilihan",
    secAbout: "Tentang",
    secContact: "Kontak",
    thNo: "No",
    thProj: "Proyek",
    thLoc: "Lokasi",
    thYr: "Tahun",
    allFilter: "Semua",
    projUnit: "proyek",
    ofWord: "dari",
    bmMinimal: "Minimal",
    bmTopo: "Topografi",
    bmSat: "Satelit",
    resetMap: "Reset",
    zoomIn: "Perbesar",
    zoomOut: "Perkecil",
    figSpread: "Gbr. 1: Sebaran lokasi proyek",
    ptsUnit: "lokasi",
    projPrefix: "Proyek",
    openPopup: "Lihat Detail →",
    hemiN: "LU", hemiS: "LS", hemiE: "BT", hemiW: "BB",
    hdrRole: "GIS, Penginderaan Jauh, Pemetaan UAV",
    hdrOpen: "Terbuka untuk peluang kerja",
    aboutRole: "GIS, Penginderaan Jauh, Pemetaan UAV",
    aboutStatus: "Lulusan Geografi Lingkungan UGM (2026)",
    aboutLoc: "Sleman, Yogyakarta, Indonesia",
    aboutBio: "Lulusan S1 Geografi Lingkungan Universitas Gadjah Mada dengan fokus pada analisis GIS, penginderaan jauh, dan fotogrametri UAV untuk proyek instansi pemerintah (KLH/BPLH, Kementerian Pertanian) maupun swasta, mulai dari klasifikasi mangrove untuk Peta Mangrove Nasional 2025 hingga digitasi tapak bangunan untuk model 3D kota dan survei topografi drone. Berpengalaman penuh mulai dari survei lapangan GNSS, drone UAV, dan pemetaan gua karst (15+ gua disurvei, termasuk pemetaan SLAM LiDAR dan ekspedisi riset Pulau Bawean) hingga kontrol kualitas data spasial, pemodelan permukaan LiDAR, serta otomasi analisis menggunakan ArcGIS Pro, QGIS, Python, dan Google Earth Engine. Juga aktif sebagai asisten praktikum (66 mahasiswa) dan asisten pelatihan ArcGIS Pro, dengan minat pada teknologi drone, ekspedisi lapangan, dan edukasi geografi. Terbuka untuk peluang kerja penuh waktu dan kolaborasi proyek.",
    stats: [
      { val: "13", label: "Proyek GIS & Survei" },
      { val: "15+", label: "Gua Karst Disurvei" },
      { val: "66", label: "Mahasiswa Dibimbing" }
    ],
    groups: [
      {
        title: "Pendidikan & Pelatihan",
        rows: [
          ["S1 Geografi Lingkungan", "Universitas Gadjah Mada (UGM)", "2022-2026, Skripsi: Hotspot Kebakaran & Kekeringan SPI Jambi (2010-2020)"],
          ["Pelatihan Khusus", "Batimetri, GNSS & LiDAR", "Pengolahan data batimetri, pemosisian GNSS, dan pemodelan permukaan LiDAR"]
        ]
      },
      {
        title: "Pengalaman",
        rows: [
          ["GIS Digitization Specialist", "PT Geo Survey Persada Indonesia", "Nov 2025, Digitasi tapak bangunan 216 ha (pemodelan 3D Kota Cirebon)"],
          ["GIS Mapping Assistant", "CV Hycon Andrameda", "Okt-Nov 2025, Konversi DWG ke SHP & layout peta proyek Kementerian Pertanian"],
          ["Remote Sensing Analyst", "Kementerian Lingkungan Hidup (KLH/BPLH)", "Sep-Okt 2025, Interpretasi Sentinel & klasifikasi mangrove Maluku (Peta Mangrove Nasional 2025)"],
          ["GIS Training Assistant", "Geoaccess Indonesia", "Nov 2025, Pelatihan ArcGIS Pro bagi Dinas Kelautan & Perikanan Prov. Kaltim"],
          ["Cave Surveyor", "CV Dipantara", "Agu 2025, Inventarisasi fisik, hidrologi & biospeleologi gua Karst Gunungkidul"],
          ["Data Entry Customer Expert", "Teleperformance Indonesia", "Nov-Des 2025, Verifikasi & entri data lokasi pelanggan skala nasional"],
          ["Asisten Praktikum", "Fakultas Geografi UGM", "Agu 2025-Jul 2026, Geohidrologi, Geomorfologi & Hidrometeorologi (66 mahasiswa)"]
        ]
      },
      {
        title: "Keahlian",
        rows: [
          ["GIS & Spasial", "ArcGIS Pro, ArcGIS Desktop, QGIS, Survex (Aven), MVPStudio"],
          ["Penginderaan Jauh", "Google Earth Engine, Interpretasi Sentinel, Agisoft Metashape"],
          ["Pemrograman", "Python (Google Colab, Jupyter), RStudio"],
          ["Instrumen Lapangan", "UAV/Drone, GNSS Geodetik (NTRIP), SLAM LiDAR, Total Station, Waterpass"]
        ]
      }
    ],
    ctEmail: "Email",
    ctCv: "Unduh CV",
    footer: "© {yr} Jariyan Arifudin, Datum WGS 84, Peta dasar: MapTiler & OpenStreetMap contributors. Koordinat bertanda ≈ merupakan perkiraan.",
    backAll: "← Kembali ke Proyek",
    notFound: "Proyek tidak ditemukan",
    cellYear: "Tahun",
    cellCat: "Kategori",
    cellCtx: "Konteks",
    cellLoc: "Lokasi",
    cellCoord: "Koordinat",
    cellTools: "Perangkat",
    cellRole: "Peran",
    figLoc: "Gbr. 1: Lokasi proyek, {place}{approx}.",
    approxSuffix: " (perkiraan)",
    secProblem: "Latar Belakang",
    secData: "Sumber Data",
    secMethod: "Metodologi",
    secResult: "Hasil & Keluaran",
    secPhotos: "Dokumentasi Lapangan",
    docSlots: [
      { label: "Layout peta (jika ada)\n(isi di field photos)", caption: "Keterangan: layout peta proyek." },
      { label: "Foto lapangan 1\n(isi di field photos)", caption: "Keterangan: dokumentasi kegiatan lapangan." },
      { label: "Foto lapangan 2\n(isi di field photos)", caption: "Keterangan: dokumentasi kondisi lokasi." }
    ]
  },
  en: {
    pageTitle: "Jariyan Arifudin | GIS, Remote Sensing & UAV Mapping Portfolio",
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    navCv: "Download CV ↓",
    themeDark: "Dark",
    themeLight: "Light",
    specFieldDt: "Specialties",
    specFieldDd: "GIS, Remote Sensing, UAV Photogrammetry",
    specBgDt: "Education",
    specBgDd: "Environmental Geography, UGM",
    specCountDt: "Projects",
    secProjects: "Selected Projects",
    secAbout: "About",
    secContact: "Contact",
    thNo: "No",
    thProj: "Project",
    thLoc: "Location",
    thYr: "Year",
    allFilter: "All",
    projUnit: "projects",
    ofWord: "of",
    bmMinimal: "Minimal",
    bmTopo: "Topographic",
    bmSat: "Satellite",
    resetMap: "Reset",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    figSpread: "Fig. 1: Project site distribution",
    ptsUnit: "sites",
    projPrefix: "Project",
    openPopup: "View Case Study →",
    hemiN: "N", hemiS: "S", hemiE: "E", hemiW: "W",
    hdrRole: "GIS, Remote Sensing, UAV Photogrammetry",
    hdrOpen: "Open to work",
    aboutRole: "GIS, Remote Sensing, UAV Photogrammetry",
    aboutStatus: "Environmental Geography Graduate, UGM (2026)",
    aboutLoc: "Sleman, Yogyakarta, Indonesia",
    aboutBio: "Environmental Geography graduate from Universitas Gadjah Mada specializing in GIS analysis, remote sensing, and UAV photogrammetry for government (Ministry of Environment and Forestry, Ministry of Agriculture) and private-sector projects, from mangrove classification for the 2025 National Mangrove Map to building footprint digitizing for a 3D city model and drone topographic surveys. Experienced across the end-to-end geospatial workflow, from GNSS, UAV, and karst cave fieldwork (15+ caves surveyed, including SLAM LiDAR mapping and a Bawean Island research expedition) to spatial QC, LiDAR surface modeling, and automated analysis in ArcGIS Pro, QGIS, Python, and Google Earth Engine. Also a practicum teaching assistant (66 students) and ArcGIS Pro training assistant, with interests in drone technology, field expeditions, and geographic education. Open to full-time roles and project collaborations.",
    stats: [
      { val: "13", label: "GIS & Survey Projects" },
      { val: "15+", label: "Karst Caves Surveyed" },
      { val: "66", label: "Students Mentored" }
    ],
    groups: [
      {
        title: "Education & Training",
        rows: [
          ["B.Sc. Environmental Geography", "Universitas Gadjah Mada (UGM)", "2022-2026, Thesis: Forest Fire Hotspots & SPI Drought in Jambi (2010-2020)"],
          ["Specialized Training", "Bathymetry, GNSS & LiDAR", "Bathymetric data processing, GNSS positioning & LiDAR surface modeling"]
        ]
      },
      {
        title: "Experience",
        rows: [
          ["GIS Digitization Specialist", "PT Geo Survey Persada Indonesia", "Nov 2025, Digitized 216 ha of building footprints for Cirebon 3D city modeling"],
          ["GIS Mapping Assistant", "CV Hycon Andrameda", "Oct-Nov 2025, Converted DWG to SHP & cartographic layouts for Ministry of Agriculture"],
          ["Remote Sensing Analyst", "Ministry of Environment (KLH/BPLH)", "Sep-Oct 2025, Sentinel mangrove classification in Maluku (2025 National Mangrove Map)"],
          ["GIS Training Assistant", "Geoaccess Indonesia", "Nov 2025, ArcGIS Pro training for East Kalimantan Marine & Fisheries Office"],
          ["Cave Surveyor", "CV Dipantara", "Aug 2025, Physical, hydrological & biospeleological survey across Gunungkidul caves"],
          ["Data Entry Customer Expert", "Teleperformance Indonesia", "Nov-Dec 2025, High-accuracy customer location verification in national database"],
          ["Practicum Teaching Assistant", "Faculty of Geography, UGM", "Aug 2025-Jul 2026, Geohydrology, Geomorphology & Hydrometeorology (66 students)"]
        ]
      },
      {
        title: "Skills",
        rows: [
          ["GIS & Spatial", "ArcGIS Pro, ArcGIS Desktop, QGIS, Survex (Aven), MVPStudio"],
          ["Remote Sensing", "Google Earth Engine, Sentinel Interpretation, Agisoft Metashape"],
          ["Programming", "Python (Google Colab, Jupyter), RStudio"],
          ["Field Equipment", "UAV/Drone, Geodetic GNSS (NTRIP), SLAM LiDAR, Total Station, Leveling"]
        ]
      }
    ],
    ctEmail: "Email",
    ctCv: "Download CV",
    footer: "© {yr} Jariyan Arifudin, WGS 84 Datum, Basemaps: MapTiler & OpenStreetMap contributors. Coordinates marked ≈ are approximate.",
    backAll: "← Back to Projects",
    notFound: "Project not found",
    cellYear: "Year",
    cellCat: "Category",
    cellCtx: "Context",
    cellLoc: "Location",
    cellCoord: "Coordinates",
    cellTools: "Tools",
    cellRole: "Role",
    figLoc: "Fig. 1: Project site, {place}{approx}.",
    approxSuffix: " (approximate)",
    secProblem: "Background",
    secData: "Data Sources",
    secMethod: "Methodology",
    secResult: "Key Results",
    secPhotos: "Field Documentation",
    docSlots: [
      { label: "Map layout (optional)\n(add in photos field)", caption: "Caption: project map layout." },
      { label: "Field photo 1\n(add in photos field)", caption: "Caption: field survey activity." },
      { label: "Field photo 2\n(add in photos field)", caption: "Caption: site condition documentation." }
    ]
  }
};

window.PROJECTS = [
  {
    slug: "tirta-pulejajar-topografi",
    catKey: "uav",
    year: "2025",
    lat: -8.17, lng: 110.70, approx: true,
    cover: "",
    photos: [
      {
        src: "assets/img/jepitu_1_11zon.png",
        caption: {
          id: "Visualisasi orthomosaic dan DEM pada kawasan Sistem Irigasi Tirta Pulejajar.",
          en: "Orthomosaic and DEM visualization of the Tirta Pulejajar Irrigation System."
        }
      },
      {
        src: "assets/img/jepitu_2_11zon.jpg",
        caption: {
          id: "Pelaksanaan akuisisi data menggunakan UAV di Jepitu, Gunungkidul.",
          en: "UAV-based data acquisition in Jepitu, Gunungkidul."
        }
      },
      {
        src: "assets/img/jepitu_3_11zon.jpg",
        caption: {
          id: "Penyerahan peta elevasi kepada Komunitas KOMBI.",
          en: "Presentation of the elevation map to the KOMBI Community."
        }
      }
    ],
    tools: ["DJI Mini 3 Pro", "Agisoft Metashape", "ArcGIS Pro"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/g9Sbcd7w" }],
    id: {
      title: "Pemetaan Topografi untuk Desain Irigasi Tirta Pulejajar",
      category: "UAV & Fotogrametri",
      context: "Proyek Mandiri",
      place: "Jepitu, Girisubo, Gunungkidul",
      summary: "Pemetaan fotogrametri UAV seluas 11,9 km² untuk peta dasar topografi dan analisis profil medan sistem irigasi gravitasi Tirta Pulejajar.",
      role: "Memimpin pemetaan fotogrametri berbasis UAV seluas 11,9 km² untuk menghasilkan peta dasar topografi beresolusi tinggi. Mengolah 3.264 foto udara menjadi ortofoto 11 cm dan DEM 44 cm di Agisoft Metashape, lalu menganalisis profil medan untuk mendukung desain sistem irigasi berbasis gravitasi.",
      problem: "Menyediakan data topografi yang akurat untuk perencanaan sistem irigasi gravitasi Tirta Pulejajar, mengingat elevasi medan menentukan kelayakan aliran air serta operasional distribusi di lapangan.",
      data: "Primer: foto udara hasil pemetaan fotogrametri drone. Sekunder: file KML jalur pipa sistem irigasi Tirta Pulejajar.",
      table: { caption: "Parameter pengolahan", head: ["Parameter", "Nilai"], rows: [["Cakupan area", "11,9 km²"], ["Jumlah foto udara", "3.264 foto"], ["Resolusi ortofoto", "11 cm"], ["Resolusi DEM", "44 cm"]] },
      method: "Pengolahan fotogrametri untuk menghasilkan ortofoto dan DEM, tumpang susun (overlay) dengan data KML jalur pipa, kemudian layout kartografis menjadi peta kontur dan peta administrasi.",
      result: "Menghasilkan ortofoto dan DEM beresolusi tinggi sebagai dasar analisis profil medan dan acuan teknis perencanaan distribusi air berbasis gravitasi."
    },
    en: {
      title: "Topographic Mapping for Irrigation Design (Tirta Pulejajar System)",
      category: "UAV & Photogrammetry",
      context: "Independent Project",
      place: "Jepitu, Girisubo, Gunungkidul Regency",
      summary: "UAV photogrammetry survey over 11.9 km² producing an 11 cm orthophoto and 44 cm DEM for gravity-fed irrigation planning.",
      role: "Led UAV-based photogrammetric mapping covering 11.9 km² to produce a high-resolution topographic base map. Processed 3,264 aerial images into an 11 cm orthophoto and 44 cm DEM in Agisoft Metashape, then analyzed terrain profiles to support gravity-based irrigation design.",
      problem: "Deliver accurate topographic elevation data for planning the Tirta Pulejajar gravity-fed irrigation system, where terrain relief governs water flow feasibility and operational basemapping.",
      data: "Primary: UAV photogrammetric aerial imagery. Secondary: KML pipeline alignments of the Tirta Pulejajar irrigation network.",
      table: { caption: "Processing parameters", head: ["Parameter", "Value"], rows: [["Coverage area", "11.9 km²"], ["Aerial images", "3,264"], ["Orthophoto resolution", "11 cm"], ["DEM resolution", "44 cm"]] },
      method: "Photogrammetric generation of orthophoto and DEM, overlay with pipeline KML vectors, and cartographic layout into contour and administrative maps.",
      result: "Delivered high-resolution orthophoto and DEM datasets enabling terrain profile analysis and providing the technical foundation for gravity-based water distribution planning."
    }
  },
  {
    slug: "mangrove-pasar-banggi",
    catKey: "uav",
    year: "2025",
    lat: -6.70, lng: 111.36, approx: true,
    cover: "",
    photos: [
      {
        src: "assets/img/rembang_1_11zon.png",
        caption: {
          id: "Hasil orthomosaic kawasan Mangrove Pasar Banggi, Rembang.",
          en: "Orthomosaic of the Pasar Banggi Mangrove Area, Rembang."
        }
      },
      {
        src: "assets/img/rembang_2_11zon.jpg",
        caption: {
          id: "Pelaksanaan akuisisi data menggunakan UAV di kawasan Mangrove Pasar Banggi, Rembang.",
          en: "UAV-based data acquisition in the Pasar Banggi Mangrove Area, Rembang."
        }
      },
      {
        src: "assets/img/rembang_3_11zon.jpg",
        caption: {
          id: "Detail vegetasi mangrove dari perspektif udara (aerial view).",
          en: "Detailed aerial view of mangrove vegetation."
        }
      }
    ],
    tools: ["DJI Mini 3 Pro", "Agisoft Metashape"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gX9cBqgS" }],
    id: {
      title: "Pemetaan Drone Ekosistem Mangrove Pasar Banggi, Rembang",
      category: "UAV & Fotogrametri",
      context: "Penelitian Skripsi",
      place: "Pasar Banggi, Rembang, Jawa Tengah",
      summary: "Survei UAV pada 0,666 km² ekosistem mangrove menghasilkan ortofoto 2,56 cm/piksel dan DEM 5,11 cm/piksel.",
      role: "Melaksanakan survei udara UAV di kawasan mangrove seluas 0,666 km² menggunakan DJI Mini 3 Pro dengan 2.001 foto pada ketinggian rata-rata 66,8 m AGL. Mengolah citra melalui alur fotogrametri penuh di Agisoft Metashape hingga menghasilkan ortofoto 2,56 cm/piksel dan DEM 5,11 cm/piksel di tengah kondisi angin pesisir.",
      problem: "Menyediakan peta dasar beresolusi sangat tinggi untuk identifikasi jenis mangrove serta analisis variasi kerapatan tajuk di seluruh lokasi kajian.",
      data: "Primer: foto udara hasil survei fotogrametri drone.",
      table: { caption: "Parameter akuisisi & keluaran", head: ["Parameter", "Nilai"], rows: [["Luas area", "0,666 km²"], ["Jumlah foto", "2.001 foto"], ["Ketinggian terbang rata-rata", "66,8 m AGL"], ["Resolusi ortofoto", "2,56 cm/piksel"], ["Resolusi DEM", "5,11 cm/piksel"]] },
      method: "Alur pengolahan fotogrametri penuh untuk menghasilkan ortofoto dan Digital Elevation Model (DEM).",
      result: "Menghasilkan ortofoto dan DEM berketelitian sentimeter yang menggambarkan sebaran mangrove dari barat daya ke timur laut (tegakan lebih rapat di sisi selatan dan makin jarang mendekati laut terbuka), sebagai masukan utama klasifikasi jenis dan kerapatan."
    },
    en: {
      title: "Drone Mapping of Pasar Banggi Mangrove Ecosystem, Rembang",
      category: "UAV & Photogrammetry",
      context: "Undergraduate Thesis Research",
      place: "Pasar Banggi, Rembang Regency, Central Java",
      summary: "UAV aerial survey over 0.666 km² of coastal mangrove yielding a 2.56 cm/pixel orthophoto and 5.11 cm/pixel DEM.",
      role: "Conducted a UAV aerial survey over 0.666 km² of mangrove forest using a DJI Mini 3 Pro, capturing 2,001 images at a mean altitude of 66.8 m AGL. Completed the full photogrammetric workflow in Agisoft Metashape to generate a 2.56 cm/pixel orthophoto and 5.11 cm/pixel DEM despite coastal wind conditions.",
      problem: "Produce a centimeter-resolution basemap to support mangrove species identification and canopy density variation analysis across the site.",
      data: "Primary: UAV photogrammetric aerial imagery.",
      table: { caption: "Acquisition & output parameters", head: ["Parameter", "Value"], rows: [["Survey area", "0.666 km²"], ["Images captured", "2,001"], ["Mean flight altitude", "66.8 m AGL"], ["Orthophoto resolution", "2.56 cm/pixel"], ["DEM resolution", "5.11 cm/pixel"]] },
      method: "End-to-end photogrammetric processing to produce orthophoto and Digital Elevation Model (DEM) outputs.",
      result: "Delivered centimeter-accurate orthophoto and DEM data revealing mangrove zonation from southwest to northeast (denser stands southward and sparser canopies near open water), serving as core inputs for classification and density mapping."
    }
  },
  {
    slug: "spi-hotspot-jambi",
    catKey: "spatial",
    year: "2026",
    lat: -1.60, lng: 103.60, approx: true,
    cover: "",
    photos: [
      {
        src: "assets/img/jambi_1.png",
        caption: {
          id: "Korelasi antara tingkat kekeringan berdasarkan berbagai skala waktu SPI dan kepadatan titik panas di Provinsi Jambi.",
          en: "Correlation between drought severity across different SPI timescales and hotspot density in Jambi Province."
        }
      },
      {
        src: "assets/img/jambi_2.png",
        caption: {
          id: "Hubungan antara kelas SPI-3 dan kepadatan titik panas per satuan luas di Provinsi Jambi.",
          en: "Relationship between SPI-3 classes and hotspot density per unit area in Jambi Province."
        }
      },
      {
        src: "assets/img/jambi_3.png",
        caption: {
          id: "Hubungan antara kelas SPI-12 dan kepadatan titik panas per satuan luas di Provinsi Jambi.",
          en: "Relationship between SPI-12 classes and hotspot density per unit area in Jambi Province."
        }
      }
    ],
    tools: ["Python", "Google Colab"],
    links: [{ label: { id: "Repositori GitHub", en: "GitHub Repository" }, url: "https://github.com/jariyan-arifudin/Analisis-SPI-Hotspot-Jambi" }],
    id: {
      title: "Kekeringan Meteorologis (SPI) dan Hotspot Kebakaran Jambi (2010-2020)",
      category: "Analisis Spasial",
      context: "Penelitian Skripsi",
      place: "Provinsi Jambi, Indonesia",
      summary: "Pipeline Python dan korelasi Spearman antara kelas kekeringan SPI-1/3/6/12 dan kepadatan hotspot kebakaran berkepercayaan tinggi.",
      role: "Membangun pipeline Python di Google Colab yang memadukan titik hotspot NASA FIRMS dengan poligon kekeringan SPI-1/3/6/12 melalui spatial join dan normalisasi kepadatan, lalu menjalankan uji korelasi Spearman lintas varian SPI.",
      problem: "Menguji apakah tingkat keparahan kekeringan berkorelasi dengan kemunculan hotspot kebakaran di Jambi menggunakan metrik kepadatan ternormalisasi untuk mengoreksi bias luas area.",
      data: "Titik hotspot NASA FIRMS MODIS (SHP, 2010-2020); data curah hujan satelit CHIRPS; serta data hujan stasiun BWS Sumatera VI (2009-2020) untuk koreksi dan validasi CHIRPS.",
      table: { caption: "Cakupan analisis", head: ["Komponen", "Detail"], rows: [["Periode hotspot", "2010-2020 (kepercayaan tinggi)"], ["Data hujan stasiun", "2009-2020 (BWS Sumatera VI)"], ["Varian indeks", "SPI-1, SPI-3, SPI-6, SPI-12"], ["Uji statistik", "Korelasi Spearman (Google Colab)"]] },
      method: "Koreksi bias CHIRPS dengan data stasiun hujan lengkap 100% melalui beberapa metode lalu divalidasi dengan stasiun parsial untuk memilih metode terbaik. CHIRPS terkoreksi di-downscale dengan interpolasi IDW, diklasifikasikan ke kelas SPI, dihitung kepadatan hotspot per luas raster tiap kelas per bulan, lalu diuji korelasi Spearman.",
      result: "Menghasilkan matriks korelasi SPI-1 hingga SPI-12 beserta dataset spasial dan visualisasi ekspor yang menopang temuan utama skripsi mengenai hubungan kekeringan dan kebakaran."
    },
    en: {
      title: "Meteorological Drought (SPI) and Fire Hotspots, Jambi (2010-2020)",
      category: "Spatial Analysis",
      context: "Undergraduate Thesis Research",
      place: "Jambi Province, Indonesia",
      summary: "Python spatial pipeline correlating SPI-1/3/6/12 drought classes with area-normalized NASA FIRMS fire hotspot density.",
      role: "Built a Python pipeline in Google Colab integrating NASA FIRMS hotspot points with SPI-1/3/6/12 drought polygons via spatial join and density normalization, followed by Spearman correlation across all SPI timescales.",
      problem: "Evaluate whether meteorological drought severity correlates with fire hotspot occurrence in Jambi using an area-normalized density metric to remove polygon-size bias.",
      data: "NASA FIRMS MODIS point shapefiles (2010-2020); CHIRPS rainfall grids; gauge rainfall records from BWS Sumatra VI (2009-2020) for CHIRPS bias correction and validation.",
      table: { caption: "Analysis scope", head: ["Component", "Details"], rows: [["Hotspot record", "2010-2020 (high confidence)"], ["Gauge rainfall", "2009-2020 (BWS Sumatra VI)"], ["Drought indices", "SPI-1, SPI-3, SPI-6, SPI-12"], ["Statistical test", "Spearman correlation (Google Colab)"]] },
      method: "Bias-corrected CHIRPS against 100%-complete gauge stations across candidate methods and validated on partial stations to select the best fit. Downscaled corrected CHIRPS via IDW interpolation, classified SPI zones, computed monthly hotspot density per class area, and ran Spearman correlation.",
      result: "Produced Spearman correlation results across SPI-1 through SPI-12 along with exported spatial datasets and charts supporting the thesis's core drought-fire findings."
    }
  },
  {
    slug: "gua-cerme-imogiri",
    catKey: "speleo",
    year: "2024",
    lat: -7.98, lng: 110.43, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/cerme_1_11zon.png",
    caption: {
      id: "Peta Gua Cerme dalam tampilan denah (plan view).",
      en: "Plan-view map of Cerme Cave."
    }
  },
  {
    src: "assets/img/cerme_2_11zon.jpg",
    caption: {
      id: "Gerbang masuk kawasan Gua Cerme (Google Maps).",
      en: "Entrance gate to the Cerme Cave area (Google Maps)."
    }
  },
  {
    src: "assets/img/cerme_3_11zon.jpg",
    caption: {
      id: "Kondisi lorong di dalam Gua Cerme (Google Maps).",
      en: "Interior passage of Cerme Cave (Google Maps)."
    }
  }
],
    tools: ["Microsoft Excel", "Survex (Aven)", "ArcGIS Pro"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gBknKmbq" }],
    id: {
      title: "Pemetaan Survei Gua Cerme, Imogiri",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Selopamioro, Imogiri, Bantul",
      summary: "Peta tampak atas (plan) Gua Cerme sepanjang 597,32 m melintasi 42 stasiun survei berstandar BCRA Grade 5C (skala 1:1.500).",
      role: "Bertugas sebagai kartografer: memetakan lorong gua sepanjang 597,32 m melintasi 42 stasiun menggunakan kompas Suunto Tandem dan laser distance meter. Tim bekerja dua arah (stasiun 0 ke 42, bertemu di stasiun 28) serta menerapkan metode radial pada ruang besar di stasiun 30.",
      problem: "Menghasilkan peta tampak atas (plan) Gua Cerme berstandar BCRA Grade 5C dengan ketelitian sudut horizontal/vertikal ≤ 1° dan galat posisi stasiun di bawah 10 cm.",
      data: "Primer: hasil pengukuran manual langsung di dalam gua.",
      table: { caption: "Ringkasan survei", head: ["Parameter", "Nilai"], rows: [["Panjang lorong terpetakan", "597,32 m"], ["Jumlah stasiun", "42 (bertemu di stasiun 28)"], ["Instrumen", "Suunto Tandem Compass, Laser Distance Meter"], ["Standar survei", "BCRA Grade 5C (<1°, <10 cm)"], ["Skala peta", "1:1.500"]] },
      method: "Pengukuran azimuth dan kemiringan (inklinasi/deklinasi) memakai Suunto Tandem Compass serta jarak menggunakan laser distance meter dari mulut hingga lorong gua.",
      result: "Menghasilkan peta gua berstandar BCRA Grade 5C berskala 1:1.500 sepanjang 597,32 m dengan koordinasi presisi antarperan shooter, stationer, dan descriptor."
    },
    en: {
      title: "Cave Survey Mapping at Cerme Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Selopamioro, Imogiri, Bantul Regency",
      summary: "BCRA Grade 5C plan map (1:1,500) documenting 597.32 m of cave passage across 42 bidirectional survey stations.",
      role: "Served as cartographer, mapping 597.32 m of passage across 42 survey stations using a Suunto Tandem compass and laser distance meter. The team surveyed bidirectionally (stations 0 to 42, closing at station 28) and used a radial layout to capture a large chamber at station 30.",
      problem: "Produce a top-view (plan) map of Cerme Cave meeting BCRA Grade 5C tolerances: horizontal/vertical angle accuracy within 1° and station position error under 10 cm.",
      data: "Primary: direct underground field survey measurements.",
      table: { caption: "Survey summary", head: ["Parameter", "Value"], rows: [["Mapped passage", "597.32 m"], ["Survey stations", "42 (closed at station 28)"], ["Instruments", "Suunto Tandem Compass, Laser Distance Meter"], ["Survey standard", "BCRA Grade 5C (<1°, <10 cm)"], ["Map scale", "1:1,500"]] },
      method: "Measured azimuth and inclination/declination angles with a Suunto Tandem Compass and distances with a laser distance meter throughout the entrance and main passages.",
      result: "Delivered a Grade 5C BCRA-standard cave map (1:1,500) covering 597.32 m of passage, showcasing precision surveying and tight team coordination across shooter, stationer, and descriptor roles."
    }
  },
  {
    slug: "hidrologi-gua-nguwik",
    catKey: "speleo",
    year: "2026",
    lat: -7.76, lng: 110.00, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/nguwik_1_11zon.jpg",
    caption: {
      id: "Tim survei saat melakukan penelusuran di dalam Gua Nguwik.",
      en: "Survey team conducting cave exploration inside Nguwik Cave."
    }
  },
  {
    src: "assets/img/nguwik_2_11zon.jpg",
    caption: {
      id: "Pengukuran kedalaman air dari permukaan air hingga lantai gua.",
      en: "Measurement of water depth from the water surface to the cave floor."
    }
  },
  {
    src: "assets/img/nguwik_3_11zon.jpg",
    caption: {
      id: "Pengukuran kecepatan aliran air di sepanjang lantai gua.",
      en: "Measurement of water flow velocity along the cave floor."
    }
  }
],
    tools: ["Meteran (Tape Measure)", "Microsoft Excel", "Peta Gua Sebelumnya"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gqzAM6xf" }],
    id: {
      title: "Survei Hidrologi dan Pengukuran Debit Gua Nguwik",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Donorejo, Kaligesing, Purworejo",
      summary: "Pengukuran kedalaman lorong tergenang 19,3 m dan debit air di 3 stasiun Gua Nguwik untuk cadangan air musim kemarau.",
      role: "Anggota tim 10 orang (ASC, Burung Indonesia, dan warga lokal) pada survei Gua Nguwik. Mengukur kedalaman lorong tergenang sepanjang 19,3 m serta membantu pemindahan peralatan di stasiun 3. Pengukuran debit dilakukan di 3 stasiun memakai metode volumetrik (ST-1 & ST-2) serta pelampung-luas penampang dengan 7 ulangan waktu (ST-3).",
      problem: "Mengidentifikasi sumber air di dalam Gua Nguwik dan mengukur debitnya guna menilai potensi gua sebagai cadangan air alternatif Desa Donorejo saat musim kemarau.",
      data: "Primer: pengukuran lapangan langsung, didukung data sekunder peta Gua Nguwik dari survei sebelumnya untuk perencanaan survei.",
      table: { caption: "Metode pengukuran debit per stasiun", head: ["Stasiun", "Metode"], rows: [["ST-1", "Volumetrik (waktu pengisian wadah)"], ["ST-2", "Volumetrik (waktu pengisian wadah)"], ["ST-3", "Pelampung-luas penampang (bola pingpong, 7 ulangan)"]] },
      method: "Pengukuran detail panjang lorong dan kedalaman air ke lantai gua dengan meteran untuk estimasi volume air, disertai pengukuran debit volumetrik dan pelampung.",
      result: "Debit yang terukur potensial sebagai cadangan sumber air musim kemarau. Seluruh data diserahkan kepada Burung Indonesia sebagai dasar perencanaan pengelolaan dan perlindungan sumber air masyarakat."
    },
    en: {
      title: "Hydrological Survey & Discharge Measurement at Nguwik Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Donorejo, Kaligesing, Purworejo Regency",
      summary: "Depth profiling of a 19.3 m flooded passage and 3-station discharge measurements assessing dry-season water supply potential.",
      role: "Member of a 10-person team (ASC, Burung Indonesia, and local residents) surveying Gua Nguwik. Measured the depth of a 19.3 m flooded passage and assisted gear transfer at station 3. Discharge was gauged at 3 stations via volumetric timing (ST-1 & ST-2) and the float-area method with 7 timed runs (ST-3).",
      problem: "Locate subterranean water sources inside Gua Nguwik and measure discharge to evaluate the cave as a dry-season water reserve for Donorejo Village.",
      data: "Primary field measurements supported by a secondary cave map from a prior survey for logistics and planning.",
      table: { caption: "Discharge measurement methods", head: ["Station", "Method"], rows: [["ST-1", "Volumetric (container fill timing)"], ["ST-2", "Volumetric (container fill timing)"], ["ST-3", "Float-area method (ping-pong ball, 7 timed runs)"]] },
      method: "Detailed tape-measure profiling of passage length and water depth to cave floor for volume estimation, combined with volumetric and float-area discharge timing.",
      result: "Measured discharge proved promising as a dry-season water reserve. All datasets were delivered to Burung Indonesia to inform community water management and catchment protection."
    }
  },
  {
    slug: "slam-lidar-gua-seropan",
    catKey: "speleo",
    year: "2026",
    lat: -8.00, lng: 110.65, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/seropan_1_11zon.jpg",
    caption: {
      id: "Tim survei sebelum melaksanakan pemetaan 3D Gua Seropan menggunakan teknologi SLAM LiDAR.",
      en: "Survey team preparing for 3D cave mapping of Seropan Cave using SLAM LiDAR technology."
    }
  },
  {
    src: "assets/img/seropan_2_11zon.jpg",
    caption: {
      id: "Proses pemetaan 3D saat memasuki mulut Gua Seropan.",
      en: "3D mapping process near the entrance of Seropan Cave."
    }
  },
  {
    src: "assets/img/seropan_3_11zon.jpg",
    caption: {
      id: "Tahap akhir pemetaan di area instalasi bendungan bawah air Gua Seropan.",
      en: "Final stage of mapping at the underwater dam installation area inside Seropan Cave."
    }
  }
],
    tools: ["SLAM LiDAR (TERSUS MVP S1)", "MVPStudio Desktop"],
    links: [
      { label: { id: "PPT Perbandingan Metode", en: "Method Comparison PPT" }, url: "https://lnkd.in/p/g2d7hHAD" },
      { label: { id: "Demo MVP Studio Gua Seropan", en: "MVP Studio Demo, Seropan Cave" }, url: "https://lnkd.in/p/gtji-drp" }
    ],
    id: {
      title: "Pemetaan Gua Seropan dengan Handheld SLAM LiDAR",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Ngeposari, Semanu, Gunungkidul",
      summary: "Uji coba bawah tanah pertama TERSUS SLAM LiDAR menghasilkan point cloud 3D 147,46 juta titik dibanding metode konvensional.",
      role: "Anggota tim ASC beranggotakan 5 orang yang menangani dokumentasi foto dan video selama survei. Mengolah point cloud di MVPStudio Desktop melalui pewarnaan RGB, elevasi, dan intensitas, inspeksi multi-view dan x-ray, serta pengukuran jarak, tinggi, dan profil.",
      problem: "Menguji TERSUS LiDAR SLAM MVP S1 di bawah tanah untuk pertama kalinya dan membandingkannya dengan metode survei gua konvensional (Laser Distometer dan Total Station) untuk lorong karst penyuplai air regional.",
      data: "Primer: akuisisi point cloud langsung di lapangan menggunakan SLAM LiDAR.",
      table: { caption: "Keluaran akuisisi LiDAR", head: ["Parameter", "Nilai"], rows: [["Jumlah titik point cloud", "147.465.157 titik"], ["Durasi survei", "> 30 menit (loop tertutup)"], ["Perangkat", "TERSUS LiDAR SLAM MVP S1"]] },
      method: "Perekaman point cloud sambil berjalan stabil dari luar gua, menyusuri lorong, mengelilingi chamber utama, lalu kembali keluar membentuk loop tertutup.",
      result: "Menghasilkan point cloud 3D berisi 147.465.157 titik untuk dokumentasi internal ASC, dilengkapi presentasi perbandingan metode konvensional vs SLAM LiDAR serta usulan pendekatan hibrida."
    },
    en: {
      title: "Handheld SLAM LiDAR Cave Mapping at Seropan Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Ngeposari, Semanu, Gunungkidul Regency",
      summary: "First underground test of handheld SLAM LiDAR generating a 147.46M-point 3D cloud benchmarked against conventional methods.",
      role: "Member of a 5-person ASC team handling photo and video documentation during fieldwork. Processed the resulting point cloud in MVPStudio Desktop using RGB, elevation, and intensity rendering, multi-view/x-ray inspection, plus distance, height, and cross-section profiling.",
      problem: "Field-test the TERSUS LiDAR SLAM MVP S1 underground for the first time and benchmark it against conventional cave surveying (Laser Distometer and Total Station) in a karst passage supplying regional water.",
      data: "Primary: direct underground LiDAR point cloud acquisition.",
      table: { caption: "LiDAR acquisition output", head: ["Parameter", "Value"], rows: [["3D point cloud size", "147,465,157 points"], ["Survey duration", "30+ minutes (closed loop)"], ["Instrument", "TERSUS LiDAR SLAM MVP S1"]] },
      method: "Continuous walking scan starting outside the cave entrance, traversing the passage, looping around the main chamber, and exiting to close the trajectory.",
      result: "Delivered a 147,465,157-point 3D cloud for ASC internal documentation alongside a comparative review of conventional vs. SLAM LiDAR workflows proposing a hybrid survey strategy."
    }
  },
  {
    slug: "banjir-padebuolo-gorontalo",
    catKey: "spatial",
    year: "2025",
    lat: 0.545, lng: 123.07, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/padebuolo_1_11zon.png",
    caption: {
      id: "Peta elevasi sebagai dasar identifikasi kerentanan banjir di Kelurahan Padebuolo, Kota Gorontalo.",
      en: "Elevation map supporting flood vulnerability assessment in Padebuolo Subdistrict, Gorontalo City."
    }
  },
  {
    src: "assets/img/padebuolo_2_11zon.jpg",
    caption: {
      id: "Pengukuran elevasi di kawasan Kelurahan Padebuolo, Kota Gorontalo.",
      en: "Elevation measurements in Padebuolo Subdistrict, Gorontalo City."
    }
  },
  {
    src: "assets/img/padebuolo_3_11zon.jpg",
    caption: {
      id: "Pemasangan papan penanda titik kumpul bersama tim di lokasi dengan elevasi tertinggi di Kelurahan Padebuolo.",
      en: "Installation of an assembly point sign with the team at the highest-elevation location in Padebuolo Subdistrict."
    }
  }
],
    tools: ["GNSS Geodetik (NTRIP)", "Microsoft Excel", "ArcGIS Pro"],
    links: [],
    id: {
      title: "Pemetaan Bahaya Banjir & Titik Evakuasi Kelurahan Padebuolo",
      category: "Analisis Spasial",
      context: "KKN (Kuliah Kerja Nyata)",
      place: "Padebuolo, Kota Timur, Kota Gorontalo",
      summary: "Peta bahaya banjir dan titik evakuasi berbasis elevasi dari 322 titik GNSS terolah (IDW), diterima resmi oleh Kelurahan Padebuolo.",
      role: "Memimpin survei GNSS dan pengumpulan data spasial, lalu mengolah 358 titik GNSS mentah (dibersihkan menjadi 322 titik) di ArcGIS Pro dengan interpolasi IDW untuk membentuk kontur elevasi dan menentukan titik evakuasi di dataran tinggi.",
      problem: "Menghasilkan peta bahaya banjir yang akurat serta menetapkan titik evakuasi strategis untuk mendukung kesiapsiagaan bencana masyarakat kelurahan.",
      data: "Primer: akuisisi koordinat XYZ langsung di lapangan dengan GNSS Geodetik. Sekunder: peta tentatif batas Kelurahan Padebuolo.",
      table: { caption: "Pengolahan titik GNSS", head: ["Tahap", "Jumlah / Metode"], rows: [["Titik GNSS mentah", "358 titik"], ["Setelah kontrol kualitas", "322 titik"], ["Interpolasi permukaan", "IDW (ArcGIS Pro)"]] },
      method: "Pengukuran GNSS metode NTRIP mengelilingi satu kelurahan untuk merekam koordinat XYZ, diikuti pembersihan data dan interpolasi IDW di ArcGIS Pro untuk menghasilkan garis kontur.",
      result: "Menghasilkan peta bahaya banjir dan rekomendasi titik evakuasi yang diterima Kelurahan Padebuolo; rambu evakuasi telah dibuat dan dipasang pada lokasi dataran tinggi terpilih."
    },
    en: {
      title: "Flood Hazard and Evacuation Mapping, Padebuolo Village",
      category: "Spatial Analysis",
      context: "Community Service Program (KKN)",
      place: "Padebuolo, Kota Timur, Gorontalo City",
      summary: "Elevation-based flood hazard map and evacuation points derived from 322 QC-cleaned GNSS points via IDW interpolation.",
      role: "Led the GNSS survey and spatial data collection, then processed 358 raw GNSS points (cleaned to 322) in ArcGIS Pro using IDW interpolation to derive contour lines and site high-elevation evacuation points.",
      problem: "Produce an accurate flood hazard map and designate strategic high-ground evacuation points to strengthen village disaster preparedness.",
      data: "Primary: field XYZ survey points via Geodetic GNSS. Secondary: tentative administrative boundary map of Padebuolo Urban Village.",
      table: { caption: "GNSS point processing", head: ["Stage", "Count / Method"], rows: [["Raw GNSS points", "358 points"], ["Post-QC clean points", "322 points"], ["Surface interpolation", "IDW (ArcGIS Pro)"]] },
      method: "NTRIP Geodetic GNSS roving across the entire urban village to log XYZ elevations, followed by data cleaning and IDW interpolation in ArcGIS Pro.",
      result: "Delivered flood hazard maps and elevation-optimized evacuation points accepted by Padebuolo Urban Village, with physical evacuation signage built and installed on site."
    }
  },
  {
    slug: "gua-jati-rambat-pacitan",
    catKey: "speleo",
    year: "2025",
    lat: -8.17, lng: 111.05, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/jatirambat_1_11zon.jpg",
    caption: {
      id: "Tim survei sebelum melaksanakan instalasi sistem perpipaan di Gua Jati Rambat, Pacitan.",
      en: "Survey team preparing for the installation of a piping system in Jati Rambat Cave, Pacitan."
    }
  },
  {
    src: "assets/img/jatirambat_2_11zon.jpg",
    caption: {
      id: "Proses penurunan pompa submersible melalui lubang vertikal di Gua Jati Rambat.",
      en: "Lowering a submersible pump through a vertical shaft in Jati Rambat Cave."
    }
  },
  {
    src: "assets/img/jatirambat_3_11zon.jpg",
    caption: {
      id: "Pengambilan data parameter kualitas air meliputi pH, TDS, EC, salinitas, dan suhu.",
      en: "Water quality data collection, including pH, TDS, EC, salinity, and temperature measurements."
    }
  }
],
    tools: ["Alat Uji Kualitas Air (TDS, EC, pH, Salinitas, Suhu)", "Microsoft Excel", "Meteran"],
    links: [{ label: { id: "Lihat di LinkedIn", en: "View on LinkedIn" }, url: "https://lnkd.in/p/gywqqyTJ" }],
    id: {
      title: "Perawatan & Pemantauan Sistem Air Gua Jati Rambat",
      category: "Speleologi",
      context: "Survei Speleologi",
      place: "Klepu, Donorejo, Pacitan",
      summary: "Penggantian pompa submersible 3 HP, uji kualitas air 4 titik, dan pengukuran bendungan dalam gua (1,62 m³) melintasi 6 pitch SRT.",
      role: "Anggota tim 3 orang (PSS, Mapala Silvagama UGM, dan ASC/Mapala Gegama UGM) selama dua hari lapangan (19 September & 20 Oktober 2025). Berkontribusi pada pemasangan pipa, penggantian pompa submersible 2 HP ke 3 HP, uji kualitas air di 4 titik (TDS, EC, salinitas, suhu), pengukuran kedalaman bendungan, serta mobilisasi alat melewati enam pitch vertikal dengan Single Rope Technique (SRT).",
      problem: "Merawat infrastruktur air di dalam Gua Jati Rambat, mengevaluasi kualitas air, serta mengukur kapasitas bendungan dalam gua yang menopang pertanian warga Kecamatan Donorejo.",
      data: "Primer: pembacaan kualitas air dan dimensi bendungan langsung di dalam gua.",
      table: { caption: "Hasil pengukuran bendungan & kualitas air", head: ["Parameter", "Nilai"], rows: [["Volume bendungan", "1,62 m³"], ["Debit pengisian", "0,6 L/s"], ["Waktu pengisian ulang", "± 45 menit"], ["Titik uji kualitas air", "4 stasiun (TDS, EC, salinitas, suhu)"]] },
      method: "Pengujian kualitas air pada stasiun-stasiun unik di dalam gua dan pengukuran volume bendungan intake pompa untuk menghitung durasi pemompaan optimal guna menghemat listrik.",
      result: "Terukur volume bendungan 1,62 m³ dengan waktu isi ulang ±45 menit pada debit 0,6 L/s. Tren kualitas air didokumentasikan sebagai acuan pemanfaatan air berkelanjutan dan pengembangan pengolahan air."
    },
    en: {
      title: "Water System Maintenance and Monitoring, Jati Rambat Cave",
      category: "Speleology",
      context: "Speleological Survey",
      place: "Klepu, Donorejo, Pacitan Regency",
      summary: "Submersible pump upgrade (2 HP to 3 HP), 4-station water quality testing, and 1.62 m³ inner dam profiling across six SRT pitches.",
      role: "Member of a 3-person team (PSS, Mapala Silvagama UGM, and ASC/Mapala Gegama UGM) across two field days (19 Sep & 20 Oct 2025). Contributed to pipe installation, replacing the 2 HP pump with a 3 HP unit, water quality testing at 4 points (TDS, EC, salinity, temperature), dam depth measurement, and hauling gear through six vertical pitches via Single Rope Technique (SRT).",
      problem: "Maintain subterranean water infrastructure in Jati Rambat Cave, assess water quality, and quantify inner dam capacity serving local agriculture in Donorejo District.",
      data: "Primary: in-cave water quality readings and inner dam measurements.",
      table: { caption: "Dam & water quality metrics", head: ["Parameter", "Value"], rows: [["Dam storage volume", "1.62 m³"], ["Refill discharge", "0.6 L/s"], ["Refill duration", "~45 minutes"], ["Water quality stations", "4 points (TDS, EC, salinity, temp)"]] },
      method: "Sampled water quality across distinct in-cave stations and measured the intake dam volume to determine optimal pump runtime for electricity savings.",
      result: "Quantified a 1.62 m³ dam volume refilling in ~45 minutes at 0.6 L/s and documented water quality trends to guide sustainable water use and future treatment."
    }
  },
  {
    slug: "geopark-kebumen-storymaps",
    catKey: "expedition",
    year: "2026",
    lat: -7.70, lng: 109.45, approx: true,
    cover: "",
    photos: [
  {
    src: "assets/img/kebumen_1_11zon.jpg",
    caption: {
      id: "Partisipasi dalam Ekspedisi GEGAMA di kawasan Karst Gombong Selatan, Kabupaten Kebumen.",
      en: "Participation in the GEGAMA Expedition in the South Gombong Karst Area, Kebumen Regency."
    }
  },
  {
    src: "assets/img/kebumen_2_11zon.jpg",
    caption: {
      id: "Pemandangan kawasan pesisir dari salah satu titik pengamatan di perbukitan sekitar Pantai Karangbolong.",
      en: "Coastal landscape viewed from an observation point in the hills near Karangbolong Beach."
    }
  },
  {
    src: "assets/img/kebumen_3_11zon.jpg",
    caption: {
      id: "Tim ekspedisi saat melakukan penelusuran di Gua Barat, salah satu titik pengamatan dalam ekspedisi.",
      en: "Expedition team conducting cave exploration in Gua Barat, one of the expedition's observation sites."
    }
  }
],
    tools: ["ArcGIS StoryMaps", "Checklist Lapangan"],
    links: [
      { label: { id: "Buka ArcGIS StoryMap", en: "Open ArcGIS StoryMap" }, url: "https://arcg.is/1iXmnm4" },
      { label: { id: "Tonton Video YouTube", en: "Watch YouTube Video" }, url: "https://youtu.be/1PYT2YGJcLM" }
    ],
    id: {
      title: "Jejak Empat Lanskap di Geopark Kebumen",
      category: "Ekspedisi",
      context: "Ekspedisi GEGAMA New Chapter 2026",
      place: "Kecamatan Ayah & Buayan, Kebumen, Jawa Tengah",
      summary: "ArcGIS StoryMap interaktif mengenai empat lanskap UNESCO Global Geopark Kebumen dan adaptasi mata pencaharian masyarakat.",
      role: "Anggota tim ekspedisi 11 orang; menyusun checklist lapangan dan mengompilasi temuan ekspedisi ke dalam ArcGIS StoryMap interaktif.",
      problem: "Mendokumentasikan empat lanskap utama di Kebumen UNESCO Global Geopark: Gua Barat, Mangrove Muara Kali Ijo, Pantai Menganti, dan Pantai Karangbolong.",
      data: "Observasi lapangan meliputi lingkungan fisik, kartografi dan toponimi, serta sosial-ekonomi masyarakat.",
      table: { caption: "Empat lanskap pengamatan", head: ["Lanskap", "Fokus pengamatan"], rows: [["Gua Barat", "Lingkungan fisik karst, toponimi, sosial-ekonomi"], ["Mangrove Muara Kali Ijo", "Ekosistem estuari & pemanfaatan warga"], ["Pantai Menganti", "Geomorfologi pesisir & mata pencaharian"], ["Pantai Karangbolong", "Karst pesisir & adaptasi lokal"]] },
      method: "Penerapan checklist lapangan per lanskap (lingkungan fisik, kartografi & toponimi, sosial-ekonomi), lalu seluruh temuan disintesis dalam StoryMap interaktif.",
      result: "Menghasilkan ArcGIS StoryMap interaktif yang memaparkan keterkaitan bentang alam dengan mata pencaharian dan adaptasi masyarakat setempat."
    },
    en: {
      title: "Jejak Empat Lanskap di Geopark Kebumen (Four Landscapes)",
      category: "Expedition",
      context: "GEGAMA New Chapter Expedition 2026",
      place: "Ayah & Buayan Districts, Kebumen Regency, Central Java",
      summary: "Interactive ArcGIS StoryMap exploring four UNESCO Global Geopark landscapes and how terrain shapes local livelihoods.",
      role: "Member of an 11-person expedition team; developed structured field checklists and compiled expedition findings into an interactive ArcGIS StoryMap.",
      problem: "Document four contrasting landscapes within Kebumen UNESCO Global Geopark: Barat Cave, Muara Kali Ijo Mangrove, Menganti Beach, and Karangbolong Beach.",
      data: "Field observations spanning physical environment, cartography and toponymy, and local socio-economy.",
      table: { caption: "Four surveyed landscapes", head: ["Landscape", "Observation themes"], rows: [["Barat Cave", "Karst physical environment, toponymy, socio-economy"], ["Muara Kali Ijo Mangrove", "Estuarine ecology & community use"], ["Menganti Beach", "Coastal geomorphology & livelihoods"], ["Karangbolong Beach", "Coastal karst & community adaptation"]] },
      method: "Applied structured field checklists across each landscape (physical environment, cartography & toponymy, socio-economy), synthesized into an interactive StoryMap.",
      result: "Delivered an interactive ArcGIS StoryMap illustrating how distinct landscapes shape local livelihoods and community adaptation."
    }
  },
  {
    slug: "ekspedisi-bawean-ure-vi",
    catKey: "expedition",
    year: "2026",
    lat: -5.80, lng: 112.65, approx: true,
    cover: "",
    /* FOTO: taruh 3 foto di assets/img/ dengan nama di bawah (atau ubah src), lalu isi keterangan. Belum ada keterangan yang dikarang. */
    photos: [
      { src: "assets/img/bawean_1.jpg", caption: { id: "Isi: keterangan foto 1", en: "Fill in: photo 1 caption" } },
      { src: "assets/img/bawean_2.jpg", caption: { id: "Isi: keterangan foto 2", en: "Fill in: photo 2 caption" } },
      { src: "assets/img/bawean_3.jpg", caption: { id: "Isi: keterangan foto 3", en: "Fill in: photo 3 caption" } }
    ],
    tools: ["Survex (Aven)", "ArcGIS Pro", "RStudio", "Microsoft Excel", "Microsoft Word"],
    links: [
      { label: { id: "Publikasi Ditmawa UGM", en: "Ditmawa UGM Publication" }, url: "https://www.instagram.com/p/DgW59epI4ip/?dmpr=MzRlODBiNWFlZA==" },
      { label: { id: "Introduksi Tim URE VI", en: "URE VI Team Introduction" }, url: "https://www.instagram.com/p/DXB0ARQkR36/?bqrl=MzRlODBiNWFlZA==" }
    ],
    id: {
      title: "UGM Research Expedition VI “Seek The Unseen”, Bawean",
      category: "Ekspedisi",
      context: "Ekspedisi (Mapagama x Gegama)",
      place: "13 Desa di Kec. Sangkapura, Pulau Bawean, Gresik",
      summary: "Survei biodiversitas 100 titik pada kawasan batugamping di luar Suaka Margasatwa Pulau Bawean disertai pemetaan Gua Kopok-Kopok.",
      role: "Anggota tim 6 orang mewakili Gegama dalam kolaborasi Mapagama x Gegama. Bertugas sebagai asisten biodiversitas (menghitung pohon & tiang serta mengamati satwa di titik pengamatan) sekaligus membuat sketsa dan peta Gua Kopok-Kopok.",
      problem: "Menginventarisasi keanekaragaman hayati kawasan batugamping (karst) di luar batas Suaka Margasatwa Pulau Bawean.",
      data: "Catatan satwa (herpetofauna, burung, mamalia); struktur vegetasi & penggunaan lahan; Peta Geologi Lembar Bawean & Masalembo (1:100.000, 1993); kemiringan lereng, NDVI, suhu permukaan lahan (LST), kelembapan permukaan, dan curah hujan.",
      table: { caption: "Desain survei & temuan utama", head: ["Parameter", "Detail"], rows: [["Desain plot", "20 grid × 5 titik pengamatan (100 titik)"], ["Litologi target", "Batugamping (13 desa, Kec. Sangkapura)"], ["Temuan satwa", "Elang-ular Bawean (juvenil & dewasa), 4 spesies ular, 2 spesies kelelawar"], ["Pemetaan gua", "Gua Kopok-Kopok terpetakan"]] },
      method: "Penempatan 20 grid × 5 titik pengamatan (100 titik) pada litologi batugamping; pengamatan satwa, vegetasi, dan penggunaan lahan; survei kelelawar dan pemetaan Gua Kopok-Kopok; serta analisis spasial.",
      result: "Tercatat Elang-ular Bawean (juvenil & dewasa), empat spesies ular, dan dua spesies kelelawar (Hipposideros larvatus, H. diadema); Gua Kopok-Kopok berhasil dipetakan sebagai studi pertama di luar suaka margasatwa."
    },
    en: {
      title: "UGM Research Expedition VI “Seek The Unseen”, Bawean",
      category: "Expedition",
      context: "Expedition (Mapagama x Gegama)",
      place: "13 Villages, Sangkapura District, Bawean Island, Gresik",
      summary: "100-point limestone karst biodiversity survey outside Bawean Wildlife Reserve paired with Kopok-Kopok Cave mapping.",
      role: "Member of a 6-person team representing Gegama in a Mapagama x Gegama collaboration. Served as biodiversity assistant counting trees/poles and recording wildlife at observation plots, while sketching and mapping Kopok-Kopok Cave.",
      problem: "Assess biodiversity across limestone (karst) landscapes located outside the Bawean Island Wildlife Reserve.",
      data: "Wildlife records (herpetofauna, birds, mammals); vegetation structure & land use; Geological Map of Bawean & Masalembo Sheet (1:100,000, 1993); slope, NDVI, land surface temperature, surface moisture, and rainfall.",
      table: { caption: "Survey design & key records", head: ["Parameter", "Details"], rows: [["Sampling design", "20 grids × 5 observation points (100 points)"], ["Target lithology", "Limestone across 13 villages (Sangkapura)"], ["Wildlife records", "Bawean Serpent Eagle (juvenile & adult), 4 snake species, 2 bat species"], ["Cave mapping", "Kopok-Kopok Cave mapped"]] },
      method: "20 grids × 5 observation points (100 plots) positioned on limestone lithology; wildlife, vegetation, and land-use observation; bat survey and mapping at Kopok-Kopok Cave; spatial analysis.",
      result: "Recorded Bawean Serpent Eagle (juvenile and adult), four snake species, and two bat species (Hipposideros larvatus, H. diadema); mapped Kopok-Kopok Cave in the first biodiversity study outside the wildlife reserve."
    }
  },
    /* Koordinat PERKIRAAN (diminta pemilik, tidak harus presisi): pusat kasar Kab. Penajam Paser Utara, Kaltim */
  {
    "slug": "oil-palm-counting-yolo",
    "catKey": "spatial",
    "year": "2026",
    "lat": -1.28,
    "lng": 116.72,
    "approx": true,
    "cover": "",
    "docLabel": {
      "id": "Dokumentasi Hasil",
      "en": "Output Documentation"
    },
    "photos": [
      {
        "src": "assets/img/oil-palm-1.png",
        "caption": {
          "id": "Citra ortomosaik drone kebun sawit (dataset masukan).",
          "en": "Drone orthomosaic imagery of the oil palm plantation (input dataset)."
        }
      },
      {
        "src": "assets/img/oil-palm-2.png",
        "caption": {
          "id": "Keluaran segmentasi dan skor keyakinan dari model Roboflow API (YOLOv8).",
          "en": "Segmentation and confidence score output from the Roboflow API model (YOLOv8)."
        }
      },
      {
        "src": "assets/img/oil-palm-3.png",
        "caption": {
          "id": "Keluaran segmentasi dan skor keyakinan dari model Hugging Face (SawitGuard-GNN, YOLOv12n).",
          "en": "Segmentation and confidence score output from the Hugging Face model (SawitGuard-GNN, YOLOv12n)."
        }
      }
    ],
    "tools": [
      "Python",
      "Google Colab",
      "rasterio",
      "ultralytics",
      "Roboflow API",
      "Hugging Face"
    ],
    "links": [
      {
        "label": {
          "id": "GitHub: Pipeline Roboflow",
          "en": "GitHub: Roboflow Pipeline"
        },
        "url": "https://github.com/jariyan-arifudin/Palm-Tree-Counting-with-Roboflow"
      },
      {
        "label": {
          "id": "GitHub: Pipeline Hugging Face",
          "en": "GitHub: Hugging Face Pipeline"
        },
        "url": "https://github.com/jariyan-arifudin/Palm-Tree-Counting-with-HuggingFace"
      },
      {
        "label": {
          "id": "Postingan LinkedIn",
          "en": "LinkedIn Post"
        },
        "url": "https://lnkd.in/p/g-hRzRNu"
      }
    ],
    "id": {
      "title": "Penghitungan Pohon Sawit dari Citra Ortomosaik Drone",
      "category": "Analisis Spasial",
      "context": "Proyek Mandiri",
      "place": "Kabupaten Penajam Paser Utara, Kalimantan Timur",
      "summary": "Deteksi dan penghitungan pohon sawit otomatis yang membandingkan API cloud (YOLOv8) dan model lokal offline (YOLOv12n) di Google Colab tanpa ArcGIS/arcpy.",
      "role": "Dikerjakan sendiri. Membangun ulang alur penghitungan sawit berbasis ArcGIS Pro/arcpy (berlisensi) menjadi dua notebook Colab gratis, dengan inti bersama (tiling, konversi koordinat, deduplikasi KD-tree, ekspor GeoPackage dan peta HTML) dan dua model yang sudah ada: YOLOv8 (Roboflow) dan SawitGuard-GNN YOLOv12n (Hugging Face).",
      "problem": "Membangun ulang alur penghitungan sawit yang hanya berjalan di ArcGIS Pro (arcpy) menjadi notebook Colab gratis, lalu membandingkan deteksi berbasis cloud dan offline.",
      "data": "Ortomosaik drone 13.573 × 13.621 piksel (401 tile) di kebun sawit Penajam Paser Utara; model YOLOv8 (Roboflow, API key) dan SawitGuard-GNN YOLOv12n (Hugging Face, offline).",
      "table": {
        "caption": "Parameter pipeline dan model",
        "head": [
          "Parameter",
          "Detail"
        ],
        "rows": [
          [
            "Ortomosaik",
            "13.573 × 13.621 piksel (401 tile tumpang tindih)"
          ],
          [
            "Pipeline cloud",
            "Roboflow API, YOLOv8 (API key; keyakinan 0-100)"
          ],
          [
            "Pipeline offline",
            "SawitGuard-GNN, YOLOv12n (disarankan 0,75; kelas kesehatan)"
          ],
          [
            "Format ekspor",
            "GeoPackage (.gpkg) dan peta HTML interaktif"
          ]
        ]
      },
      "method": "Ortomosaik dipotong menjadi 401 tile tumpang tindih (rasterio), dideteksi dengan Roboflow API atau YOLOv12n di GPU Colab, koordinatnya dikonversi, deteksi ganda dihapus dengan KD-tree, lalu diekspor ke GeoPackage dan peta HTML.",
      "result": "Kedua pipeline diuji pada ortomosaik yang sama, mengekspor GeoPackage dan peta HTML interaktif, dan notebook-nya dipublikasikan di GitHub."
    },
    "en": {
      "title": "Counting Oil Palm Trees from Drone Orthomosaic Imagery",
      "category": "Spatial Analysis",
      "context": "Independent Project",
      "place": "Penajam North Paser Regency, East Kalimantan",
      "summary": "Automated oil palm detection and counting comparing a cloud API (YOLOv8) and an offline local model (YOLOv12n) in Google Colab without ArcGIS/arcpy.",
      "role": "Solo build. Rebuilt an ArcGIS Pro/arcpy (licensed) palm counting workflow into two free Colab notebooks, with a shared core (tiling, coordinate conversion, KD-tree deduplication, GeoPackage and HTML map export) and two existing models: YOLOv8 (Roboflow) and SawitGuard-GNN YOLOv12n (Hugging Face).",
      "problem": "Rebuild a palm counting workflow that only ran in ArcGIS Pro (arcpy) as free Colab notebooks, then compare cloud-based and offline detection.",
      "data": "Drone orthomosaic, 13,573 × 13,621 px (401 tiles), over an oil palm plantation in Penajam North Paser; YOLOv8 (Roboflow, API key) and SawitGuard-GNN YOLOv12n (Hugging Face, offline).",
      "table": {
        "caption": "Pipeline and model parameters",
        "head": [
          "Parameter",
          "Details"
        ],
        "rows": [
          [
            "Orthomosaic",
            "13,573 × 13,621 px (401 overlapping tiles)"
          ],
          [
            "Cloud pipeline",
            "Roboflow API, YOLOv8 (API key; conf. 0-100)"
          ],
          [
            "Offline pipeline",
            "SawitGuard-GNN, YOLOv12n (0.75 recommended; health class)"
          ],
          [
            "Export formats",
            "GeoPackage (.gpkg) and interactive HTML map"
          ]
        ]
      },
      "method": "Orthomosaic tiled into 401 overlapping windows (rasterio), detected with the Roboflow API or YOLOv12n on the Colab GPU, coordinates converted, duplicates removed with a KD-tree, then exported to GeoPackage and HTML map.",
      "result": "Both pipelines were tested on the same orthomosaic, exported a GeoPackage and interactive HTML map, and are published on GitHub."
    }
  },
    /* Koordinat PERKIRAAN (diminta pemilik, tidak harus presisi): titik tengah kasar DAS Progo (Temanggung-Kulon Progo) */
  {
    "slug": "progo-lulc-random-forest",
    "catKey": "spatial",
    "year": "2026",
    "lat": -7.7,
    "lng": 110.2,
    "approx": true,
    "cover": "",
    "docLabel": {
      "id": "Dokumentasi Hasil",
      "en": "Output Documentation"
    },
    "photos": [
      {
        "src": "assets/img/progo-lulc-1.png",
        "caption": {
          "id": "Keluaran klasifikasi LULC Random Forest 2015 di seluruh DAS Progo pada Google Earth Engine.",
          "en": "2015 Random Forest LULC classification output across DAS Progo in Google Earth Engine."
        }
      },
      {
        "src": "assets/img/progo-lulc-2.png",
        "caption": {
          "id": "Skrip JavaScript Google Earth Engine untuk prapemrosesan, ekstraksi fitur, dan klasifikasi.",
          "en": "Google Earth Engine JavaScript script used for preprocessing, feature extraction, and classification."
        }
      },
      {
        "src": "assets/img/progo-lulc-3.png",
        "caption": {
          "id": "Ruang kerja Google Earth Engine yang menampilkan peta klasifikasi dan skrip pemrosesan.",
          "en": "Combined Google Earth Engine workspace displaying the classification map and processing script."
        }
      }
    ],
    "tools": [
      "Google Earth Engine (JavaScript API)"
    ],
    "links": [
      {
        "label": {
          "id": "Skrip Google Earth Engine",
          "en": "Google Earth Engine Script"
        },
        "url": "https://code.earthengine.google.com/8dfe80b3905a56d6cfbb4c42b9297a36"
      }
    ],
    "id": {
      "title": "Pemetaan Tutupan Lahan Machine Learning, DAS Progo (2015)",
      "category": "Analisis Spasial",
      "context": "Proyek Mandiri",
      "place": "DAS Progo",
      "summary": "Klasifikasi LULC Random Forest berbasis piksel di Google Earth Engine dengan 17 prediktor spektral dan topografi, sebagai parameter kapasitas infiltrasi air di DAS Progo.",
      "role": "Merancang 17 prediktor (6 pita Landsat 8, 9 indeks spektral, 2 variabel SRTM), melatih Random Forest 500 pohon untuk 6 kelas tutupan lahan, dan memvalidasinya dengan 150 poligon uji independen.",
      "problem": "Menghasilkan peta tutupan lahan 2015 berbasis machine learning sebagai parameter kapasitas infiltrasi air di DAS Progo.",
      "data": "Komposit median Landsat 8 musim kemarau 2015 (Mei-Oktober) dan DEM SRTM 30 m; 750 poligon referensi pada 6 kelas (600 latih, 150 uji).",
      "table": {
        "caption": "Parameter klasifikasi",
        "head": [
          "Parameter",
          "Detail"
        ],
        "rows": [
          [
            "Prediktor (17)",
            "6 pita Landsat 8; 9 indeks spektral (NDVI, NDBI, SAVI, MNDWI, EVI, LSWI, EBBI, MBI, AVI); 2 variabel SRTM"
          ],
          [
            "Classifier",
            "smileRandomForest (500 pohon)"
          ],
          [
            "Resolusi dan pembagian data",
            "30 m (tileScale: 16, NoData: -9999); 600 poligon latih / 150 poligon uji"
          ],
          [
            "Kelas (6)",
            "1 Vegetasi, 2 Sawah, 3 Lahan Terbangun, 4 Lahan Terbuka, 5 Badan Air, 6 Semak Belukar"
          ]
        ]
      },
      "method": "Masking awan dan komposit median, 9 indeks spektral dan SRTM ditumpuk, ekstraksi piksel 30 m, pelatihan Random Forest, validasi error matrix, lalu ekspor GeoTIFF dan CSV ke Google Drive.",
      "result": "Peta 6 kelas DAS Progo 2015 dengan Overall Accuracy 85,23% dan Kappa 0,8228, sebagai dasar spasial penilaian kapasitas infiltrasi."
    },
    "en": {
      "title": "Machine Learning Land Cover Mapping, Progo Watershed (2015)",
      "category": "Spatial Analysis",
      "context": "Independent Project",
      "place": "Progo Watershed (DAS Progo)",
      "summary": "Pixel-based Random Forest LULC classification in Google Earth Engine using 17 spectral and topographic predictors, as a water infiltration capacity parameter for DAS Progo.",
      "role": "Designed 17 predictors (6 Landsat 8 bands, 9 spectral indices, 2 SRTM variables), trained a 500-tree Random Forest for 6 land cover classes, and validated it on 150 independent test polygons.",
      "problem": "Produce a machine learning-based 2015 land cover map as an input for water infiltration capacity in DAS Progo.",
      "data": "Landsat 8 dry-season median composite for 2015 (May-October) and SRTM 30 m DEM; 750 reference polygons across 6 classes (600 training, 150 testing).",
      "table": {
        "caption": "Classification parameters",
        "head": [
          "Parameter",
          "Details"
        ],
        "rows": [
          [
            "Predictors (17)",
            "6 Landsat 8 bands; 9 spectral indices (NDVI, NDBI, SAVI, MNDWI, EVI, LSWI, EBBI, MBI, AVI); 2 SRTM variables"
          ],
          [
            "Classifier",
            "smileRandomForest (500 trees)"
          ],
          [
            "Resolution and split",
            "30 m (tileScale: 16, NoData: -9999); 600 training / 150 testing polygons"
          ],
          [
            "Classes (6)",
            "1 Vegetation, 2 Paddy Field, 3 Built-up, 4 Bare Land, 5 Water Body, 6 Shrubland"
          ]
        ]
      },
      "method": "Cloud masking and median composite, 9 spectral indices stacked with SRTM, 30 m pixel extraction, Random Forest training, error matrix validation, then GeoTIFF and CSV export to Google Drive.",
      "result": "A 6-class 2015 land cover map of DAS Progo with 85.23% Overall Accuracy and 0.8228 Kappa, as a spatial basis for infiltration capacity assessment."
    }
  },
    /* Koordinat PERKIRAAN (diminta pemilik, tidak harus presisi): tengah Provinsi Sumatera Utara; lokasi survei sebenarnya belum diketahui */
  {
    "slug": "lidar-terrain-mapping",
    "catKey": "uav",
    "year": "2024",
    "lat": 2.1,
    "lng": 99.5,
    "approx": true,
    "cover": "",
    "docLabel": {
      "id": "Dokumentasi Hasil",
      "en": "Output Documentation"
    },
    "photos": [
      {
        "src": "assets/img/lidar-terrain-1.png",
        "caption": {
          "id": "Garis kontur interval 1 meter (13-39 m) dengan label elevasi.",
          "en": "Generated 1-meter interval contour lines (13-39 m) with displayed elevation labels."
        }
      },
      {
        "src": "assets/img/lidar-terrain-2.png",
        "caption": {
          "id": "Antarmuka CloudCompare yang menampilkan point cloud .LAS RGB mentah hasil drone.",
          "en": "CloudCompare interface showing the raw RGB drone-acquired .LAS point cloud."
        }
      },
      {
        "src": "assets/img/lidar-terrain-3.png",
        "caption": {
          "id": "Digital Terrain Model (DTM) terklasifikasi dari titik tanah bersih melalui interpolasi kriging.",
          "en": "Classified Digital Terrain Model (DTM) generated from cleaned ground points via kriging interpolation."
        }
      }
    ],
    "tools": [
      "CloudCompare"
    ],
    "links": [
      {
        "label": {
          "id": "Postingan LinkedIn",
          "en": "LinkedIn Post"
        },
        "url": "https://lnkd.in/p/gmCemm5f"
      }
    ],
    "id": {
      "title": "Pengolahan Data LiDAR untuk Pemetaan Medan",
      "category": "UAV & Fotogrametri",
      "context": "Proyek Mandiri",
      "place": "Sumatera Utara",
      "summary": "Penyaringan point cloud LAS hasil drone, rasterisasi DTM, dan pembuatan kontur 1 meter di bawah tutupan vegetasi sawit.",
      "role": "Mengolah point cloud .LAS hasil drone di CloudCompare: filter SOR dan CSF, interpolasi kriging untuk DTM, lalu kontur interval 1 m (13-39 m) di area perbukitan dan kebun sawit.",
      "problem": "Melatih pengolahan point cloud LiDAR untuk pemetaan medan di area bervegetasi, tempat citra optik terbatas oleh kanopi.",
      "data": "Point cloud LiDAR hasil drone (.LAS, RGB) di area perbukitan dan kebun sawit, Sumatera Utara.",
      "table": {
        "caption": "Parameter pengolahan",
        "head": [
          "Parameter",
          "Detail"
        ],
        "rows": [
          [
            "Data masukan",
            "Point cloud LAS hasil drone (RGB)"
          ],
          [
            "Penghapusan noise",
            "Filter SOR (Statistical Outlier Removal)"
          ],
          [
            "Klasifikasi",
            "CSF (Cloth Simulation Filter), titik tanah vs bukan tanah"
          ],
          [
            "DTM dan kontur",
            "Interpolasi kriging; interval kontur 1 m (13-39 m)"
          ]
        ]
      },
      "method": "Impor .LAS, filter SOR untuk noise, filter CSF untuk memisahkan titik tanah, DTM lewat kriging, lalu kontur 1 m dan interpretasi morfologi medan.",
      "result": "DTM terklasifikasi dan kontur 1 m yang menunjukkan perbukitan di tenggara dan barat daya hingga barat laut, dengan koridor jalan di tengah."
    },
    "en": {
      "title": "LiDAR Data Processing for Terrain Mapping",
      "category": "UAV & Photogrammetry",
      "context": "Independent Project",
      "place": "North Sumatra",
      "summary": "Drone-acquired LAS point cloud filtering, DTM rasterization, and 1-meter contour generation under oil palm vegetation cover.",
      "role": "Processed drone .LAS point clouds in CloudCompare: SOR and CSF filters, kriging interpolation for the DTM, then 1 m contours (13-39 m) over hilly terrain and an oil palm plantation.",
      "problem": "Build practice in LiDAR point cloud processing for terrain mapping in vegetated areas, where optical imagery is limited by canopy.",
      "data": "Drone LiDAR point cloud (.LAS, RGB) over hilly terrain and an oil palm plantation in North Sumatra.",
      "table": {
        "caption": "Processing parameters",
        "head": [
          "Parameter",
          "Details"
        ],
        "rows": [
          [
            "Input data",
            "Drone-acquired LAS point cloud (RGB)"
          ],
          [
            "Noise removal",
            "SOR (Statistical Outlier Removal) filter"
          ],
          [
            "Classification",
            "CSF (Cloth Simulation Filter), ground vs. non-ground"
          ],
          [
            "DTM and contours",
            "Kriging interpolation; 1 m contour interval (13-39 m)"
          ]
        ]
      },
      "method": "Import .LAS, SOR filter for noise, CSF filter to separate ground points, DTM via kriging, then 1 m contours and terrain morphology interpretation.",
      "result": "A classified DTM and 1 m contours showing hills in the southeast and southwest-to-northwest, with a central road corridor."
    }
  }
];

/* =====================================================================
   TAMBAHAN (v2), konfigurasi, string UI baru, pengalaman, sertifikat,
   dan field opsional per proyek.
   ===================================================================== */

/* KONFIGURASI
   Peta dasar memakai tile gratis tanpa API key (Esri), lihat common.js.
   cv / portfolio : berkas per bahasa (taruh di assets/). profile.img : foto portrait rasio 4:5 (.jpg).
   contact : tampil di bagian Mari Terhubung. */
window.CONFIG = {
  cv: { id: "assets/CV%20-%20Jariyan%20Arifudin.pdf", en: "assets/CV%20-%20Jariyan%20Arifudin.pdf" },
  portfolio: { id: "assets/Portfolio%20-%20Jariyan%20Arifudin.pdf", en: "assets/Portfolio%20-%20Jariyan%20Arifudin.pdf" },
  profile: { img: "assets/img/about/jariyan-portrait.jpg" },
  contact: {
    email: "jariyanarifudin@gmail.com",
    whatsapp: "https://wa.me/6283171151656", whatsappText: "083171151656",
    linkedin: "https://www.linkedin.com/in/jariyanarifudin/",
    github: "https://github.com/jariyan-arifudin"
  }
};

/* STRING UI BARU */
Object.assign(window.UI.id, {
  metaDesc: "Portofolio Jariyan Arifudin: proyek GIS, penginderaan jauh, pemetaan UAV, dan survei speleologi. Versi lengkap CV.",
  skip: "Lewati ke konten",
  langAria: "Bahasa", themeAria: "Tema warna", filterAria: "Filter kategori", mapAria: "Peta sebaran lokasi proyek",
  navExperience: "Pengalaman", navCert: "Sertifikat", navCvShort: "CV ↓",
  secExperience: "Pengalaman", secCert: "Sertifikat", expAria: "Kategori pengalaman",
  viewProject: "Lihat proyek →",
  limitsLabel: "Batasan", keyNumbers: "Angka kunci",
  cmpTitle: "Perbandingan", cmpHint: "Geser untuk membandingkan", cmpRange: "Posisi pembanding",
  copyLink: "Salin tautan", linkCopied: "Tautan disalin",
  photoMissing: "Gambar belum ditambahkan", certUnit: "sertifikat", certVerify: "Verifikasi →", verifyLbl: "Verifikasi", certMissing: "Gambar sertifikat belum ditambahkan",
  profileTitle: "Jariyan Arifudin",
  figCover: "Gbr. 1: Sampul proyek", ctLinkedin: "LinkedIn", ctGithub: "GitHub",
  pagerPrev: "← Sebelumnya", pagerNext: "Berikutnya →", noPrev: "Awal daftar", noNext: "Akhir daftar",
  hdrNo: "No."
});
Object.assign(window.UI.en, {
  metaDesc: "Portfolio of Jariyan Arifudin: GIS, remote sensing, UAV mapping and cave survey projects. The long version of the CV.",
  skip: "Skip to content",
  langAria: "Language", themeAria: "Colour theme", filterAria: "Category filter", mapAria: "Map of project locations",
  navExperience: "Experience", navCert: "Certificates", navCvShort: "CV ↓",
  secExperience: "Experience", secCert: "Certificates", expAria: "Experience categories",
  viewProject: "View project →",
  limitsLabel: "Limitations", keyNumbers: "Key numbers",
  cmpTitle: "Comparison", cmpHint: "Drag to compare", cmpRange: "Comparison position",
  copyLink: "Copy link", linkCopied: "Link copied",
  photoMissing: "Image not added yet", certUnit: "certificates", certVerify: "Verify →", verifyLbl: "Verify", certMissing: "Certificate image not added yet",
  profileTitle: "Jariyan Arifudin",
  figCover: "Fig. 1: Project cover", ctLinkedin: "LinkedIn", ctGithub: "GitHub",
  pagerPrev: "← Previous", pagerNext: "Next →", noPrev: "Start of list", noNext: "End of list",
  hdrNo: "No."
});

/* REVISI STRING UI: nama peta dasar, tombol CTA, footer. Koordinat & "perkiraan" tidak lagi ditampilkan
   (field lat/lng/approx tetap dipakai untuk menaruh penanda di peta; approx:true = posisi perkiraan, ganti bila punya titik pasti). */
Object.assign(window.UI.id, { bmMinimal: "Simpel", bmTopo: "Topografi", bmSat: "Satelit", navHire: "Hire Me", approxSuffix: "", footer: "© {yr} Jariyan Arifudin" });
Object.assign(window.UI.en, { bmMinimal: "Simple", bmTopo: "Topographic", bmSat: "Satellite", navHire: "Hire Me", approxSuffix: "", footer: "© {yr} Jariyan Arifudin" });

Object.assign(window.UI.id, { lbClose: "Tutup", lbPrev: "Foto sebelumnya", lbNext: "Foto berikutnya", lbOpen: "Perbesar foto", menuAria: "Menu" });
Object.assign(window.UI.en, { lbClose: "Close", lbPrev: "Previous photo", lbNext: "Next photo", lbOpen: "Enlarge photo", menuAria: "Menu" });

/* ---------- STRING UI REVISI 3 ---------- */
Object.assign(window.UI.id, {
  navAbout: "Tentang", navProjects: "Proyek", navExperience: "Pengalaman", navCert: "Kursus", navHire: "Hubungi saya",
  secAbout: "Di Balik Peta", secProjects: "Atlas Proyek", secExperience: "Rekam Jejak", secCert: "Kredensial", secContact: "Mari Terhubung",
  figSpread: "Gbr. 1: Sebaran lokasi proyek", figLoc: "Gbr. 1: Lokasi proyek, {place}{approx}.", figCover: "Gbr. 1: Sampul proyek",
  hdrRole: "GIS, Penginderaan Jauh, Pemetaan UAV", aboutRole: "GIS, Penginderaan Jauh, Pemetaan UAV",
  footer: "© {yr} Jariyan Arifudin",
  secArchive: "Arsip Peta", archiveHint: "Peta tugas kuliah dan praktikum",
  tabAll: "Semua", tabWork: "Kerja", tabOrg: "Organisasi", tabEdu: "Pendidikan",
  modeOnsite: "Di lokasi", modeRemote: "Jarak jauh", modeHybrid: "Hibrida",
  subCert: "Sertifikasi", subTrain: "Pelatihan", badgeCert: "Sertifikasi", badgeTrain: "Pelatihan",
  issued: "Terbit", expires: "Berlaku sampai", expired: "Kedaluwarsa", credId: "ID kredensial",
  allYears: "Semua", mapReset: "Atur ulang peta", profileAlt: "Foto profil Jariyan Arifudin", profilePh: "Foto profil\n4:5",
  ctPitch: "Sedang mencari analis GIS atau penginderaan jauh? Saya terbuka untuk peran penuh waktu maupun proyek di bidang analisis GIS, pemetaan drone, perkebunan dan lingkungan, serta data spasial. Email atau WhatsApp adalah cara tercepat untuk menghubungi saya.",
  ctWa: "WhatsApp", ctCv: "Curriculum Vitae", ctPortfolio: "Portfolio (PDF)", ctDl: "Unduh PDF",
  workMapCap: "Gbr. 2: Lokasi kerja", noLoc: "Lokasi tidak dicantumkan"
});
Object.assign(window.UI.en, {
  navAbout: "About", navProjects: "Projects", navExperience: "Experiences", navCert: "Courses", navHire: "Hire Me",
  secAbout: "Behind the Maps", secProjects: "Project Atlas", secExperience: "Track Record", secCert: "Credentials", secContact: "Get in Touch",
  figSpread: "Fig. 1: Project site distribution", figLoc: "Fig. 1: Project site, {place}{approx}.", figCover: "Fig. 1: Project cover",
  hdrRole: "GIS, Remote Sensing, UAV Photogrammetry", aboutRole: "GIS, Remote Sensing, UAV Photogrammetry",
  footer: "© {yr} Jariyan Arifudin",
  secArchive: "Map Archive", archiveHint: "Coursework and practicum maps",
  tabAll: "All", tabWork: "Work", tabOrg: "Organization", tabEdu: "Education",
  modeOnsite: "On-site", modeRemote: "Remote", modeHybrid: "Hybrid",
  subCert: "Certifications", subTrain: "Trainings", badgeCert: "Certification", badgeTrain: "Training",
  issued: "Issued", expires: "Expires", expired: "Expired", credId: "Credential ID",
  allYears: "All", mapReset: "Reset map", profileAlt: "Profile photo of Jariyan Arifudin", profilePh: "Profile photo\n4:5",
  ctPitch: "Looking for a GIS or remote sensing analyst? I am open to full-time roles and project work in GIS analysis, drone mapping, plantation and environmental mapping, and spatial data. Email and WhatsApp are the fastest ways to reach me.",
  ctWa: "WhatsApp", ctCv: "Curriculum Vitae", ctPortfolio: "Portfolio (PDF)", ctDl: "Download PDF",
  workMapCap: "Fig. 2: Work locations", noLoc: "Location not listed"
});

/* ---------- ARSIP PETA (Top 20 Showcase: 11 peta arsip lama + 9 peta baru) ----------
   Grid desktop 4 kolom x 5 baris. Tampilan diurutkan A-Z otomatis menurut judul (bahasa aktif) di main.js.
   Taruh gambar di assets/img/archive/ (huruf kecil, kebab-case, .png). Kosongkan `img` untuk kotak placeholder.
   Field opsional: credit (kredit tim), yn {id,en} (catatan untuk `year` bila berupa periode atau tahun DATA,
   bukan tahun pembuatan). Tahun pembuatan Jambi (2026) berasal dari teks pada peta; 2010-2020 dan 2015 adalah periode data.
   Lokasi tiap peta mengikuti daftar dari pemilik; tidak ada koordinat. */
window.MAP_ARCHIVE = [
  { c: "terrain", img: "assets/img/archive/diy-dem-topo-raster-2025.png", title: { id: "Penggambaran 3D DEM Topo to Raster", en: "3D DEM Rendering, Topo to Raster" }, loc: { id: "Sebagian Provinsi DIY", en: "Part of DIY Province" }, year: "2025" },
  { c: "net", img: "assets/img/archive/oregon-gwr-911-2025.png", title: { id: "Prediksi 911 Calls", en: "911 Calls Prediction" }, loc: { id: "Sebagian Negara Bagian Oregon, Amerika Serikat", en: "Part of Oregon State, USA" }, year: "2025" },
  { c: "env", img: "assets/img/archive/sleman-critical-land-2025.png", title: { id: "Sebaran Lahan Kritis", en: "Critical Land Distribution" }, loc: { id: "Kabupaten Sleman", en: "Sleman Regency" }, year: "2025" },
  { c: "", img: "assets/img/archive/paseban-flownet-2024.png", title: { id: "Flownet", en: "Flownet" }, loc: { id: "Desa Paseban, Bayat, Klaten", en: "Paseban Village, Bayat, Klaten" }, year: "2024", credit: { id: "Kelompok 5 KKL 2 GEL 2024", en: "Group 5 KKL 2 GEL 2024" } },
  { c: "net", img: "assets/img/archive/diy-hospital-time-2025.png", title: { id: "Layanan Rumah Sakit Impedansi Waktu", en: "Hospital Service by Travel Time" }, loc: { id: "Sebagian Provinsi DIY", en: "Part of DIY Province" }, year: "2025" },
  { c: "", img: "assets/img/archive/jambi-titik-panas-spi-all.png", title: { id: "Titik Panas dan Indeks Kekeringan SPI (SPI-1, SPI-3, SPI-6, SPI-12)", en: "Hotspots and SPI Drought Index (SPI-1, SPI-3, SPI-6, SPI-12)" }, loc: { id: "Provinsi Jambi", en: "Jambi Province" }, year: "2010-2020", yn: { id: "periode data", en: "data period" } },
  { c: "net", img: "assets/img/archive/indonesia-ksn-2023.png", title: { id: "Distribusi Kawasan Strategis Nasional", en: "National Strategic Area Distribution" }, loc: { id: "Indonesia", en: "Indonesia" }, year: "2023" },
  { c: "", img: "assets/img/archive/ngrancah-capability-wfm-2024.png", title: { id: "Kelas Kemampuan Lahan, Weighted Factor Matching", en: "Land Capability Class, Weighted Factor Matching" }, loc: { id: "Subdas Ngrancah, DAS Serang", en: "Ngrancah Sub-watershed, Serang Watershed" }, year: "2024", credit: { id: "Kelompok 11 ASLA", en: "Group 11 ASLA" } },
  { c: "", img: "assets/img/archive/jambi-tutupan-lahan-titik-panas-2015.png", title: { id: "Tutupan Lahan dan Titik Panas (2015)", en: "Land Cover and Hotspots (2015)" }, loc: { id: "Provinsi Jambi", en: "Jambi Province" }, year: "2026" },
  { c: "env", img: "assets/img/archive/sampang-land-use-change-2025.png", title: { id: "Perubahan Penggunaan Lahan", en: "Land Use Change" }, loc: { id: "Sebagian Kab. Sampang, Jawa Timur", en: "Part of Sampang Regency, East Java" }, year: "2025" },
  { c: "env", img: "assets/img/archive/kaltara-rainfall-2013-2022.png", title: { id: "Rata-Rata Curah Hujan Tahunan 2013-2022", en: "Mean Annual Rainfall 2013-2022" }, loc: { id: "Kalimantan Utara", en: "North Kalimantan" }, year: "2023" },
  { c: "hydro", img: "assets/img/archive/banyunibo-sediment-hru-2024.png", title: { id: "Sedimentasi Rata-Rata Tahunan (HRU)", en: "Mean Annual Sedimentation (HRU)" }, loc: { id: "DAS Banyunibo", en: "Banyunibo Watershed" }, year: "2024" },
  { c: "hydro", img: "assets/img/archive/ketro-morphometry-2023.png", title: { id: "Morfometri", en: "Morphometry" }, loc: { id: "Waduk Ketro, Sragen", en: "Ketro Reservoir, Sragen" }, year: "2023" },
  { c: "", img: "assets/img/archive/jambi-bentanglahan-fisik.png", title: { id: "Sebaran Bentuklahan Fisik", en: "Physical Landform Distribution" }, loc: { id: "Provinsi Jambi", en: "Jambi Province" }, year: "2026" },
  { c: "", img: "assets/img/archive/jambi-stasiun-hujan-bws.png", title: { id: "Sebaran Stasiun Hujan (BWS)", en: "Rainfall Station Distribution (BWS)" }, loc: { id: "Provinsi Jambi", en: "Jambi Province" }, year: "2026" },
  { c: "", img: "assets/img/archive/jambi-spasiotemporal-titik-panas-2010-2020.png", title: { id: "Titik Panas Spasiotemporal (2010-2020)", en: "Spatiotemporal Hotspots (2010-2020)" }, loc: { id: "Provinsi Jambi", en: "Jambi Province" }, year: "2010-2020", yn: { id: "periode data", en: "data period" } },
  { c: "", img: "assets/img/archive/jambi-indeks-kekeringan-spi3-2015.png", title: { id: "Indeks Kekeringan SPI-3 (2015)", en: "SPI-3 Drought Index (2015)" }, loc: { id: "Provinsi Jambi", en: "Jambi Province" }, year: "2015" },
  { c: "hydro", img: "assets/img/archive/tinalah-strahler-order-2024.png", title: { id: "Ordo Sungai Strahler", en: "Strahler Stream Order" }, loc: { id: "DAS Tinalah", en: "Tinalah Watershed" }, year: "2024" },
  { c: "terrain", img: "assets/img/archive/ugm-total-station-2024.png", title: { id: "Plotting Data Pengukuran Total Station", en: "Total Station Survey Data Plot" }, loc: { id: "UGM", en: "UGM" }, year: "2024" },
  { c: "", img: "assets/img/archive/ngrancah-pollution-vuln-2024.png", title: { id: "Kerentanan Pencemaran DAS", en: "Watershed Pollution Vulnerability" }, loc: { id: "Subdas Ngrancah, DAS Serang", en: "Ngrancah Sub-watershed, Serang Watershed" }, year: "2024", credit: { id: "Kelompok 11 ASLA", en: "Group 11 ASLA" } }
];

/* ---------- REKAM JEJAK ----------
   Tiga kelompok berbasis waktu (Semua dihitung otomatis). Field baris:
   when {id,en} : rentang waktu, termasuk durasi bila ada
   emp  {id,en} : jenis ikatan (Freelance, Kontrak, ...)   mode: "onsite" | "remote" | "hybrid"
   loc  {id,en} + lat,lng : lokasi untuk peta tab Kerja. lat/lng semuanya PERKIRAAN (titik tengah wilayah);
                  baris tanpa loc tidak muncul di peta.
   Catatan: lokasi Laboratorium Geomorfologi/Geohidrologi disimpulkan dari lokasi Fakultas Geografi UGM (Sleman). */
window.EXPERIENCE = {
  tabs: [
    {
      key: "work", label: { id: "Kerja", en: "Work" },
      rows: [
        { when: { id: "Des 2026 (1 bln)", en: "Dec 2026 (1 mo)" }, emp: { id: "Freelance", en: "Freelance" }, mode: "onsite",
          loc: { id: "Wongsorejo, Jawa Timur, Indonesia", en: "Wongsorejo, East Java, Indonesia" }, lat: -7.92, lng: 114.38,
          id: { title: "GNSS and Environmental Surveyor", org: "PSLH UGM", points: ["Melakukan survei GNSS (RTK-NTRIP/PPK dengan konversi tinggi INAGEOID2020) dan pengukuran hidrologi: air tanah, kualitas air, serta tinggi muka, profil, dan debit sungai."] },
          en: { title: "GNSS and Environmental Surveyor", org: "PSLH UGM", points: ["Conducted GNSS surveys (RTK-NTRIP/PPK with INAGEOID2020 height conversion) and hydrological measurements of groundwater, water quality, and river stage, profile, and discharge."] } },
        { when: { id: "Mei 2026 - Nov 2026 (7 bln)", en: "May 2026 - Nov 2026 (7 mos)" }, emp: { id: "Freelance", en: "Freelance" }, mode: "hybrid",
          loc: { id: "Kabupaten Sleman, Yogyakarta", en: "Sleman Regency, Yogyakarta" }, lat: -7.72, lng: 110.36,
          id: { title: "Freelance Video Editor", org: "Fakultas Geografi UGM", points: ["Menulis naskah video edukasi CCVA 10 menit dengan enam segmen dan petunjuk visual untuk MOOC S2 Ilmu Lingkungan UGM."] },
          en: { title: "Freelance Video Editor", org: "Faculty of Geography UGM", points: ["Wrote a 10-minute CCVA educational video script with six segments and visual cues for UGM's Master's in Environmental Science MOOC."] } },
        { when: { id: "Feb 2026 - Jul 2026 (6 bln)", en: "Feb 2026 - Jul 2026 (6 mos)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Kabupaten Sleman, Yogyakarta", en: "Sleman Regency, Yogyakarta" }, lat: -7.72, lng: 110.36,
          id: { title: "Geomorphology Laboratory Teaching Assistant", org: "Fakultas Geografi UGM", points: ["Membantu 22 mahasiswa dalam analisis medan, identifikasi bentuklahan, dan pemetaan geomorfologi."] },
          en: { title: "Geomorphology Laboratory Teaching Assistant", org: "Faculty of Geography UGM", points: ["Assisted 22 students in terrain analysis, landform identification, and geomorphological mapping."] } },
        { when: { id: "Feb 2026 - Jul 2026 (6 bln)", en: "Feb 2026 - Jul 2026 (6 mos)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Kabupaten Sleman, Yogyakarta", en: "Sleman Regency, Yogyakarta" }, lat: -7.72, lng: 110.36,
          id: { title: "Geohydrology Laboratory Teaching Assistant", org: "Fakultas Geografi UGM", points: ["Membimbing 22 mahasiswa dalam analisis air tanah dan interpretasi data hidrogeologi."] },
          en: { title: "Geohydrology Laboratory Teaching Assistant", org: "Faculty of Geography UGM", points: ["Guided 22 students in groundwater analysis and hydrogeological data interpretation."] } },
        { when: { id: "Nov 2025 - Des 2025 (2 bln)", en: "Nov 2025 - Dec 2025 (2 mos)" }, emp: { id: "Freelance", en: "Freelance" }, mode: "onsite",
          loc: { id: "Yogyakarta, Indonesia", en: "Yogyakarta, Indonesia" }, lat: -7.8, lng: 110.36, /* perkiraan: pusat Kota Yogyakarta */
          id: { title: "Data Entry Customer Expert", org: "TP", points: ["Verifikasi dan entri data lokasi pelanggan skala nasional."] },
          en: { title: "Data Entry Customer Expert", org: "TP", points: ["High-accuracy customer location verification in national database."] } },
        { when: { id: "Agu 2025 - Des 2025 (5 bln)", en: "Aug 2025 - Dec 2025 (5 mos)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Kabupaten Sleman, Yogyakarta", en: "Sleman Regency, Yogyakarta" }, lat: -7.72, lng: 110.36, /* perkiraan: pusat Kabupaten Sleman */
          id: { title: "Hydrometeorology Laboratory Teaching Assistant", org: "Fakultas Geografi UGM", points: ["Membimbing 22 mahasiswa dalam analisis data hujan dan penggunaan instrumen hidrometeorologi."] },
          en: { title: "Hydrometeorology Laboratory Teaching Assistant", org: "Faculty of Geography UGM", points: ["Guided 22 students in rainfall data analysis and hydrometeorological instrument usage."] } },
        { when: { id: "Nov 2025 (1 bln)", en: "Nov 2025 (1 mo)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "remote",
          loc: { id: "Kota Cirebon, Jawa Barat, Indonesia", en: "Cirebon City, West Java, Indonesia" }, lat: -6.73, lng: 108.55, /* perkiraan: pusat Kota Cirebon */
          id: { title: "GIS Digitization Specialist", org: "PT Geo Survey Persada Indonesia", points: ["Digitasi tapak bangunan 216 ha (pemodelan 3D Kota Cirebon)."] },
          en: { title: "GIS Digitization Specialist", org: "PT Geo Survey Persada Indonesia", points: ["Digitized 216 ha of building footprints for Cirebon 3D city modeling."] } },
        { when: { id: "Nov 2025 (1 bln)", en: "Nov 2025 (1 mo)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Samarinda, Kalimantan Timur, Indonesia", en: "Samarinda, East Kalimantan, Indonesia" }, lat: -0.5, lng: 117.15, /* perkiraan: pusat Kota Samarinda */
          id: { title: "GIS Training Assistant (ArcGIS Pro)", org: "Geoaccess Indonesia", points: ["Pelatihan ArcGIS Pro bagi Dinas Kelautan dan Perikanan Prov. Kaltim."] },
          en: { title: "GIS Training Assistant (ArcGIS Pro)", org: "Geoaccess Indonesia", points: ["ArcGIS Pro training for East Kalimantan Marine & Fisheries Office."] } },
        { when: { id: "Okt 2025 - Nov 2025 (2 bln)", en: "Oct 2025 - Nov 2025 (2 mos)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "remote",
          loc: { id: "Kabupaten Batang Hari, Jambi, Indonesia", en: "Batang Hari Regency, Jambi, Indonesia" }, lat: -1.72, lng: 103.08, /* perkiraan: pusat Kabupaten Batang Hari */
          id: { title: "GIS Mapping Assistant, Agricultural Land Project", org: "CV Hycon Andrameda", points: ["Konversi DWG ke SHP dan layout peta proyek Kementerian Pertanian."] },
          en: { title: "GIS Mapping Assistant, Agricultural Land Project", org: "CV Hycon Andrameda", points: ["Converted DWG to SHP & cartographic layouts for Ministry of Agriculture."] } },
        { when: { id: "Sep 2025 - Okt 2025 (2 bln)", en: "Sep 2025 - Oct 2025 (2 mos)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "remote",
          loc: { id: "Maluku, Indonesia", en: "Maluku, Indonesia" }, lat: -3.24, lng: 130.14, /* perkiraan: titik tengah kasar Maluku */
          id: { title: "Remote Sensing Analyst (Mangrove Mapping)", org: "Kementerian Lingkungan Hidup / Badan Pengendalian Lingkungan Hidup", points: ["Interpretasi Sentinel dan klasifikasi mangrove Maluku (Peta Mangrove Nasional 2025)."] },
          en: { title: "Remote Sensing Analyst (Mangrove Mapping)", org: "Ministry of Environment / Environmental Control Agency", points: ["Sentinel mangrove classification in Maluku (2025 National Mangrove Map)."] } },
        { when: { id: "Agu 2025 (1 bln)", en: "Aug 2025 (1 mo)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Kabupaten Gunungkidul, Yogyakarta, Indonesia", en: "Gunungkidul Regency, Yogyakarta, Indonesia" }, lat: -7.97, lng: 110.6, /* perkiraan: pusat Kabupaten Gunungkidul */
          id: { title: "Cave Surveyor", org: "CV Dipantara", points: ["Inventarisasi fisik, hidrologi, dan biospeleologi gua Karst Gunungkidul."] },
          en: { title: "Cave Surveyor", org: "CV Dipantara", points: ["Physical, hydrological & biospeleological survey across Gunungkidul caves."] } },
        { when: { id: "Sep 2023 (1 bln)", en: "Sep 2023 (1 mo)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Kabupaten Sleman, Yogyakarta", en: "Sleman Regency, Yogyakarta" }, lat: -7.72, lng: 110.36,
          id: { title: "Documentation Team, ICERM 2023", org: "Fakultas Geografi UGM", points: ["Mengelola, menghasilkan, dan mengarsipkan dokumentasi foto/video seluruh sesi konferensi internasional untuk publikasi dan pelaporan."] },
          en: { title: "Documentation Team, ICERM 2023", org: "Faculty of Geography UGM", points: ["Managed, produced, and archived photo/video documentation of all sessions at an international conference for publication and reporting."] } },
        { when: { id: "Mei 2020 - Agu 2022 (2 thn 4 bln)", en: "May 2020 - Aug 2022 (2 yrs 4 mos)" }, emp: { id: "Wiraswasta", en: "Self-employed" }, mode: "remote",
          loc: { id: "Kota Jambi, Jambi", en: "Jambi City, Jambi" }, lat: -1.61, lng: 103.61,
          id: { title: "Content Creator & Blogger", org: "Belajar Geografi Yuk", points: ["Membuat dan mempromosikan konten persiapan olimpiade geografi untuk siswa SMA di Instagram dan YouTube, dengan strategi SMO untuk menambah jangkauan."] },
          en: { title: "Content Creator & Blogger", org: "Belajar Geografi Yuk", points: ["Created and promoted geography olympiad prep content for high school students on Instagram and YouTube, using SMO strategies to boost reach."] } },
        { when: { id: "Feb 2022 - Mar 2022 (2 bln)", en: "Feb 2022 - Mar 2022 (2 mos)" }, emp: { id: "Kontrak", en: "Contract" }, mode: "onsite",
          loc: { id: "Kabupaten Muaro Jambi, Jambi", en: "Muaro Jambi Regency, Jambi" }, lat: -1.62, lng: 103.53,
          id: { title: "Academic Tutor, Geography Olympiad", org: "MAN Insan Cendekia Jambi", points: ["Melatih dan membimbing 5 siswa SMA untuk OSN-K dengan materi dan soal latihan rancangan sendiri."] },
          en: { title: "Academic Tutor, Geography Olympiad", org: "MAN Insan Cendekia Jambi", points: ["Trained and mentored 5 senior high school students for OSN-K using self-designed geography olympiad materials and practice questions."] } },
        { when: { id: "Agu 2021 (1 bln)", en: "Aug 2021 (1 mo)" }, emp: { id: "Freelance", en: "Freelance" }, mode: "remote",
          loc: { id: "Kota Jambi, Jambi", en: "Jambi City, Jambi" }, lat: -1.61, lng: 103.61,
          id: { title: "Test Item Writer, Geography Olympiad", org: "Alpha Academy", points: ["Menyusun soal olimpiade geografi analitis berbasis penerapan, selaras dengan standar nasional, untuk evaluasi berorientasi kompetisi."] },
          en: { title: "Test Item Writer, Geography Olympiad", org: "Alpha Academy", points: ["Developed analytical, application-based geography olympiad questions aligned with national standards for competition-oriented evaluation."] } }
      ]
    },
    {
      key: "org", label: { id: "Organisasi", en: "Organization" },
      rows: [
        { when: { id: "Mar 2024 - sekarang", en: "Mar 2024 - present" },
          id: { title: "Anggota", org: "Acintyaçûnyatâ Speleological Club (ASC)", points: ["Pelatihan caving; teknik caving horizontal dan vertikal termasuk pemetaan dan fotografi gua; karst, penggunaan lahan, dan sistem air bawah tanah."] },
          en: { title: "Member", org: "Acintyaçûnyatâ Speleological Club (ASC)", points: ["Caving training; horizontal & vertical caving techniques including cave mapping & photography; karst geomorphology, land use and underground water systems."] } },
        { when: { id: "Nov 2023 - Okt 2024", en: "Nov 2023 - Oct 2024" },
          id: { title: "Kepala Divisi Lingkungan (Divisi III) dan Anggota Divisi Caving", org: "Mapala Gegama UGM", points: ["Memimpin program lingkungan, menulis buku saku lingkungan untuk divisi Cave Exploration dan Rafting, dan memimpin asesmen lapangan termasuk studi karst-vulkanik di Gunung Ireng."] },
          en: { title: "Head of Environmental Division (Division III) & Caving Division Member", org: "Mapala Gegama UGM", points: ["Directed environmental programs, wrote environmental handbooks for the Cave Exploration and Rafting divisions, and led field assessments including a karst-volcanic study at Gunung Ireng."] } },
        { when: { id: "Des 2022 - Feb 2025", en: "Dec 2022 - Feb 2025" },
          id: { title: "Kepala Divisi Media dan Anggota Divisi Ilmu Litosfer", org: "Geography Study Club UGM", points: ["Mengelola konten media sosial (Instagram) dan memimpin tim media beranggotakan 5 orang."] },
          en: { title: "Head of Media Division & Lithosphere Science Division Member", org: "Geography Study Club UGM", points: ["Managed social media (Instagram) content and led a media team of 5."] } }
      ]
    },
    {
      key: "edu", label: { id: "Pendidikan", en: "Education" },
      rows: [
        { when: { id: "Agu 2022 - Nov 2026", en: "Aug 2022 - Nov 2026" },
          id: { title: "Universitas Gadjah Mada", org: "Sarjana Geografi Lingkungan (BSc), Geografi Lingkungan", points: [
            "Konsentrasi Geografi Lingkungan dengan fokus pada analisis geospasial, penginderaan jauh, fotogrametri berbasis UAV, dan survei hidrologi.",
            "Skripsi: Analisis Titik Panas Kebakaran Hutan dan Lahan serta Hubungannya dengan Kekeringan Meteorologi di Provinsi Jambi Tahun 2010-2020, menggunakan analisis spasial berbasis Python dan koreksi bias curah hujan CHIRPS."] },
          en: { title: "Universitas Gadjah Mada", org: "Bachelor of Environmental Geography (BSc), Environmental Geography", points: [
            "Concentration in Environmental Geography with a focus on geospatial analysis, remote sensing, UAV-based photogrammetry, and hydrological surveying.",
            "Undergraduate Thesis: Spatial Analysis of Forest and Land Fire Hotspots and Their Association with Meteorological Drought in Jambi Province, 2010-2020, applying Python-based spatial analysis and CHIRPS rainfall bias correction."] } },
        { when: { id: "Jul 2019 - Mei 2022", en: "Jul 2019 - May 2022" },
          id: { title: "MAN Insan Cendekia Jambi", org: "Siswa, Ilmu Pengetahuan Alam (IPA)", points: [
            "Spesialis Olimpiade Geografi: mewakili sekolah dalam olimpiade geografi, mencakup geografi fisik dan manusia.",
            "Pendiri \"Belajar Geografi Yuk\" (@belajar_geografi_yuk): membangun komunitas Instagram edukatif dengan 5 ribu+ pengikut bagi calon peserta olimpiade.",
            "Pengembangan Kurikulum dan Pengajaran: memimpin program pengajaran sebaya bagi adik kelas."] },
          en: { title: "MAN Insan Cendekia Jambi", org: "Student, Natural Sciences (IPA)", points: [
            "Geography Olympiad Specialist: represented the school in Geography Olympiads across physical and human geography.",
            "Founder of \"Belajar Geografi Yuk\" (@belajar_geografi_yuk): growing an educational Instagram community to 5k+ followers for olympiad aspirants.",
            "Curriculum Development & Teaching: leading a peer-to-peer teaching program for junior students."] } }
      ]
    }
  ]
};

/* ---------- KREDENSIAL ----------
   Sertifikasi: gambar polos taruh di private/certs/, jalankan `python3 tools/watermark.py`
   (menambah watermark diagonal "Jariyan Arifudin"), hasilnya otomatis ke assets/img/certs/. */
window.CERTS = [
  { title: { id: "Tes Bahasa Inggris AcEPT UGM", en: "AcEPT UGM English Test" }, issuer: { id: "Fakultas Ilmu Budaya UGM", en: "Faculty of Cultural Sciences UGM" },
    verify: "https://acept.ugm.ac.id/hasil/sertifikat/index.php/sertnew/cetak/2140724615",
    issued: "Feb 2026", expires: "Feb 2028", credId: "2026100753", img: "assets/img/certs/cred-featured-01.png" },
  { title: { id: "Tes Bahasa Inggris IELTS", en: "IELTS English Test" }, issuer: { id: "British Council", en: "British Council" },
    verify: "http://ielts.ucles.org.uk",
    issued: "Dec 2021", expired: "Dec 2023", credId: "21D003596ARIJ195A", img: "assets/img/certs/cred-featured-02.png" },
  { title: { id: "Sertifikasi Remote Pilot", en: "Remote Pilot Certification" }, issuer: { id: "Asosiasi Pilot Drone Indonesia", en: "Indonesian Drone Pilot Association" },
    verify: "https://member.apdi.id/search?number=152512220001",
    issued: "Dec 2025", expires: "Dec 2027", credId: "13682 - 2026", img: "assets/img/certs/cred-featured-03.png" }
];

/* Pelatihan: tanpa tautan. `t` = judul {id,en} (terjemahan tampilan, bukan nama resmi sertifikat); `img`
   (gambar berwatermark di assets/img/certs/, .png, kebab-case). Tampilan diurutkan A-Z otomatis menurut judul. Total 36: 2024 = 17, 2025 = 8, 2026 = 11. */
window.TRAININGS = [
  { org: "Geoaccess Indonesia", items: [
    { c: "rs", t: { id: "Bootcamp Google Earth Engine: Dasar-Menengah", en: "Google Earth Engine Bootcamp: Basic-Intermediate" }, y: 2024, img: "assets/img/certs/gee-basic-intermediate-2024.png" },
    { c: "py", t: { id: "Bootcamp Python: Data Spasial Dasar-Lanjutan", en: "Python Bootcamp: Basic-Advanced Spatial Data" }, y: 2025, img: "assets/img/certs/python-spatial-data-2025.png" },
    { c: "drone", t: { id: "Open Source Drone Mapping dengan WebODM", en: "Open Source Drone Mapping with WebODM" }, y: 2024, img: "assets/img/certs/drone-webodm-2024.png" },
    { c: "rs", t: { id: "Peta Interaktif dengan Earth Engine Apps", en: "Interactive Maps with Earth Engine Apps" }, y: 2025, img: "assets/img/certs/gee-interactive-apps-2025.png" },
    { c: "rs", t: { id: "Upscaling Citra Satelit dengan Python dan Google Colab", en: "Satellite Image Upscaling with Python and Google Colab" }, y: 2026, img: "assets/img/certs/satellite-upscaling-py-2026.png" },
    { c: "hydro", t: { id: "Jaringan Distribusi Air Bersih dengan QGIS dan QEPANET", en: "Clean Water Distribution Network with QGIS and QEPANET" }, y: 2025, img: "assets/img/certs/qgis-qepanet-water-2025.png" } ] },
  { org: "Geodemy", items: [ { c: "drone", t: { id: "Pengolahan Penentuan Posisi GNSS (Metode Statik)", en: "GNSS Positioning Processing (Static Method)" }, y: 2025, img: "assets/img/certs/gnss-static-processing-2025.png" } ] },
  { org: "Aksara Lab", items: [
    { c: "drone", t: { id: "Pengolahan Metode GNSS RTK untuk Material Pemetaan", en: "GNSS RTK Method Processing for Mapping Materials" }, y: 2024, img: "assets/img/certs/gnss-rtk-mapping-2024.png" },
    { c: "drone", t: { id: "Uji Akurasi dan Pengolahan Foto Udara", en: "Accuracy Testing and Processing of Aerial Photos" }, y: 2024, img: "assets/img/certs/aerial-photo-accuracy-2024.png" },
    { c: "rs", t: { id: "Visualisasi Big Data dan Penataan Peta di GEE", en: "Big Data Visualization & Map Styling on GEE" }, y: 2024, img: "assets/img/certs/gee-bigdata-viz-2024.png" },
    { c: "drone", t: { id: "Ekstraksi Data LiDAR", en: "LiDAR Data Extraction" }, y: 2024, img: "assets/img/certs/lidar-data-extraction-2024.png" },
    { c: "drone", t: { id: "DEM & Orthomosaic dari Foto Udara", en: "DEM & Orthomosaic from Aerial Photos" }, y: 2024, img: "assets/img/certs/dem-orthomosaic-uav-2024.png" },
    { c: "rs", t: { id: "Monitoring Kesehatan Tanaman dengan Data Hyperspectral", en: "Crop Health Monitoring with Hyperspectral Data" }, y: 2026, img: "assets/img/certs/hyperspectral-crop-health-2026.png" },
    { c: "rs", t: { id: "Monitoring dan Prediksi Mangrove dengan CA-ANN", en: "Mangrove Monitoring and Prediction with CA-ANN" }, y: 2024, img: "assets/img/certs/mangrove-ca-ann-2024.png" },
    { c: "hydro", t: { id: "Mitigasi Perubahan Iklim dengan Carbon Offset", en: "Climate Change Mitigation with Carbon Offset" }, y: 2024, img: "assets/img/certs/climate-carbon-offset-2024.png" },
    { c: "drone", t: { id: "Pengolahan Data Drone UAV Multispektral", en: "Multispectral UAV Drone Data Processing" }, y: 2024, img: "assets/img/certs/uav-multispectral-2024.png" } ] },
  { org: "GIM Learning Club", items: [
    { c: "drone", t: { id: "Akuisisi dan Pengolahan Data dengan FJD V4E SLAM LiDAR", en: "Data Acquisition and Processing with FJD V4E SLAM LiDAR" }, y: 2026, img: "assets/img/certs/slam-lidar-fjd-v4e-2026.png" },
    { c: "drone", t: { id: "CHCNAV P35 VTOL & C5: Dari Perencanaan hingga Produk Pemetaan Presisi", en: "CHCNAV P35 VTOL & C5: From Planning to Precision Mapping Products" }, y: 2026, img: "assets/img/certs/chcnav-p35-vtol-2026.png" },
    { c: "drone", t: { id: "Perhitungan Volume dan Pemodelan Permukaan dengan Surpac", en: "Volume Calculation and Surface Modelling with Surpac" }, y: 2026, img: "assets/img/certs/surpac-volume-surface-2026.png" },
    { c: "drone", t: { id: "Pemetaan UAV LiDAR dengan DJI M400 + Zenmuse L3", en: "UAV LiDAR Mapping with DJI M400 + Zenmuse L3" }, y: 2026, img: "assets/img/certs/uav-lidar-dji-m400-l3-2026.png" } ] },
  { org: "Geosoftware", items: [
    { c: "py", t: { id: "Portofolio WebGIS: Data Spasial dan Basis Data Cloud", en: "WebGIS Portfolio: Spatial Data & Cloud Database" }, y: 2025, img: "assets/img/certs/webgis-cloud-db-2025.png" },
    { c: "rs", t: { id: "GEE Apps untuk Hotspot Kebakaran Hutan dan Lahan", en: "GEE Apps for Forest and Land Fire Hotspots" }, y: 2025, img: "assets/img/certs/gee-fire-hotspots-2025.png" },
    { c: "py", t: { id: "Integrasi Agentic AI di QGIS untuk Analisis GIS", en: "Agentic AI Integration in QGIS for GIS Analysis" }, y: 2026, img: "assets/img/certs/qgis-agentic-ai-2026.png" } ] },
  { org: "ASBIM", items: [
    { c: "drone", t: { id: "Pemetaan dan Pemodelan 3D dengan CityEngine", en: "3D Mapping and Modeling with CityEngine" }, y: 2026, img: "assets/img/certs/cityengine-3d-modeling-2026.png" },
    { c: "hydro", t: { id: "Pengolahan Data Batimetri untuk Surveyor Hidrografi", en: "Bathymetry Data Processing for Hydrographic Surveyors" }, y: 2026, img: "assets/img/certs/bathymetry-hydrography-2026.png" } ] },
  { org: "Geonata Enterprise", items: [ { c: "drone", t: { id: "Fotogrametri Drone: Pemodelan 3D dan Analisis Volume", en: "Drone Photogrammetry: 3D Modelling & Volume Analysis" }, y: 2026, img: "assets/img/certs/drone-3d-volume-2026.png" } ] },
  { org: "Logis Map", items: [
    { c: "hydro", t: { id: "ArcGIS Pro untuk Monitoring Lingkungan", en: "ArcGIS Pro for Environmental Monitoring" }, y: 2024, img: "assets/img/certs/arcgis-pro-environment-2024.png" },
    { c: "py", t: { id: "Python: Analisis Big Data untuk Fenomena El Nino", en: "Python: Big Data Analysis for El Nino Phenomenon" }, y: 2025, img: "assets/img/certs/python-el-nino-bigdata-2025.png" },
    { c: "rs", t: { id: "GEE untuk Pemodelan dan Analisis Risiko Kekeringan", en: "GEE for Drought Risk Modeling and Analysis" }, y: 2024, img: "assets/img/certs/gee-drought-risk-2024.png" },
    { c: "hydro", t: { id: "Kemampuan & Kesesuaian Lahan untuk Rencana RTRW", en: "Land Capability & Suitability for Spatial Plan (RTRW)" }, y: 2024, img: "assets/img/certs/land-suitability-rtrw-2024.png" } ] },
  { org: "Langen Teknik Satria (LTS)", items: [
    { c: "rs", t: { id: "GEE: Identifikasi & Estimasi Dampak Banjir", en: "GEE: Flood Impact Identification & Estimation" }, y: 2024, img: "assets/img/certs/gee-flood-impact-2024.png" },
    { c: "rs", t: { id: "GEE: Kualitas Air di Ibu Kota Nusantara (IKN)", en: "GEE: Water Quality in Nusantara Capital City (IKN)" }, y: 2024, img: "assets/img/certs/gee-water-quality-ikn-2024.png" },
    { c: "hydro", t: { id: "HEC-HMS: Pemodelan Hidrologi pada Daerah Tangkapan Air", en: "HEC-HMS: Hydrological Modeling in Catchment Areas" }, y: 2024, img: "assets/img/certs/hec-hms-hydrology-2024.png" } ] },
  { org: "Natanagara Studio", items: [ { c: "drone", t: { id: "Penyusunan Peta Dasar Rencana Detail Tata Ruang (RDTR)", en: "Base Map Preparation for Detailed Spatial Plan (RDTR)" }, y: 2024, img: "assets/img/certs/rdtr-base-map-2024.png" } ] },
  { org: "Mining Plus Indonesia", items: [ { c: "drone", t: { id: "Pemetaan Bawah Tanah dengan Teknik Drone", en: "Underground Mapping Using Drone Technique" }, y: 2025, img: "assets/img/certs/underground-drone-map-2025.png" } ] },
  { org: "Sitibecik Inimedia", items: [ { c: "py", t: { id: "Karbon Organik Tanah dengan Pemetaan Tanah Digital dan AI", en: "Soil Organic Carbon Using Digital Soil Mapping & AI" }, y: 2026, img: "assets/img/certs/soil-carbon-dsm-ai-2026.png" } ] }
];

/* FIELD OPSIONAL PER PROYEK (digabung ke window.PROJECTS di bawah).
   meta   : 2-3 angka kunci [nilai, label]; semuanya diambil dari teks proyek di atas.
   points : butir hasil.
   limits : catatan batasan.
   compare: slot slider sebelum/sesudah, kosong secara default. Contoh pengisian:
            compare: { a: { src: "assets/img/x_sebelum.jpg", label: { id: "Sebelum", en: "Before" } },
                       b: { src: "assets/img/x_sesudah.jpg", label: { id: "Sesudah", en: "After" } } }
   DRAF, CEK: semua `points` dan `limits` ditulis ulang dari fakta yang sudah ada di data proyek,
   tetapi bagian batasan adalah penilaian saya. Baca satu per satu, ubah kalau tidak sesuai. */
window.PROJECT_EXTRA = {
  "tirta-pulejajar-topografi": {
    id: { meta: [["11,9 km²", "Cakupan"], ["3.264", "Foto udara"], ["11 cm", "Resolusi ortofoto"]],
      points: ["Ortofoto 11 cm dan DEM 44 cm dari 3.264 foto udara.", "Profil medan dianalisis untuk mendukung desain irigasi gravitasi.", "Keluaran akhir: peta kontur dan peta administrasi."],
      limits: "Memakai DJI Mini 3 Pro yang belum standar untuk pemetaan. Tanpa GCP, hanya mengandalkan GPS internal drone. DEM belum dibersihkan dari vegetasi (belum menjadi Digital Terrain Model)." },
    en: { meta: [["11.9 km²", "Coverage"], ["3,264", "Aerial images"], ["11 cm", "Orthophoto resolution"]],
      points: ["11 cm orthophoto and 44 cm DEM from 3,264 aerial images.", "Terrain profiles analysed to support gravity-fed irrigation design.", "Final outputs: contour map and administrative map."],
      limits: "Flown with a DJI Mini 3 Pro, which is not yet a mapping-grade standard. No GCPs, relying only on the drone's internal GPS. The DEM has not had vegetation removed (not yet a Digital Terrain Model)." }
  },
  "mangrove-pasar-banggi": {
    id: { meta: [["0,666 km²", "Luas area"], ["2.001", "Foto"], ["2,56 cm", "Ortofoto per piksel"]],
      points: ["Ortofoto 2,56 cm/piksel dan DEM 5,11 cm/piksel dari 2.001 foto.", "Sebaran mangrove terbaca dari barat daya ke timur laut: lebih rapat di selatan, lebih jarang mendekati laut terbuka."],
      limits: "Keluaran proyek ini adalah ortofoto dan DEM. Klasifikasi jenis dan kerapatan adalah tahap lanjutan. Angin pesisir ikut memengaruhi akuisisi." },
    en: { meta: [["0.666 km²", "Survey area"], ["2,001", "Images"], ["2.56 cm", "Orthophoto per pixel"]],
      points: ["2.56 cm/pixel orthophoto and 5.11 cm/pixel DEM from 2,001 images.", "Mangrove zonation reads southwest to northeast: denser southward, sparser toward open water."],
      limits: "The outputs of this project are the orthophoto and DEM. Species and density classification is a later stage. Coastal wind affected data acquisition." }
  },
  "spi-hotspot-jambi": {
    id: { meta: [["4", "Varian SPI (1/3/6/12)"], ["2010-2020", "Periode hotspot"], ["Spearman", "Uji korelasi"]],
      points: ["Matriks korelasi SPI-1 sampai SPI-12 terhadap kepadatan hotspot.", "Dataset spasial dan grafik ekspor menopang temuan utama skripsi."],
      limits: "Nilai SPI berasal dari CHIRPS yang dikoreksi dan di-downscale dengan IDW, jadi merupakan data olahan, bukan pengukuran langsung. Korelasi tidak membuktikan sebab-akibat." },
    en: { meta: [["4", "SPI variants (1/3/6/12)"], ["2010-2020", "Hotspot record"], ["Spearman", "Correlation test"]],
      points: ["Correlation matrix of SPI-1 through SPI-12 against hotspot density.", "Spatial datasets and exported charts support the thesis's main findings."],
      limits: "SPI values come from bias-corrected CHIRPS downscaled with IDW, so they are processed data, not direct measurements. Correlation does not establish causation." }
  },
  "gua-cerme-imogiri": {
    id: { meta: [["597,32 m", "Lorong terpetakan"], ["42", "Stasiun survei"], ["1:1.500", "Skala peta"]],
      points: ["Peta gua berstandar BCRA Grade 5C sepanjang 597,32 m.", "Survei dua arah, bertemu di stasiun 28; metode radial di stasiun 30."],
      limits: "Peta berupa tampak atas (plan view). Penampang vertikal tidak dibuat dalam proyek ini." },
    en: { meta: [["597.32 m", "Mapped passage"], ["42", "Survey stations"], ["1:1,500", "Map scale"]],
      points: ["BCRA Grade 5C cave map covering 597.32 m.", "Bidirectional survey closing at station 28; radial layout at station 30."],
      limits: "The map is a plan view. No vertical section was produced in this project." }
  },
  "hidrologi-gua-nguwik": {
    id: { meta: [["19,3 m", "Lorong tergenang"], ["3", "Stasiun debit"], ["10", "Anggota tim"]],
      points: ["Debit diukur di 3 stasiun: volumetrik (ST-1, ST-2) dan pelampung (ST-3, 7 ulangan).", "Seluruh data diserahkan kepada Burung Indonesia."],
      limits: "Debit di ST-3 dengan metode pelampung bersifat perkiraan. Pengukuran satu periode survei tidak mewakili variasi musiman." },
    en: { meta: [["19.3 m", "Flooded passage"], ["3", "Discharge stations"], ["10", "Team members"]],
      points: ["Discharge measured at 3 stations: volumetric (ST-1, ST-2) and float (ST-3, 7 runs).", "All datasets were delivered to Burung Indonesia."],
      limits: "The float-method discharge at ST-3 is approximate. Measurements from a single survey period do not represent seasonal variation." }
  },
  "slam-lidar-gua-seropan": {
    id: { meta: [["147,46 juta", "Titik point cloud"], ["> 30 menit", "Loop tertutup"], ["5", "Anggota tim"]],
      points: ["Point cloud 3D 147.465.157 titik untuk dokumentasi internal ASC.", "Presentasi perbandingan metode konvensional vs SLAM LiDAR dengan usulan pendekatan hibrida."],
      limits: "Ini uji coba bawah tanah pertama untuk perangkat tersebut, jadi konsistensinya di gua lain belum diuji." },
    en: { meta: [["147.46 M", "Point cloud size"], ["30+ min", "Closed loop"], ["5", "Team members"]],
      points: ["3D point cloud of 147,465,157 points for ASC internal documentation.", "Comparative presentation of conventional vs SLAM LiDAR with a proposed hybrid approach."],
      limits: "This was the first underground test of the instrument, so consistency in other caves has not been tested." }
  },
  "banjir-padebuolo-gorontalo": {
    id: { meta: [["358 → 322", "Titik GNSS (mentah → QC)"], ["IDW", "Interpolasi permukaan"], ["1", "Kelurahan"]],
      points: ["Peta bahaya banjir dan rekomendasi titik evakuasi diterima Kelurahan Padebuolo.", "Rambu evakuasi dibuat dan dipasang di lokasi dataran tinggi terpilih."],
      limits: "Peta bahaya didasarkan pada elevasi hasil interpolasi titik GNSS, sehingga ketelitiannya bergantung pada sebaran titik." },
    en: { meta: [["358 → 322", "GNSS points (raw → QC)"], ["IDW", "Surface interpolation"], ["1", "Urban village"]],
      points: ["Flood hazard map and evacuation point recommendations accepted by Padebuolo Urban Village.", "Evacuation signage built and installed at the selected high-ground site."],
      limits: "The hazard map is based on elevation interpolated from GNSS points, so its accuracy depends on point distribution." }
  },
  "gua-jati-rambat-pacitan": {
    id: { meta: [["1,62 m³", "Volume bendungan"], ["0,6 L/s", "Debit pengisian"], ["± 45 menit", "Waktu isi ulang"]],
      points: ["Pompa submersible diganti dari 2 HP ke 3 HP.", "Kualitas air diuji di 4 titik; volume bendungan 1,62 m³ terisi ulang ±45 menit pada 0,6 L/s."],
      limits: "Data kualitas air berasal dari dua hari lapangan (19 September dan 20 Oktober 2025) di 4 titik, sehingga belum menunjukkan tren jangka panjang." },
    en: { meta: [["1.62 m³", "Dam volume"], ["0.6 L/s", "Refill discharge"], ["~45 min", "Refill duration"]],
      points: ["Submersible pump replaced, 2 HP to 3 HP.", "Water quality tested at 4 points; the 1.62 m³ dam refills in ~45 minutes at 0.6 L/s."],
      limits: "Water quality data come from two field days (19 September and 20 October 2025) at 4 points, so they do not yet show a long-term trend." }
  },
  "geopark-kebumen-storymaps": {
    id: { meta: [["4", "Lanskap"], ["11", "Anggota tim"], ["1", "ArcGIS StoryMap"]],
      points: ["StoryMap interaktif tentang empat lanskap UNESCO Global Geopark Kebumen.", "Memaparkan keterkaitan bentang alam dengan mata pencaharian dan adaptasi warga."],
      limits: "Temuan bersifat deskriptif dan berasal dari satu ekspedisi." },
    en: { meta: [["4", "Landscapes"], ["11", "Team members"], ["1", "ArcGIS StoryMap"]],
      points: ["Interactive StoryMap of four landscapes in Kebumen UNESCO Global Geopark.", "Shows how terrain relates to local livelihoods and community adaptation."],
      limits: "Findings are descriptive and come from a single expedition." }
  },
  "ekspedisi-bawean-ure-vi": {
    id: { meta: [["100", "Titik pengamatan"], ["13", "Desa"], ["6", "Anggota tim"]],
      points: ["Tercatat Elang-ular Bawean, empat spesies ular, dan dua spesies kelelawar.", "Gua Kopok-Kopok dipetakan; studi pertama di luar suaka margasatwa."],
      limits: "Cakupan dibatasi pada litologi batugamping di 13 desa Kecamatan Sangkapura." },
    en: { meta: [["100", "Observation points"], ["13", "Villages"], ["6", "Team members"]],
      points: ["Recorded Bawean Serpent Eagle, four snake species and two bat species.", "Kopok-Kopok Cave mapped; first study outside the wildlife reserve."],
      limits: "Scope is limited to limestone lithology across 13 villages in Sangkapura District." }
  },
  "oil-palm-counting-yolo": {"id": {"meta": [["3.357", "Hitungan Roboflow"], ["2.607", "Hitungan Hugging Face"], ["401", "Tile diproses"]], "points": ["Roboflow (YOLOv8) 3.357 pohon; SawitGuard-GNN (YOLOv12n) 2.607 deteksi dengan klasifikasi kesehatan.", "Jarak deduplikasi KD-tree disetel sesuai jarak tanam sawit."], "limits": "Kedua model buatan pihak ketiga, jadi hitungan bisa berbeda di kebun lain. F1 ≈ 0,960 SawitGuard-GNN diukur di kebun latihnya sendiri dan belum diuji eksternal; anggap hasil sebagai estimasi awal."}, "en": {"meta": [["3,357", "Roboflow count"], ["2,607", "Hugging Face count"], ["401", "Processed tiles"]], "points": ["Roboflow (YOLOv8) 3,357 trees; SawitGuard-GNN (YOLOv12n) 2,607 detections with health classification.", "KD-tree deduplication distance tuned to real palm spacing."], "limits": "Both models are third-party, so counts may differ on other plantations. SawitGuard-GNN's F1 ≈ 0.960 was measured on its own training plantation and is untested externally; treat counts as an initial estimate."}},
  "progo-lulc-random-forest": {"id": {"meta": [["85,23%", "Overall Accuracy"], ["0,8228", "Koefisien Kappa"], ["750", "Poligon sampel"]], "points": ["Consumer's Accuracy tertinggi: Lahan Terbangun (93,33%) dan Badan Air (91,21%).", "Ekspor GeoTIFF (Peta_LULC_2015) dan CSV validasi dari GEE."], "rtable": {"caption": "Akurasi per kelas (Consumer's Accuracy, 2015)", "head": ["Kode", "Kelas", "Consumer's Accuracy", "Commission Error"], "rows": [["1", "Vegetasi", "79,81%", "20,19%"], ["2", "Sawah", "85,62%", "14,38%"], ["3", "Lahan Terbangun", "93,33%", "6,67%"], ["4", "Lahan Terbuka", "82,49%", "17,51%"], ["5", "Badan Air", "91,21%", "8,79%"], ["6", "Semak Belukar", "80,88%", "19,12%"]]}}, "en": {"meta": [["85.23%", "Overall accuracy"], ["0.8228", "Kappa coefficient"], ["750", "Sample polygons"]], "points": ["Highest Consumer's Accuracy: Built-up (93.33%) and Water Body (91.21%).", "GeoTIFF (Peta_LULC_2015) and validation CSV exported from GEE."], "rtable": {"caption": "Per-class accuracy (Consumer's Accuracy, 2015)", "head": ["Code", "Class", "Consumer's Accuracy", "Commission Error"], "rows": [["1", "Vegetation (Vegetasi)", "79.81%", "20.19%"], ["2", "Paddy Field (Sawah)", "85.62%", "14.38%"], ["3", "Built-up (Lahan Terbangun)", "93.33%", "6.67%"], ["4", "Bare Land (Lahan Terbuka)", "82.49%", "17.51%"], ["5", "Water Body (Badan Air)", "91.21%", "8.79%"], ["6", "Shrubland (Semak Belukar)", "80.88%", "19.12%"]]}}},
  "lidar-terrain-mapping": {"id": {"meta": [["1 m", "Interval kontur"], ["13-39 m", "Rentang elevasi"], ["2", "Tahap penyaringan"]], "points": ["Permukaan tanah terisolasi di bawah kanopi sawit rapat (kontur 13-39 m).", "Zona berbukit dipetakan, dibelah koridor jalan di tengah."]}, "en": {"meta": [["1 m", "Contour interval"], ["13-39 m", "Elevation range"], ["2", "Filtering stages"]], "points": ["Bare-earth surface isolated beneath dense oil palm canopy (13-39 m contours).", "Hilly zones mapped, bisected by a central road corridor."]}}
};
(function () {
  window.PROJECTS.forEach(function (p) {
    var x = window.PROJECT_EXTRA[p.slug];
    if (!x) return;
    ["id", "en"].forEach(function (l) { if (x[l]) Object.assign(p[l], x[l]); });
    if (x.compare) p.compare = x.compare;
  });
})();

/* ===== REVISI 5: bagian Di Balik Peta, kontrol tema, keahlian ===== */
Object.assign(UI.id, {
  aboutBio1: "Lulusan S1 Geografi Lingkungan Universitas Gadjah Mada dengan fokus pada **analisis GIS, penginderaan jauh, dan fotogrametri UAV** untuk proyek instansi pemerintah (KLH/BPLH, Kementerian Pertanian) maupun swasta, mulai dari klasifikasi mangrove untuk Peta Mangrove Nasional 2025 hingga digitasi tapak bangunan untuk model 3D kota dan survei topografi drone.",
  aboutBio2: "Berpengalaman penuh mulai dari survei lapangan GNSS, drone UAV, dan pemetaan gua karst (15+ gua disurvei, termasuk pemetaan SLAM LiDAR dan ekspedisi riset Pulau Bawean) hingga kontrol kualitas data spasial, pemodelan permukaan LiDAR, serta otomasi analisis menggunakan ArcGIS Pro, QGIS, Python, dan Google Earth Engine. Juga aktif sebagai asisten praktikum (66 mahasiswa) dan asisten pelatihan ArcGIS Pro, dengan minat pada teknologi drone, ekspedisi lapangan, dan edukasi geografi. Terbuka untuk peluang kerja penuh waktu dan kolaborasi proyek.",
  aboutLocCap: "Kab. Sleman, Yogyakarta, Indonesia",
  themeLightTitle: "Mode terang", themeDarkTitle: "Mode gelap"
});
Object.assign(UI.en, {
  aboutBio1: "Environmental Geography graduate from Universitas Gadjah Mada specializing in **GIS analysis, remote sensing, and UAV photogrammetry** for government (Ministry of Environment and Forestry, Ministry of Agriculture) and private-sector projects, from mangrove classification for the 2025 National Mangrove Map to building footprint digitizing for a 3D city model and drone topographic surveys.",
  aboutBio2: "Experienced across the end-to-end geospatial workflow, from GNSS, UAV, and karst cave fieldwork (15+ caves surveyed, including SLAM LiDAR mapping and a Bawean Island research expedition) to spatial QC, LiDAR surface modeling, and automated analysis in ArcGIS Pro, QGIS, Python, and Google Earth Engine. Also a practicum teaching assistant (66 students) and ArcGIS Pro training assistant, with interests in drone technology, field expeditions, and geographic education. Open to full-time roles and project collaborations.",
  aboutLocCap: "Sleman Regency, Yogyakarta, Indonesia",
  themeLightTitle: "Light mode", themeDarkTitle: "Dark mode"
});

/* Keahlian: grid 2 x 2. Tiap baris punya rasio kolom sendiri (cols). */
window.SKILLS = [
  /* 3 kolom; tiap kolom berisi satu atau lebih kelompok */
  [ { t: { id: "GIS & Penginderaan Jauh", en: "GIS & Remote Sensing" }, items: ["ArcGIS Desktop", "ArcGIS Pro", "QGIS", "Google Earth Engine"] },
    { t: { id: "Pemrograman", en: "Programming" }, items: ["Python (Google Colab)", "RStudio"] } ],
  [ { t: { id: "3D, Fotogrametri & Pemodelan", en: "3D, Photogrammetry & Modeling" }, items: ["Agisoft Metashape", "CloudCompare", "MVPStudio", "Surfer", "Surpac", "Survex (Aven)"] } ],
  [ { t: { id: "Instrumen & Survei GNSS", en: "Instruments & GNSS Survey" }, items: ["Emlid Studio", { id: "GNSS Geodetik", en: "Geodetic GNSS" }, "SLAM LiDAR", "Terrestrial Laser Scanner", "Theodolite", "Total Station", "UAV/Drone", "Waterpass"] } ]
];

/* Kategori filter Arsip Peta dan Pelatihan. Kunci `c` pada tiap item mengacu ke sini. */
window.ARCHIVE_CATS = [
  { key: "hydro", id: "Hidrologi & DAS", en: "Hydrology & Watershed" },
  { key: "terrain", id: "Medan & Survei", en: "Terrain & Survey" },
  { key: "env", id: "Lingkungan & Iklim", en: "Environment & Climate" },
  { key: "net", id: "Jaringan, Perencanaan & Statistik", en: "Network, Planning & Stats" }
];
window.TRAIN_CATS = [
  { key: "drone", id: "Drone, LiDAR & 3D", en: "Drone, LiDAR & 3D" },
  { key: "rs", id: "Penginderaan Jauh & GEE", en: "Remote Sensing & GEE" },
  { key: "py", id: "Python, WebGIS & AI", en: "Python, WebGIS & AI" },
  { key: "hydro", id: "GIS Lingkungan", en: "Environmental GIS" }
];
