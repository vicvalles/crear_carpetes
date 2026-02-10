// Sample Data - Entities of the Generalitat de Catalunya Public Sector
const entities = [
    {
        id: 1,
        name: "Institut Català de la Salut (ICS)",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Salut",
        createdDate: "1990",
        description: "Entitat encarregada de la gestió dels centres sanitaris públics i de l'atenció sanitària a Catalunya.",
        statute: {
            functions: "L'Institut Català de la Salut té com a funcions principals la gestió i administració dels centres, serveis i establiments sanitaris de la Generalitat de Catalunya. Presta serveis d'atenció primària i especialitzada, gestiona els hospitals públics i coordina els serveis d'urgències mèdiques.",
            structure: "L'ICS s'organitza en una Direcció General, amb diverses direccions territorials que cobreixen tot el territori català. Compta amb un Consell d'Administració presidit pel conseller de Salut i format per representants de l'Administració i professionals sanitaris.",
            governance: "El govern de l'ICS recau en el Consell d'Administració, que estableix les directrius generals, i en la Direcció General, que n'assumeix la gestió executiva. Les decisions es prenen seguint criteris de transparència i eficiència en la gestió dels recursos públics.",
            resources: "L'ICS es finança principalment a través dels pressupostos de la Generalitat de Catalunya, complementats amb ingressos propis derivats de la prestació de serveis sanitaris i convenis amb altres administracions."
        },
        link: "https://ics.gencat.cat"
    },
    {
        id: 2,
        name: "Servei Català de la Salut (CatSalut)",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Salut",
        createdDate: "1991",
        description: "Organisme responsable de la planificació, el finançament i la compra de serveis sanitaris a Catalunya.",
        statute: {
            functions: "El CatSalut té com a missió garantir l'accés universal als serveis sanitaris públics a Catalunya. Les seves funcions inclouen la planificació sanitària, l'assignació de recursos, la compra de serveis a proveïdors públics i privats, i l'avaluació de la qualitat assistencial.",
            structure: "L'estructura organitzativa del CatSalut comprèn una Direcció General, diverses subdireccions generals per àrees funcionals (planificació, compra de serveis, avaluació) i set regions sanitàries que cobreixen tot el territori català.",
            governance: "El CatSalut està governat per un Consell d'Administració presidit pel conseller de Salut. Les decisions estratègiques es prenen en aquest òrgan col·legiat, mentre que la gestió ordinària correspon a la Direcció General.",
            resources: "El finançament del CatSalut prové dels pressupostos de la Generalitat, que inclouen transferències de l'Estat per a la sanitat. Gestiona un pressupost anual de diversos milers de milions d'euros destinats a la compra de serveis sanitaris."
        },
        link: "https://catsalut.gencat.cat"
    },
    {
        id: 3,
        name: "Agència Catalana de l'Aigua (ACA)",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Territori",
        createdDate: "2000",
        description: "Entitat responsable de la gestió del cicle integral de l'aigua i la planificació hidrològica a Catalunya.",
        statute: {
            functions: "L'ACA té com a funcions la planificació hidrològica, la gestió del domini públic hidràulic, el control de la qualitat de l'aigua, la gestió del sanejament i la depuració d'aigües residuals, així com la protecció contra inundacions.",
            structure: "L'Agència s'estructura en una Direcció General i diverses àrees funcionals: planificació i gestió del domini públic hidràulic, sanejament, qualitat de l'aigua i administració. Compta amb oficines territorials a les principals conques hidrogràfiques.",
            governance: "El govern de l'ACA correspon al Consell d'Administració, presidit pel conseller de Territori, i a la Direcció General. També disposa d'un Consell per a l'Ús Sostenible de l'Aigua com a òrgan consultiu.",
            resources: "L'ACA es finança mitjançant el cànon de l'aigua, les taxes de sanejament, subvencions europees i estatals, i els pressupostos de la Generalitat. Gestiona inversions en infraestructures hidràuliques i de sanejament."
        },
        link: "https://aca.gencat.cat"
    },
    {
        id: 4,
        name: "Ferrocarrils de la Generalitat de Catalunya (FGC)",
        type: "empresa",
        typeLabel: "Empresa Pública",
        sector: "Territori",
        createdDate: "1979",
        description: "Empresa pública que gestiona línies ferroviàries urbanes i interurbanes, així com serveis de muntanya.",
        statute: {
            functions: "FGC té com a objecte social l'explotació de serveis ferroviaris de viatgers, la gestió d'infraestructures ferroviàries, l'explotació de serveis de muntanya (cremalleres, funiculars, telefèrics) i la promoció del transport públic sostenible.",
            structure: "L'empresa s'organitza en divisions operatives: xarxa urbana de Barcelona, línies Llobregat-Anoia i Vallès, serveis de muntanya, i àrees corporatives de suport. Disposa d'una xarxa de més de 150 estacions.",
            governance: "FGC està governada per un Consell d'Administració designat per la Generalitat, que estableix les estratègies corporatives. La gestió executiva correspon a la Direcció General i als directors de les diferents divisions.",
            resources: "El finançament de FGC prové dels ingressos tarifaris, les aportacions de la Generalitat per obligacions de servei públic, subvencions europees per a inversions, i ingressos complementaris derivats de l'explotació comercial dels espais."
        },
        link: "https://fgc.cat"
    },
    {
        id: 5,
        name: "Institut Català de Finances (ICF)",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Economia",
        createdDate: "1985",
        description: "Entitat financera pública que dona suport a empreses i emprenedors catalans.",
        statute: {
            functions: "L'ICF té com a missió facilitar el finançament a empreses catalanes, especialment pimes i emprenedors, mitjançant préstecs, avals i participacions en capital. També gestiona programes de suport a la innovació i la internacionalització.",
            structure: "L'Institut s'estructura en àrees de negoci (finançament empresarial, avals, capital risc) i àrees de suport (anàlisi de riscos, administració, compliment normatiu). Compta amb una xarxa d'oficines territorials.",
            governance: "El govern de l'ICF correspon al Consell d'Administració, presidit pel conseller d'Economia, i a la Direcció General. Disposa d'un Comitè de Riscos i d'un Comitè d'Auditoria per garantir la gestió prudent dels recursos.",
            resources: "L'ICF es finança mitjançant dotacions de capital de la Generalitat, emissions de deute en mercats financers, línies de finançament del Banc Europeu d'Inversions i altres institucions financeres, i els retorns de les seves operacions."
        },
        link: "https://icf.cat"
    },
    {
        id: 6,
        name: "Agència de Residus de Catalunya (ARC)",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Medi Ambient",
        createdDate: "1993",
        description: "Entitat encarregada de la planificació i gestió dels residus a Catalunya.",
        statute: {
            functions: "L'ARC té com a funcions la planificació de la gestió de residus, la promoció de la prevenció i el reciclatge, l'autorització i control d'instal·lacions de tractament de residus, i la gestió del cànon sobre la disposició de residus.",
            structure: "L'Agència s'organitza en àrees de planificació, control i inspecció, promoció de la prevenció i el reciclatge, i administració. Col·labora estretament amb els ens locals i els gestors de residus.",
            governance: "El govern de l'ARC correspon al Consell d'Administració i a la Direcció General. Compta amb un Consell Assessor format per representants d'administracions locals, sector empresarial i entitats ambientals.",
            resources: "L'ARC es finança principalment mitjançant el cànon sobre la disposició de residus, taxes per autoritzacions i controls, subvencions europees per a projectes de prevenció i reciclatge, i aportacions dels pressupostos de la Generalitat."
        },
        link: "https://arc.cat"
    },
    {
        id: 7,
        name: "Barcelona Activa SAU",
        type: "empresa",
        typeLabel: "Empresa Pública",
        sector: "Ocupació",
        createdDate: "1986",
        description: "Agència de desenvolupament local que promou l'ocupació i l'emprenedoria a Barcelona.",
        statute: {
            functions: "Barcelona Activa té com a objectiu promoure l'ocupació, donar suport a emprenedors i empreses, impulsar la formació professional i facilitar la inserció laboral. Gestiona programes d'orientació professional, incubació d'empreses i formació.",
            structure: "L'empresa s'estructura en àrees d'ocupació, emprenedoria, formació i innovació. Disposa de diversos centres a la ciutat de Barcelona, incloent espais de coworking, aules de formació i oficines d'atenció empresarial.",
            governance: "Barcelona Activa està governada per un Consell d'Administració designat per l'Ajuntament de Barcelona. La gestió executiva correspon a la Direcció General i als responsables de les diferents àrees operatives.",
            resources: "El finançament prové de l'Ajuntament de Barcelona, subvencions del Servei d'Ocupació de Catalunya i del Fons Social Europeu, ingressos per serveis de formació i consultoria, i convenis amb entitats públiques i privades."
        },
        link: "https://barcelonactiva.cat"
    },
    {
        id: 8,
        name: "Consorci d'Educació de Barcelona",
        type: "consorci",
        typeLabel: "Consorci",
        sector: "Educació",
        createdDate: "1987",
        description: "Entitat que gestiona centres educatius públics a Barcelona en col·laboració amb la Generalitat i l'Ajuntament.",
        statute: {
            functions: "El Consorci té com a funcions la construcció, manteniment i gestió de centres educatius públics a Barcelona, la planificació de l'oferta educativa en coordinació amb el Departament d'Educació, i la promoció de projectes educatius innovadors.",
            structure: "El Consorci s'organitza en àrees de gestió de centres, infraestructures educatives, serveis educatius i administració. Gestiona desenes de centres d'educació infantil, primària i secundària a la ciutat.",
            governance: "El govern del Consorci correspon al Consell Rector, format paritàriament per representants de la Generalitat i de l'Ajuntament de Barcelona. La gestió executiva correspon a la Gerència.",
            resources: "El Consorci es finança mitjançant aportacions de la Generalitat de Catalunya i de l'Ajuntament de Barcelona segons les claus de finançament establertes en els estatuts, complementades amb subvencions específiques per a projectes educatius."
        },
        link: "https://www.edubcn.cat"
    },
    {
        id: 9,
        name: "Fundació .CAT",
        type: "fundacio",
        typeLabel: "Fundació",
        sector: "Cultura",
        createdDate: "2005",
        description: "Fundació que gestiona el domini d'internet .cat i promou la llengua i cultura catalanes a la xarxa.",
        statute: {
            functions: "La Fundació .CAT té com a missió gestionar el domini d'internet .cat, promoure l'ús del català a internet, donar suport a projectes digitals en català, i fomentar la presència de la cultura catalana a la xarxa global.",
            structure: "La Fundació s'organitza en àrees de gestió del domini, promoció lingüística, comunicació i administració. Col·labora amb entitats culturals, educatives i empresarials per promoure el català digital.",
            governance: "El govern de la Fundació correspon al Patronat, format per representants d'entitats culturals, lingüístiques i tecnològiques catalanes. La gestió executiva correspon a la Direcció General.",
            resources: "La Fundació .CAT es finança principalment mitjançant els ingressos derivats del registre i renovació de dominis .cat, patrocinis i convenis amb entitats públiques i privades, i subvencions per a projectes de promoció del català digital."
        },
        link: "https://fundacio.cat"
    },
    {
        id: 10,
        name: "Port de Barcelona",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Infraestructures",
        createdDate: "1992",
        description: "Autoritat portuària que gestiona el port de Barcelona, un dels principals ports del Mediterrani.",
        statute: {
            functions: "L'Autoritat Portuària de Barcelona té com a funcions la planificació, construcció, conservació i explotació del port, la prestació de serveis portuaris, la promoció del tràfic marítim i la gestió del domini públic portuari.",
            structure: "El Port de Barcelona s'organitza en àrees d'operacions portuàries, infraestructures, desenvolupament comercial, sostenibilitat i administració. Gestiona terminals de contenidors, passatgers, mercaderies i creuers.",
            governance: "El govern del Port correspon al Consell d'Administració, presidit pel president de l'Autoritat Portuària, i format per representants de l'Administració General de l'Estat, la Generalitat, l'Ajuntament i el sector portuari.",
            resources: "El Port de Barcelona es finança mitjançant taxes portuàries, cànons per l'ús del domini públic, ingressos per serveis prestats, i inversions públiques de l'Estat i la Generalitat per a grans infraestructures."
        },
        link: "https://www.portdebarcelona.cat"
    },
    {
        id: 11,
        name: "Agència Catalana de Turisme",
        type: "organisme",
        typeLabel: "Organisme Autònom",
        sector: "Empresa i Turisme",
        createdDate: "2010",
        description: "Entitat encarregada de la promoció turística de Catalunya i el desenvolupament de polítiques turístiques.",
        statute: {
            functions: "L'Agència Catalana de Turisme té com a funcions la promoció de Catalunya com a destinació turística, el desenvolupament de productes turístics, la col·laboració amb el sector privat, i la gestió de la marca turística Catalunya.",
            structure: "L'Agència s'organitza en àrees de màrqueting i promoció, desenvolupament de productes turístics, intel·ligència turística, i administració. Disposa d'oficines de promoció en mercats internacionals estratègics.",
            governance: "El govern de l'Agència correspon al Consell d'Administració, presidit pel conseller d'Empresa i Turisme, i a la Direcció General. Compta amb un Consell Assessor amb representació del sector turístic privat.",
            resources: "L'Agència es finança mitjançant els pressupostos de la Generalitat, convenis de col·laboració amb entitats locals i sector privat, subvencions europees per a promoció turística, i ingressos per serveis prestats."
        },
        link: "https://act.gencat.cat"
    },
    {
        id: 12,
        name: "Institut Ramon Llull",
        type: "consorci",
        typeLabel: "Consorci",
        sector: "Cultura",
        createdDate: "2002",
        description: "Consorci públic per a la promoció de la llengua i la cultura catalanes a l'exterior.",
        statute: {
            functions: "L'Institut Ramon Llull té com a missió la projecció exterior de la llengua i la cultura catalanes mitjançant la promoció de la literatura, les arts, el pensament i la llengua catalana en l'àmbit internacional.",
            structure: "L'Institut s'organitza en àrees de literatura i pensament, arts visuals i escèniques, llengua catalana, i comunicació. Disposa d'una xarxa de col·laboradors i institucions culturals internacionals.",
            governance: "El govern de l'Institut correspon al Consell de Direcció, format per representants de la Generalitat de Catalunya i de l'Ajuntament de Barcelona. La gestió executiva correspon a la Direcció.",
            resources: "L'Institut Ramon Llull es finança mitjançant aportacions de la Generalitat de Catalunya i de l'Ajuntament de Barcelona, subvencions del Ministeri de Cultura, i convenis amb institucions culturals internacionals."
        },
        link: "https://www.llull.cat"
    }
];

// State Management
let currentFilter = 'all';
let currentSearch = '';
let filteredEntities = [...entities];

// DOM Elements
const entityGrid = document.getElementById('entityGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const statuteModal = document.getElementById('statuteModal');
const closeModalBtn = document.getElementById('closeModal');
const totalEntitiesEl = document.getElementById('totalEntities');
const entityTypesEl = document.getElementById('entityTypes');
const resultsCountEl = document.getElementById('resultsCount');

// Initialize App
function init() {
    updateStats();
    renderEntities();
    attachEventListeners();
}

// Update Statistics
function updateStats() {
    totalEntitiesEl.textContent = entities.length;
    const uniqueTypes = new Set(entities.map(e => e.type));
    entityTypesEl.textContent = uniqueTypes.size;
}

// Render Entities
function renderEntities() {
    // Filter entities
    filteredEntities = entities.filter(entity => {
        const matchesFilter = currentFilter === 'all' || entity.type === currentFilter;
        const matchesSearch = currentSearch === '' ||
            entity.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            entity.typeLabel.toLowerCase().includes(currentSearch.toLowerCase()) ||
            entity.sector.toLowerCase().includes(currentSearch.toLowerCase()) ||
            entity.description.toLowerCase().includes(currentSearch.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    // Update results count
    resultsCountEl.textContent = `Mostrant ${filteredEntities.length} de ${entities.length} entitats`;

    // Clear grid
    entityGrid.innerHTML = '';

    // Show/hide empty state
    if (filteredEntities.length === 0) {
        emptyState.style.display = 'block';
        entityGrid.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        entityGrid.style.display = 'grid';

        // Render entity cards
        filteredEntities.forEach(entity => {
            const card = createEntityCard(entity);
            entityGrid.appendChild(card);
        });
    }
}

// Create Entity Card
function createEntityCard(entity) {
    const card = document.createElement('div');
    card.className = 'entity-card';
    card.innerHTML = `
    <div class="entity-header">
      <h3 class="entity-title">${entity.name}</h3>
      <span class="entity-type">${entity.typeLabel}</span>
    </div>
    
    <div class="entity-info">
      <div class="entity-info-item">
        <span class="entity-info-icon">🏛️</span>
        <span>${entity.sector}</span>
      </div>
      <div class="entity-info-item">
        <span class="entity-info-icon">📅</span>
        <span>Creat el ${entity.createdDate}</span>
      </div>
    </div>
    
    <p class="entity-description">${entity.description}</p>
    
    <div class="entity-footer">
      <button class="view-statute-btn" data-entity-id="${entity.id}">
        Veure Estatuts
        <span>→</span>
      </button>
    </div>
  `;

    // Add click event to view statute button
    const viewBtn = card.querySelector('.view-statute-btn');
    viewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openStatuteModal(entity);
    });

    // Add click event to card
    card.addEventListener('click', () => {
        openStatuteModal(entity);
    });

    return card;
}

// Open Statute Modal
function openStatuteModal(entity) {
    // Set modal header info
    document.getElementById('modalEntityName').textContent = entity.name;
    document.getElementById('modalEntityType').textContent = entity.typeLabel;
    document.getElementById('modalEntitySector').textContent = entity.sector;
    document.getElementById('modalEntityDate').textContent = `Creat el ${entity.createdDate}`;

    // Set modal body content
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
    <div class="statute-section">
      <h3>
        <span class="statute-section-icon">⚙️</span>
        Funcions i Competències
      </h3>
      <div class="statute-content">
        <p>${entity.statute.functions}</p>
      </div>
    </div>
    
    <div class="statute-section">
      <h3>
        <span class="statute-section-icon">🏗️</span>
        Estructura Organitzativa
      </h3>
      <div class="statute-content">
        <p>${entity.statute.structure}</p>
      </div>
    </div>
    
    <div class="statute-section">
      <h3>
        <span class="statute-section-icon">👥</span>
        Govern i Gestió
      </h3>
      <div class="statute-content">
        <p>${entity.statute.governance}</p>
      </div>
    </div>
    
    <div class="statute-section">
      <h3>
        <span class="statute-section-icon">💰</span>
        Recursos Econòmics
      </h3>
      <div class="statute-content">
        <p>${entity.statute.resources}</p>
      </div>
    </div>
    
    ${entity.link ? `
    <div class="statute-section">
      <h3>
        <span class="statute-section-icon">🔗</span>
        Enllaços
      </h3>
      <div class="statute-content">
        <p><a href="${entity.link}" target="_blank" rel="noopener noreferrer">${entity.link}</a></p>
      </div>
    </div>
    ` : ''}
  `;

    // Show modal
    statuteModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Statute Modal
function closeStatuteModal() {
    statuteModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Attach Event Listeners
function attachEventListeners() {
    // Search input
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderEntities();
    });

    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update filter
            currentFilter = btn.dataset.filter;
            renderEntities();
        });
    });

    // Close modal button
    closeModalBtn.addEventListener('click', closeStatuteModal);

    // Close modal on backdrop click
    statuteModal.addEventListener('click', (e) => {
        if (e.target === statuteModal) {
            closeStatuteModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && statuteModal.classList.contains('active')) {
            closeStatuteModal();
        }
    });
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
