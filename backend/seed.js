const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Course = require('./models/Course');
const Center = require('./models/Center');

// Helper to generate rich HTML content with a downloadable PDF resource
const generateHtmlContent = (text, pdfLink = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf") => {
    return `
        <div style="line-height: 1.6; color: rgba(255,255,255,0.8);">
            <p style="margin-bottom: 20px; font-size: 15px;">${text}</p>
            <div style="padding: 16px; background: rgba(13,148,136,0.05); border: 1px solid rgba(13,148,136,0.2); border-radius: 12px;">
                <h4 style="margin-bottom: 12px; color: #2dd4bf; font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px;">
                    📚 Ressources Utiles / Useful Resources
                </h4>
                <a href="${pdfLink}" target="_blank" style="color: #818cf8; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; padding: 8px 16px; background: rgba(99,102,241,0.1); border-radius: 8px; transition: all 0.2s;">
                    📄 Télécharger le Support PDF (Download PDF)
                </a>
            </div>
        </div>
    `;
};

const contentData = {
    intro: {
        fr: generateHtmlContent("Bienvenue dans ce cours. Nous allons explorer les fondamentaux et les concepts clés pour vous préparer au succès. Cette leçon couvre la théorie de base.", "https://s29.q4cdn.com/175625835/files/doc_downloads/test.pdf"),
        ar: generateHtmlContent("مرحباً بك في هذا الكورس. سوف نستكشف الأساسيات والمفاهيم الرئيسية لإعدادك للنجاح."),
        en: generateHtmlContent("Welcome to this course. We will explore the fundamentals and key concepts to prepare you for success. This lesson covers basic theory and practical examples.", "https://s29.q4cdn.com/175625835/files/doc_downloads/test.pdf")
    },
    advanced: {
        fr: generateHtmlContent("Dans cette section, nous abordons les techniques avancées et les cas d'utilisation réels pour approfondir votre expertise. Préparez-vous à coder !"),
        ar: generateHtmlContent("في هذا القسم، نتناول التقنيات المتقدمة وحالات الاستخدام الواقعية لتعميق خبرتك."),
        en: generateHtmlContent("In this section, we tackle advanced techniques and real-world use cases to deepen your expertise. Get ready to write some advanced code implementations.")
    },
    project: {
        fr: generateHtmlContent("Il est temps de mettre vos connaissances en pratique avec un projet concret. Suivez les étapes pas à pas dans le document ci-joint.", "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"),
        ar: generateHtmlContent("حان الوقت لوضع معرفتك موضع التنفيذ مع مشروع ملموس. اتبع الخطوات خطوة بخطوة."),
        en: generateHtmlContent("It's time to put your knowledge into practice with a concrete project. Follow the steps step by step in the attached specification document.", "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf")
    }
};

// Common educational videos to use for generic fallbacks
const vids = {
    web: 'https://www.youtube.com/embed/pQN-pnXPaVg', // HTML/CSS tutorial
    js: 'https://www.youtube.com/embed/W6NZfCO5SIk', // JS tutorial
    react: 'https://www.youtube.com/embed/bMknfKXIFA8', // React tutorial
    node: 'https://www.youtube.com/embed/Oe421EPjeBE', // Node JS
    ai: 'https://www.youtube.com/embed/Gv9_4yMHFhI', // AI
    design: 'https://www.youtube.com/embed/c9Wg6Cb_YlU', // UI/UX
    marketing: 'https://www.youtube.com/embed/bixR-KIJKYM', // Marketing
    generic: 'https://www.youtube.com/embed/aqz-KE-bpKQ' // Big buck bunny
};

const images = {
    webDev: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800',
    ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    marketing: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    blockchain: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800',
    dataScience: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    cloud: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    business: 'https://images.unsplash.com/photo-1507679799987-c73774586594?auto=format&fit=crop&q=80&w=800',
    agile: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    french: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&q=80&w=800',
    arabic: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    powerbi: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    social: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
    cyber: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    uiux: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    speaking: 'https://images.unsplash.com/photo-1475721027486-077f0d48f093?auto=format&fit=crop&q=80&w=800',
    nextjs: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    spline: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    cloudNative: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800'
};

const courses = [
    {
        title: { fr: 'Développement Web Full Stack', ar: 'تطوير الويب الشامل', en: 'Full Stack Web Development' },
        description: {
            fr: 'Maîtrisez le développement web de A à Z avec HTML, CSS, JavaScript, React et Node.js. Ce cours complet vous guide de débutant à développeur professionnel.',
            ar: 'أتقن تطوير الويب من الألف إلى الياء مع HTML وCSS وJavaScript وReact وNode.js. هذا الكورس الشامل يرشدك من مبتدئ إلى مطور محترف.',
            en: 'Master web development from A to Z with HTML, CSS, JavaScript, React, and Node.js. This complete course guides you from beginner to professional developer.'
        },
        price: 499,
        instructor: 'Ahmed Benali',
        duration: '40',
        category: 'development',
        level: 'beginner',
        rating: 4.8,
        studentsCount: 1250,
        image: images.webDev,
        curriculum: [
            { title: { fr: 'Introduction au HTML/CSS', ar: 'مقدمة في HTML/CSS', en: 'Intro to HTML/CSS' }, duration: '5h', video: vids.web, content: contentData.intro.fr, preview: true },
            { title: { fr: 'JavaScript Fondamentaux', ar: 'أساسيات JavaScript', en: 'JavaScript Fundamentals' }, duration: '8h', video: vids.js, content: contentData.intro.en },
            { title: { fr: 'React.js Architecture', ar: 'هيكلة React.js', en: 'React.js Architecture' }, duration: '12h', video: vids.react, content: contentData.advanced.fr },
            { title: { fr: 'Node.js & API Rest', ar: 'Node.js و API Rest', en: 'Node.js & API Rest' }, duration: '10h', video: vids.node, content: contentData.advanced.en },
            { title: { fr: 'Projet: Site E-commerce', ar: 'مشروع: موقع تجارة إلكترونية', en: 'Project: E-commerce Site' }, duration: '5h', video: vids.generic, content: contentData.project.fr }
        ]
    },
    {
        title: { fr: 'Intelligence Artificielle & Machine Learning', ar: 'الذكاء الاصطناعي والتعلم الآلي', en: 'AI & Machine Learning' },
        description: {
            fr: "Explorez le monde passionnant de l'IA. Apprenez le Machine Learning, le Deep Learning et le traitement du langage naturel.",
            ar: 'استكشف عالم الذكاء الاصطناعي المثير. تعلم التعلم الآلي والتعلم العميق ومعالجة اللغات الطبيعية.',
            en: 'Explore the exciting world of AI. Learn Machine Learning, Deep Learning, and Natural Language Processing.'
        },
        price: 649,
        instructor: 'Dr. Youssef Alaoui',
        duration: '50',
        category: 'data-science',
        level: 'advanced',
        rating: 4.9,
        studentsCount: 850,
        image: images.ai,
        curriculum: [
            { title: { fr: 'Fondations des Mathématiques', ar: 'أسس الرياضيات', en: 'Math Foundations' }, duration: '10h', video: vids.ai, content: contentData.intro.fr, preview: true },
            { title: { fr: 'Algorithmes de Machine Learning', ar: 'خوارزميات التعلم الآلي', en: 'ML Algorithms' }, duration: '15h', video: vids.ai, content: contentData.advanced.fr },
            { title: { fr: 'Deep Learning avec TensorFlow', ar: 'التعلم العميق مع TensorFlow', en: 'Deep Learning with TF' }, duration: '15h', video: vids.generic, content: contentData.advanced.en },
            { title: { fr: "Projet: Détection d'Objets", ar: 'مشروع: اكتشاف الأشياء', en: 'Project: Object Detection' }, duration: '10h', video: vids.generic, content: contentData.project.en }
        ]
    },
    {
        title: { fr: 'Marketing Digital & Stratégie', ar: 'التسويق الرقمي والاستراتيجية', en: 'Digital Marketing Strategy' },
        description: {
            fr: 'Boostez votre carrière avec le marketing digital. SEO, Google Ads, Médias Sociaux et Analytics.',
            ar: 'عزز مسيرتك المهنية مع التسويق الرقمي. SEO، إعلانات جوجل، وسائل التواصل الاجتماعي والتحليلات.',
            en: 'Boost your career with digital marketing. SEO, Google Ads, Social Media, and Analytics.'
        },
        price: 349,
        instructor: 'Sara Tazi',
        duration: '30',
        category: 'marketing',
        level: 'intermediate',
        rating: 4.7,
        studentsCount: 2200,
        image: images.marketing,
        curriculum: [
            { title: { fr: 'Stratégie de Contenu', ar: 'استراتيجية المحتوى', en: 'Content Strategy' }, duration: '6h', video: vids.marketing, content: contentData.intro.fr, preview: true },
            { title: { fr: 'Expertise SEO', ar: 'خبرة SEO', en: 'SEO Mastery' }, duration: '8h', video: vids.marketing, content: contentData.advanced.en },
            { title: { fr: 'Publicité Payante (PPC)', ar: 'الإعلانات المدفوعة', en: 'Paid Advertising' }, duration: '10h', video: vids.generic, content: contentData.advanced.fr },
            { title: { fr: 'Analyse de Données Marketing', ar: 'تحليل بيانات التسويق', en: 'Marketing Analytics' }, duration: '6h', video: vids.generic, content: contentData.project.en }
        ]
    }
];

const extraTitles = [
    { fr: 'Blockchain & Web 3.0', ar: 'البلوكشين والويب 3.0', en: 'Blockchain & Web 3.0', cat: 'development', img: images.blockchain, vid: vids.node },
    { fr: 'Data Science avec R', ar: 'علوم البيانات مع R', en: 'Data Science with R', cat: 'data-science', img: images.dataScience, vid: vids.ai },
    { fr: 'Cloud Computing AWS', ar: 'الحوسبة السحابية AWS', en: 'Cloud Computing AWS', cat: 'development', img: images.cloud, vid: vids.web },
    { fr: 'Entrepreneuriat Moderne', ar: 'ريادة الأعمال الحديثة', en: 'Modern Entrepreneurship', cat: 'business', img: images.business, vid: vids.marketing },
    { fr: 'Gestion de Projet Agile', ar: 'إدارة المشاريع Agile', en: 'Agile Project Management', cat: 'business', img: images.agile, vid: vids.generic },
    { fr: 'Français de Communication', ar: 'اللغة الفرنسية للتواصل', en: 'Communication French', cat: 'languages', img: images.french, vid: vids.generic },
    { fr: 'Arabe Classique Pratique', ar: 'اللغة العربية الفصحى', en: 'Modern Standard Arabic', cat: 'languages', img: images.arabic, vid: vids.generic },
    { fr: 'Power BI & Visualisation', ar: 'Power BI وتصور البيانات', en: 'Power BI & Visualization', cat: 'data-science', img: images.powerbi, vid: vids.ai },
    { fr: 'Social Media Management', ar: 'إدارة وسائل التواصل', en: 'Social Media Management', cat: 'marketing', img: images.social, vid: vids.marketing },
    { fr: 'Cyber-sécurité Fondamentaux', ar: 'أساسيات الأمن السيبراني', en: 'Cybersecurity Fundamentals', cat: 'development', img: images.cyber, vid: vids.generic },
    { fr: 'Design UI/UX Moderne', ar: 'تصميم واجهة المستخدم', en: 'Modern UI/UX Design', cat: 'design', img: images.uiux, vid: vids.design },
    { fr: 'Public Speaking Mastery', ar: 'إتقان التحدث أمام الجمهور', en: 'Public Speaking Mastery', cat: 'business', img: images.speaking, vid: vids.generic },
    { fr: 'Fullstack Next.js & 3D Web', ar: 'تطوير الويب الحديث 3D', en: 'Fullstack Next.js & 3D Web', cat: 'development', img: images.nextjs, vid: vids.react },
    { fr: 'Advanced UI/UX avec Spline', ar: 'متقدم Spline', en: 'Advanced UI/UX with Spline', cat: 'design', img: images.spline, vid: vids.design },
    { fr: 'Architecture Cloud Native', ar: 'هندسة السحابة', en: 'Cloud Native Architecture', cat: 'development', img: images.cloudNative, vid: vids.web }
];

const instructors = ['Khalid Mansouri', 'Fatima Zahra El Idrissi', 'Omar Benjelloun', 'Nadia Chraibi', 'Rachid Amrani', 'Laila Bennani', 'Hassan Kettani'];

extraTitles.forEach((t, i) => {
    courses.push({
        title: { fr: t.fr, ar: t.ar, en: t.en },
        description: {
            fr: `Apprenez ${t.fr} avec des experts du domaine. Maîtrisez les outils et techniques modernes pour booster votre carrière.`,
            ar: `تعلم ${t.ar} مع خبراء في المجال. أتقن الأدوات والتقنيات الحديثة لتعزيز مسيرتك المهنية.`,
            en: `Learn ${t.en} with industry experts. Master modern tools and techniques to boost your career.`
        },
        price: 249 + (i * 20),
        instructor: instructors[i % instructors.length],
        duration: String(20 + (i * 2)),
        category: t.cat,
        level: i % 3 === 0 ? 'beginner' : i % 3 === 1 ? 'intermediate' : 'advanced',
        rating: parseFloat((4.5 + (Math.random() * 0.4)).toFixed(1)),
        studentsCount: Math.floor(300 + (Math.random() * 1000)),
        image: t.img,
        curriculum: [
            { title: { fr: 'Introduction', ar: 'مقدمة', en: 'Introduction' }, duration: '4h', video: t.vid || vids.generic, content: contentData.intro.fr, preview: true },
            { title: { fr: 'Concepts Fondamentaux', ar: 'المفاهيم الأساسية', en: 'Core Concepts' }, duration: '6h', video: t.vid || vids.generic, content: contentData.intro.en },
            { title: { fr: 'Pratique Avancée', ar: 'ممارسة متقدمة', en: 'Advanced Lab' }, duration: '8h', video: vids.generic, content: contentData.advanced.fr },
            { title: { fr: 'Certification & Examen', ar: 'الشهادة والامتحان', en: 'Certification & Exam' }, duration: '7h', video: vids.generic, content: contentData.project.en }
        ]
    });
});

const centers = [
    { name: 'TaalimPro Casablanca', city: 'Casablanca', address: 'Quartier Maârif, Casablanca 20100', phone: '+212 522 00 00 00', email: 'casa@taalimpro.ma', lat: 33.5731, lng: -7.5898, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600' },
    { name: 'TaalimPro Rabat', city: 'Rabat', address: 'Agdal, Rabat 10000', phone: '+212 537 00 00 00', email: 'rabat@taalimpro.ma', lat: 33.9716, lng: -6.8498, image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=600' },
    { name: 'TaalimPro Marrakech', city: 'Marrakech', address: 'Guéliz, Marrakech 40000', phone: '+212 524 00 00 00', email: 'kech@taalimpro.ma', lat: 31.6295, lng: -7.9811, image: 'https://images.unsplash.com/photo-1497366754888-5a456d4b3e5b?auto=format&fit=crop&q=80&w=600' },
    { name: 'TaalimPro Tanger', city: 'Tanger', address: 'Malabata, Tanger 90000', phone: '+212 539 00 00 00', email: 'tanger@taalimpro.ma', lat: 35.7595, lng: -5.8340, image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=600' },
    { name: 'TaalimPro Fès', city: 'Fès', address: 'Ville Nouvelle, Fès 30000', phone: '+212 535 00 00 00', email: 'fes@taalimpro.ma', lat: 34.0181, lng: -5.0078, image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=600' },
    { name: 'TaalimPro Agadir', city: 'Agadir', address: 'Cité Dakhla, Agadir 80000', phone: '+212 528 00 00 00', email: 'agadir@taalimpro.ma', lat: 30.4278, lng: -9.5981, image: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=600' },
    { name: 'TaalimPro Oujda', city: 'Oujda', address: 'Centre Ville, Oujda 60000', phone: '+212 536 00 00 00', email: 'oujda@taalimpro.ma', lat: 34.6805, lng: -1.9086, image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600' }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected for seeding');

        await Course.deleteMany({});
        await Center.deleteMany({});
        console.log('Cleared existing courses and centers');

        await Course.insertMany(courses);
        console.log(`Inserted ${courses.length} courses`);

        await Center.insertMany(centers);
        console.log(`Inserted ${centers.length} centers`);

        console.log('✅ Database seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedDB();
