const urls = {
  "bamf": "https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Einbuergerung/einbuergerung-node.html",
  "mock": "https://oet.bamf.de/ords/oetut/f?p=514%3A1",
  "cit": "https://www.einbuergerung.de/service.php?l=en-0",
  "lid": "https://www.gesetze-im-internet.de/inttestv/__10.html",
  "telc": "https://www.telc.net/sprachpruefungen/pruefungszentrum-finden/",
  "goethe": "https://www.goethe.de/ins/de/en/prf/ort.html",
  "levels": "https://www.goethe.de/en/spr/prf.html",
  "dtz": "https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz",
  "daf": "https://www.testdaf.de/de/teilnehmende/mein-testdaf/testzentrum-finden/",
  "nurseTest": "https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/telc-deutsch-b1b2-pflege/",
  "bwMed": "https://www.aerztekammer-bw.de/fachsprachenpruefung",
  "bwNurse": "https://rp.baden-wuerttemberg.de/themen/bildung/ausbildung/seiten/faq-pflege-gesundheitsfachberufe/eignungs-und-kenntnispruefung/",
  "byMed": "https://www.blaek.de/aerztinnen-und-aerzte/wechsel-aus-dem-ausland/fachsprachenpruefung/",
  "byNurse": "https://www.lfp.bayern.de/anerkennungsverfahren/prozessbeschreibung/Prozessbeschreibung_Kenntnispruefung.pdf",
  "finder": "https://www.anerkennung-in-deutschland.de/en/interest/finder/profession",
  "nav": "https://bamf-navi.bamf.de/en/Themen/Integrationskurse/",
  "telcB": "https://www.telc.net/sprachpruefungen/deutsch/zertifikat-deutsch-telc-deutsch-b1/",
  "goetheA": "https://www.goethe.de/ins/de/de/prf/gzsd1/ueb.html",
  "telcMed": "https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/telc-deutsch-b2c1-medizin/",
  "telcA": "https://www.telc.net/sprachpruefungen/zertifikatspruefung/deutsch/start-deutsch-1-/-telc-deutsch-a1/",
  "man": "https://www.goethe.de/ins/de/en/prf/ort/man.html",
  "mdexam": "https://www.gesetze-im-internet.de/_appro_2002/__37.html",
  "nexam": "https://www.gesetze-im-internet.de/pflaprv/__45.html",
  "bwInfo": "https://rp.baden-wuerttemberg.de/fileadmin/RP-Internet/Themenportal/Schule_und_Bildung/Berufliche_Ausbildung/Medizin/LPA_Arzt_Appr_Antrag_nonEU_Anl6.pdf",
  "nlaw": "https://www.gesetze-im-internet.de/pflbg/__40.html",
  "euNurse": "https://www.gesetze-im-internet.de/pflbg/__41.html",
  "mlaw": "https://www.gesetze-im-internet.de/b_o/__3.html"
};
const ext=(key,label)=>'<a class="biglink" href="'+urls[key]+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
const more=(title,body)=>'<details class="exam-detail"><summary>'+title+'</summary>'+body+'</details>';
const states={BW:'Baden-Württemberg',BY:'Bayern',BE:'Berlin',BB:'Brandenburg',HB:'Bremen',HH:'Hamburg',HE:'Hessen',MV:'Mecklenburg-Vorpommern',NI:'Niedersachsen',NW:'Nordrhein-Westfalen',RP:'Rheinland-Pfalz',SL:'Saarland',SN:'Sachsen',ST:'Sachsen-Anhalt',SH:'Schleswig-Holstein',TH:'Thüringen'};
const stateLink=code=>'https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Einbuergerung/Pruefstellen-'+code+'.html';

export const examGuide=`
<section id="languageExams">
<div class="card"><h2>Which certificate do you need?</h2>
<p>Ask the office, employer or university for the exact exam name and level before paying. A course completion letter may be insufficient. If you only need classes, <a href="#language/courses">find a school or online course →</a></p>
<div class="world-links">${ext('telc','Find a telc centre')}${ext('goethe','Goethe dates by city')}${ext('man','Mannheim exams')}</div>
<p>Ask the centre whether it takes external candidates, what the total fee includes, when registration closes and when results arrive. Match your registration name to your ID.</p>
${more('A1 and A2 · getting started','<p>For A1, compare Goethe-Zertifikat A1: Start Deutsch 1 and telc Deutsch A1. For A2, look for Goethe-Zertifikat A2 or telc Deutsch A2. If applying for a visa, check the consulate’s accepted certificates and any exemption first.</p>'+ext('goetheA','Goethe A1 practice')+' · '+ext('telcA','telc A1 and mock test'))}
${more('B1 · telc, Goethe or the integration course','<p>For a standalone exam, check Zertifikat Deutsch / telc Deutsch B1 or Goethe-Zertifikat B1. The Deutsch-Test für Zuwanderer (DTZ) is the A2–B1 language exam for the integration course. Check eligibility with the provider. A DTZ result at A2 does not prove B1.</p>'+ext('telcB','telc B1 format and practice')+' · '+ext('dtz','DTZ information')+' · '+ext('nav','Find integration courses'))}
${more('B2, C1 and C2 · work or university','<p>For work, ask whether a general or professional certificate is needed. For university, check the programme’s admission rules for TestDaF, DSH or telc Deutsch C1 Hochschule, including individual section scores. Register for DSH through the university offering it.</p>'+ext('levels','Goethe A1–C2')+' · '+ext('daf','Find a TestDaF centre'))}
</div>
<div class="card"><h2>Citizenship · Einbürgerungstest</h2>
<p>German language skills and civic knowledge are separate requirements. B1 is generally the language standard for naturalisation. Ask the citizenship office whether your school records, previous certificates or an exception cover either requirement.</p>
<p><b>Einbürgerungstest</b> · 33 questions in 60 minutes, including three about your federal state. You need 17 correct answers. The test costs €25. Register directly with a testing centre and bring valid photo ID.</p>
<p><b>Already took Leben in Deutschland (LiD)?</b> A score of 15/33 passes the orientation test. With at least 17/33, your certificate can also serve as civic knowledge evidence under the applicable arrangements. Show it to the office before booking another test.</p>
<label class="field">State of your main residence<select id="citizenState"><option value="">Choose your Bundesland</option>${Object.entries(states).map(([code,name])=>'<option value="'+code+'">'+name+'</option>').join('')}</select></label>
<p id="citizenCentres" aria-live="polite">${ext('bamf','BAMF · all test centres under Downloads')}</p>
<p>Open the state list, find your town or postcode and contact the centre for available dates. The online question bank is for practice.</p>
<div class="world-links">${ext('mock','Official practice questions')}${ext('cit','Citizenship requirements')}${ext('lid','LiD scoring rules')}</div>
</div>
<div class="card"><h2>Doctors and nurses</h2><p>A language certificate and a professional knowledge exam serve different purposes. Choose your role, qualification origin and intended work state for the next steps.</p>
<div class="world-links"><a href="#healthcare/physician">Doctor exams →</a><a href="#healthcare/nurse">Nursing exams →</a></div></div></section>`;

export function mountExamGuide(){
  const choice=document.getElementById('citizenState');
  if(!choice)return;
  choice.onchange=()=>{
    const code=choice.value;
    document.getElementById('citizenCentres').innerHTML=Object.hasOwn(states,code)?
      '<a class="biglink" target="_blank" rel="noopener noreferrer" href="'+stateLink(code)+'">BAMF test centres · '+states[code]+' ↗</a>':ext('bamf','BAMF · all test centres under Downloads');
  };
  choice.onchange();
}

export function professionalExams(doctor,origin,state){
  const job=doctor?'Arzt / Ärztin':'Pflegefachperson';
  if(origin==='germany')return '<h4>German qualification</h4><p>Confirm your final examination and professional authorisation with your training institution and licensing office. Foreign qualification exams do not normally apply to a German qualification.</p>';
  const eu=origin==='eu';
  const language=doctor?
    'General German at B2 and a medical Fachsprachprüfung (FSP) at C1 level are usually required. Prepare to speak with a patient, write clinical notes and present the case to a colleague. A general C1 certificate does not automatically replace the FSP.':
    'For full nursing recognition, B2 German is generally required. Ask whether the office accepts a general B2 certificate or requires a nursing language test. For a dual-level B1/B2 exam, check that your result actually shows B2.';
  const assessment=eu?
    'Ask first whether automatic recognition applies. If it does not, the authority checks your training and may require a compensatory measure such as an Eignungsprüfung (aptitude test) for specific gaps.'+(doctor?'':' Ask whether an Anpassungslehrgang (adaptation course) is an alternative.'):
    doctor?'The licensing office assesses equivalence for Approbation. If required, the Kenntnisprüfung (KP) tests medical knowledge in an oral and practical patient case, focusing on internal medicine and surgery. Passing the FSP alone does not establish equivalence.':
    'If the assessment identifies substantial differences, check the options in your Defizitbescheid. A Kenntnisprüfung tests nursing knowledge and practice, normally with oral and practical parts. An adaptation course (Anpassungslehrgang) is an alternative route. Ask which schools or hospitals are approved.';
  let local='';
  if(state==='Baden-Württemberg') local=doctor?
    '<p>For Mannheim or Heidelberg, apply through Regierungspräsidium Stuttgart. The authority refers candidates to the chamber for the FSP when needed.</p>'+ext('bwMed','Medical chamber · FSP')+(eu?'':' · '+ext('bwInfo','Knowledge test and equivalence (PDF)')):
    ext('bwNurse','Baden-Württemberg · nursing exam procedure');
  if(state==='Bayern')local=doctor?ext('byMed','Bavaria · medical FSP registration'):eu?'':ext('byNurse','Bavaria · nursing knowledge exam procedure (PDF)');
  return `<section class="exam-path"><h4>Exams for ${doctor?'doctors':'registered nurses'}</h4>
  <p><b>1. Confirm the office.</b> Use the ${ext('finder','Recognition Finder')}. Enter <b>${job}</b> and your intended work town or postcode${Object.values(states).includes(state)?' in '+state:''}. Open the competent authority’s contact details and ask for the approved exam provider and referral process before booking.</p>
  <p><b>2. Language evidence.</b> ${language}</p>
  <p><b>3. Qualification assessment.</b> ${assessment}</p>
  ${local?'<div class="note">'+local+'</div>':''}
  <p>${doctor?ext('mlaw','Medical licensing rules')+(eu?'':' · '+ext('mdexam','Medical exam format')):ext(eu?'euNurse':'nlaw','Nursing recognition rules')+(eu?'':' · '+ext('nexam','Nursing exam format'))}</p>
  <p>For language preparation, review ${doctor?ext('telcMed','telc Deutsch B2·C1 Medizin'):ext('nurseTest','telc Deutsch B1·B2 Pflege')}. Confirm acceptance with your authority first.</p>
  <div class="world-links"><a href="#language/courses">German classes →</a><a href="#language/exams">Language exam centres →</a></div></section>`;
}
