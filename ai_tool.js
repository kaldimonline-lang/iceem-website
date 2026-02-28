function generateArgument() {
    const role = document.getElementById('ai-role').value;
    const concern = document.getElementById('ai-concern').value;
    const resultDiv = document.getElementById('ai-result');
    const textP = document.getElementById('ai-text');
    const btn = document.querySelector('.ai-interface button');

    // Simulate loading
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyse en cours...';
    btn.disabled = true;

    setTimeout(() => {
        const aiArguments = {
            'daf': {
                'cost': "Monsieur le Directeur Financier, l'adoption de SteriPro représente une opportunité unique de rationalisation budgétaire. Actuellement, nos coûts liés à la désinfection (chimie, consommables, gestion des stocks, arrêts maladie liés à l'exposition toxique) sont variables et tendent à augmenter. Le modèle locatif ICEEM transforme ces dépenses imprévisibles en une charge d'exploitation (OPEX) transparente de 5DT/m2/intervention. De plus, en éliminant le risque d'infections nosocomiales coûteuses (séjours prolongés, traitements antibiotiques lourds, litiges), nous sécurisons notre marge opérationnelle. Le ROI est immédiat : nous économisons sur les achats directs tout en nous prémunissant contre les coûts cachés majeurs de la non-qualité.",
                'safety': "D'un point de vue purement financier, le risque infectieux est notre passif le plus volatil. Une seule épidémie de BMR peut entraîner la fermeture de services, des pertes d'exploitation massives et des poursuites judiciaires. SteriPro agit comme une police d'assurance active à coût fixe. En garantissant une désinfection Log 6 certifiée, nous réduisons drastiquement notre exposition au risque légal et financier. C'est un investissement de protection des actifs de la clinique, au même titre que notre assurance responsabilité civile, mais avec un impact opérationnel positif quotidien.",
                'time': "L'efficience est le levier principal de notre rentabilité. Actuellement, le bio-nettoyage manuel immobilise une salle d'opération pendant 45 minutes. Avec SteriPro, ce temps tombe à 10 minutes. Sur une journée de 10 heures, cela nous permet de réaliser 1 à 2 interventions chirurgicales supplémentaires sans augmenter nos charges de structure ni nos effectifs. Le calcul est simple : le coût mensuel du robot est amorti par la marge générée sur une seule intervention supplémentaire. Tout le reste est du bénéfice net pour l'établissement.",
                'innovation': "Dans un marché concurrentiel, l'image de marque est un actif financier. Positionner notre clinique comme la première 'Certifiée UV-C Robotisé' justifie un positionnement tarifaire premium et attire une patientèle internationale exigeante. C'est un argument marketing puissant qui valorise notre fonds de commerce. De plus, cela nous rend plus attractifs pour les meilleurs chirurgiens qui exigent une sécurité absolue pour leurs patients, assurant ainsi le remplissage de nos blocs."
            },
            'owner': {
                'cost': "En tant qu'investisseur, vous cherchez à maximiser le rendement des actifs existants. SteriPro est un levier de productivité pur. Pour un coût marginal (5DT/m2/intervention), nous augmentons la capacité de production de nos blocs opératoires de 20% grâce à la réduction des temps de nettoyage. C'est comme si nous agrandissions la clinique sans construire de nouveaux murs. La rentabilité au mètre carré s'en trouve immédiatement améliorée, valorisant directement votre capital immobilier et commercial.",
                'safety': "La pérennité de votre investissement repose sur la réputation de l'établissement. Un scandale sanitaire lié à une infection nosocomiale pourrait détruire en quelques jours des années de construction de marque. SteriPro offre une garantie technologique de sécurité 'Gold Standard'. C'est une barrière de protection indispensable pour sécuriser la valeur de votre actif à long terme et rassurer vos actionnaires et partenaires.",
                'time': "Le temps est la ressource la plus rare de notre infrastructure. Chaque minute de 'temps mort' entre deux patients est une perte sèche de revenus locatifs pour vos salles. SteriPro réduit ce temps mort de 75% (de 45 min à 10 min). Sur l'année, cela représente des centaines d'heures d'exploitation supplémentaires libérées pour générer du chiffre d'affaires, sans aucun investissement CAPEX supplémentaire.",
                'innovation': "L'innovation est ce qui distingue les leaders des suiveurs. En équipant votre établissement de la robotique UV-C, vous envoyez un signal fort au marché : vous êtes à la pointe de la modernité et de la sécurité. Cela renforce la valeur de revente de la clinique et son attractivité pour les grands praticiens. C'est un investissement stratégique qui modernise instantanément l'image de votre patrimoine."
            },
            'hygiene': {
                'cost': "Je sais que le budget est serré, mais SteriPro n'est pas une dépense supplémentaire, c'est un transfert de charges intelligent. Nous allons réduire drastiquement notre consommation de détergents agressifs et de lingettes coûteuses. De plus, le forfait inclut tout : maintenance, pièces, et surtout la certification. Plus besoin de gérer des stocks complexes ou des commandes d'urgence. C'est une simplification budgétaire qui nous donne en plus une arme absolue contre les infections.",
                'safety': "C'est l'outil que nous attendions pour garantir le 'Zéro Infection'. Le nettoyage manuel a ses limites humaines (fatigue, oublis, zones inaccessibles). Le robot, lui, ne se fatigue jamais. Il sature la pièce d'UV-C et tue 99.9999% des germes, même dans les coins d'ombre. C'est la seule façon d'être certain d'avoir éradiqué les BMR et le Clostridium difficile. Pour nous, c'est la fin de l'angoisse des prélèvements de surface positifs.",
                'time': "Mon équipe est sous pression constante. SteriPro ne vise pas à les remplacer, mais à les soulager des tâches pénibles et répétitives. Pendant que le robot désinfecte la chambre (10 min en autonomie), l'agent peut se concentrer sur le bionettoyage précis des points de contact ou préparer la chambre suivante. C'est un gain de temps qui améliore la qualité de vie au travail et réduit le turnover de mon équipe.",
                'innovation': "Avec SteriPro, nous passons dans une autre dimension professionnelle. Fini les protocoles 'papier' difficiles à vérifier. Le robot génère un rapport numérique après chaque passage, prouvant que la désinfection a été faite. Pour les audits du Ministère et les accréditations, c'est une preuve irréfutable de notre excellence. Nous devenons un service pilote, modèle de modernité pour toute la région."
            },
            'medical': {
                'cost': "Docteur, le coût du robot est dérisoire comparé au coût humain et financier d'une seule infection de site opératoire (ISO). Pour le prix de quelques boîtes d'antibiotiques de dernière génération, nous sécurisons l'ensemble du bloc opératoire 24/7. C'est un arbitrage évident : investir dans la prévention absolue plutôt que de payer le prix fort pour la guérison des complications.",
                'safety': "Votre priorité est le patient. La mienne est de vous garantir un environnement stérile. Avec SteriPro, je peux vous assurer que lorsque vous entrez au bloc, la charge virale et bactérienne est nulle (Log 6). C'est la meilleure protection possible pour vos patients immunodéprimés ou à risque. Vous opérez l'esprit tranquille, sachant que l'environnement ne sera jamais la cause d'une complication.",
                'time': "Je sais que vous détestez les temps d'attente injustifiés entre deux cas. Avec ce robot, la salle est bio-nettoyée et prête en 10 minutes chrono. Cela fluidifie énormément le programme opératoire. Vous finissez vos vacations plus tôt, ou vous pouvez ajouter ce cas urgent sans désorganiser tout le planning. C'est un confort de travail immédiat pour vous et votre équipe.",
                'innovation': "Utiliser une technologie de désinfection robotisée est en parfaite cohérence avec votre pratique médicale de pointe. Vos patients sont de plus en plus informés et craignent les infections nosocomiales. Pouvoir leur dire 'Ici, nous utilisons des robots pour stériliser l'air et les surfaces' est un facteur de confiance majeur qui valorise votre pratique et rassure vos patients avant l'intervention."
            }
        };

        const text = aiArguments[role][concern];

        // Typewriter effect
        resultDiv.style.display = 'block';
        textP.innerHTML = '';
        let i = 0;
        const speed = 10; // Faster typing for longer text

        function typeWriter() {
            if (i < text.length) {
                textP.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        }

        typeWriter();

        btn.innerHTML = '<i class="fas fa-magic"></i> Générer l\'Argumentaire';
        btn.disabled = false;
    }, 1000);
}

function copyArgument() {
    const text = document.getElementById('ai-text').innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert('Argument copié dans le presse-papier !');
    });
}

function talkToHuman() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}
