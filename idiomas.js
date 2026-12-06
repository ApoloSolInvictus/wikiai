const uiKeys = [
  'archive', 'scope', 'title', 'description', 'web', 'local', 'ask', 'search',
  'submitQuestion', 'query', 'question', 'try', 'related', 'fixtures', 'mode',
  'language', 'pendingWeb', 'pendingChat', 'noSources', 'noExact', 'unavailable',
  'emptyQuestion', 'noResults', 'results'
];
const uiWords = {
  es: ['Archivo de WikiLeaks ↗','Archivo público','Explora WikiLeaks','Busca por tema, país o documento. Lee un resumen y abre las fuentes originales.','Buscar en WikiLeaks','Colección Costa Rica','Consultar la colección','Buscar','Preguntar','Tema, país o número de documento','Escribe tu pregunta','Prueba','Documentos relacionados','Documentos ficticios de prueba','Modo de consulta','Idioma de la interfaz','Buscando en WikiLeaks…','Consultando los documentos…','No se encontró el documento ni una fuente relacionada en WikiLeaks.','No se verificó una coincidencia exacta. Consulta los documentos relacionados.','La consulta no está disponible en este momento.','Escribe una pregunta.','No se encontraron documentos.','Resultados: {n}'],
  en: ['WikiLeaks archive ↗','Public archive','Explore WikiLeaks','Search by topic, country, or document. Read a summary and open the original sources.','Search WikiLeaks','Costa Rica collection','Ask about the collection','Search','Ask','Topic, country, or document ID','Enter your question','Try','Related documents','Fictional test documents','Search mode','Interface language','Searching WikiLeaks…','Searching the collection…','No matching or related source was found on WikiLeaks.','No exact match was verified. See the related documents.','The request is unavailable right now.','Enter a question.','No documents found.','Results: {n}'],
  pt: ['Arquivo do WikiLeaks ↗','Arquivo público','Explore o WikiLeaks','Busque por tema, país ou documento. Leia um resumo e abra as fontes originais.','Buscar no WikiLeaks','Coleção Costa Rica','Consultar a coleção','Buscar','Perguntar','Tema, país ou número do documento','Digite sua pergunta','Experimente','Documentos relacionados','Documentos fictícios de teste','Modo de busca','Idioma da interface','Buscando no WikiLeaks…','Consultando a coleção…','Nenhuma fonte correspondente ou relacionada foi encontrada no WikiLeaks.','Nenhuma correspondência exata foi confirmada. Veja os documentos relacionados.','A consulta está indisponível no momento.','Digite uma pergunta.','Nenhum documento encontrado.','Resultados: {n}'],
  fr: ['Archives de WikiLeaks ↗','Archives publiques','Explorez WikiLeaks','Recherchez par sujet, pays ou document. Lisez un résumé et ouvrez les sources originales.','Rechercher sur WikiLeaks','Collection Costa Rica','Interroger la collection','Rechercher','Demander','Sujet, pays ou référence','Saisissez votre question','Essayer','Documents connexes','Documents fictifs de test','Mode de recherche','Langue de l’interface','Recherche sur WikiLeaks…','Recherche dans la collection…','Aucune source correspondante ou connexe sur WikiLeaks.','Aucune correspondance exacte vérifiée. Consultez les documents connexes.','La recherche est momentanément indisponible.','Saisissez une question.','Aucun document trouvé.','Résultats : {n}'],
  de: ['WikiLeaks-Archiv ↗','Öffentliches Archiv','WikiLeaks erkunden','Suche nach Thema, Land oder Dokument. Lies eine Zusammenfassung und öffne die Originalquellen.','WikiLeaks durchsuchen','Sammlung Costa Rica','Sammlung befragen','Suchen','Fragen','Thema, Land oder Dokumentnummer','Gib deine Frage ein','Beispiele','Verwandte Dokumente','Fiktive Testdokumente','Suchmodus','Sprache der Oberfläche','WikiLeaks wird durchsucht…','Sammlung wird durchsucht…','Keine passende oder verwandte Quelle auf WikiLeaks gefunden.','Keine genaue Übereinstimmung bestätigt. Sieh dir verwandte Dokumente an.','Die Suche ist derzeit nicht verfügbar.','Gib eine Frage ein.','Keine Dokumente gefunden.','Ergebnisse: {n}'],
  it: ['Archivio WikiLeaks ↗','Archivio pubblico','Esplora WikiLeaks','Cerca per argomento, paese o documento. Leggi un riepilogo e apri le fonti originali.','Cerca su WikiLeaks','Raccolta Costa Rica','Interroga la raccolta','Cerca','Chiedi','Argomento, paese o codice del documento','Scrivi la tua domanda','Prova','Documenti correlati','Documenti fittizi di prova','Modalità di ricerca','Lingua dell’interfaccia','Ricerca su WikiLeaks…','Ricerca nella raccolta…','Nessuna fonte corrispondente o correlata su WikiLeaks.','Nessuna corrispondenza esatta verificata. Consulta i documenti correlati.','La ricerca non è disponibile al momento.','Scrivi una domanda.','Nessun documento trovato.','Risultati: {n}'],
  ar: ['أرشيف ويكيليكس ↗','الأرشيف العام','استكشف ويكيليكس','ابحث حسب الموضوع أو البلد أو الوثيقة. اقرأ ملخصًا وافتح المصادر الأصلية.','البحث في ويكيليكس','مجموعة كوستاريكا','اسأل عن المجموعة','بحث','اسأل','الموضوع أو البلد أو رقم الوثيقة','اكتب سؤالك','جرّب','وثائق ذات صلة','وثائق اختبار خيالية','وضع البحث','لغة الواجهة','جارٍ البحث في ويكيليكس…','جارٍ البحث في المجموعة…','لم يُعثر على مصدر مطابق أو ذي صلة في ويكيليكس.','لم يُتحقق من تطابق تام. راجع الوثائق ذات الصلة.','البحث غير متاح حاليًا.','اكتب سؤالًا.','لم يُعثر على وثائق.','النتائج: {n}'],
  zh: ['维基解密档案 ↗','公开档案','探索维基解密','按主题、国家或文件搜索，阅读摘要并查看原始来源。','搜索维基解密','哥斯达黎加专题','询问专题内容','搜索','提问','主题、国家或文件编号','输入你的问题','试试','相关文件','虚构测试文件','搜索模式','界面语言','正在搜索维基解密…','正在查询专题…','未在维基解密找到匹配或相关的来源。','未核实完全匹配的结果，请查看相关文件。','查询暂时不可用。','请输入问题。','未找到文件。','结果：{n}']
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
