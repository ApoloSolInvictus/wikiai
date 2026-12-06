const uiKeys = ["archive","scope","title","description","web","search","query","related","language","pendingWeb","noSources","noExact","unavailable","emptyQuestion","listen","synthetic","generatingAudio","audioError"];
const uiWords = {
  "es": [
    "Archivo de WikiLeaks ↗",
    "Archivo público",
    "Explora WikiLeaks",
    "Busca por tema, país o documento. Lee un resumen y abre las fuentes originales.",
    "Buscar en WikiLeaks",
    "Buscar",
    "Tema, país o número de documento",
    "Documentos relacionados",
    "Idioma de la interfaz",
    "Buscando en WikiLeaks…",
    "No se encontró el documento ni una fuente relacionada en WikiLeaks.",
    "No se verificó una coincidencia exacta. Consulta los documentos relacionados.",
    "La consulta no está disponible en este momento.",
    "Escribe una pregunta.",
    "Escuchar resumen",
    "Voz generada por IA",
    "Generando audio…",
    "No se pudo generar el audio. Intenta de nuevo."
  ],
  "en": [
    "WikiLeaks archive ↗",
    "Public archive",
    "Explore WikiLeaks",
    "Search by topic, country, or document. Read a summary and open the original sources.",
    "Search WikiLeaks",
    "Search",
    "Topic, country, or document ID",
    "Related documents",
    "Interface language",
    "Searching WikiLeaks…",
    "No matching or related source was found on WikiLeaks.",
    "No exact match was verified. See the related documents.",
    "The request is unavailable right now.",
    "Enter a question.",
    "Listen to summary",
    "AI-generated voice",
    "Generating audio…",
    "Audio could not be generated. Try again."
  ],
  "pt": [
    "Arquivo do WikiLeaks ↗",
    "Arquivo público",
    "Explore o WikiLeaks",
    "Busque por tema, país ou documento. Leia um resumo e abra as fontes originais.",
    "Buscar no WikiLeaks",
    "Buscar",
    "Tema, país ou número do documento",
    "Documentos relacionados",
    "Idioma da interface",
    "Buscando no WikiLeaks…",
    "Nenhuma fonte correspondente ou relacionada foi encontrada no WikiLeaks.",
    "Nenhuma correspondência exata foi confirmada. Veja os documentos relacionados.",
    "A consulta está indisponível no momento.",
    "Digite uma pergunta.",
    "Ouvir resumo",
    "Voz gerada por IA",
    "Gerando áudio…",
    "Não foi possível gerar o áudio. Tente novamente."
  ],
  "fr": [
    "Archives de WikiLeaks ↗",
    "Archives publiques",
    "Explorez WikiLeaks",
    "Recherchez par sujet, pays ou document. Lisez un résumé et ouvrez les sources originales.",
    "Rechercher sur WikiLeaks",
    "Rechercher",
    "Sujet, pays ou référence",
    "Documents connexes",
    "Langue de l’interface",
    "Recherche sur WikiLeaks…",
    "Aucune source correspondante ou connexe sur WikiLeaks.",
    "Aucune correspondance exacte vérifiée. Consultez les documents connexes.",
    "La recherche est momentanément indisponible.",
    "Saisissez une question.",
    "Écouter le résumé",
    "Voix générée par IA",
    "Génération de l’audio…",
    "Impossible de générer l’audio. Réessayez."
  ],
  "de": [
    "WikiLeaks-Archiv ↗",
    "Öffentliches Archiv",
    "WikiLeaks erkunden",
    "Suche nach Thema, Land oder Dokument. Lies eine Zusammenfassung und öffne die Originalquellen.",
    "WikiLeaks durchsuchen",
    "Suchen",
    "Thema, Land oder Dokumentnummer",
    "Verwandte Dokumente",
    "Sprache der Oberfläche",
    "WikiLeaks wird durchsucht…",
    "Keine passende oder verwandte Quelle auf WikiLeaks gefunden.",
    "Keine genaue Übereinstimmung bestätigt. Sieh dir verwandte Dokumente an.",
    "Die Suche ist derzeit nicht verfügbar.",
    "Gib eine Frage ein.",
    "Zusammenfassung anhören",
    "KI-generierte Stimme",
    "Audio wird erstellt…",
    "Audio konnte nicht erstellt werden. Versuche es erneut."
  ],
  "it": [
    "Archivio WikiLeaks ↗",
    "Archivio pubblico",
    "Esplora WikiLeaks",
    "Cerca per argomento, paese o documento. Leggi un riepilogo e apri le fonti originali.",
    "Cerca su WikiLeaks",
    "Cerca",
    "Argomento, paese o codice del documento",
    "Documenti correlati",
    "Lingua dell’interfaccia",
    "Ricerca su WikiLeaks…",
    "Nessuna fonte corrispondente o correlata su WikiLeaks.",
    "Nessuna corrispondenza esatta verificata. Consulta i documenti correlati.",
    "La ricerca non è disponibile al momento.",
    "Scrivi una domanda.",
    "Ascolta il riepilogo",
    "Voce generata dall’IA",
    "Generazione audio…",
    "Impossibile generare l’audio. Riprova."
  ],
  "ar": [
    "أرشيف ويكيليكس ↗",
    "الأرشيف العام",
    "استكشف ويكيليكس",
    "ابحث حسب الموضوع أو البلد أو الوثيقة. اقرأ ملخصًا وافتح المصادر الأصلية.",
    "البحث في ويكيليكس",
    "بحث",
    "الموضوع أو البلد أو رقم الوثيقة",
    "وثائق ذات صلة",
    "لغة الواجهة",
    "جارٍ البحث في ويكيليكس…",
    "لم يُعثر على مصدر مطابق أو ذي صلة في ويكيليكس.",
    "لم يُتحقق من تطابق تام. راجع الوثائق ذات الصلة.",
    "البحث غير متاح حاليًا.",
    "اكتب سؤالًا.",
    "استمع إلى الملخص",
    "صوت مولّد بالذكاء الاصطناعي",
    "جارٍ إنشاء الصوت…",
    "تعذّر إنشاء الصوت. حاول مرة أخرى."
  ],
  "zh": [
    "维基解密档案 ↗",
    "公开档案",
    "探索维基解密",
    "按主题、国家或文件搜索，阅读摘要并查看原始来源。",
    "搜索维基解密",
    "搜索",
    "主题、国家或文件编号",
    "相关文件",
    "界面语言",
    "正在搜索维基解密…",
    "未在维基解密找到匹配或相关的来源。",
    "未核实完全匹配的结果，请查看相关文件。",
    "查询暂时不可用。",
    "请输入问题。",
    "收听摘要",
    "AI 生成语音",
    "正在生成音频…",
    "无法生成音频，请重试。"
  ]
};
const languageSelector = document.querySelector('#idioma');
let wikiLanguage = 'es';
function wikiText(key) {
  return uiWords[wikiLanguage][uiKeys.indexOf(key)] ?? key;
}
function setWikiLanguage(language) {
  wikiLanguage = Object.hasOwn(uiWords, language) ? language : 'es';
  languageSelector.value = wikiLanguage;
  languageSelector.setAttribute('aria-label', wikiText('language'));
  document.documentElement.lang = wikiLanguage;
  document.documentElement.dir = wikiLanguage === 'ar' ? 'rtl' : 'ltr';
  for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = wikiText(element.dataset.i18n);
  for (const element of document.querySelectorAll('[data-i18n-label]')) element.setAttribute('aria-label', wikiText(element.dataset.i18nLabel));
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) element.placeholder = wikiText(element.dataset.i18nPlaceholder);
}
setWikiLanguage(navigator.language.split('-')[0].toLowerCase());
languageSelector.addEventListener('change', () => setWikiLanguage(languageSelector.value));
