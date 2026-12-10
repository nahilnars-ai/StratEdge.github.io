// Génère en/index.html et es/index.html à partir de index.html (la version française fait foi).
// Après toute modification du texte français : node tools/traduire.mjs
// Le script s'arrête et liste les textes sans traduction : il suffit de les ajouter à T ci-dessous.
import fs from 'node:fs';

const BASE = 'https://nahilnars-ai.github.io/StratEdge.github.io/';
const norm = s => s.replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();

// [français, anglais, espagnol]
const T = [
  // en-tête de page et référencement
  ['StratEdge Inno — Agence de communication deep tech &amp; scientifique', 'StratEdge Inno — Communications agency for deep tech &amp; science', 'StratEdge Inno — Agencia de comunicación deep tech y científica'],
  ["StratEdge Inno transforme l'expertise des startups deep tech et des acteurs scientifiques en une marque claire et crédible : stratégie, identité visuelle, contenus, community management. Premier échange gratuit.", 'StratEdge Inno turns the expertise of deep tech startups and science organizations into a clear, credible brand: strategy, visual identity, content, community management. Free first call.', 'StratEdge Inno convierte la experiencia de startups deep tech y actores científicos en una marca clara y creíble: estrategia, identidad visual, contenidos, community management. Primera conversación gratuita.'],
  ['StratEdge Inno — Des idées complexes. Un message limpide.', 'StratEdge Inno — Complex ideas. A crystal-clear message.', 'StratEdge Inno — Ideas complejas. Un mensaje nítido.'],
  ['Stratégie de communication pour la deep tech et la science. Un interlocuteur unique du début à la fin, un premier échange gratuit.', 'Communication strategy for deep tech and science. One point of contact from start to finish, and a free first call.', 'Estrategia de comunicación para la deep tech y la ciencia. Un único interlocutor de principio a fin y una primera conversación gratuita.'],
  ['Stratégie de communication, identité de marque et contenus pour les entreprises deep tech et scientifiques.', 'Communication strategy, brand identity and content for deep tech and science companies.', 'Estrategia de comunicación, identidad de marca y contenidos para empresas deep tech y científicas.'],

  // navigation
  ['Aller au contenu', 'Skip to content', 'Ir al contenido'],
  ['Navigation principale', 'Main navigation', 'Navegación principal'],
  ['StratEdge Inno, retour en haut', 'StratEdge Inno, back to top', 'StratEdge Inno, volver arriba'],
  ['Méthode', 'Method', 'Método'],
  ['Offres', 'Services', 'Ofertas'],
  ['À propos', 'About', 'Quiénes somos'],
  ['Réalisations', 'Work', 'Proyectos'],
  ['Échange gratuit', 'Free call', 'Llamada gratuita'],
  ['Langue', 'Language', 'Idioma'],
  ['Ouvrir le menu', 'Open menu', 'Abrir el menú'],
  ['Fermer le menu', 'Close menu', 'Cerrar el menú'],

  // accueil
  ['Des idées complexes.', 'Complex ideas.', 'Ideas complejas.'],
  ['Un message limpide.', 'A crystal-clear message.', 'Un mensaje nítido.'],
  ['Agence de communication pour la deep tech et les sciences :', 'A communications agency for deep tech and science:', 'Agencia de comunicación para la deep tech y la ciencia:'],
  ['nous faisons de votre expertise une marque claire, crédible et qui se démarque.', 'we turn your expertise into a brand that is clear, credible and stands out.', 'convertimos su experiencia en una marca clara, creíble y que se distingue.'],
  ['Un seul interlocuteur, du premier échange à la livraison.', 'One point of contact, from first call to delivery.', 'Un único interlocutor, desde la primera conversación hasta la entrega.'],
  ['Réserver 20 minutes gratuites', 'Book a free 20-minute call', 'Reserve 20 minutos gratuitos'],
  ['Voir les offres et tarifs', 'See services and pricing', 'Ver ofertas y precios'],
  ["Formés à l'Inria :", 'Trained at Inria:', 'Formación en Inria:'],
  ['plus de 30 campagnes scientifiques', '30+ science campaigns', 'más de 30 campañas científicas'],
  ['déployées et', 'delivered and', 'realizadas y'],
  ['plus de 10 startups deep tech', '10+ deep tech startups', 'más de 10 startups deep tech'],
  ['accompagnées. Premier échange gratuit, sans engagement, réponse sous 24 h.', 'supported. Free first call, no commitment, reply within 24 hours.', 'acompañadas. Primera conversación gratuita, sin compromiso, respuesta en 24 h.'],
  ['Nos services', 'Our services', 'Nuestros servicios'],
  ['Diagnostic de marque', 'Brand audit', 'Diagnóstico de marca'],
  ['Stratégie de communication', 'Communication strategy', 'Estrategia de comunicación'],
  ['Identité visuelle', 'Visual identity', 'Identidad visual'],
  ['Plan de contenu', 'Content plan', 'Plan de contenidos'],
  ['Articles de blog', 'Blog articles', 'Artículos de blog'],
  ['Affiches et flyers', 'Posters and flyers', 'Carteles y flyers'],

  // pour qui
  ["Votre innovation est solide. Votre communication devrait l'être aussi.", 'Your innovation is solid. Your communication should be too.', 'Su innovación es sólida. Su comunicación también debería serlo.'],
  ['« Personne ne comprend vraiment ce que nous faisons. »', '“Nobody really understands what we do.”', '«Nadie entiende realmente lo que hacemos.»'],
  ['Nous traduisons votre expertise en un message simple, que vos clients et partenaires retiennent.', 'We translate your expertise into a simple message that your clients and partners remember.', 'Traducimos su experiencia en un mensaje sencillo que sus clientes y socios recuerdan.'],
  ['« Notre image ne reflète pas notre niveau. »', '“Our image doesn’t reflect our level.”', '«Nuestra imagen no refleja nuestro nivel.»'],
  ['Logo, couleurs, typographies et modèles : une identité professionnelle, cohérente partout.', 'Logo, colors, typefaces and templates: a professional identity, consistent everywhere.', 'Logotipo, colores, tipografías y plantillas: una identidad profesional y coherente en todas partes.'],
  ["« On n'a pas le temps de gérer nos réseaux. »", '“We don’t have time to run our social media.”', '«No tenemos tiempo para gestionar nuestras redes.»'],
  ['Contenus, animation, articles et rapports : nous nous en occupons, vous gardez la main.', 'Content, community, articles and reports: we handle it, you stay in control.', 'Contenidos, dinamización, artículos e informes: nos ocupamos de todo y usted mantiene el control.'],

  // méthode
  ['Trois étapes, sans jargon.', 'Three steps, no jargon.', 'Tres pasos, sin jerga.'],
  ['On fait connaissance', 'We get to know you', 'Nos conocemos'],
  ["20 minutes pour comprendre votre projet, votre public et ce qui bloque aujourd'hui.", '20 minutes to understand your project, your audience and what is holding you back today.', '20 minutos para entender su proyecto, su público y lo que hoy le frena.'],
  ['Gratuit et sans engagement', 'Free, no commitment', 'Gratis y sin compromiso'],
  ['On pose la stratégie', 'We set the strategy', 'Definimos la estrategia'],
  ['Diagnostic, vision de marque, public cible et plan de contenu : une base claire avant de produire.', 'Audit, brand vision, target audience and content plan: a clear foundation before anything is produced.', 'Diagnóstico, visión de marca, público objetivo y plan de contenidos: una base clara antes de producir.'],
  ['À partir de 430 €', 'From €430', 'Desde 430 €'],
  ['On crée et on diffuse', 'We create and publish', 'Creamos y difundimos'],
  ["Identité visuelle, modèles, articles, réseaux sociaux, suivis par la même personne jusqu'à la livraison.", 'Visual identity, templates, articles, social media, handled by the same person through to delivery.', 'Identidad visual, plantillas, artículos, redes sociales, a cargo de la misma persona hasta la entrega.'],
  ['Ponctuel ou mensuel', 'One-off or monthly', 'Puntual o mensual'],

  // offres
  ['Trois façons de commencer.', 'Three ways to get started.', 'Tres formas de empezar.'],
  ['Selon votre étape de croissance. Tarifs affichés, sans surprise. TVA non applicable, art. 293 B du CGI.', 'Depending on your stage of growth. Transparent pricing, no surprises. VAT not applicable (Article 293 B of the French Tax Code).', 'Según su etapa de crecimiento. Precios publicados, sin sorpresas. IVA no aplicable (art. 293 B del Código General de Impuestos francés).'],
  ['Pour savoir où vous en êtes', 'To see where you stand', 'Para saber dónde está'],
  ['Paiement unique', 'One-time payment', 'Pago único'],
  ['Analyse de votre présence en ligne', 'Analysis of your online presence', 'Análisis de su presencia online'],
  ['Comparaison avec vos concurrents', 'Comparison with your competitors', 'Comparación con sus competidores'],
  ["Rapport détaillé et pistes d'action concrètes", 'Detailed report and concrete next steps', 'Informe detallado y acciones concretas'],
  ['Demander un diagnostic', 'Request an audit', 'Solicitar un diagnóstico'],
  ['Pour lancer ou relancer votre marque, tout compris', 'To launch or relaunch your brand, all included', 'Para lanzar o relanzar su marca, todo incluido'],
  ['Pack Lancement de Marque', 'Brand Launch Pack', 'Pack Lanzamiento de Marca'],
  ['Stratégie de marque', 'Brand strategy', 'Estrategia de marca'],
  ['Identité visuelle : logo, couleurs, typographies', 'Visual identity: logo, colors, typefaces', 'Identidad visual: logotipo, colores, tipografías'],
  ['Modèles de contenu personnalisés', 'Custom content templates', 'Plantillas de contenido personalizadas'],
  ["Plan d'action pour le lancement", 'Launch action plan', 'Plan de acción para el lanzamiento'],
  ['Parler du Pack Lancement', 'Discuss the Launch Pack', 'Hablar del Pack Lanzamiento'],
  ['Pour grandir sans gérer le quotidien', 'To grow without the day-to-day', 'Para crecer sin ocuparse del día a día'],
  ['Partenariat Stratégique', 'Strategic Partnership', 'Colaboración Estratégica'],
  ['par mois', 'per month', 'al mes'],
  ['Sur 12 mois, ou 1 250 € par mois sur 6 mois', 'Over 12 months, or €1,250 per month over 6 months', 'Durante 12 meses, o 1250 € al mes durante 6 meses'],
  ['Gestion complète de 2 réseaux sociaux', 'Full management of 2 social networks', 'Gestión completa de 2 redes sociales'],
  ['1 à 2 articles de blog par mois', '1 to 2 blog articles per month', '1 o 2 artículos de blog al mes'],
  ['Rapport de performance trimestriel', 'Quarterly performance report', 'Informe de rendimiento trimestral'],
  ['Parler du partenariat', 'Discuss the partnership', 'Hablar de la colaboración'],
  ['Toutes les prestations', 'All services', 'Todos los servicios'],
  ["Besoin d'un seul service ? Chacun existe aussi à l'unité.", 'Need just one service? Each one is also available on its own.', '¿Necesita un solo servicio? Cada uno también está disponible por separado.'],
  ['Stratégie et identité', 'Strategy and identity', 'Estrategia e identidad'],
  ["Votre présence en ligne et celle de vos concurrents, rapport et pistes d'action.", 'Your online presence and your competitors’, with a report and next steps.', 'Su presencia online y la de sus competidores, con informe y acciones.'],
  ['Mise en place stratégique', 'Strategy setup', 'Definición estratégica'],
  ['Vision de marque, public cible et plan de contenu sur mesure.', 'Brand vision, target audience and a tailored content plan.', 'Visión de marca, público objetivo y plan de contenidos a medida.'],
  ["Création d'identité de marque", 'Brand identity design', 'Creación de identidad de marca'],
  ['Logo, palette de couleurs et typographies.', 'Logo, color palette and typefaces.', 'Logotipo, paleta de colores y tipografías.'],
  ['Exécution et réseaux sociaux', 'Execution and social media', 'Ejecución y redes sociales'],
  ['Pack de modèles personnalisés', 'Custom template pack', 'Pack de plantillas personalizadas'],
  ['5 à 10 modèles graphiques pour vos réseaux, modifiables en autonomie.', '5 to 10 graphic templates for your social media, easy to edit yourself.', 'De 5 a 10 plantillas gráficas para sus redes, editables por usted mismo.'],
  ['Community management Essentiel', 'Community management Essential', 'Community management Esencial'],
  ["Création de contenu, animation et gestion d'une plateforme.", 'Content creation, community engagement and management of one platform.', 'Creación de contenido, dinamización y gestión de una plataforma.'],
  ['Deux plateformes.', 'Two platforms.', 'Dos plataformas.'],
  ['Community management Excellence', 'Community management Excellence', 'Community management Excelencia'],
  ['Trois plateformes.', 'Three platforms.', 'Tres plataformas.'],
  ['Bon à savoir :', 'Good to know:', 'Conviene saber:'],
  ["le community management s'appuie sur une stratégie de marque et un plan de contenu définis au préalable. Pas encore les vôtres ? Commencez par la mise en place stratégique.", 'community management builds on a brand strategy and content plan defined beforehand. Don’t have yours yet? Start with the strategy setup.', 'el community management se apoya en una estrategia de marca y un plan de contenidos definidos previamente. ¿Aún no los tiene? Empiece por la definición estratégica.'],
  ['À la carte', 'À la carte', 'A la carta'],
  ['Article de blog', 'Blog article', 'Artículo de blog'],
  ["Jusqu'à 800 mots, prêt à publier.", 'Up to 800 words, ready to publish.', 'Hasta 800 palabras, listo para publicar.'],
  ['par article', 'per article', 'por artículo'],
  ['Article et visuels', 'Article and visuals', 'Artículo y elementos visuales'],
  ['Article de blog et 2 à 3 visuels sur mesure.', 'Blog article and 2 to 3 custom visuals.', 'Artículo de blog y 2 o 3 elementos visuales a medida.'],
  ['Textes persuasifs pour pages web, e-mails ou fiches produits.', 'Persuasive copy for web pages, emails or product sheets.', 'Textos persuasivos para páginas web, correos o fichas de producto.'],
  ['par projet', 'per project', 'por proyecto'],
  ['Affiche ou flyer', 'Poster or flyer', 'Cartel o flyer'],
  ["Conception graphique prête pour l'impression ou la diffusion.", 'Graphic design ready for print or digital.', 'Diseño gráfico listo para imprimir o difundir.'],
  ['par création', 'per design', 'por diseño'],
  ['Retouche photo', 'Photo retouching', 'Retoque fotográfico'],
  ['Pack de 10 photos, ajustements et corrections.', 'Pack of 10 photos, adjustments and corrections.', 'Pack de 10 fotos, ajustes y correcciones.'],
  ['par pack', 'per pack', 'por pack'],

  // à propos
  ['Un seul interlocuteur, de bout en bout.', 'One point of contact, start to finish.', 'Un único interlocutor, de principio a fin.'],
  ['Une double culture, scientifique et marketing. Vous parlez toujours à la même personne, du premier échange à la livraison.', 'A dual background in science and marketing. You always speak to the same person, from first call to delivery.', 'Una doble cultura, científica y de marketing. Siempre habla con la misma persona, desde la primera conversación hasta la entrega.'],
  ['Portrait de Nahil Bekhaled', 'Portrait of Nahil Bekhaled', 'Retrato de Nahil Bekhaled'],
  ['Stratégie de marque et communication', 'Brand strategy and communication', 'Estrategia de marca y comunicación'],
  ["Ancien chargé de communication et de médiation scientifique à l'Inria : plus de 30 campagnes d'événements scientifiques et plus de 10 startups deep tech accompagnées à l'Inria Startup Studio. Master en Stratégie de Marque Internationale et Marketing (Omnes-SupdePub, Paris).", 'Former communications and science outreach officer at Inria: 30+ science event campaigns and 10+ deep tech startups supported at the Inria Startup Studio. Master’s degree in International Brand Strategy and Marketing (Omnes-SupdePub, Paris).', 'Antiguo responsable de comunicación y divulgación científica en Inria: más de 30 campañas de eventos científicos y más de 10 startups deep tech acompañadas en el Inria Startup Studio. Máster en Estrategia de Marca Internacional y Marketing (Omnes-SupdePub, París).'],
  ['Voir son profil LinkedIn', 'View LinkedIn profile', 'Ver su perfil de LinkedIn'],

  // réalisations
  ['Quelques marques récentes.', 'A few recent brands.', 'Algunas marcas recientes.'],
  ['Identité, web et supports imprimés : chaque projet clarifie un propos.', 'Identity, web and print: every project sharpens a message.', 'Identidad, web e impresos: cada proyecto aclara un mensaje.'],
  ['Identité de marque', 'Brand identity', 'Identidad de marca'],
  ['Système visuel et charte graphique complète.', 'Visual system and complete brand guidelines.', 'Sistema visual y manual de identidad completo.'],
  ['Ancien site de StratEdge Inno : fond noir, textes serrés', 'Former StratEdge Inno website: black background, cramped text', 'Antiguo sitio de StratEdge Inno: fondo negro, textos apretados'],
  ['Nouveau site de StratEdge Inno : fond clair, titre aéré', 'New StratEdge Inno website: light background, airy headline', 'Nuevo sitio de StratEdge Inno: fondo claro, titular despejado'],
  ['Avant', 'Before', 'Antes'],
  ['Après', 'After', 'Después'],
  ["Comparer l'ancien et le nouveau site (avant à gauche, après à droite)", 'Compare the old and new website (before on the left, after on the right)', 'Comparar el sitio antiguo y el nuevo (antes a la izquierda, después a la derecha)'],
  ['Web et numérique', 'Web and digital', 'Web y digital'],
  ['Refonte de site vitrine', 'Website redesign', 'Rediseño de sitio web'],
  ['Notre propre site. Glissez pour comparer avant et après.', 'Our own website. Drag to compare before and after.', 'Nuestro propio sitio. Deslice para comparar el antes y el después.'],
  ['Emballages capsule', 'Capsule packaging', 'Envases de cápsulas'],
  ["Déclinaison imprimée d'une identité de marque.", 'Print applications of a brand identity.', 'Aplicación impresa de una identidad de marca.'],

  // questions
  ['Vos questions avant de nous écrire.', 'Your questions before getting in touch.', 'Sus preguntas antes de escribirnos.'],
  ['Le premier échange est-il vraiment gratuit ?', 'Is the first call really free?', '¿La primera conversación es realmente gratuita?'],
  ['Oui. 20 minutes pour parler de votre projet, gratuites et sans engagement. Nous vous répondons sous 24 h.', 'Yes. 20 minutes to talk about your project, free and with no commitment. We reply within 24 hours.', 'Sí. 20 minutos para hablar de su proyecto, gratis y sin compromiso. Le respondemos en 24 h.'],
  ["Par où commencer si nous n'avons pas de stratégie ?", 'Where do we start if we have no strategy?', '¿Por dónde empezar si no tenemos estrategia?'],
  ['Par le diagnostic de marque (430 €) ou la mise en place stratégique (1 100 €). Le Pack Lancement de Marque (2 150 €) regroupe stratégie, identité visuelle, modèles de contenu et plan de lancement.', 'With the brand audit (€430) or the strategy setup (€1,100). The Brand Launch Pack (€2,150) combines strategy, visual identity, content templates and a launch plan.', 'Por el diagnóstico de marca (430 €) o la definición estratégica (1100 €). El Pack Lanzamiento de Marca (2150 €) reúne estrategia, identidad visual, plantillas de contenido y plan de lanzamiento.'],
  ['Pouvez-vous gérer nos réseaux sociaux ?', 'Can you run our social media?', '¿Pueden gestionar nuestras redes sociales?'],
  ["Oui, de 1 à 3 plateformes (de 700 € à 1 450 € par mois). Il faut au préalable une stratégie de marque et un plan de contenu ; si vous n'en avez pas, nous les construisons avec vous.", 'Yes, 1 to 3 platforms (€700 to €1,450 per month). A brand strategy and content plan are needed first; if you don’t have them, we build them with you.', 'Sí, de 1 a 3 plataformas (de 700 € a 1450 € al mes). Antes hace falta una estrategia de marca y un plan de contenidos; si no los tiene, los construimos con usted.'],
  ['Qui sera notre interlocuteur ?', 'Who will be our point of contact?', '¿Quién será nuestro interlocutor?'],
  ["Toujours la même personne, du premier échange à la livraison. Pas de ticket dans une file d'attente.", 'Always the same person, from first call to delivery. No ticket lost in a queue.', 'Siempre la misma persona, desde la primera conversación hasta la entrega. Sin tickets en una cola de espera.'],
  ['Le partenariat engage-t-il sur la durée ?', 'Does the partnership require a commitment?', '¿La colaboración implica un compromiso de duración?'],
  ['Oui : 6 mois (1 250 € par mois) ou 12 mois (1 150 € par mois). Il comprend la gestion de 2 réseaux sociaux, 1 à 2 articles par mois et un rapport trimestriel.', 'Yes: 6 months (€1,250 per month) or 12 months (€1,150 per month). It includes management of 2 social networks, 1 to 2 articles per month and a quarterly report.', 'Sí: 6 meses (1250 € al mes) o 12 meses (1150 € al mes). Incluye la gestión de 2 redes sociales, 1 o 2 artículos al mes y un informe trimestral.'],

  // contact
  ['Parlons de votre projet.', 'Let’s talk about your project.', 'Hablemos de su proyecto.'],
  ['En 20 minutes, nous identifions vos besoins et vous montrons comment rendre votre innovation visible.', 'In 20 minutes, we identify your needs and show you how to make your innovation visible.', 'En 20 minutos, identificamos sus necesidades y le mostramos cómo hacer visible su innovación.'],
  ['Réponse sous 24 h', 'Reply within 24 hours', 'Respuesta en 24 h'],
  ['Un seul interlocuteur du début à la fin', 'One point of contact from start to finish', 'Un único interlocutor de principio a fin'],
  ['Vous préférez écrire ?', 'Prefer to write?', '¿Prefiere escribir?'],
  ['Prénom', 'First name', 'Nombre'],
  ['Nom', 'Last name', 'Apellido'],
  ['E-mail professionnel', 'Work email', 'Correo profesional'],
  ['Entreprise', 'Company', 'Empresa'],
  ['Site ou réseaux sociais', 'Website or social media', 'Sitio web o redes sociales'],
  ['facultatif', 'optional', 'opcional'],
  ['Ce qui vous intéresse', 'What you’re interested in', 'Lo que le interesa'],
  ['Pack Lancement', 'Launch Pack', 'Pack Lanzamiento'],
  ['Partenariat', 'Partnership', 'Colaboración'],
  ['Réseaux sociaux', 'Social media', 'Redes sociales'],
  ['Articles et textes', 'Articles and copy', 'Artículos y textos'],
  ['Affiche, flyer, photo', 'Poster, flyer, photo', 'Cartel, flyer, foto'],
  ['Votre projet en quelques mots', 'Your project in a few words', 'Su proyecto en pocas palabras'],
  ["J'accepte que ces informations servent uniquement à me recontacter au sujet de ma demande.", 'I agree that this information will only be used to contact me about my request.', 'Acepto que esta información se utilice únicamente para contactarme en relación con mi solicitud.'],
  ['Envoyer ma demande', 'Send my request', 'Enviar mi solicitud'],
  ["Cochez la case d'accord pour envoyer votre demande.", 'Tick the consent box to send your request.', 'Marque la casilla de consentimiento para enviar su solicitud.'],
  ['Cette adresse e-mail semble incomplète.', 'This email address looks incomplete.', 'Esta dirección de correo parece incompleta.'],
  ['Remplissez les champs prénom, nom, e-mail et entreprise.', 'Please fill in first name, last name, email and company.', 'Complete los campos nombre, apellido, correo y empresa.'],
  ['Envoi en cours…', 'Sending…', 'Enviando…'],
  ['Merci, votre demande est bien partie. Nous vous répondons sous 24 h.', 'Thank you, your request has been sent. We will reply within 24 hours.', 'Gracias, su solicitud se ha enviado. Le responderemos en 24 h.'],
  ["L'envoi n'a pas abouti. Réessayez, ou écrivez-nous à <a href=\"mailto:contact@stratedgeinno.net\">contact@stratedgeinno.net</a>.", 'Sending failed. Please try again, or write to us at <a href="mailto:contact@stratedgeinno.net">contact@stratedgeinno.net</a>.', 'No se pudo enviar. Inténtelo de nuevo o escríbanos a <a href="mailto:contact@stratedgeinno.net">contact@stratedgeinno.net</a>.'],

  // pied de page
  ['Le site', 'Site', 'El sitio'],
  ['Offres et tarifs', 'Services and pricing', 'Ofertas y precios'],
  ['Contact', 'Contact', 'Contacto'],
  ['Réserver un échange', 'Book a call', 'Reservar una llamada'],
  ['Nous suivre', 'Follow us', 'Síganos'],
  ['LinkedIn de Nahil', 'Nahil on LinkedIn', 'LinkedIn de Nahil'],
  ['© 2026 StratEdge Inno. Tous droits réservés.', '© 2026 StratEdge Inno. All rights reserved.', '© 2026 StratEdge Inno. Todos los derechos reservados.'],
  ['Site édité par Nahil Bekhaled (micro-entrepreneur), sous la marque commerciale « StratEdge ». Contact : contact@stratedgeinno.net.', 'Website published by Nahil Bekhaled (French sole trader, micro-entrepreneur), under the trade name “StratEdge”. Contact: contact@stratedgeinno.net.', 'Sitio editado por Nahil Bekhaled (trabajador autónomo, micro-entrepreneur en Francia), bajo la marca comercial «StratEdge». Contacto: contact@stratedgeinno.net.'],
  ["Formulaire de contact : les informations envoyées transitent par le service FormSubmit jusqu'à notre messagerie et servent uniquement à répondre à votre demande. Pour les faire supprimer : contact@stratedgeinno.net.", 'Contact form: the information you send passes through the FormSubmit service to our inbox and is used only to reply to your request. To have it deleted: contact@stratedgeinno.net.', 'Formulario de contacto: la información enviada pasa por el servicio FormSubmit hasta nuestro buzón y se utiliza únicamente para responder a su solicitud. Para solicitar su eliminación: contact@stratedgeinno.net.'],
  ['Prix nets : TVA non applicable, art. 293 B du CGI.', 'Net prices: VAT not applicable, Article 293 B of the French Tax Code (CGI).', 'Precios netos: IVA no aplicable, art. 293 B del Código General de Impuestos francés (CGI).'],
  ['Hébergement : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis (pages.github.com).', 'Hosting: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (pages.github.com).', 'Alojamiento: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos (pages.github.com).'],
];

// textes identiques dans toutes les langues (noms propres, marques, termes de métier)
const KEEP = new Set(['StratEdge', 'Inno.', 'FAQ', 'Complex ideas', 'Clear communication', 'Copywriting', 'Community management',
  'Community management Premium', 'Packaging', 'Instagram', 'Nahil Bekhaled', 'Wares, Look Book', 'FR', 'EN', 'ES',
  'From Complex Ideas to Clear Communication.', '+33 6 98 48 74 81', 'contact@stratedgeinno.net']);

const PRICE = /^(\d{1,3}(?:[   ]\d{3})*) €$/;
const price = (s, l) => { const m = norm(s).match(PRICE); if (!m) return null; const n = m[1].replace(/\D/g, ''); return l === 1 ? '€' + Number(n).toLocaleString('en-US') : n + ' €'; };

const LANGS = [['en', 1, 'en_US'], ['es', 2, 'es_ES']];
const src = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const missing = new Set();
const dict = new Map(T.map(r => [norm(r[0]), r]));
if (dict.size !== T.length) throw new Error('doublon dans T');

for (const [code, li, locale] of LANGS) {
  const tr = (s, strict) => {
    const k = norm(s);
    const hit = dict.get(k);
    if (hit) return hit[li];
    const p = price(s, li);
    if (p) return p;
    if (strict && /\p{L}/u.test(k) && !KEEP.has(k)) missing.add(k);
    return null;
  };
  // garde les espaces autour du texte d'origine
  const swap = (s, strict) => { const t = tr(s, strict); return t == null ? s : s.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + t + b); };

  let out = src.split(/(<(script|style)\b[\s\S]*?<\/\2>)/).map((part, i) => {
    if (i % 3 === 2) return '';                       // nom de balise capturé par le split
    if (i % 3 === 1) {
      if (part.startsWith('<style')) return part;
      if (part.includes('application/ld+json'))
        return part.replace(/"((?:[^"\\]|\\.)*)"/g, (m, v) => { const t = tr(JSON.parse(m)); return t == null ? m : JSON.stringify(t); });
      // une chaîne par ligne : les apostrophes des commentaires ne doivent pas s'apparier
      return part.replace(/'((?:[^'\\\n]|\\.)*)'/g, (m, v) => { const t = tr(v.replace(/\\'/g, "'")); return t == null ? m : "'" + t.replace(/'/g, "\\'") + "'"; });
    }
    return part
      .replace(/>([^<>]+)</g, (m, txt) => '>' + swap(txt, true) + '<')
      .replace(/\s(alt|aria-label|content|placeholder)="([^"]*)"/g, (m, a, v) => {
        const t = tr(v, a === 'alt' || a === 'aria-label');
        return t == null ? m : ` ${a}="${t.replace(/"/g, '&quot;')}"`;
      });
  }).join('');

  const rep = (a, b) => { if (!out.includes(a)) throw new Error(`${code} : introuvable « ${a.slice(0, 60)} »`); out = out.split(a).join(b); };
  rep('<html lang="fr">', `<html lang="${code}">`);
  rep('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Généré par tools/traduire.mjs depuis index.html : ne pas modifier à la main -->');
  rep(`<link rel="canonical" href="${BASE}">`, `<link rel="canonical" href="${BASE}${code}/">`);
  rep(`<meta property="og:url" content="${BASE}">`, `<meta property="og:url" content="${BASE}${code}/">`);
  rep('content="fr_FR"', `content="${locale}"`);
  rep('(site StratEdge Inno)"', `(site StratEdge Inno, ${code.toUpperCase()})"`);
  rep('src="assets/', 'src="../assets/');
  rep('href="assets/', 'href="../assets/');
  rep('<a href="./" lang="fr" hreflang="fr" aria-current="page">FR</a><a href="en/" lang="en" hreflang="en">EN</a><a href="es/" lang="es" hreflang="es">ES</a>',
    ['fr', 'en', 'es'].map(l => `<a href="${l === 'fr' ? '../' : l === code ? './' : `../${l}/`}" lang="${l}" hreflang="${l}"${l === code ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join(''));

  fs.mkdirSync(new URL(`../${code}/`, import.meta.url), { recursive: true });
  fs.writeFileSync(new URL(`../${code}/index.html`, import.meta.url), out);
}

if (missing.size) {
  console.error('Textes sans traduction (à ajouter dans T) :\n- ' + [...missing].join('\n- '));
  process.exit(1);
}
console.log('en/index.html et es/index.html générés.');
