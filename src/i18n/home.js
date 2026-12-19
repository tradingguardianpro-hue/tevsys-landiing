import settings from '../config/settings.js';

/** Copy home — oleada 1 i18n. ES = fuente; EN = traducción propia (no Translate). */
export const homeCopy = {
	es: {
		seoTitle: settings.title,
		seoDescription: settings.description,
		hero: {
			line1: 'Tú pones los límites.',
			line2Before: '',
			line2After: ' los blinda.',
			/* 11 dic noche — chevron limpio + laterales; marco audience restaurado (feedback). Sin disclaimer. */
			claimHook: '',
			claimHookAria: '',
			/* 17 dic 2026 — brokers → equipos (honestidad: no claim institucional/broker hoy). */
			audienceFrame: 'Traders · academias · equipos',
			audienceFrameAria: 'Para quién es tevsys',
			/* Cierre en X: 0 izq · 1 arriba-der (joya) · 2 abajo-izq · 3 abajo-der. */
			pillars: [
				'Gobernamos tu cuenta bajo tus reglas',
				'Automatizamos la disciplina en tiempo real',
				'Todo lo que pasa, contrastable con MT5',
				'Protección activa en toda la cuenta',
			],
			pillarJewelIndex: 1,
			pillarsAria: 'Capas del producto tevsys',
			/* 17 dic 2026 — acto 3 tras X + chevron hundido (postura coaching). H1 intacto. */
			/* Ritmo B: lead gris → golpe «Ganas tramos…». Tipografía: IBM Plex Sans (prueba). */
			postureLineLead: 'Ellos mueven billones; tú no “ganas la guerra”.',
			postureLinePunch: 'Ganas tramos con reglas.',
			postureLine:
				'Ellos mueven billones; tú no “ganas la guerra”. Ganas tramos con reglas.',
			postureLineAria: 'Postura tevsys — tramos con reglas',
			disclaimer: '',
			ctaDemo: 'Descargar demo →',
			ctaNasdaq: 'Nasdaq 100 — sesión real (~3:47)',
			/* Pastilla Formáis bien? retirada del hero (11 dic — pegote). Puerta academia = otra zona. */
			ctaAcademia: '',
			platform: '· Disponible en MT5 ·',
			hrefDemo: '/company/contact?flow=demo',
			hrefNasdaq: '/como-funciona?play=1#evidencia-nasdaq-100',
			hrefAcademia: '/company/empresas',
		},
		/* Academias — chips = puertas (15 dic 2026 · opción A). No fingir pestañas. */
		audienceProfilesAria: 'Perfiles que usan tevsys',
		audienceAnchor: 'No es un solo perfil.',
		audienceProfiles: [
			{ label: 'Trader individual', href: '/para-quien', arrow: true },
			{ label: 'Academias', href: '/company/empresas' },
			{ label: 'Swing / overnight', href: '/como-funciona#overnight-laborable', arrow: true },
			{ label: 'Fondeo', href: '/para-quien', arrow: true },
			{ label: 'Empresas', href: '', arrow: true },
		],
		academyBlockAria: 'tevsys para academias',
		academyBlockTitle: 'Academias. El alumno lo demuestra, vosotros también.',
		academyBlockHookAfter:
			'Seguimiento individualizado de los alumnos, con todo el recorrido consultable.',
		academyBlockHookLead: 'Seguimiento individualizado de los alumnos,',
		academyBlockHookRest: 'con todo el recorrido consultable.',
		academyBlockLine2:
			'No juzgamos tu estrategia: te mostramos qué ocurre en la cuenta bajo las reglas de tu academia.',
		academyBlockLine2Lead: 'No juzgamos tu estrategia:',
		academyBlockLine2Rest: 'te mostramos qué ocurre en la cuenta bajo las reglas de tu academia.',
		academyBlockClose: 'Con todo el proceso demostrable. Curva de aprendizaje real.',
		academyBlockCloseLead: 'Con todo el proceso demostrable.',
		academyBlockCloseRest: 'Curva de aprendizaje real.',
		academyBlockLink: 'Empresas →',
		academyBlockHref: '/company/empresas',
		/* Postura home (14 nov 2026): gancho anti-dopamina + filtro — debajo del hero. */
		stanceAria: 'Posicionamiento tevsys',
		stanceHook: 'No vendemos el sueño de enriquecerse en un clic.',
		stanceTrustAccent: 'Construimos la confianza',
		stanceTrustRest: ' que el trading retail no tiene.',
		stanceFilter: 'Si buscas señales y euforia, esto no es para ti.',
		/* Lead A (18 oct): 3 frases + puertas ámbar intradía/swing. */
		/* Lead 15 dic: gobernanza (un software), no solo «utilidad». */
		definitionLeadBefore:
			'tevsys es un software de gobernanza para la cuenta del trader en MetaTrader 5. Tú decides las reglas — límites de pérdida y ganancia (día y semana) y tus días OFF. Se aplican sobre toda la cuenta desde un solo gráfico, en ',
		definitionLeadIntraday: 'intradía',
		definitionLeadIntradayHref: '/como-funciona#rama-protegido',
		definitionLeadMid: ' y ',
		definitionLeadSwing: 'swing',
		definitionLeadSwingHref: '/como-funciona#overnight-laborable',
		/* Tras swing: joya visual = trazabilidad (no link; no ámbar). */
		definitionLeadAfterBefore: '. ',
		definitionLeadJewel: 'Deja trazabilidad desde la instalación',
		definitionLeadAfterJewel: ' — y de lo que pasa en tu operativa.',
		definitionLeadAfter:
			'. Deja trazabilidad desde la instalación — y de lo que pasa en tu operativa.',
		/* Texto plano (SEO / espejos). */
		definitionLead:
			'tevsys es un software de gobernanza para la cuenta del trader en MetaTrader 5. Tú decides las reglas — límites de pérdida y ganancia (día y semana) y tus días OFF. Se aplican sobre toda la cuenta desde un solo gráfico, en intradía y swing. Deja trazabilidad desde la instalación — y de lo que pasa en tu operativa.',
		/* Tres golpes (5 sep). Beat 2: joya HyperClose (peso/claro, no naranja clicable). */
		definitionBeat1: 'Cierra al alcanzar los límites que has configurado, con precisión documentada.',
		definitionBeat2Before: 'Si intentas operar ya bloqueado, ',
		definitionBeat2Jewel: 'HyperClose',
		definitionBeat2After: ' cierra en milisegundos y deja constancia del intento.',
		definitionBeat3Before:
			'Acta de lo pactado y de lo ocurrido — cuándo cerró y bajo qué reglas — ',
		definitionBeat3Jewel: 'contrastable con el informe oficial de MT5',
		definitionBeat3After: '.',
		definitionBeat3:
			'Acta de lo pactado y de lo ocurrido — cuándo cerró y bajo qué reglas — contrastable con el informe oficial de MT5.',
		definitionBeats: [
			'Cierra al alcanzar los límites que has configurado, con precisión documentada.',
			'Si intentas operar ya bloqueado, HyperClose cierra en milisegundos y deja constancia del intento.',
			'Acta de lo pactado y de lo ocurrido — cuándo cerró y bajo qué reglas — contrastable con el informe oficial de MT5.',
		],
		definitionBeatsAria: 'Lo que hace tevsys',
		/* 18 oct 2026 — puente ID → /como-funciona#tu-id-tevsys */
		definitionIdBridgeLabel: '¿Cómo sabemos qué pasó en tu operativa? — tu ID tevsys',
		definitionIdBridgeHref: '/como-funciona#tu-id-tevsys',
		definitionIdBridgeAria: 'Tu ID tevsys — identidad de cada caso',
		/* 18 dic noche: esquema centrado. */
		definitionAttributionBefore: 'Atribución clara en tus cierres',
		definitionAttributionAccent1: '¿Cuánto fue decisión de TEVSYS?',
		definitionAttributionMid: ' ',
		definitionAttributionAccent2: '¿Cuánta ejecución en MT5?',
		definitionAttributionAfter: 'Todo en acta, cada día',
		definitionAttribution:
			'Atribución clara en tus cierres. ¿Cuánto fue decisión de TEVSYS? ¿Cuánta ejecución en MT5? = Todo en acta, cada día.',
		definitionClosingBefore: 'No opera por ti: cumple lo que tú decides — y ',
		definitionClosingAccent: 'lo demuestra, operativa a operativa',
		definitionClosingAfter: '.',
		definitionClosing:
			'No opera por ti: cumple lo que tú decides — y lo demuestra, operativa a operativa.',
		definitionAria: 'Qué es tevsys',
		/* 14 dic 2026 — puente polivalencia (etiquetas + academias) → /para-quien. */
		audienceBridgeBefore: 'Misma herramienta, distintos usos. ',
		audienceBridgeLink: 'Para quién →',
		audienceBridgeHref: '/para-quien',
		audienceBridgeAria: 'Para quién es tevsys',
		bridgeLayers: 'Precisión · HyperClose · SML · Evidencia',
		bridgeLayersAria: 'Capas del producto: Precisión, HyperClose, SML, Evidencia',
		sectionTitle: '¿Has perdido dinero por no parar a tiempo — y por deslizamiento al límite?',
		/* 5 sep: fuera la enumeración cerrar/bloquear/acta — ya está dicha arriba en la definición.
		   Aquí toca el contraste emocional, no repetir capacidades. */
		sectionHookBefore:
			'La disciplina que solo existe en tu cabeza no se ejecuta a las 15:31. ',
		sectionHookAccent: 'Cerramos, bloqueamos y dejamos constancia.',
		/* Checklist bullets retirados 5 sep (eco del párrafo definicional). Ver V12 homeTransicionDuplicada. */
		ellos: 'Ellos deslizan. En tevsys cerramos.',
		saberMas: 'Saber más',
		cardPrecision: {
			titleAfter: ' error medio',
			alt: '0,06% error medio',
			hook: '¿Has sentido que tu Stop Loss te cerró en otro planeta? — tevsys te lo cuenta todo.',
			ops: (n) => `${n} operativas documentadas`,
			opsRest: ' · error medio ≈ 0,06 % en condiciones normales.',
			measureAccent: 'Medición en tiempo real',
			measureRest: ': el resultado real de la cuenta — costes incluidos.',
			extremes: 'También hay casos extremos documentados — fuera de esa media.',
			href: '/features/precision',
		},
		cardHyperclose: {
			alt: 'HyperClose',
			hookBefore: 'La diferencia entre querer parar y ',
			hookAccent: 'no poder seguir',
			p1: 'Si operas bloqueado, HyperClose cierra en milisegundos.',
			p2: 'Cada intento queda registrado. También en días OFF.',
			href: '/features/hyperclose',
		},
		cardSml: {
			alt: 'SML Smart Money Lock',
			titleAfter: ' — Smart Money Lock',
			hook: 'No es obligatorio. Es una recompensa.',
			p1Before: 'Lo activas cuando quieras: amplías margen entre 5 % y 25 % (',
			p1Accent: 'mín. 75 % protegido',
			p1After: ').',
			p2: 'Conserva lo ganado y convive con tus límites y días OFF.',
			href: '/features/sml',
		},
		cardEvidence: {
			alt: 'Evidencia verificable',
			titleAfter: ' verificable',
			hook: 'No confíes: Comprueba.',
			caseLine: 'Caso real:',
			caseBody: ' 100.000 € · GER40 · 10 lotes · apertura Londres.',
			statBefore: 'Desviación al cierre: ',
			statValue: '2,28 € (0,0023 %)',
			proof: 'Vídeo del cierre, informe MT5 e historial de transacciones.',
			close: 'Todo verificable y descargable.',
			whisper: 'Para ti o para quien te audite.',
			href: '/features/evidencia',
		},
		inviteTitle: '¿Quieres ver cómo reacciona en escenarios reales?',
		inviteLead: 'Sesión Nasdaq real (~3:35) · escenarios en Cómo funciona · guías Desde cero y puesta en marcha.',
		inviteLinksAria: 'Atajos a escenarios',
		inviteLinkOp: 'Operación abierta que cruza días — sigues protegido →',
		inviteLinkZero: 'Empezar de cero →',
		inviteCta: 'Ver cómo funciona →',
		bridgeAudit: 'Evidencia · Trazabilidad · Verificación',
		bridgeAuditAria: 'De evidencia a verificación: trazabilidad y auditoría',
		auditKicker: 'Revisión asistida · próximamente',
		auditTitle: '¿Quieres auditar tu operativa?',
		auditLead:
			'No auditamos tu estrategia: verificamos ejecución, precisión de cierre, cumplimiento de límites y la evidencia que deja tevsys frente a MT5 — el mismo rigor con el que medimos cada capa del producto.',
		auditBridge:
			'Hoy ya puedes contrastar MT5 y los registros de tevsys por tu cuenta. Estamos preparando una revisión asistida con dictamen estructurado — para cuando el producto y el flujo estén listos al nivel que exigimos.',
		auditPointsAria: 'Qué revisamos en la auditoría',
		auditLi1: 'Acta de lo pactado y de lo ocurrido: límites, protecciones, cierres y momentos clave.',
		auditLi2: 'El mismo periodo contrastado: registros tevsys + informe oficial MT5.',
		auditNote: 'Pensado para traders, academias y equipos que exigen trazabilidad real — no relato.',
		auditCta: 'Próximamente — qué estamos preparando',
		bridgePlans: 'Essential · Advanced · Pro',
		bridgePlansAria: 'Planes tevsys: Essential, Advanced y Pro',
		plansTitle: 'Elige tu cuenta',
		plansSubtitle: 'No vendemos señales. Vendemos reglas que se ejecutan y se pueden contrastar en MT5.',
		essentialStatus: 'Demo activa',
		essentialBulletsAria: 'Resumen Essential',
		essentialLi1Before: '',
		essentialLi1Html:
			'<strong>Disciplina automatizada</strong> y <strong>gestión de riesgo</strong> con los límites que tú configuras.',
		essentialLi2: 'Cierre de alta precisión · bloqueo hasta rotación.',
		essentialLi3Html:
			'<strong>HyperClose</strong> · ya protegido: un intento de operar → cierre inmediato.',
		essentialLi4: 'Días OFF y rotación diaria (un día activo).',
		essentialLi5: 'Noticias y horarios · cuando estén listas.',
		essentialFooterBefore: 'Demo disponible · detalle y condiciones en ',
		essentialFooterLink: 'Precios',
		essentialBuy: 'Comprar Essential',
		essentialDemo: 'Probar demo',
		essentialDemoOnly: 'Probar demo Essential',
		waitlist: 'Lista de espera',
		advancedStatus: 'Demo disponible',
		advancedBody:
			'Todo lo de Essential, además: protección configurable toda la semana, SML y días OFF. Te enviamos la demo Advanced al pedirla.',
		advancedCta: 'Probar demo Advanced',
		proBody:
			'En Pro ofrecemos todo lo de Advanced, además: drawdown y estructura completa para capitales más altos. En desarrollo — lista de espera.',
		proCta: 'Elegir Pro',
		bridgeFounder: 'Trader · fundador',
		bridgeFounderAria: 'De los planes al mensaje del fundador',
		founderClaimBefore: '',
		founderClaimAfter: ' no es el sueño de un inversor. Es la respuesta de un trader.',
		founderQuote:
			'"Nadie me enseñó a gestionar el riesgo ni la disciplina. Tuve que inventar algo que me obligara a cumplir mis límites — con fiabilidad, con precisión, y sabiendo qué pasaba en mi cuenta.<br /><span class="founder-tevsys">tevsys</span> es eso: lo que me faltaba entonces, ahora para todos."',
		founderSign: '— Gabi, fundador de tevsys',
		hrefPreciosEssential: '/precios#essential',
		hrefContactDemo: '/company/contact?flow=demo',
		hrefContactAdvanced: '/company/contact?plan=advanced',
		hrefContactPro: '/company/contact?plan=pro',
		hrefAudit: '/auditoria-ia',
		hrefInviteOp: '/go/como-funciona-operacion',
		hrefInviteZero: '/go/como-funciona-pasiva',
		hrefInviteCta: '/go/como-funciona-home',
	},
	en: {
		seoTitle: 'tevsys — Limits that are enforced, with precision and traceability · MT5',
		seoDescription: `MetaTrader 5 utility that enforces the rules the trader configures: loss and profit limits (day and week), OFF days and the lock that blocks new trades once a limit is reached — intraday and on swing. Documented precision, HyperClose and end-to-end traceability you can check against MT5. It does not trade for you. ${settings.documentedOperatives} documented trades.`,
		hero: {
			line1: 'You set the limits.',
			line2Before: '',
			line2After: ' locks them in.',
			/* 11 Dec night — clean chevron + side layers; audience frame restored. No disclaimer. */
			claimHook: '',
			claimHookAria: '',
			/* 17 Dec 2026 — brokers → teams (honesty: not institutional/broker claim today). */
			audienceFrame: 'Traders · academies · teams',
			audienceFrameAria: 'Who tevsys is for',
			pillars: [
				'We govern your account under your rules',
				'We automate discipline in real time',
				'Everything that happens, checkable against MT5',
				'Account-wide active protection',
			],
			pillarJewelIndex: 1,
			pillarsAria: 'tevsys product layers',
			/* 17 Dec 2026 — act 3 after X + sunk chevron (coaching stance). H1 unchanged. */
			/* Rhythm B: grey lead → punch. Type: IBM Plex Sans (trial). */
			postureLineLead: 'They move billions; you don’t “win the war.”',
			postureLinePunch: 'You win stretches with rules.',
			postureLine:
				'They move billions; you don’t “win the war.” You win stretches with rules.',
			postureLineAria: 'tevsys stance — stretches with rules',
			disclaimer: '',
			ctaDemo: 'Download demo →',
			ctaNasdaq: 'Nasdaq 100 — live session (~3:47)',
			ctaAcademia: '',
			platform: '· Available on MT5 ·',
			hrefDemo: '/company/contact?flow=demo',
			hrefNasdaq: '/en/como-funciona?play=1#evidencia-nasdaq-100',
			hrefAcademia: '/company/empresas',
		},
		/* Academies — chips = doors (15 Dec 2026 · option A). Not fake tabs. */
		audienceProfilesAria: 'Who uses tevsys',
		audienceAnchor: 'Not one profile.',
		audienceProfiles: [
			{ label: 'Individual trader', href: '/para-quien', arrow: true },
			{ label: 'Academies', href: '/company/empresas' },
			{ label: 'Swing / overnight', href: '/como-funciona#overnight-laborable', arrow: true },
			{ label: 'Funding', href: '/para-quien', arrow: true },
			{ label: 'Companies', href: '', arrow: true },
		],
		academyBlockAria: 'tevsys for academies',
		academyBlockTitle: 'Academies',
		academyBlockQuestion: 'Do you train well?',
		academyBlockHookAfter:
			'Let the student prove it — agreed limits and evidence, not a story.',
		academyBlockLine2:
			'We don’t judge the strategy: we see what they do under your rules.',
		academyBlockLink: 'Companies →',
		academyBlockHref: '/company/empresas',
		/* Home stance (14 Nov 2026): anti-dopamine hook + filter — under hero. */
		stanceAria: 'tevsys positioning',
		stanceHook: 'We don’t sell the dream of getting rich in one click.',
		stanceTrustAccent: 'We build the trust',
		stanceTrustRest: ' retail trading doesn’t have.',
		stanceFilter: 'If you’re looking for signals and euphoria, this is not for you.',
		definitionLeadBefore:
			'tevsys is governance software for the trader’s account on MetaTrader 5. You set the rules — loss and profit limits (day and week) and your OFF days. They apply across the whole account from a single chart, in ',
		definitionLeadIntraday: 'intraday',
		definitionLeadIntradayHref: '/como-funciona#rama-protegido',
		definitionLeadMid: ' and ',
		definitionLeadSwing: 'swing',
		definitionLeadSwingHref: '/como-funciona#overnight-laborable',
		definitionLeadAfterBefore: '. ',
		definitionLeadJewel: 'It leaves traceability from install',
		definitionLeadAfterJewel: ' — and of what happens in your trading.',
		definitionLeadAfter:
			'. It leaves traceability from install — and of what happens in your trading.',
		definitionLead:
			'tevsys is governance software for the trader’s account on MetaTrader 5. You set the rules — loss and profit limits (day and week) and your OFF days. They apply across the whole account from a single chart, in intraday and swing. It leaves traceability from install — and of what happens in your trading.',
		definitionBeat1: 'It closes when you hit the limits you configured, with documented precision.',
		definitionBeat2Before: 'If you try to trade while already locked, ',
		definitionBeat2Jewel: 'HyperClose',
		definitionBeat2After: ' closes in milliseconds and leaves a record of the attempt.',
		definitionBeat3Before:
			'A record of what you agreed and what occurred — when it closed and under which rules — ',
		definitionBeat3Jewel: 'cross-checkable against the official MT5 report',
		definitionBeat3After: '.',
		definitionBeat3:
			'A record of what you agreed and what occurred — when it closed and under which rules — cross-checkable against the official MT5 report.',
		definitionBeats: [
			'It closes when you hit the limits you configured, with documented precision.',
			'If you try to trade while already locked, HyperClose closes in milliseconds and leaves a record of the attempt.',
			'A record of what you agreed and what occurred — when it closed and under which rules — cross-checkable against the official MT5 report.',
		],
		definitionBeatsAria: 'What tevsys does',
		/* 18 Oct 2026 — ID bridge → /en/como-funciona#tu-id-tevsys */
		definitionIdBridgeLabel: 'How do we know what happened in your trading? — your tevsys ID',
		definitionIdBridgeHref: '/como-funciona#tu-id-tevsys',
		definitionIdBridgeAria: 'Your tevsys ID — identity of each case',
		definitionAttributionBefore: 'Clear attribution on your closes',
		definitionAttributionAccent1: 'How much was TEVSYS’s decision?',
		definitionAttributionMid: ' ',
		definitionAttributionAccent2: 'How much was MT5 execution?',
		definitionAttributionAfter: 'All on the record, every day',
		definitionAttribution:
			'Clear attribution on your closes. How much was TEVSYS’s decision? How much was MT5 execution? = All on the record, every day.',
		definitionClosingBefore: 'It does not trade for you: it enforces what you decide — and ',
		definitionClosingAccent: 'proves it, trade by trade',
		definitionClosingAfter: '.',
		definitionClosing:
			'It does not trade for you: it enforces what you decide — and proves it, trade by trade.',
		definitionAria: 'What tevsys is',
		/* 14 Dec 2026 — polivalence bridge (chips + academies) → /en/para-quien. */
		audienceBridgeBefore: 'Same tool, different uses. ',
		audienceBridgeLink: "Who it's for →",
		audienceBridgeHref: '/para-quien',
		audienceBridgeAria: "Who tevsys is for",
		bridgeLayers: 'Precision · HyperClose · SML · Evidence',
		bridgeLayersAria: 'Product layers: Precision, HyperClose, SML, Evidence',
		sectionTitle: 'Have you lost money by not stopping in time — and by slippage at the limit?',
		/* Ancla horaria localizada, no traducida: ES 15:31 (apertura US vista desde Europa),
		   EN 9:31 a.m. (un minuto despuÃ©s de la campana). Regla para futuros idiomas: la hora
		   se adapta al mercado del lector; el mecanismo es el mismo â€” un minuto despuÃ©s del
		   momento crÃ­tico. */
		sectionHookBefore:
			'Discipline that only lives in your head does not execute at 9:31 a.m. ',
		sectionHookAccent: 'We close, we block — and we leave the record.',
		/* Checklist bullets retired 5 Sep (echoed definition block). */
		ellos: 'Others slip. In tevsys, we close.',
		saberMas: 'Learn more',
		cardPrecision: {
			titleAfter: ' mean error',
			alt: '0.06% mean error',
			hook: 'Has your Stop Loss ever closed you on another planet? — tevsys shows you everything.',
			ops: (n) => `${n} documented trades`,
			opsRest: ' · mean error ≈ 0.06 % in normal conditions.',
			measureAccent: 'Real-time measurement',
			measureRest: ': the account’s real result — costs included.',
			extremes: 'Extreme cases are documented too — outside that average.',
			href: '/features/precision',
		},
		cardHyperclose: {
			alt: 'HyperClose',
			hookBefore: 'The difference between wanting to stop and ',
			hookAccent: 'not being able to continue',
			p1: 'If you trade while blocked, HyperClose closes in milliseconds.',
			p2: 'Every attempt is logged. Including OFF days.',
			href: '/features/hyperclose',
		},
		cardSml: {
			alt: 'SML Smart Money Lock',
			titleAfter: ' — Smart Money Lock',
			hook: 'Not mandatory. A reward.',
			p1Before: 'Turn it on when you want: widen margin between 5 % and 25 % (',
			p1Accent: 'min. 75 % protected',
			p1After: ').',
			p2: 'Keep what you earned and stay within your limits and OFF days.',
			href: '/features/sml',
		},
		cardEvidence: {
			alt: 'Verifiable evidence',
			titleAfter: ' you can verify',
			hook: 'Don’t trust — verify.',
			caseLine: 'Real case:',
			caseBody: ' €100,000 · GER40 · 10 lots · London open.',
			statBefore: 'Close deviation: ',
			statValue: '€2.28 (0.0023 %)',
			proof: 'Close video, MT5 report and transaction history.',
			close: 'All verifiable and downloadable.',
			whisper: 'For you — or whoever audits you.',
			href: '/features/evidencia',
		},
		inviteTitle: 'Want to see how it reacts in real scenarios?',
		inviteLead: 'Real Nasdaq session (~3:35) · scenarios on How it works · From-zero and setup guides.',
		inviteLinksAria: 'Scenario shortcuts',
		inviteLinkOp: 'Open trade across days — you stay protected →',
		inviteLinkZero: 'Start from zero →',
		inviteCta: 'See how it works →',
		bridgeAudit: 'Evidence · Traceability · Verification',
		bridgeAuditAria: 'From evidence to verification: traceability and audit',
		auditKicker: 'Assisted review · coming soon',
		auditTitle: 'Want to audit your trading?',
		auditLead:
			'We do not audit your strategy: we verify execution, close precision, limit compliance and the evidence tevsys leaves against MT5 — the same rigor we use to measure every layer of the product.',
		auditBridge:
			'Today you can already cross-check MT5 and tevsys records yourself. We are preparing an assisted review with a structured finding — when the product and the flow are ready at the standard we require.',
		auditPointsAria: 'What we review in the audit',
		auditLi1: 'A record of what was agreed and what happened: limits, protections, closes and key moments.',
		auditLi2: 'The same period, side by side: tevsys records + official MT5 report.',
		auditNote: 'Built for traders, academies and teams that demand real traceability — not a story.',
		auditCta: 'Coming soon — what we are building',
		bridgePlans: 'Essential · Advanced · Pro',
		bridgePlansAria: 'tevsys plans: Essential, Advanced and Pro',
		plansTitle: 'Choose your account',
		plansSubtitle: 'We do not sell signals. We sell rules that execute and can be verified in MT5.',
		essentialStatus: 'Demo live',
		essentialBulletsAria: 'Essential summary',
		essentialLi1Html:
			'<strong>Automated discipline</strong> and <strong>risk control</strong> with the limits you set.',
		essentialLi2: 'High-precision close · lock until rotation.',
		essentialLi3Html:
			'<strong>HyperClose</strong> · already protected: one attempt to trade → immediate close.',
		essentialLi4: 'OFF days and daily rotation (one active day).',
		essentialLi5: 'News and sessions · when ready.',
		essentialFooterBefore: 'Demo available · details on ',
		essentialFooterLink: 'Pricing',
		essentialBuy: 'Buy Essential',
		essentialDemo: 'Try demo',
		essentialDemoOnly: 'Try Essential demo',
		waitlist: 'Waitlist',
		advancedStatus: 'Demo available',
		advancedBody:
			'Everything in Essential, plus: week-long configurable protection, SML and OFF days. We send the Advanced demo when you ask.',
		advancedCta: 'Try Advanced demo',
		proBody:
			'Pro includes everything in Advanced, plus: drawdown and full structure for larger capital. In development — waitlist.',
		proCta: 'Choose Pro',
		bridgeFounder: 'Trader · founder',
		bridgeFounderAria: 'From plans to the founder’s message',
		founderClaimAfter: ' is not an investor’s dream. It is a trader’s answer.',
		founderQuote:
			'"Nobody taught me risk or discipline. I had to build something that forced me to honour my limits — reliably, precisely, and knowing what was happening in my account.<br /><span class="founder-tevsys">tevsys</span> is that: what I lacked then, now for everyone."',
		founderSign: '— Gabi, founder of tevsys',
		hrefPreciosEssential: '/precios#essential',
		hrefContactDemo: '/company/contact?flow=demo',
		hrefContactAdvanced: '/company/contact?plan=advanced',
		hrefContactPro: '/company/contact?plan=pro',
		hrefAudit: '/company/contact?flow=auditoria-ia',
		hrefInviteOp: '/go/como-funciona-operacion',
		hrefInviteZero: '/go/como-funciona-pasiva',
		hrefInviteCta: '/go/como-funciona-home',
	},
};

/**
 * @param {string} locale
 */
export function getHomeCopy(locale) {
	return homeCopy[locale] || homeCopy.es;
}
