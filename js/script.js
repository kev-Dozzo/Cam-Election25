const searchBtn= document.getElementById("search-btn")
const searchInput = document.getElementById("search")
const candidateList = document.getElementById("candidate-list")
const errorContainer = document.getElementById("error-container")

const showInfo = document.getElementById("show-info");

/* window.addEventListener("load", (e)=>{
    e.preventDefault()
}) */

const candidates = [
    {/* 1 */
        id: Date.now(),
        cand_name: "Paul Biya",
        image : "images/Biya1.PNG",
        cand_bio : "Paul Biya, Le  seconde president camerounais est néé le13 fev, 1933, à Mvomeka'a Cameroun.",
        user_facebook: "https://www.facebook.com/PaulBiya.PageOfficielle",
        user_x: "",
        cand_project : "",
        slogan : "Force de L'experiance",
        num_part : 7,
        parti : "RDPC",
        age : 94

    },
    {/* 2 */
        id: Date.now(),
        cand_name: "Issa Tchiroma",
        image : "images/Issa (1).JPG",
        cand_bio : "Issa Tchiroma, née le 10 septembre 1949 in cameroon, est un Homme politique Camerounais et ancien Engenieur Ferroviere qui a servi en tant que ministre des Formation profetionel et de l'employ de 2019 a 2025",
        user_facebook: "https://facebook.com/",
        user_x: "",
        cand_project : "",
        slogan : "Force de L'experiance",
        num_part : 0,
        parti : "FNSC",
        age : 77

    },
    {/* 3 */
        id: Date.now(),
        cand_name: "Bello Bouba Maigari",
        image : "images/BOUBA11.jpg",
        cand_bio : "Bello Bouba Maigari Né En 1947 à Benoué dans la Regio du Nord Cameroun, est un Homme politic camerounais, ancien ministre des transport de 1984-88 et ministre tourism de 2011-2025, il etais egalement 6eme Premier ministre sous Paul Biya de 1982-1983.\n",
        user_facebook: "https://www.facebook.com/profile.php?id=61578611122795",
        user_x: "",
        cand_project : `
        Manifeste complet de Bello Bouba :\n

            1. J’initierai un véritable dialogue national inclusif afin de résoudre durablement la crise anglophone.\n

            2. J’accorderai une amnistie générale à toutes les personnes détenues pour des délits d’opinion.\n

            3.J’organiserai, en accord avec la famille, le retour des dépouilles du premier Président de la République, accompagné de funérailles officielles avec les honneurs dus à son rôle dans l’histoire du Cameroun.\n

            4. Je prendrai également des mesures en vue d’une véritable réhabilitation de la mémoire des héros de la lutte pour l’indépendance et la réunification de notre pays.\n

            5. Je réviserai aussi la Constitution, notamment pour :\n

            réduire le mandat présidentiel à cinq (5) ans, renouvelable une seule fois, avec une élection à deux tours ;\n

            renforcer les pouvoirs du Parlement ;\n

            donner à la justice une véritable indépendance et transformer la Chambre des comptes de la Cour suprême en Cour des comptes ;\n

            abaisser l’âge de vote à 18 ans ;\n

            6. Assurer une meilleure garantie des libertés fondamentales.\n

            7. Je réviserai le Code électoral pour plus d’équité et de transparence.\n

            8. J’initierai un débat national sur la question de la forme de l’État, y compris le fédéralisme, qui ne doit pas être un tabou et dont les avantages sont connus, que je soumettrai ensuite à référendum.\n

        `,
        slogan : "Pacte pour construire L'avenir",
        num_part : 1,
        parti : "UNDP",
        age : 78

    },
    {/* 4 */
        id: Date.now(),
        cand_name: "Tomaino Hermine Ndam Njoya",
        image : "images/Njoya(1).JPG",
        cand_bio : "née le 26 janvier 1969  au Cameroun est une femme politique, Entrepreneur et autheur, elle est actuellement la presidente de UDC et le mair Foumban",
        user_facebook: "https://facebook.com/",
        user_x: "",
        cand_project : "",
        slogan : "",
        num_part : 0,
        parti : "UDC",
        age : 56

    },
    {/* 5 */
        id: Date.now(),
        cand_name: "Ateki Seta Caxton",
        image : "images/Ateki1.jpg",
        cand_bio : "Né en 1986 dans la region du Nord ouest au cameroun",
        user_facebook: "https://facebook.com/",
        user_tiktok: "",
        cand_project : "",
        slogan : "",
        num_part : 0,
        parti : "MP3",
        age : 56

    },
    {/* 6 */
        id: Date.now(),
        cand_name: "Kwemo Piere",
        image : "images/piere1.jpg",
        cand_bio : "Pierre Kwemo est un homme politique camerounais, président de l'Union des mouvements socialistes (UMS), et député du département du Haut-Nkam de la province de l'Ouest du Cameroun. Il est aussi promoteur sportif et opérateur économique",
        user_facebook: "https://facebook.com/",
        user_x: "",
        cand_project : ``,
        slogan : "",
        num_part : 1,
        parti : "UMS",
        age : 56

    },
    {/* 7 */
        id: Date.now(),
        cand_name: "Libii Li Ngue Ngue Cabral",
        image : "images/Cabral.PNG",
        cand_bio : "Cabral Libii Li Ngué (né le 29 mars 1980) est un journaliste et enseignant en droit entré en politique au milieu des années 2010. Diplômé de l’université de Yaoundé II, il a animé des émissions radio et télévisées, notamment Vox Live sur VoxAfrica, avant de fonder en 2017 l’initiative visant à encourager les jeunes à s’inscrire sur les listes électorales. ",
        user_facebook: "https://www.facebook.com/profile.php?id=100052666725486",
        user_x: "https://x.com/CabralLibii",
        cand_project : ``,
        slogan : "Reussir ensemble",
        num_part : 2,
        parti : "PCRN",
        age : 45

    },
    {/* 8 */
        id: Date.now(),
        cand_name: "Matomba Serge Espoir",
        image : "images/matomba1.JPG",
        cand_bio : "Né à Douala le 30 septembre 1979, Serge Espoir Matomba est un homme politique camerounais, Premier secrétaire du Peuple uni pour la rénovation sociale (PURS). Issu d'un milieu modeste et élevé selon des valeurs chrétiennes, il est marié et auteur de plusieurs ouvrages. Dès son jeune âge, il s'est affirmé comme l'une des premières voix jeunes à dénoncer les travers du régime en place.",
        user_facebook: "https://www.facebook.com/SergeEspoirMatomba",
        user_x: "",
        cand_project : `
        Identité nationale\n
            L’identité nationale est ce qui forge le sentiment d’appartenance à une même communauté. Au Cameroun, cette identité reste fragmentée,\n héritière d’un passé colonial complexe (français et britannique), avec plus de 250 groupes ethniques et deux langues officielles imposées. Pour construire une véritable identité camerounaise, il faut :\n
            
            -Adopter une langue nationale comme langue officielle\n
            -Valoriser les langues et cultures locales, coutumes et symboles camerounais\n
            -Promouvoir les langues nationales et locales dans l’éducation, les médias et l’administration\n
            -Créer et améliorer des services des musés\n
            -Créer des symboles unificateurs : une histoire commune enseignée à l’école, des héros nationaux\n représentatifs de toutes les régions.\n
            -Redéfinir la citoyenneté : au-delà des origines ethniques ou linguistiques, être Camerounais doit être une fierté partagée, fondée sur des valeurs communes.\n

        Éducation décolonisée et patriotique\n
            -Repenser les programmes scolaires pour qu’ils reflètent l’histoire, les valeurs et les aspirations camerounaises.\n

            -Profil d’homme à former : homme réel ou une image cible. Il s’agit d’un homme qui est maître de lui-même, ouvert à tous les échanges, critiques et non conformiste, c’est-à-dire capable de dire non ; un homme inséré dans son époque, insatisfait et constamment en quête de dépassement. Eternel insatisfait c’est-à-dire en train de se remettre en question, de douter, de ne prendre rien pour acquis.\n
            -Redéfinir le calendrier scolaire pour l’adapter à la réalité environnementale du Cameroun.\n
            -Instaurer une Loi unique de l’orientation de l’éducation et de la formation.\n
            -Redéfinir un cadre d’orientation curriculaire et définir un socle commun de compétences.\n
            -Mettre en œuvre de Nouveaux niveaux d’enseignement : Education et protection de la petite enfance (0 à 3 ans) ; réforme du niveau post-primaire non secondaire ; enseignement post-secondaire non supérieur.\n
            -Restaurer les bourses d’État.\n
            -Décentraliser la gestion de l’éducation et améliorer la collaboration (création des centres des services scolaires).\n
            -Créer un fonds pour la recherche et la collaboration entre les laboratoires universitaires et les structures institutionnelles publiques pour les études et autres prestations intellectuelles.\n
            -Créer 04 universités techniques et professionnelles.\n
            -Financement de l’éducation : taxation des produits manufacturés et agroalimentaires, taxation à l’unité de vente des ressources naturelles.\n

            Renforcement de la sécurité : Lutte contre l’insécurité, réforme des forces de défense et de sécurité\n

                -Viabiliser les frontières à travers le développement économique et social des frontières du Cameroun.\n
                -Créer un institut de recherche sur la sécurité.\n
                -Faire de chaque citoyen un policier.\n
                -Améliorer les conditions de vie et de travail des agents publics de sécurité et de défense.\n
                -Agriculture et sécurité alimentaire :\n
                -1000 milliards d’investissement dans l’agriculture les deux premières années.\n

        Diplomatie et diaspora comme leviers de souveraineté: deux entités incontournables de la réussite du programme\n

            -La nationalité camerounaise sera inaliénable.\n
            -La politique économique induit la politique de l’emploi, accorde une part importante à l’investissement étranger. Une implication qui n’est possible que par un dynamisme offensif de la politique diplomatique.\n
            -Ouverture des ambassades dans tous les pays s’inscrivant dans le développement de la société. Les ambassades seront dotées d’un personnel particulier appelé les agents économiques et lobbyistes qui auront pour mission de servir d’intelligence économique. Leurs missions seront de scruter, prospecter, convaincre les investisseurs étrangers à venir investir au Cameroun dans les secteurs de production identifiés et nouveaux.\n
            -Des consulats pour un meilleur encadrement des Camerounais, seront ouverts. L’idée est de sécuriser tous les Camerounais partout où ils décident d’aller faire fortune à travers les études, les activités économiques et culturelles ou la filiation\n.
            -La diplomatie camerounaise sera conduite par le Chef de l’Etat mais avec un ministère des affaires étrangères qui dispose des marges de manœuvre.\n
            -Une conférence des ambassadeurs se tiendra tous les deux ans pour offrir aux acteurs des institutions diplomatiques du Cameroun à l’étranger et sur le territoire capables de procéder à l’évaluation de la diplomatie camerounaise.\n
            -La gestion de la politique étrangère du Cameroun sous le PURS intègre aussi la diplomatie des villes ou des CTD. La réalisation de la politique de décentralisation du PURS nécessite des CTD qui s’inscrivent dans une diplomatie offensive.\n
            -De nombreuses instances développées pour encadrer, sécuriser, diligenter et opérationnaliser la symbiose entre le gouvernement, les CTD et la diaspora. Un Secrétariat d’Etat en charge de la diaspora sera créé pour mettre en œuvre cette politique.\n
            -Une conférence tripartite entre le gouvernement, les CTD et la diaspora se tiendra tous les deux ans au Cameroun.\n
            -Dans la banque des PMI/PME rénovée et modulée, une unité spéciale sera réservée au Camerounaises et Camerounais de la Diaspora qui souhaitent investir au Cameroun. Pour mieux accompagner ces initiatives, une agence de la diaspora sera créée pour servir d’interface entre les structures locales et la diaspora.\n


        
        `,
        slogan : "Pour un Cameroun Souverain, Eduque et fier de son Identité",
        num_part : 1,
        parti : "PURS",
        age : 46

    },
    {/* 9 */
        id: Date.now(),
        cand_name: "Bougha Hagbe Jacques",
        image : "images/jacque.jpg",
        cand_bio : "",
        user_facebook: "https://www.facebook.com/jacques.bouhgahagbe",
        user_x: "",
        cand_project : "",
        slogan : "",
        num_part : 0,
        parti : "MCNC",
        age : 56

    },
    
    {/* 11 */
        id: Date.now(),
        cand_name: "Osih Joshua Nambangi",
        image : "images/Osih1.PNG",
        cand_bio : `Joshua Osih (né Joshua Nambangi Osih le 9 décembre 1968) est un homme politique camerounais.\n
        Il a été le vice-président du principal parti d’opposition au Cameroun, le Front Social Démocrate (FSD).\n
        Il est le premier Camerounais anglophone à avoir servi comme parlementaire à Douala, la capitale de la Région du Littoral, en 2013.\n
        Il est également le président de Camport PLC au Cameroun.`,
        user_facebook: "https://www.facebook.com/joshuaosihofficial",
        user_x: "https://tiktok.com/",
        cand_project : "",
        slogan : "Power to the people",
        num_part : 1,
        parti : "SDF",
        age : 56

    },
    {/* 12 */
        id: Date.now(),
        cand_name: "Iyodi Hiram Samuel",
        image : "images/hiram1.jpg",
        cand_bio : "Né le 29 août 1987 à Douala, Hiram Iyodi obtient un diplôme en génie des procédés chimiques à l’Université Laval (Québec) ainsi qu’un certificat en management. De retour au Cameroun en 2011, il rejoint Cameroun Audit Conseil comme auditeur dans le secteur pétrolier, avant de superviser, durant cinq ans, des missions d’audit pour plusieurs compagnies d’hydrocarbures.\n",
        user_facebook: "https://facebook.com/",
        user_x: "",
        cand_project: `
        1. Plus de gaspillage de notre argent\n

        -Réduire la taille du gouvernement de 63 à 20 membres.\n
        
        -Récupérer les fonds détournés grâce à une nouvelle autorité anticorruption pleinement habilitée.\n
        
        -Fixer l’année scolaire de janvier à octobre, avec des vacances pendant la saison sèche.\n
        
        2. Un État qui nous représente et nous rassemble\n
        
        -Démilitariser nos régions du Nord-Ouest et du Sud-Ouest, suivi d’un dialogue de réconciliation honnête et inclusif.\n
        
        -Construire un consensus sur la forme de l’État lors de la Conférence Nationale Souveraine de 2026.\n
        
        -Adoption par le peuple des résolutions de la Conférence à travers un référendum en 2027.\n
        
        3. La famille au cœur de la Nation\n
        
        -Fournir aux parents une allocation financière pour chaque naissance.\n
        
        -Couvrir les frais médicaux des femmes enceintes et des enfants âgés de 0 à 10 ans.\n
        
        4. L’école qui offre des opportunités\n
        
        -Mettre en place un système éducatif bilingue unique (anglais-français) pour tous.\n
        
        -Intégrer les applications pratiques de la transformation locale des ressources dans les programmes scolaires.\n
        
        5. Justice égale pour tous\n
        
        -Retirer le Président de la République et le Ministre de la Justice du Conseil Supérieur de la Magistrature, afin de renforcer l’indépendance judiciaire.\n
        
        -Garantir l’accès à un avocat pour chaque citoyen dans le besoin.\n
        
        -Transformer les prisons en unités de production pour favoriser la réinsertion sociale.\n
        
        -Protéger les femmes et tenir les agresseurs responsables : sanctions plus sévères pour les auteurs de violences basées sur le genre et de féminicides.\n
        
        6. La fin des coupures d’électricité\n
        
        -Produire localement de l’électricité en utilisant les ressources naturelles de chaque commune (hydro, solaire, éolien, géothermie, etc.).\n
        
        -Restructurer le réseau national autour des grands centres urbains.\n
        
        -Créer des réseaux régionaux autonomes de distribution.\n
        
        7. Enseignants et médecins honorés\n
        
        -Créer un statut spécial pour ces serviteurs de la Nation.\n
        
        -Améliorer leurs salaires, avantages sociaux, conditions de travail et retraites.\n

        8. Résoudre définitivement les conflits de propriété foncière\n

        -Abolir le Ministère de la Propriété Foncière.\n

        -Rendre la gestion des terres aux communautés locales, avec une compensation financière garantie pour les propriétaires.\n

        -Limiter l’acquisition de terres par des individus ou des entreprises à 2 hectares.\n

        9. Nos matières premières, notre force\n

        -Interdire l’exportation des ressources agricoles et minérales avant leur transformation locale à valeur ajoutée.\n

        -Augmenter les droits de douane sur les produits importés pour soutenir l’industrie locale.\n

        -Asphalter les routes et créer des voies navigables intérieures entre les bassins de production et leurs capitales divisionnaires.\n

        -Créer un centre de croissance agricole dans chaque division, pour positionner le Cameroun comme leader de la transformation alimentaire en Afrique.\n

        10. Mettre fin au néocolonialisme\n

        -Sortir immédiatement du Franc CFA.\n

        -Rejoindre une monnaie panafricaine ou régionale.\n

        -Diriger la création du Fonds Monétaire Africain et libérer le Cameroun du FMI et de la Banque Mondiale.\n

        11. Le HEMLE, notre force\n

        -Entreprendre le rapatriement officiel et digne des restes du Président Ahmadou Ahidjo vers sa terre natale.\n

        -Un acte symbolique, historique et institutionnel pour la réhabilitation des Pères Fondateurs.\n

        12. Le Kontinent, l’Afrique en miniature\n

        -Adopter la double nationalité.\n

        -Soutenir les investissements de la diaspora dans le pays.\n

        -Supprimer les visas d’entrée pour tous les Africains.\n
        
        
          `,
        slogan : "Our Time has Come",
        num_part : 1,
        parti : "FDC",
        age : 37

    },
    {/* 13 */
        id: Date.now(),
        cand_name: "Muna Akere Tabeng",
        image : "images/Akere.PNG",
        cand_bio : "",
        user_facebook: "https://facebook.com/",
        user_tiktok: "",
        cand_project : "",
        slogan : "",
        num_part : 1,
        parti : "UNIVERS",
        age : 77

    },
]


/* console.log(candidates);

const shortext = document.getElementById("test")
const candidateImg = document.getElementById("candidate-img");

const info = candidates.filter(candidate => candidate.cand_name ===  "Iyodi Hiram Samuel");

console.log(info);

const programs = info.find(prog => prog.cand_project);

console.log(programs.cand_project);



candidateImg.src = programs.image */

searchBtn.addEventListener("click", searchUser)

searchInput.addEventListener("keypress", (e)=>{
    if (e.key === "Enter") {
        searchUser();
    }
    
});

function searchUser(){

    const userInput = searchInput.value.trim();

    if(userInput === ""){
        alert("Enter a Camdidate's Name...");
    }

   const searchResult = candidates.find((candidate)=> candidate.cand_name.toLocaleLowerCase().includes(userInput.toLocaleLowerCase()) )

   console.log(searchResult);
   if(searchResult) {
    displayCard(searchResult);
    }else{
        candidateList.classList.add("hidden");
        errorContainer.classList.remove("hidden");
        const errorMessagel = document.createElement("div")
        errorMessagel.className=("no-candi");

         errorMessagel.innerHTML=`N'est pas un Candidats au Election du octobre 12, 2025`

         errorContainer.appendChild(errorMessagel);
    }
}

candidateList.addEventListener("click", function (e) {

    if(e.target && e.target.id ==="show-info"){
        const name = e.target.getAttribute("data-name");

        const infos= candidates.find(candi => candi.cand_name === name);
    
        displayInfo(infos)
    }

})

function displayCard(candidate){

    candidateList.textContent="";
    
    const candidateCard = document.createElement("div")
    candidateCard.className=("candidate-card candidate-info");

    candidateCard.innerHTML=`
    <div class="candidate-card">
    <div class="con-image">
      <img class="img" src="${candidate.image}" alt="candidate"  >
    </div>
    <div class="candidate-info">
        <div class="mini-info">
        <div class="info">
            <h2>Name:</h2>
            <p>${candidate.cand_name}</p>
        </div>
        <div class="info">
            <h5>parti poliique:</h5>
            <p>${candidate.parti}</p>
        </div>
        <div class="">
            <p class="candidate-bio">
                ${candidate.cand_bio}
            </p>
        </div>
        <div class="stats">
        <div class="">
        <button>🧡</button><span id="count"> 100k</span>
        </div>
        <div class="plusBtn">
        <button type="submit" id="show-info" data-name="${candidate.cand_name}">Plus...</button>
        </div>

    </div>
    </div>

    </div>
    `;

    candidateList.appendChild(candidateCard);
}



function displayInfo(candidate){
    console.log(candidate);
    candidateList.innerHTML="";

    const projectDiv = document.createElement("div");

    projectDiv.innerHTML=`Here is ${candidate.cand_name} project:\n
    
    ${candidate.cand_project}
    `;
    candidateList.appendChild(projectDiv);
}
