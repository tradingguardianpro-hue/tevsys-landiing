/**
 * Contador público canónico (30 dic 2026): **113** = fichas con texto íntegro en
 * PRECISION_* §3 (4.1–4.9 + 4.40–4.143; hueco 4.10–4.39 sin cuerpo → no se cuentan).
 * El ID 143 no es el recuento público. No mezclar carpeta examen personal sin ficha.
 * Market / DESCR puede llevar otro número: no mezclar canales.
 */
export const TEVSYS_DOCUMENTED_OPERATIVES = 113;

export default {
  title: "tevsys — Límites que se cumplen, con precisión y trazabilidad · MT5",
  description: `Utilidad para MetaTrader 5 que hace cumplir las reglas que el trader configura: límites de pérdida y ganancia (día y semana), días OFF y el bloqueo al alcanzar el límite — en intradía y en swing. Precisión documentada, HyperClose y trazabilidad contrastable con MT5. No opera por ti. ${TEVSYS_DOCUMENTED_OPERATIVES} operativas documentadas.`,
  documentedOperatives: TEVSYS_DOCUMENTED_OPERATIVES,
  url: "https://www.tevsys.io",
  name: "tevsys",
  /** Perfil LinkedIn del fundador (footer + contacto). Sin foto en home. */
  founderLinkedInUrl: "https://www.linkedin.com/in/gabriel-muela-garc%C3%ADa-020334388",
  founderLinkedInLabelEs: "Fundador · LinkedIn",
  founderLinkedInLabelEn: "Founder · LinkedIn",

  enableThemeSwitcher: false,
  showPlug: false,
  /**
   * Intro aterrizaje home: true = cada carga (pruebas). false = una vez por navegador (localStorage).
   * Producción 15 nov 2026: false. Forzar demo: ?intro=1
   */
  landingIntroEveryLoad: false,
  /** Checkout Essential: true = mostrar Comprar + Probar demo en Essential. false = solo Elegir Essential (formulario). Mar 2026: OFF hasta mail + descarga + flujo listos para venta pública. */
  checkoutEssentialReady: false,
  /**
   * Enlace "Preparar y enviar pack" en /auditoria-ia. false = oculto. true = enlaza a /auditoria-ia/empezar (transición checklist) → usuario sigue a /auditoria-ia/pack (herramienta local).
   */
  auditPackPreparationVisible: false,
  /** URL checkout Mensual (39 €/mes). Pegar el link que copias de Lemon Share (solo Mensual activado). */
  checkoutEssentialUrlMensual: "https://tevsys.lemonsqueezy.com/checkout/buy/e24253bf-82e6-4ce7-ba37-4888b4dd3d03",
  /** URL checkout Anual (390 €/año). Copiar desde Lemon Share → solo Anual activado. */
  checkoutEssentialUrlAnual: "https://tevsys.lemonsqueezy.com/checkout/buy/TU_LINK_ANUAL_AQUI",
};
