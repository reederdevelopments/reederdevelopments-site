// Official Slip Tracker ZA Multilingual Legal Translations (9 Languages: EN, AF, ZU, SW, ES, FR, DE, PT, NL)
// Covers POPIA (South Africa), EU/UK GDPR, CCPA/CPRA, Financial/Tax Disclaimers, On-Device ML Kit OCR, and Google Play Policies (v2.0.0)

window.SLIPTRACKER_PRIVACY_I18N = {
  en: {
    title: 'Privacy Policy for <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Controller: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • POPIA / GDPR / CCPA / Google Play Compliant',
    effective: 'Effective & Updated: November 12, 2026 (v2.0.0)',
    backBtn: 'Back to Slip Tracker ZA',
    guideLink: '10 Grocery Problems Guide',
    tosLink: 'Terms of Service',
    contactHeading: 'Data Protection & Information Officer Contact',
    contactDesc: 'For any privacy inquiries, POPIA (South Africa), EU/UK GDPR, CCPA/CPRA, or LGPD data subject requests, contact our Information Officer:',
    sections: [
      {
        h: 'Introduction, Data Controller Identity & Regulatory Scope',
        b: '<p><strong>REEDERDEVELOPMENTS (PTY) LTD</strong> trading as <strong>ReederDevelopments</strong> ("we", "us", "our", or "Responsible Party / Data Controller"), domiciled in Somerset West, Western Cape, Republic of South Africa, respects your right to financial and consumer privacy. We engineered <strong>Slip Tracker ZA</strong> (Android package: <code>com.reederdevelopments.sliptrackerza</code>, version 2.0.0 and subsequent releases) using a strict <strong>Zero-Cloud, Zero-Bank-Login, Local-First Privacy Architecture</strong>.</p><p>This Privacy Policy complies with the South African Protection of Personal Information Act, 2013 (<strong>POPIA</strong>), the EU/UK General Data Protection Regulation (<strong>GDPR</strong>), the California Consumer Privacy Act (<strong>CCPA / CPRA</strong>), Brazil\'s <strong>LGPD</strong>, and the <strong>Google Play Developer Program Policies</strong>.</p>'
      },
      {
        h: 'Zero-Cloud Financial Architecture & Zero Bank Account Linking',
        b: '<p>Slip Tracker ZA operates <strong>without central cloud servers, mandatory user accounts, or bank account integrations</strong>.</p><ul class="list-disc list-inside space-y-1.5 text-slate-300"><li><strong>No Bank Logins or Screen-Scraping:</strong> Slip Tracker ZA never requests, accesses, or stores your banking credentials, credit/debit card numbers, or OTPs (e.g., FNB, Capitec, Standard Bank, Absa, Nedbank, Discovery Bank, TymeBank).</li><li><strong>100% On-Device SQLite Database:</strong> All scanned receipts, store names, line items, quantities, loyalty card discounts, 15% VAT totals, monthly Rand (ZAR) budget targets, and shopping habit charts are stored exclusively on your physical Android device in a local SQLite database.</li><li><strong>Zero Sale of Consumer Data:</strong> ReederDevelopments cannot view, harvest, profile, or sell your shopping receipts, retail habits, or household budgets to retailers, data brokers, or advertisers.</li></ul>'
      },
      {
        h: 'On-Device AI Receipt OCR & Image Cropping (Google ML Kit)',
        b: '<p>Slip Tracker ZA uses your device camera or photo gallery to scan physical shopping till slips and receipts.</p><ul class="list-disc list-inside space-y-1.5 text-slate-300"><li><strong>100% On-Device OCR Processing:</strong> Optical Character Recognition (OCR) is performed locally in your device\'s RAM using on-device <strong>Google ML Kit Text Recognition</strong> and our interactive image cropper.</li><li><strong>No Cloud Image Uploads:</strong> Photos of your till slips are never uploaded to ReederDevelopments or external AI cloud servers.</li></ul>'
      },
      {
        h: 'Encrypted Local Backups, Auto Rolling Snapshots & Exports (AES-256)',
        b: '<p>When you create a manual backup (protected using <strong>AES-256 encryption</strong>), trigger an automatic rolling local <code>.sliptracker</code> snapshot on slip save, or export a SARS/Expense CSV or HTML/PDF claim report, all files are generated strictly locally on your device. You control where exported files are saved or shared via the standard Android system share sheet.</p>'
      },
      {
        h: 'Third-Party Services, Advertising (Google AdMob) & Optional Ad-Free Pro',
        b: '<p>To support free distribution on Google Play, Slip Tracker ZA integrates strictly limited SDKs:</p><ul class="list-disc list-inside space-y-1.5 text-slate-300"><li><strong>Google AdMob &amp; User Messaging Platform (UMP / IAB TCF v2.2):</strong> Serves banner advertisements within the free version of the App. Subject to your regional consent preferences, AdMob may collect your Android Advertising ID (AAID), coarse IP-based location, and ad diagnostic metrics to serve ads and prevent fraud. Your local receipt and budget database is <strong>never</strong> shared with AdMob. Review <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener" class="text-cyan-400 underline">Google\'s Privacy &amp; Terms</a>.</li><li><strong>Google Play In-App Billing &amp; Voluntary PayPal Support:</strong> Optional subscriptions to <strong>Slip Tracker ZA Ad-Free Pro</strong> (<code>remove_ads_monthly</code>) are processed securely by Google Play Billing; we never receive or store your payment card details. Optional voluntary coffee donations via <code>paypal.me/reederdevelopments</code> are processed directly by PayPal.</li><li><strong>Google ML Kit (On-Device):</strong> Processes receipt text recognition locally on your phone.</li></ul>'
      },
      {
        h: 'Android Device Permissions & Legal Basis for Processing',
        b: '<p>Under POPIA Section 11 and GDPR Art. 6(1)(a)/(b), Slip Tracker ZA requests only essential permissions:</p><ul class="list-disc list-inside space-y-1.5 text-slate-300"><li><strong>Camera &amp; Media Picker:</strong> Triggered only when you photograph or select a shopping slip to scan.</li><li><strong>Internet / Network State:</strong> Used solely to load AdMob advertisements and verify consent settings; all receipt scanning, price comparison, and budgeting features work 100% offline.</li></ul>'
      },
      {
        h: 'Your Statutory Privacy Rights (POPIA, GDPR, CCPA & LGPD)',
        b: '<p>You retain full ownership and control over your data, including the right to access, edit, export, or permanently delete any receipt or budget entry directly inside the App. You may opt out of personalized advertising at any time via <em>Android Settings &rarr; Google &rarr; Ads</em>. South African residents may also contact the <em>Information Regulator (South Africa)</em> at <code>inforeg@justice.gov.za</code>.</p>'
      },
      {
        h: 'Data Retention, Security & Instant Deletion',
        b: '<p>Because all receipt and budget records reside on your physical device, you can permanently wipe all stored data at any time by: (1) using the in-app Clear/Reset Data function, (2) clearing storage in <strong>Android Settings &rarr; Apps &rarr; Slip Tracker ZA &rarr; Storage &rarr; Clear Data</strong>, or (3) uninstalling the App.</p>'
      }
    ]
  },
  af: {
    title: 'Privaatheidsbeleid vir <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Verantwoordelike Party: REEDERDEVELOPMENTS (EDMS) BPK • Pakket: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • POPIA / GDPR Voldoenend',
    effective: 'Effektiewe Datum: 12 November 2026 (v2.0.0)',
    backBtn: 'Terug na Slip Tracker ZA',
    guideLink: '10 Inkopie-probleme Gids',
    tosLink: 'Diensvoorwaardes',
    contactHeading: 'Inligtingsbeampte & Regskontak (POPIA / GDPR)',
    contactDesc: 'Vir enige privaatheidsnavrae of POPIA / GDPR versoeke, kontak ons Inligtingsbeampte:',
    sections: [
      {
        h: 'Inleiding, Identiteit van Verantwoordelike Party & Omvang',
        b: '<p><strong>REEDERDEVELOPMENTS (EDMS) BPK</strong> ("ReederDevelopments", Somerset-Wes, Suid-Afrika) respekteer jou finansiële privaatheid. <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) is gebou met \'n streng <strong>Geen-Wolk, Geen-Bank-Aanmelding, Plaaslik-Eerste Privaatheidsargitektuur</strong> ter volle nakoming van <strong>POPIA</strong>, <strong>GDPR</strong>, <strong>CCPA</strong> en <strong>Google Play</strong> se beleide.</p>'
      },
      {
        h: 'Geen-Wolk Finansiële Argitektuur & Geen Bankrekening-koppeling',
        b: '<p>Slip Tracker ZA vra nooit vir jou bankaanmeldings (FNB, Capitec, Standard Bank, Absa, Nedbank), kaartnommers of OTP\'s nie. Alle geskandeerde kasregisterstrokies, winkelname, lynitems, 15% BTW, lojaliteitsafslag en maandelikse Rand (ZAR) begrotings word 100% plaaslik op jou Android-toestel in \'n SQLite-databasis gestoor. Ons kan nooit jou inkopiedata sien of verkoop nie.</p>'
      },
      {
        h: 'Op-Toestel KI-OCR Strokieskandering (Google ML Kit)',
        b: '<p>Optiese karakterherkenning (OCR) en beeldknip vind uitsluitlik plaaslik in jou foon se geheue plaas via <strong>Google ML Kit</strong>. Geen foto\'s van jou inkopiestrokies word ooit na eksterne wolkbedieners opgelaai nie.</p>'
      },
      {
        h: 'Geënkripteerde Plaaslike Rugsteun (AES-256)',
        b: '<p>Plaaslike rugsteunlêers word op jou toestel met <strong>AES-256 enkripsie</strong> beskerm.</p>'
      },
      {
        h: 'Derdeparty-dienste: Google AdMob',
        b: '<p><strong>Google AdMob (UMP / IAB TCF v2.2):</strong> Vertoon advertensies en mag toestel-advertensie-ID\'s gebruik. Jou plaaslike strokie- en begrotingsdatabasis word nooit met AdMob gedeel nie.</p>'
      },
      {
        h: 'Toestemmings op Android',
        b: '<p><strong>Kamera &amp; Galery:</strong> Slegs om inkopiestrokies te skandeer.<br><strong>Netwerk:</strong> Slegs om AdMob-advertensies te laai; alle strokieskandering en prysvergelykings werk 100% vanlyn.</p>'
      },
      {
        h: 'Jou Statutêre Regte (POPIA & GDPR)',
        b: '<p>Jy het volle beheer om enige strokie of begroting te wysig, uit te voer of permanent uit te vee. Suid-Afrikaanse inwoners kan ook die Inligtingsreguleerder (<code>inforeg@justice.gov.za</code>) kontak.</p>'
      },
      {
        h: 'Databehoud & Onmiddellike Uitwissing',
        b: '<p>Jy kan alle data enige tyd onmiddellik uitvee deur die toepassingdata in Android-instellings skoon te maak of Slip Tracker ZA te deïnstalleer.</p>'
      }
    ]
  },
  zu: {
    title: 'Inqubomgomo Yobumfihlo ye-<span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Umlawuli Wedatha: REEDERDEVELOPMENTS (PTY) LTD • Uhlelo: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • POPIA / GDPR / Google Play',
    effective: 'Usuku Lokusebenza: 12 Novemba 2026 (v2.0.0)',
    backBtn: 'Buyela ku-Slip Tracker ZA',
    guideLink: 'Umhlahlandlela Wezinkinga eziyi-10',
    tosLink: 'Imigomo Yesevisi',
    contactHeading: 'Imininingwane Yesikhungo Sokuvikelwa Kwemininingwane (POPIA)',
    contactDesc: 'Uma unemibuzo mayelana nobumfihlo ngaphansi kwe-POPIA / GDPR, xhumana nathi:',
    sections: [
      { h: 'Isingeniso kanye Nokuhambisana ne-POPIA', b: '<p>I-<strong>REEDERDEVELOPMENTS (PTY) LTD</strong> ("ReederDevelopments", South Africa) iyalihlonipha ilungelo lakho lobumfihlo bezimali. I-<strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) yakhiwe ngaphandle kwamaseva amafu (Zero-Cloud, Local-First) ngokuhambisana ne-<strong>POPIA</strong>, i-<strong>GDPR</strong> nemigomo ye-<strong>Google Play</strong>.</p>' },
      { h: 'Akukho Ukuxhunywa Kwe-Akhawunti Yasebhange & Kugcinwa Kudivayisi Kuphela', b: '<p>I-Slip Tracker ZA ayiceli imininingwane yakho yasebhange (FNB, Capitec, Standard Bank, Absa, Nedbank). Wonke amasiliphu, amanani ezitolo (Checkers, Pick n Pay, Woolworths, Spar, Clicks) kanye nesabelomali sakho samaRandi (ZAR) kugcinwa ocingweni lwakho kuphela kusizindalwazi se-SQLite.</p>' },
      { h: 'Ukuskena kwe-AI OCR Kudivayisi (Google ML Kit)', b: '<p>Ukuskena amasiliphu kwenziwa ngaphakathi ocingweni lwakho kusetshenziswa i-<strong>Google ML Kit</strong> ngaphandle kwe-inthanethi. Izithombe zamasiliphu azithunyelwa kumaseva angaphandle.</p>' },
      { h: 'I-Backup Ebethelwe (AES-256)', b: '<p>Ama-backup agcinwa ocingweni lwakho avikelwe ngokubethela kwe-<strong>AES-256</strong>.</p>' },
      { h: 'Izikhangiso Zezinkampani Zangaphandle (Google AdMob)', b: '<p>I-Google AdMob ibonisa izikhangiso ngokuhambisana nemvume yakho. Imininingwane yakho yamasiliphu ayinikezwa i-AdMob.</p>' },
      { h: 'Izimvume ze-Android', b: '<p><strong>Ikhamera:</strong> Ukuskena amasiliphu okuthenga.<br><strong>Inethiwekhi:</strong> Ukulayisha izikhangiso ze-AdMob kuphela.</p>' },
      { h: 'Amalungelo Akho Angokomthetho (POPIA & GDPR)', b: '<p>Unelungelo lokufinyelela, ukuhlela, ukukhipha noma ukusula wonke amarekhodi akho noma nini.</p>' },
      { h: 'Ukusulwa Kwedatha Ngokushesha', b: '<p>Ungasula yonke idatha ngokusula i-storage yohlelo kuzilungiselelo ze-Android noma ngokukhipha uhlelo lwe-Slip Tracker ZA.</p>' }
    ]
  },
  sw: {
    title: 'Sera ya Faragha ya <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Mdhibiti wa Data: REEDERDEVELOPMENTS (PTY) LTD • Programu: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • POPIA / GDPR / Google Play',
    effective: 'Tarehe ya Kuanza Kutumika: 12 Novemba 2026 (v2.0.0)',
    backBtn: 'Rudi kwenye Slip Tracker ZA',
    guideLink: 'Mwongozo wa Matatizo 10',
    tosLink: 'Masharti ya Huduma',
    contactHeading: 'Mawasiliano ya Afisa Ulinzi wa Data',
    contactDesc: 'Kwa maswali yoyote ya faragha chini ya POPIA / GDPR, wasiliana nasi:',
    sections: [
      { h: 'Utangulizi na Uzingatiaji wa Sheria (POPIA & GDPR)', b: '<p><strong>REEDERDEVELOPMENTS (PTY) LTD</strong> ("ReederDevelopments", Afrika Kusini) inaheshimu faragha yako ya kifedha. <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) inafanya kazi bila seva za wingu (Zero-Cloud, Local-First).</p>' },
      { h: 'Hakuna Kuunganisha Akaunti ya Benki & Hifadhi ya Kifaa Pekee', b: '<p>Slip Tracker ZA haiombi nywila zako za benki. Risiti zote zilizochanganuliwa, bei za bidhaa na bajeti za kila mwezi (ZAR) huhifadhiwa kwenye simu yako pekee katika hifadhidata ya SQLite.</p>' },
      { h: 'Uchanganuzi wa Risiti wa AI OCR Kwenye Kifaa (Google ML Kit)', b: '<p>Usomaji wa maandishi ya risiti hufanyika nje ya mtandao kwenye simu yako kupitia <strong>Google ML Kit</strong> bila kupakia picha kwenye seva yoyote.</p>' },
      { h: 'Nakala Rudufu Zilizosimbwa kwa AES-256', b: '<p>Faili za nakala rudufu hulindwa kwenye kifaa chako kwa usimbaji fiche wa <strong>AES-256</strong>.</p>' },
      { h: 'Huduma za Wahusika wa Tatu (Google AdMob)', b: '<p>Google AdMob huonyesha matangazo kulingana na idhini yako. Data yako ya risiti haishirikiwi na AdMob.</p>' },
      { h: 'Ruhusa za Kifaa cha Android', b: '<p><strong>Kamera:</strong> Kupiga picha za risiti za manunuzi.<br><strong>Mtandao:</strong> Kwa matangazo ya AdMob pekee.</p>' },
      { h: 'Haki Zako za Faragha (POPIA & GDPR)', b: '<p>Una udhibiti kamili wa kuhariri, kuhamisha au kufuta risiti zako wakati wowote.</p>' },
      { h: 'Ufutaji wa Data Papo Hapo', b: '<p>Unaweza kufuta data yote mara moja kupitia Mipangilio ya Android au kwa kuondoa programu ya Slip Tracker ZA.</p>' }
    ]
  },
  es: {
    title: 'Política de Privacidad de <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Responsable: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • Cumple con RGPD / POPIA / CCPA',
    effective: 'Fecha de Vigencia: 12 de noviembre de 2026 (v2.0.0)',
    backBtn: 'Volver a Slip Tracker ZA',
    guideLink: 'Guía de 10 Problemas',
    tosLink: 'Términos de Servicio',
    contactHeading: 'Contacto del Delegado de Protección de Datos (DPO)',
    contactDesc: 'Para consultas de privacidad bajo el RGPD, POPIA o CCPA:',
    sections: [
      { h: 'Introducción y Alcance Legal (RGPD & POPIA)', b: '<p><strong>REEDERDEVELOPMENTS (PTY) LTD</strong> ("ReederDevelopments", Sudáfrica) respeta su privacidad financiera. <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) utiliza una arquitectura <strong>Cero-Nube y 100% Local</strong>.</p>' },
      { h: 'Sin Conexión Bancaria y Almacenamiento Local SQLite', b: '<p>Slip Tracker ZA jamás solicita credenciales bancarias. Todos los recibos escaneados, precios comparados, IVA (15% VAT) y presupuestos mensuales en Rands (ZAR) se guardan exclusivamente en su dispositivo Android.</p>' },
      { h: 'Escaneo IA OCR en el Dispositivo (Google ML Kit)', b: '<p>El reconocimiento óptico de caracteres (OCR) se ejecuta localmente en su teléfono mediante <strong>Google ML Kit</strong> sin subir imágenes a servidores externos.</p>' },
      { h: 'Copias de Seguridad Cifradas con AES-256', b: '<p>Las copias de seguridad locales están protegidas con cifrado <strong>AES-256</strong>.</p>' },
      { h: 'Servicios de Terceros (Google AdMob)', b: '<p>Google AdMob muestra anuncios según su consentimiento regional (UMP). Sus recibos y presupuestos nunca se comparten con AdMob.</p>' },
      { h: 'Permisos de Android', b: '<p><strong>Cámara:</strong> Escaneo de recibos de compra.<br><strong>Red:</strong> Carga de anuncios AdMob; el escaneo OCR y los presupuestos funcionan 100% sin conexión.</p>' },
      { h: 'Sus Derechos de Privacidad (RGPD, CCPA & POPIA)', b: '<p>Usted tiene derecho de acceso, rectificación, exportación y eliminación total de sus datos en cualquier momento.</p>' },
      { h: 'Eliminación Instantánea de Datos', b: '<p>Puede borrar todos los datos desde los Ajustes de Android o desinstalando Slip Tracker ZA.</p>' }
    ]
  },
  fr: {
    title: 'Politique de Confidentialité de <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Responsable : REEDERDEVELOPMENTS (PTY) LTD • App : <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • Conforme RGPD / POPIA / CCPA',
    effective: 'Date d\'Entrée en Vigueur : 12 novembre 2026 (v2.0.0)',
    backBtn: 'Retour à Slip Tracker ZA',
    guideLink: 'Guide des 10 Problèmes',
    tosLink: 'Conditions d\'Utilisation',
    contactHeading: 'Contact du Délégué à la Protection des Données (DPO)',
    contactDesc: 'Pour toute question relative au RGPD, à la POPIA ou au CCPA :',
    sections: [
      { h: 'Introduction et Conformité Réglementaire (RGPD & POPIA)', b: '<p><strong>REEDERDEVELOPMENTS (PTY) LTD</strong> (« ReederDevelopments », Afrique du Sud) respecte votre confidentialité financière. <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) repose sur une architecture <strong>Zéro-Cloud et 100% Locale</strong>.</p>' },
      { h: 'Aucune Connexion Bancaire et Stockage Local SQLite', b: '<p>Slip Tracker ZA ne demande jamais vos identifiants bancaires. Tous les tickets de caisse scannés, comparaisons de prix et budgets mensuels (ZAR) restent stockés localement sur votre téléphone Android.</p>' },
      { h: 'Scan IA OCR sur l\'Appareil (Google ML Kit)', b: '<p>La reconnaissance de texte (OCR) s\'effectue hors ligne sur votre appareil via <strong>Google ML Kit</strong> sans aucun envoi d\'images vers le cloud.</p>' },
      { h: 'Sauvegardes Locales Chiffrées (AES-256)', b: '<p>Les sauvegardes locales sont chiffrées en <strong>AES-256</strong>.</p>' },
      { h: 'Services Tiers (Google AdMob)', b: '<p>Google AdMob diffuse des annonces selon vos choix de consentement (UMP). Vos tickets et budgets ne sont jamais partagés avec AdMob.</p>' },
      { h: 'Autorisations Android', b: '<p><strong>Caméra :</strong> Scan des tickets de caisse.<br><strong>Réseau :</strong> Chargement des annonces AdMob uniquement.</p>' },
      { h: 'Vos Droits Légaux (RGPD & POPIA)', b: '<p>Vous disposez d\'un droit d\'accès, de modification, d\'exportation et de suppression immédiate de vos données.</p>' },
      { h: 'Suppression Immédiate des Données', b: '<p>Vous pouvez effacer toutes vos données via les Paramètres Android ou en désinstallant Slip Tracker ZA.</p>' }
    ]
  },
  de: {
    title: 'Datenschutzerklärung für <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Verantwortlicher: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • DSGVO / POPIA / CCPA Konform',
    effective: 'Gültig ab: 12. November 2026 (v2.0.0)',
    backBtn: 'Zurück zu Slip Tracker ZA',
    guideLink: '10-Probleme-Leitfaden',
    tosLink: 'Nutzungsbedingungen',
    contactHeading: 'Datenschutzbeauftragter & Rechtlicher Kontakt (DSGVO)',
    contactDesc: 'Für Datenschutzanfragen gemäß DSGVO, POPIA oder CCPA:',
    sections: [
      { h: 'Einleitung & Geltungsbereich (DSGVO & POPIA)', b: '<p>Die <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> („ReederDevelopments", Südafrika) schützt Ihre finanzielle Privatsphäre. <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) nutzt eine strikte <strong>Zero-Cloud-, Local-First-Architektur</strong>.</p>' },
      { h: 'Keine Bankkonto-Verknüpfung & 100% Lokale Speicherung', b: '<p>Slip Tracker ZA fragt niemals nach Bankzugangsdaten. Alle gescannten Kassenbons, Artikelpreise, 15% MwSt. und Monatsbudgets (ZAR) werden ausschließlich lokal in einer SQLite-Datenbank auf Ihrem Android-Gerät gespeichert.</p>' },
      { h: 'Lokale KI-OCR-Texterkennung (Google ML Kit)', b: '<p>Das Scannen der Kassenbons erfolgt vollständig offline im Arbeitsspeicher Ihres Smartphones über <strong>Google ML Kit</strong> ohne Cloud-Upload.</p>' },
      { h: 'AES-256-Verschlüsselte Lokale Backups', b: '<p>Lokale Sicherungsdateien werden mit <strong>AES-256</strong> verschlüsselt.</p>' },
      { h: 'Drittanbieter-Dienste (Google AdMob)', b: '<p>Google AdMob zeigt Werbung gemäß Ihrer Einwilligung (UMP) an. Ihre lokalen Einkaufs- und Budgetdaten werden niemals an AdMob übermittelt.</p>' },
      { h: 'Android-Berechtigungen', b: '<p><strong>Kamera:</strong> Fotografieren von Kassenbons.<br><strong>Netzwerk:</strong> Laden von AdMob-Anzeigen; OCR und Budgetierung funktionieren 100% offline.</p>' },
      { h: 'Ihre Datenschutzrechte (DSGVO & POPIA)', b: '<p>Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Export und vollständige Löschung Ihrer Daten.</p>' },
      { h: 'Sofortige Datenlöschung', b: '<p>Sie können alle Daten jederzeit über die Android-Einstellungen löschen oder durch Deinstallation von Slip Tracker ZA entfernen.</p>' }
    ]
  },
  pt: {
    title: 'Política de Privacidade do <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Controlador: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • Compatível com LGPD / RGPD / POPIA',
    effective: 'Data de Vigência: 12 de novembro de 2026 (v2.0.0)',
    backBtn: 'Voltar ao Slip Tracker ZA',
    guideLink: 'Guia dos 10 Problemas',
    tosLink: 'Termos de Serviço',
    contactHeading: 'Contato do Encarregado de Proteção de Dados (DPO / LGPD)',
    contactDesc: 'Para dúvidas de privacidade sob a LGPD, RGPD ou POPIA:',
    sections: [
      { h: 'Introdução e Conformidade Legal (LGPD, RGPD & POPIA)', b: '<p>A <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> ("ReederDevelopments", África do Sul) respeita sua privacidade financeira. O <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) opera com uma <strong>Arquitetura Zero-Nuvem e 100% Local</strong>.</p>' },
      { h: 'Sem Vinculação Bancária e Armazenamento Local SQLite', b: '<p>O Slip Tracker ZA nunca solicita senhas bancárias. Todos os cupons fiscais digitalizados, comparações de preços e orçamentos mensais (ZAR) ficam armazenados exclusivamente no seu dispositivo Android.</p>' },
      { h: 'Leitura IA OCR no Dispositivo (Google ML Kit)', b: '<p>O reconhecimento de texto (OCR) ocorre localmente no seu aparelho via <strong>Google ML Kit</strong> sem envio de fotos para servidores externos.</p>' },
      { h: 'Backups Locais Criptografados (AES-256)', b: '<p>Os backups locais são protegidos com criptografia <strong>AES-256</strong>.</p>' },
      { h: 'Serviços de Terceiros (Google AdMob)', b: '<p>O Google AdMob exibe anúncios conforme seu consentimento (UMP). Seus recibos e orçamentos jamais são compartilhados com a AdMob.</p>' },
      { h: 'Permissões do Android', b: '<p><strong>Câmera:</strong> Digitalização de recibos de compras.<br><strong>Rede:</strong> Carregamento de anúncios AdMob; o scanner OCR e o controle de gastos funcionam 100% offline.</p>' },
      { h: 'Seus Direitos de Privacidade (LGPD, RGPD & POPIA)', b: '<p>Você possui total controle para acessar, editar, exportar ou excluir permanentemente seus dados a qualquer momento.</p>' },
      { h: 'Exclusão Instantânea de Dados', b: '<p>Você pode apagar todos os dados limpando o armazenamento nas Configurações do Android ou desinstalando o Slip Tracker ZA.</p>' }
    ]
  },
  nl: {
    title: 'Privacybeleid voor <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Verwerkingsverantwoordelijke: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code> • AVG (GDPR) / POPIA Conform',
    effective: 'Ingangsdatum: 12 november 2026 (v2.0.0)',
    backBtn: 'Terug naar Slip Tracker ZA',
    guideLink: '10 Problemen Gids',
    tosLink: 'Servicevoorwaarden',
    contactHeading: 'Contact Functionaris voor Gegevensbescherming (AVG / GDPR)',
    contactDesc: 'Voor privacyvragen onder de AVG (GDPR), POPIA of CCPA:',
    sections: [
      { h: 'Inleiding & Toepassingsgebied (AVG & POPIA)', b: '<p><strong>REEDERDEVELOPMENTS (PTY) LTD</strong> ("ReederDevelopments", Zuid-Afrika) respecteert uw financiële privacy. <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) werkt met een strikte <strong>Zero-Cloud, Local-First Architectuur</strong>.</p>' },
      { h: 'Geen Bankkoppeling & 100% Lokale SQLite-opslag', b: '<p>Slip Tracker ZA vraagt nooit om uw bankgegevens. Alle gescande kassabonnen, winkelprijzen, 15% btw en maandbudgetten (ZAR) worden uitsluitend lokaal op uw Android-toestel opgeslagen.</p>' },
      { h: 'Lokale AI OCR-tekstherkenning (Google ML Kit)', b: '<p>Het scannen van kassabonnen gebeurt volledig offline in het werkgeheugen van uw telefoon via <strong>Google ML Kit</strong> zonder clouduploads.</p>' },
      { h: 'AES-256 Versleutelde Lokale Back-ups', b: '<p>Lokale back-upbestanden worden beveiligd met <strong>AES-256 versleuteling</strong>.</p>' },
      { h: 'Diensten van Derden (Google AdMob)', b: '<p>Google AdMob toont advertenties op basis van uw toestemming (UMP). Uw lokale kassabonnen en budgetten worden nooit gedeeld met AdMob.</p>' },
      { h: 'Android-toestemmingen', b: '<p><strong>Camera:</strong> Scannen van kassabonnen.<br><strong>Netwerk:</strong> Alleen voor AdMob-advertenties; alle OCR- en budgetfuncties werken 100% offline.</p>' },
      { h: 'Uw Wettelijke Privacyrechten (AVG & POPIA)', b: '<p>U heeft altijd het recht om uw gegevens in te zien, te bewerken, te exporteren of direct te wissen.</p>' },
      { h: 'Directe Gegevensverwijdering', b: '<p>U kunt alle gegevens op elk moment wissen via de Android-instellingen of door Slip Tracker ZA te verwijderen.</p>' }
    ]
  }
};

window.SLIPTRACKER_TOS_I18N = {
  en: {
    title: 'Terms of Service for <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Publisher &amp; Trader: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Effective & Updated: November 12, 2026 (v2.0.0)',
    backBtn: 'Back to Slip Tracker ZA',
    guideLink: '10 Grocery Problems Guide',
    privacyLink: 'Privacy Policy',
    finBannerTitle: 'IMPORTANT FINANCIAL, TAX & OCR ACCURACY DISCLAIMER',
    finBannerText: 'Slip Tracker ZA is a personal household receipt organizer, budget tracker, and price comparison utility. It does NOT provide certified accounting, tax (SARS), audit, or financial advisory services, and is not affiliated with any retailer (such as Checkers, Pick n Pay, Woolworths, Spar, Shoprite, Clicks, Dis-Chem, or Makro). Always verify OCR-scanned amounts, VAT totals, and physical receipts before submitting tax returns, warranty claims, or expense reimbursements.',
    contactHeading: 'Official Developer & Google Play Trader Disclosures',
    contactDesc: 'In accordance with Google Play Trader Status requirements and consumer protection laws, Slip Tracker ZA is developed, published, and supported by REEDERDEVELOPMENTS (PTY) LTD (Somerset West, Western Cape, Republic of South Africa):',
    sections: [
      {
        h: 'Binding Agreement, Trader Identity & Scope',
        b: '<p>These Terms of Service and End-User License Agreement ("Terms") form a legally binding contract between you ("User") and <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> trading as <strong>ReederDevelopments</strong> ("Developer", "Trader", "we", or "us") governing your download and use of <strong>Slip Tracker ZA</strong> (Android package: <code>com.reederdevelopments.sliptrackerza</code>, v2.0.0 and updates).</p>'
      },
      {
        h: 'Financial, Tax (SARS) & OCR Accuracy Disclaimer',
        b: '<p>Slip Tracker ZA uses on-device Optical Character Recognition (Google ML Kit) and fuzzy string matching to extract store names, line items, quantities, loyalty discounts, and 15% VAT from thermal receipts. Because thermal paper quality, lighting, and folds can cause OCR misreads, <strong>you must manually verify all scanned totals, VAT amounts, and line items against your physical till slip</strong>. Retain original physical receipts where required by the South African Revenue Service (SARS) or retailer return policies.</p>'
      },
      {
        h: 'No Retailer Affiliation & Trademark Notice',
        b: '<p>Retailer names and loyalty programs mentioned or recognized by the App (including Checkers, Shoprite, Pick n Pay, Woolworths, Spar, Clicks, Dis-Chem, Makro, Game, Boxer, Food Lover\'s Market, and Builders Warehouse) are trademarks of their respective owners. Slip Tracker ZA is an independent consumer utility and is not endorsed by or affiliated with any supermarket or retail chain.</p>'
      },
      {
        h: 'License Grant & Acceptable Use Restrictions',
        b: '<p>ReederDevelopments grants you a personal, non-exclusive, non-transferable, revocable license to use Slip Tracker ZA on Android devices that you own or control for personal, household, and non-commercial use. You may not reverse-engineer, decompile, or redistribute the App.</p>'
      },
      {
        h: 'Local-First Storage & User Backup Responsibility',
        b: '<p>Because Slip Tracker ZA operates without central cloud servers and stores all receipt and budget records locally on your device, ReederDevelopments cannot recover your data if your phone is lost, damaged, factory-reset, or if you uninstall the App without creating and exporting an AES-256 encrypted backup file.</p>'
      },
      {
        h: 'Advertisements (Google AdMob), Optional Ad-Free Pro Subscriptions & Google Play Terms',
        b: '<p>Your use of Slip Tracker ZA is also governed by the <a href="https://play.google.com/intl/en_us/about/play-terms/" target="_blank" rel="noopener" class="text-cyan-400 underline">Google Play Terms of Service</a>. Free versions of the App display advertisements served via Google AdMob. You may optionally subscribe to <strong>Ad-Free Pro</strong> (<code>remove_ads_monthly</code>) via Google Play Billing to remove banner ads, enable automatic rolling local <code>.sliptracker</code> backups on slip save, and unlock printable SARS/HR HTML/PDF claim packs. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current billing period in <em>Google Play Store &rarr; Payments &amp; subscriptions &rarr; Subscriptions</em>.</p>'
      },
      {
        h: 'Disclaimer of Warranties ("AS IS") & Limitation of Liability',
        b: '<p>To the maximum extent permitted by law, Slip Tracker ZA is provided <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> without warranties of any kind. ReederDevelopments shall not be liable for any direct, indirect, incidental, or consequential damages arising from OCR errors, price comparison discrepancies, tax or accounting calculations, or loss of local device data, except where liability cannot be excluded under mandatory consumer protection law (such as the South African Consumer Protection Act, 2008).</p>'
      },
      {
        h: 'Governing Law & Consumer Rights',
        b: '<p>These Terms are governed by the laws of the <strong>Republic of South Africa</strong>, without prejudice to mandatory consumer protection rights applicable in your country of residence.</p>'
      }
    ]
  },
  af: {
    title: 'Diensvoorwaardes vir <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Uitgewer &amp; Handelaar: REEDERDEVELOPMENTS (EDMS) BPK • Pakket: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Effektiewe Datum: 12 November 2026 (v2.0.0)',
    backBtn: 'Terug na Slip Tracker ZA',
    guideLink: '10 Inkopie-probleme Gids',
    privacyLink: 'Privaatheidsbeleid',
    finBannerTitle: 'BELANGRIKE FINANSIËLE, BELASTING (SAID/SARS) & OCR VRYWARING',
    finBannerText: 'Slip Tracker ZA is \'n persoonlike huishoudelike strokie-organiseerder, begrotingsopspoorder en prysvergelyker. Dit verskaf GEEN gesertifiseerde rekeningkundige, belasting- (SAID/SARS) of finansiële advies nie en is nie geaffilieer met enige winkelgroep nie. Kontroleer altyd geskandeerde OCR-bedrae en BTW teen jou fisiese kasregisterstrokie.',
    contactHeading: 'Amptelike Ontwikkelaar & Google Play Handelaarbesonderhede',
    contactDesc: 'Slip Tracker ZA word ontwikkel en ondersteun deur REEDERDEVELOPMENTS (EDMS) BPK (Somerset-Wes, Wes-Kaap, Suid-Afrika):',
    sections: [
      { h: 'Bindende Ooreenkoms & Omvang', b: '<p>Hierdie Diensvoorwaardes vorm \'n wetlik bindende ooreenkoms tussen jou en <strong>REEDERDEVELOPMENTS (EDMS) BPK</strong> vir die gebruik van <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Finansiële, Belasting & OCR-akkuraatheid Vrywaring', b: '<p>Omdat termiese papier en beligting OCR-foute kan veroorsaak, moet jy alle geskandeerde bedrae en 15% BTW teen jou fisiese strokie verifieer en oorspronklike strokies hou waar deur SAID (SARS) of waarborge vereis word.</p>' },
      { h: 'Geen Winkel-affiliasie', b: '<p>Winkelname (soos Checkers, Pick n Pay, Woolworths, Spar, Shoprite, Clicks, Dis-Chem en Makro) is handelsmerke van hul onderskeie eienaars. Slip Tracker ZA is \'n onafhanklike verbruikershulpmiddel.</p>' },
      { h: 'Gebruikerslisensie & Aanvaarbare Gebruik', b: '<p>Jy ontvang \'n persoonlike, nie-eksklusiewe lisensie vir huishoudelike gebruik.</p>' },
      { h: 'Plaaslike Berging & Rugsteunverantwoordelikheid', b: '<p>Omdat geen wolkbedieners gebruik word nie, is jy verantwoordelik om \'n geënkripteerde AES-256 rugsteun te skep voordat jy van foon verander.</p>' },
      { h: 'Advertensies (Google AdMob) & Google Play Voorwaardes', b: '<p>Onderhewig aan die <a href="https://play.google.com/intl/en_us/about/play-terms/" target="_blank" rel="noopener" class="text-cyan-400 underline">Google Play Diensvoorwaardes</a>.</p>' },
      { h: 'Vrywaring van Waarborge ("SOOS DIT IS") & Beperking van Aanspreeklikheid', b: '<p>Slip Tracker ZA word "SOOS DIT IS" verskaf sonder waarborge. ReederDevelopments is nie aanspreeklik vir OCR-leesfoute of dataverlies nie.</p>' },
      { h: 'Toepaslike Reg (Republiek van Suid-Afrika)', b: '<p>Beheer deur die wette van die <strong>Republiek van Suid-Afrika</strong>.</p>' }
    ]
  },
  zu: {
    title: 'Imigomo Yesevisi ye-<span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Umshicileli: REEDERDEVELOPMENTS (PTY) LTD • Uhlelo: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Usuku Lokusebenza: 12 Novemba 2026 (v2.0.0)',
    backBtn: 'Buyela ku-Slip Tracker ZA',
    guideLink: 'Umhlahlandlela Wezinkinga eziyi-10',
    privacyLink: 'Inqubomgomo Yobumfihlo',
    finBannerTitle: 'ISAZISO ESIBALULEKILE SEZIMALI, INTELA (SARS) NOKUSKENA KWE-OCR',
    finBannerText: 'I-Slip Tracker ZA iyithuluzi lokuhlela amasiliphu nokulandelela isabelomali sasekhaya. Ayinikezi izeluleko zezimali noma zentela (SARS) futhi ayixhunyanisiwe nezitolo. Qinisekisa njalo amanani askeniwe esiliphini sakho sangempela.',
    contactHeading: 'Imininingwane Yomthuthukisi kanye ne-Google Play Trader',
    contactDesc: 'I-Slip Tracker ZA yakhiwe yi-REEDERDEVELOPMENTS (PTY) LTD (Somerset West, South Africa):',
    sections: [
      { h: 'Isivumelwano Esibophayo Ngokomthetho', b: '<p>Le Migomo Yesevisi iyisivumelwano phakathi kwakho ne-<strong>REEDERDEVELOPMENTS (PTY) LTD</strong> sokusebenzisa i-<strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Ukuqinisekisa Amanani e-OCR kanye Nentela (SARS)', b: '<p>Kufanele uhlole ngesandla amanani askeniwe kanye ne-15% VAT esiliphini sangempela.</p>' },
      { h: 'Akukho Ukuxhumana Nezitolo', b: '<p>Amagama ezitolo (Checkers, Pick n Pay, Woolworths, Spar, Clicks) angabanikazi bawo.</p>' },
      { h: 'Ilayisensi Yomsebenzisi', b: '<p>Unikezwa ilayisensi yomuntu siqu neyasekhaya okungeyona eyezohwebo.</p>' },
      { h: 'Ukugcinwa Kwedatha Kudivayisi & I-Backup', b: '<p>Idatha igcinwa ocingweni lwakho kuphela; khipha i-backup ebethelwe nge-AES-256 ukuze ungalahlekelwa yidatha.</p>' },
      { h: 'Izikhangiso (AdMob) & Imigomo ye-Google Play', b: '<p>Ukusebenzisa uhlelo kuhambisana nemigomo ye-Google Play.</p>' },
      { h: 'Ukuzihlangula ("NJENGOBA INJALO")', b: '<p>Uhlelo lunikezwa "NJENGOBA INJALO" ("AS IS") ngaphandle kwesiqinisekiso.</p>' },
      { h: 'Umthetho Obusayo (IRiphabhulikhi YaseNingizimu Afrika)', b: '<p>Ibuswa yimithetho <strong>yeRiphabhulikhi YaseNingizimu Afrika</strong>.</p>' }
    ]
  },
  sw: {
    title: 'Masharti ya Huduma ya <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Mchapishaji: REEDERDEVELOPMENTS (PTY) LTD • Programu: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Tarehe ya Kuanza Kutumika: 12 Novemba 2026 (v2.0.0)',
    backBtn: 'Rudi kwenye Slip Tracker ZA',
    guideLink: 'Mwongozo wa Matatizo 10',
    privacyLink: 'Sera ya Faragha',
    finBannerTitle: 'KANUSHO MUHIMU LA KIFEDHA, KODI NA USAHIHI WA OCR',
    finBannerText: 'Slip Tracker ZA ni programu ya kupanga risiti za nyumbani, kufuatilia bajeti na kulinganisha bei. Haitoi ushauri wa kihasibu au wa kodi na haihusiani na maduka yoyote. Hakiki kila wakati viwango vilivyochanganuliwa kwa OCR dhidi ya risiti yako halisi.',
    contactHeading: 'Taarifa Rasmi za Msanidi Programu na Google Play Trader',
    contactDesc: 'Slip Tracker ZA inaendelezwa na REEDERDEVELOPMENTS (PTY) LTD (Somerset West, Afrika Kusini):',
    sections: [
      { h: 'Mkataba wa Kisheria', b: '<p>Masharti haya ni mkataba kati yako na <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> kuhusu matumizi ya <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Kanusho la Kodi na Usahihi wa OCR', b: '<p>Lazima uhakiki viwango vilivyochanganuliwa na kodi ya 15% VAT dhidi ya risiti yako halisi.</p>' },
      { h: 'Ukosefu wa Uhusiano na Maduka', b: '<p>Majina ya maduka yote ni alama za biashara za wamiliki wao husika.</p>' },
      { h: 'Leseni ya Matumizi', b: '<p>Unapewa leseni ya kibinafsi isiyo ya kibiashara.</p>' },
      { h: 'Uhifadhi wa Kifaa na Nakala Rudufu (AES-256)', b: '<p>Data yote huhifadhiwa kwenye simu yako; hifadhi nakala rudufu iliyosimbwa kwa AES-256.</p>' },
      { h: 'Matangazo (Google AdMob) na Google Play', b: '<p>Matumizi yanaongozwa pia na Masharti ya Huduma ya Google Play.</p>' },
      { h: 'Kanusho la Dhamana ("KAMA ILIVYO")', b: '<p>Programu inatolewa "KAMA ILIVYO" bila dhamana yoyote.</p>' },
      { h: 'Sheria Inayotumika (Jamhuri ya Afrika Kusini)', b: '<p>Inaongozwa na sheria za <strong>Jamhuri ya Afrika Kusini</strong>.</p>' }
    ]
  },
  es: {
    title: 'Términos de Servicio de <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Editor y Comerciante: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Fecha de Vigencia: 12 de noviembre de 2026 (v2.0.0)',
    backBtn: 'Volver a Slip Tracker ZA',
    guideLink: 'Guía de 10 Problemas',
    privacyLink: 'Política de Privacidad',
    finBannerTitle: 'AVISO IMPORTANTE SOBRE FINANZAS, IMPUESTOS Y PRECISIÓN OCR',
    finBannerText: 'Slip Tracker ZA es un organizador personal de recibos, control de presupuesto y comparador de precios. NO ofrece asesoramiento contable, fiscal ni financiero, ni está afiliado a ningún supermercado. Verifique siempre los importes escaneados mediante OCR con el recibo físico original.',
    contactHeading: 'Información Oficial del Desarrollador y Comerciante en Google Play',
    contactDesc: 'Slip Tracker ZA es publicado por REEDERDEVELOPMENTS (PTY) LTD (Somerset West, Sudáfrica):',
    sections: [
      { h: 'Acuerdo Vinculante y Alcance', b: '<p>Estos Términos regulan el uso de <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+) publicado por <strong>REEDERDEVELOPMENTS (PTY) LTD</strong>.</p>' },
      { h: 'Descargo Fiscal y Verificación OCR', b: '<p>Usted debe verificar manualmente los importes e impuestos escaneados frente a su recibo físico original.</p>' },
      { h: 'No Afiliación con Comercios', b: '<p>Las marcas comerciales de supermercados pertenecen a sus respectivos propietarios.</p>' },
      { h: 'Licencia de Uso Personal', b: '<p>Licencia personal, limitada y no comercial para dispositivos Android.</p>' },
      { h: 'Almacenamiento Local y Copias de Seguridad (AES-256)', b: '<p>Los datos residen únicamente en su teléfono; realice copias de seguridad cifradas con AES-256.</p>' },
      { h: 'Publicidad (Google AdMob) y Google Play', b: '<p>Sujeto a los Términos de Servicio de Google Play.</p>' },
      { h: 'Exclusión de Garantías ("TAL CUAL") y Limitación de Responsabilidad', b: '<p>Se proporciona "TAL CUAL" ("AS IS") sin garantías de ningún tipo.</p>' },
      { h: 'Ley Aplicable (República de Sudáfrica)', b: '<p>Regido por las leyes de la <strong>República de Sudáfrica</strong>.</p>' }
    ]
  },
  fr: {
    title: 'Conditions d\'Utilisation de <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Éditeur : REEDERDEVELOPMENTS (PTY) LTD • App : <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Date d\'Entrée en Vigueur : 12 novembre 2026 (v2.0.0)',
    backBtn: 'Retour à Slip Tracker ZA',
    guideLink: 'Guide des 10 Problèmes',
    privacyLink: 'Politique de Confidentialité',
    finBannerTitle: 'AVERTISSEMENT FINANCIER, FISCAL ET PRÉCISION OCR',
    finBannerText: 'Slip Tracker ZA est un outil personnel de gestion de tickets de caisse, de suivi budgétaire et de comparaison de prix. Il ne fournit AUCUN conseil comptable, fiscal ou financier et n\'est affilié à aucune enseigne commerciale. Vérifiez toujours les montants scannés par OCR sur votre ticket papier d\'origine.',
    contactHeading: 'Informations Légales de l\'Éditeur (Google Play)',
    contactDesc: 'Slip Tracker ZA est édité par REEDERDEVELOPMENTS (PTY) LTD (Somerset West, Afrique du Sud) :',
    sections: [
      { h: 'Acceptation des Conditions', b: '<p>Contrat conclu entre vous et <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> pour l\'utilisation de <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Vérification des Tickets et Précision OCR', b: '<p>Vérifiez manuellement tous les montants et taxes extraits par OCR sur votre ticket original.</p>' },
      { h: 'Indépendance vis-à-vis des Enseignes', b: '<p>Les noms d\'enseignes commerciales appartiennent à leurs propriétaires respectifs.</p>' },
      { h: 'Licence d\'Utilisation Personnelle', b: '<p>Licence personnelle et non commerciale sur vos appareils Android.</p>' },
      { h: 'Stockage Local et Sauvegarde (AES-256)', b: '<p>Toutes les données étant locales, pensez à exporter des sauvegardes chiffrées en AES-256.</p>' },
      { h: 'Publicités (AdMob) et Conditions Google Play', b: '<p>Soumis aux Conditions d\'Utilisation de Google Play.</p>' },
      { h: 'Exclusion de Garantie (« EN L\'ÉTAT »)', b: '<p>Fourni « EN L\'ÉTAT » sans garantie d\'aucune sorte.</p>' },
      { h: 'Droit Applicable (République d\'Afrique du Sud)', b: '<p>Régi par le droit de la <strong>République d\'Afrique du Sud</strong>.</p>' }
    ]
  },
  de: {
    title: 'Nutzungsbedingungen für <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Herausgeber: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Gültig ab: 12. November 2026 (v2.0.0)',
    backBtn: 'Zurück zu Slip Tracker ZA',
    guideLink: '10-Probleme-Leitfaden',
    privacyLink: 'Datenschutzerklärung',
    finBannerTitle: 'WICHTIGER HINWEIS ZU FINANZEN, STEUERN & OCR-GENAUIGKEIT',
    finBannerText: 'Slip Tracker ZA ist ein persönlicher Kassenbon-Organizer, Budget-Tracker und Preisvergleich. Die App bietet KEINE Steuer-, Buchhaltungs- oder Finanzberatung und steht in keiner Verbindung zu Einzelhandelsketten. Überprüfen Sie alle per OCR gescannten Beträge stets anhand des physischen Originalbelegs.',
    contactHeading: 'Offizielle Entwickler- & Händlerangaben (Impressum)',
    contactDesc: 'Slip Tracker ZA wird veröffentlicht von REEDERDEVELOPMENTS (PTY) LTD (Somerset West, Südafrika):',
    sections: [
      { h: 'Vertragsgegenstand & Geltungsbereich', b: '<p>Vertrag zwischen Ihnen und der <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> über die Nutzung von <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Steuerlicher Hinweis & OCR-Prüfpflicht', b: '<p>Überprüfen Sie alle gescannten Beträge und MwSt.-Angaben anhand Ihres physischen Kassenbons.</p>' },
      { h: 'Keine Händler-Zugehörigkeit', b: '<p>Alle genannten Handelsmarken sind Eigentum ihrer jeweiligen Inhaber.</p>' },
      { h: 'Persönliche Nutzungslizenz', b: '<p>Persönliche, nicht-kommerzielle Lizenz für Ihre Android-Geräte.</p>' },
      { h: 'Lokale Speicherung & Backup-Pflicht (AES-256)', b: '<p>Alle Daten liegen lokal auf Ihrem Gerät; erstellen Sie regelmäßig AES-256-verschlüsselte Backups.</p>' },
      { h: 'Werbung (AdMob) & Google Play-Bedingungen', b: '<p>Ergänzend gelten die Google Play-Nutzungsbedingungen.</p>' },
      { h: 'Gewährleistungsausschluss („WIE BESEHEN")', b: '<p>Bereitstellung „WIE BESEHEN" („AS IS") ohne Gewährleistung.</p>' },
      { h: 'Anwendbares Recht (Republik Südafrika)', b: '<p>Es gilt das Recht der <strong>Republik Südafrika</strong>.</p>' }
    ]
  },
  pt: {
    title: 'Termos de Serviço do <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Publicador: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Data de Vigência: 12 de novembro de 2026 (v2.0.0)',
    backBtn: 'Voltar ao Slip Tracker ZA',
    guideLink: 'Guia dos 10 Problemas',
    privacyLink: 'Política de Privacidade',
    finBannerTitle: 'AVISO IMPORTANTE SOBRE FINANÇAS, IMPOSTOS E PRECISÃO OCR',
    finBannerText: 'O Slip Tracker ZA é um organizador pessoal de cupons fiscais, controle de orçamento e comparador de preços. NÃO fornece consultoria contábil, fiscal ou financeira e não possui vínculo com redes de supermercados. Confira sempre os valores lidos via OCR com o recibo físico original.',
    contactHeading: 'Identificação Oficial do Desenvolvedor (Google Play)',
    contactDesc: 'O Slip Tracker ZA é publicado por REEDERDEVELOPMENTS (PTY) LTD (Somerset West, África do Sul):',
    sections: [
      { h: 'Contrato Vinculativo e Escopo', b: '<p>Contrato entre você e a <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> para uso do <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Verificação Fiscal e Precisão OCR', b: '<p>Verifique manualmente todos os valores e impostos extraídos por OCR no comprovante físico original.</p>' },
      { h: 'Ausência de Vínculo com Varejistas', b: '<p>Nomes de supermercados e marcas pertencem aos seus respectivos proprietários.</p>' },
      { h: 'Licença de Uso Pessoal', b: '<p>Licença pessoal e não comercial para dispositivos Android.</p>' },
      { h: 'Armazenamento Local e Backup (AES-256)', b: '<p>Os dados ficam exclusivamente no seu celular; realize backups locais criptografados com AES-256.</p>' },
      { h: 'Publicidade (AdMob) e Google Play', b: '<p>Sujeito aos Termos de Serviço do Google Play.</p>' },
      { h: 'Isenção de Garantias ("NO ESTADO EM QUE SE ENCONTRA")', b: '<p>Fornecido "NO ESTADO EM QUE SE ENCONTRA" ("AS IS").</p>' },
      { h: 'Lei Aplicável (República da África do Sul)', b: '<p>Regido pelas leis da <strong>República da África do Sul</strong>.</p>' }
    ]
  },
  nl: {
    title: 'Servicevoorwaarden voor <span class="text-gradient">Slip Tracker ZA</span>',
    subtitle: 'Uitgever: REEDERDEVELOPMENTS (PTY) LTD • App: <code class="text-cyan-300">com.reederdevelopments.sliptrackerza</code>',
    effective: 'Ingangsdatum: 12 november 2026 (v2.0.0)',
    backBtn: 'Terug naar Slip Tracker ZA',
    guideLink: '10 Problemen Gids',
    privacyLink: 'Privacybeleid',
    finBannerTitle: 'BELANGRIJKE FINANCIËLE, FISCALE & OCR-NAUWKEURIGHEIDSDISCLAIMER',
    finBannerText: 'Slip Tracker ZA is een persoonlijke kassabon-organizer, budgettracker en prijsvergelijker. De app biedt GEEN boekhoudkundig, fiscaal of financieel advies en is niet gelieerd aan winkelketens. Controleer gescande OCR-bedragen altijd aan de hand van uw fysieke kassabon.',
    contactHeading: 'Officiële Ontwikkelaar- & Handelaarsgegevens (Google Play)',
    contactDesc: 'Slip Tracker ZA wordt uitgegeven door REEDERDEVELOPMENTS (PTY) LTD (Somerset West, Zuid-Afrika):',
    sections: [
      { h: 'Bindende Overeenkomst & Toepassingsgebied', b: '<p>Overeenkomst tussen u en <strong>REEDERDEVELOPMENTS (PTY) LTD</strong> voor het gebruik van <strong>Slip Tracker ZA</strong> (<code>com.reederdevelopments.sliptrackerza</code>, v2.0.0+).</p>' },
      { h: 'Fiscale Controle & OCR-nauwkeurigheid', b: '<p>Controleer alle gescande bedragen en btw-totalen handmatig op uw originele kassabon.</p>' },
      { h: 'Geen Winkelketen-affiliatie', b: '<p>Winkelnamen en handelsmerken zijn eigendom van hun respectievelijke eigenaren.</p>' },
      { h: 'Persoonlijke Gebruikslicentie', b: '<p>Persoonlijke, niet-commerciële licentie voor Android-toestellen.</p>' },
      { h: 'Lokale Opslag & Back-upverantwoordelijkheid (AES-256)', b: '<p>Alle gegevens staan lokaal op uw toestel; maak regelmatig een AES-256 versleutelde back-up.</p>' },
      { h: 'Advertenties (AdMob) & Google Play-voorwaarden', b: '<p>Onderworpen aan de Servicevoorwaarden van Google Play.</p>' },
      { h: 'Afwijzing van Garanties ("AS IS")', b: '<p>Geleverd "ZOALS HET IS" ("AS IS") zonder garanties.</p>' },
      { h: 'Toepasselijk Recht (Republiek Zuid-Afrika)', b: '<p>Beheerst door het recht van de <strong>Republiek Zuid-Afrika</strong>.</p>' }
    ]
  }
};
