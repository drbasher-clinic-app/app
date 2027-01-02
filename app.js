
const CLINICS={
  abu:{name:'عيادة أبوكبير',addr:'شارع التحرير - بجوار موقف ميكروباص العوامرة - أعلى صيدلية الرحمة',hours:'يومياً عدا الخميس والجمعة: ٦ - ٩ مساءً'},
  san:{name:'عيادة سنتريس',addr:'بجوار مكتب البريد - سنتريس',hours:'يومياً عدا الخميس والجمعة: ٢:٣٠ - ٥:٣٠ عصراً'}
};
const CHRONIC_DEFS=[
 ['dm','سكر','Diabetes Mellitus'],
 ['htn','ضغط','Hypertension'],
 ['ihd','قصور شرايين القلب','Ischemic Heart Disease'],
 ['hf','هبوط القلب','Heart Failure'],
 ['ckd','قصور كلوي مزمن','Chronic Kidney Disease'],
 ['asthma','ربو / انسداد رئوي مزمن','Asthma / COPD'],
 ['thyroid','قصور الغدة الدرقية','Hypothyroidism'],
 ['liver','كبد مزمن','Chronic Liver Disease'],
 ['other','أخرى','Other']];
const INVEST_GROUPS=[
 ['general','تحاليل عامة',['CBC','RBS','Fasting glucose','Kidney function (urea, creatinine)','Liver enzymes (ALT, AST)','Lipid profile','Urine analysis','ECG','Chest X-ray','Abdominal ultrasound','TSH','CRP']],
 ['dm','السكر (Diabetes)',['HbA1c','Fasting glucose','Urine albumin/creatinine','Fundus examination','Lipid profile','Creatinine + eGFR','Foot examination','Anti-glutamic acid decarboxylase antibody (Anti-GAD65)','Anti-islet antigen 2 antibody (IA2)','Anti-zinc transporter 8 antibody (ZnT8)','Anti-insulin antibody (IAA)','C-peptide']],
 ['htn','الضغط (Hypertension)',['ECG','Creatinine + eGFR','Electrolytes (Na, K)','Urine analysis','Lipid profile','Echo','Urine albumin/creatinine','Fundus examination']],
 ['ihd','شرايين القلب (IHD)',['ECG','Echo','Troponin (لو في ألم صدر)','Lipid profile','Stress ECG / CT coronary']],
 ['hf','هبوط القلب (HF)',['Echo','BNP / NT-proBNP','Chest X-ray','Electrolytes (Na, K)','Creatinine + eGFR','TSH']],
 ['ckd','الكلى (CKD)',['Creatinine + eGFR','Urea','Electrolytes (Na, K, Ca, PO4)','Urine albumin/creatinine','CBC','PTH','Renal ultrasound']],
 ['liver','الكبد (Liver)',['ALT + AST','Bilirubin (total, direct)','Albumin','INR / PT','HCV Ab','HBsAg','AFP','Abdominal ultrasound','CBC (platelets)']],
 ['thyroid','الغدة الدرقية (Thyroid)',['TSH','Free T4','Anti-TPO (لو محتاج)','Anti-thyroglobulin antibody (Anti-TG)']],
 ['anemia','الأنيميا (Anemia)',['CBC + reticulocytes','Ferritin + S. iron + TIBC','B12 + Folate','Stool occult blood','Hb electrophoresis (لو محتاج)']],
 ['chest','الصدر / الربو (Chest)',['Chest X-ray','Spirometry (PFT)','CBC (eosinophils)','Total IgE']],
 ['fever','السخونية / العدوى (Infection)',['CBC with differential','CRP','ESR','Urine analysis + culture','Blood culture (لو محتاج)','Chest X-ray','Widal + Brucella (لو محتاج)']],
 ['immuno','المناعة / الروماتيزم (Autoimmune)',['ANA','Anti-dsDNA','RF','Anti-CCP','C3 + C4','ANCA (c-ANCA, p-ANCA)','Anti-phospholipid (aCL, anti-β2GP1, lupus anticoagulant)','Anti-Sm','Anti-Ro (SSA) + Anti-La (SSB)','Anti-centromere / Scl-70','Immunoglobulins (IgG, IgA, IgM)','IgG4','HLA-B27','ESR','CRP','Uric acid','Anti-mitochondrial Ab (AMA)','Anti-smooth muscle Ab (ASMA)','Cryoglobulins','Extractable nuclear antigen panel (ENA panel)','Anti-neutrophil cytoplasmic antibody, proteinase 3 (ANCA-PR3)','Anti-neutrophil cytoplasmic antibody, myeloperoxidase (ANCA-MPO)']],
 ['celiac','السيلياك (Celiac)',['Anti-tTG IgA','Total IgA','Anti-endomysial Ab (EMA)','Anti-DGP IgG','HLA-DQ2/DQ8','Upper GI endoscopy + duodenal biopsy','CBC','Ferritin + S. iron','Vitamin D','B12 + Folate','ALT + AST','Calcium']],
 ['gi','الجهاز الهضمي (GI)',['H. pylori stool Ag','H. pylori breath test','Upper GI endoscopy','Colonoscopy','Stool analysis','Stool occult blood','Fecal calprotectin','Stool culture','Lipase + Amylase','Abdominal ultrasound','CT abdomen','Barium study','CEA','CA 19-9']],
 ['haem','الدم (Hematology)',['CBC with differential','Peripheral blood film','Reticulocyte count','ESR','Hb electrophoresis','G6PD','Coombs test (direct / indirect)','LDH','Haptoglobin','Bone marrow aspirate','Blood group + Rh','Sickling test']],
 ['coag','التجلط (Coagulation)',['PT / INR','aPTT','Fibrinogen','D-dimer','Bleeding time + platelets','Protein C, Protein S','Antithrombin III','Factor V Leiden','Homocysteine','Lupus anticoagulant']],
 ['iron','الحديد والفيتامينات (Iron / Vitamins)',['Ferritin','S. iron + TIBC','Transferrin saturation','B12','Folate','Vitamin D (25-OH)','Calcium','Phosphorus','Magnesium','Zinc']],
 ['endo','الغدد والهرمونات (Endocrine)',['TSH','Free T3 + Free T4','Anti-TPO','Anti-thyroglobulin','Thyroid ultrasound','Cortisol (morning)','Cortisol (midnight / dexamethasone suppression)','ACTH','PTH','Prolactin','FSH + LH','Estradiol','Testosterone (total, free)','DHEA-S','17-OH progesterone','Insulin + C-peptide','Aldosterone / renin','Growth hormone / IGF-1','Metanephrines']],
 ['cardiac','القلب (Cardiac)',['ECG','Echo','Troponin I / T','CK-MB','BNP / NT-proBNP','Holter 24h ECG','24h ABPM','Stress ECG','CT coronary angiography','Myocardial perfusion scan','Coronary angiography','Carotid duplex','Lipid profile','Lp(a)','Homocysteine']],
 ['renal','الكلى والأملاح (Renal / Electrolytes)',['Urea + Creatinine','eGFR','Electrolytes (Na, K, Cl)','Calcium + Phosphorus + Mg','Uric acid','Urine analysis','Urine albumin/creatinine ratio','24h urine protein','24h urine creatinine clearance','Urine culture + sensitivity','Renal ultrasound','Renal Doppler','ABG (arterial blood gas)','Serum osmolality','Bicarbonate']],
 ['liver2','الكبد والبنكرياس (Liver / Pancreas)',['ALT + AST','ALP + GGT','Bilirubin (total, direct)','Albumin + Total protein','PT / INR','HCV Ab','HCV PCR','HBsAg','HBc IgM / total','HBV DNA PCR','HAV IgM','AFP','Ferritin + TIBC (hemochromatosis)','Ceruloplasmin + 24h urine copper','Abdominal ultrasound','Fibroscan','Triphasic CT liver','MRCP','Ascitic fluid analysis','Lipase + Amylase']],
 ['inf','العدوى (Infection)',['CBC with differential','CRP','ESR','Procalcitonin','Blood culture','Urine culture','Sputum culture','Stool culture','Widal','Brucella (Rose Bengal / tube agglutination)','Malaria film','Typhoid culture','HIV Ab/Ag (4th gen)','HBsAg','HCV Ab','VDRL / TPHA','Toxoplasma IgM/IgG','CMV IgM/IgG','EBV (VCA IgM)','Monospot','COVID-19 PCR','TB: sputum AFB + GeneXpert','Quantiferon-TB','Mantoux test','Bilharzia (stool/urine/serology)','Hydatid serology']],
 ['stool','تحاليل البراز (Stool)',['Stool analysis','Stool occult blood','Stool culture','H. pylori stool Ag','Fecal calprotectin','Stool for ova / parasites','Stool fat (Sudan stain)','Fecal elastase']],
 ['tumor','دلالات الأورام (Tumor markers)',['AFP','CEA','CA 19-9','CA 125','CA 15-3','PSA (total, free)','β-hCG','Calcitonin','LDH','Chromogranin A']],
 ['neuro','الأعصاب (Neuro)',['CT brain','MRI brain','MRI spine','EEG','EMG + NCV','Carotid + vertebral Doppler','CSF analysis (LP)','Vitamin B12 + Folate','TSH','HbA1c','Anti-AChR Ab (myasthenia)','Anti-NMDA / autoimmune encephalitis panel']],
 ['pulm','الصدر المتقدم (Pulmonary)',['Chest X-ray','Spirometry (PFT)','Full PFT (lung volumes + DLCO)','6-minute walk test','Pulse oximetry (SpO2)','ABG','CT chest','HRCT chest','CT pulmonary angiography','Bronchoscopy','Sputum culture','Sputum AFB + GeneXpert','Total IgE + Eosinophils','Sleep study (polysomnography)','Alpha-1 antitrypsin','Pleural fluid analysis']],
 ['bone','العظام والروماتيزم (Bone / Rheum)',['X-ray (joint / spine)','DEXA scan','Vitamin D (25-OH)','Calcium + Phosphorus + ALP','PTH','Uric acid','RF + Anti-CCP','ANA','ESR + CRP','Bone scan','MRI joint','Joint aspirate analysis']],
 ['img','أشعة وتصوير (Imaging)',['Chest X-ray','Abdominal ultrasound','Pelvic ultrasound','Thyroid ultrasound','Neck Doppler','Venous Doppler (lower limbs)','Arterial Doppler (lower limbs)','Renal ultrasound','Echo','CT brain','CT chest','CT abdomen + pelvis','CT with contrast','MRI brain','MRI spine','MRI abdomen','MRCP','Upper GI endoscopy','Colonoscopy','Bronchoscopy','PET-CT','Bone scan']]];
const INVEST_KW={dm:['dm','diabetes','سكر'],htn:['htn','hypertens','ضغط'],ihd:['ihd','angina','ischem','شرايين'],hf:['heart failure','هبوط'],ckd:['ckd','renal','kidney','كلي'],liver:['liver','hepat','كبد'],thyroid:['thyroid','غدة'],anemia:['anemia','anaemia','أنيميا','انيميا'],chest:['asthma','copd','ربو','صدر'],fever:['fever','infect','سخون'],immuno:['lupus','sle','autoimmun','rheum','vasculitis','sjogren','scleroderma','مناعة','روماتيزم','ذئبة'],celiac:['celiac','coeliac','سيلياك','gluten'],gi:['gerd','dyspepsia','pylori','ibs','crohn','colitis','gastr','هضم','معدة','قولون'],haem:['anemia','thalass','leuk','lymphoma','pancytopenia','thrombocytop','دم'],coag:['dvt','pulmonary embol','thrombo','coagul','تجلط'],endo:['cushing','addison','pcos','prolactin','hyperthyroid','adrenal','pituitary','غدد'],cardiac:['chest pain','palpitation','afib','arrhythm','cardiomyop','قلب'],renal:['aki','nephr','proteinuria','hyperkal','hyponat','كلى'],liver2:['cirrhosis','hepatitis','hcv','hbv','nafld','fatty liver','jaundice','تليف'],inf:['tb','tuberc','typhoid','brucell','hiv','malaria','bilharz','pneumonia','uti','سل','تيفود'],neuro:['stroke','epilep','migraine','neuropath','parkinson','dementia','سكتة','صرع'],pulm:['ild','pulmonary fibrosis','pneumonia','bronchiect','osa','رئوي'],bone:['osteopor','gout','arthritis','هشاشة','نقرس'],tumor:['cancer','tumor','malignan','mass','ورم']};

/* ---- الأمراض المزمنة: تسمية إنجليزي، المدة بالسنة، أكتر من دوا لنفس المرض، ومرض جديد يتضاف للقايمة ---- */
const CHCUSTOM_KEY='clinic_chronic_custom_v1';
let NCHX=[];
/* ---- مدة المرض بالسنة (طلب د. محمد ٢٩/١٢: «التاريخ المرضي بالسنة مش بالشهر») ----
   الشيت فيه قيم قديمة كتير مكتوبة بالشهور («24 شهر» / «6 شهور» / «شهرين») أو سنة بداية («2019»).
   القيمة المخزّنة مش بتتغير خالص — التحويل للعرض بس، والمدخلات الجديدة بتتكتب بالسنة. */
function chDigits(s){return String(s==null?'':s).replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-1632)).replace(/[\u06F0-\u06F9]/g,d=>String(d.charCodeAt(0)-1776)).trim()}
/* الشهور من قيمة مخزّنة: رقم 1–999 = شهور (عُرف التطبيق القديم) · 1000+ = سنة بداية · نص حر → null */
function chStoredMonths(v){
 const t=chDigits(v);if(!t)return null;
 let m=t.match(/^(\d+(?:[.,]\d+)?)$/);
 if(m){const n=parseFloat(m[1].replace(',','.'));if(!(n>0)||n>=1000)return null;return Math.round(n)}
 m=t.match(/^(\d+(?:[.,]\d+)?)\s*(\S+)$/);
 if(m){
  const n=parseFloat(m[1].replace(',','.')),u=m[2].toLowerCase();
  if(!(n>0))return null;
  if(/^(شهور|شهورا|شهر|شهرا|months?|mo|m)$/.test(u))return Math.round(n);
  if(/^(سنوات|سنين|سنة|سنه|years?|yrs?|y)$/.test(u))return Math.round(n*12);
  return null;
 }
 if(t==='شهر')return 1;
 if(t==='شهرين'||t==='شهران')return 2;
 if(t==='سنة'||t==='سنه')return 12;
 if(t==='سنتين'||t==='سنتان')return 24;
 return null;
}
/* الشهور من اللي بيتكتب في الخانة دلوقتي: رقم مجرّد = سنين («5» = ٥ سنين)، واللي فيه «شهر» يفضل شهور */
function chInputMonths(v){
 const t=chDigits(v);if(!t)return null;
 const bare=t.match(/^(\d+(?:[.,]\d+)?)$/);
 if(bare){
  const n=parseFloat(bare[1].replace(',','.'));
  if(!(n>0))return null;
  if(n>=1900&&n<=2100)return null;          /* سنة بداية (2019) — بتتساب زي ما هي */
  return Math.round(n*12);
 }
 return chStoredMonths(t);
}
/* الصياغة: أقل من سنة تفضل شهور · سنة واحدة · سنتين · ٣–١٠ سنوات · ١١+ سنة */
function chYearsTxt(months){
 const m=Math.max(0,Math.round(months));
 if(m<12){if(m<=1)return 'شهر';if(m===2)return 'شهرين';return m<=10?(m+' شهور'):(m+' شهر')}
 const y=Math.max(1,Math.round(m/12));
 if(y===1)return 'سنة واحدة';
 if(y===2)return 'سنتين';
 return y<=10?(y+' سنوات'):(y+' سنة');
}
/* العرض في كارت الملف والتقرير — القيمة المخزّنة زي ما هي، والمجهول (سنة بداية/نص حر) بيتساب زي ما هو */
function chDur(v){
 const t=String(v==null?'':v).trim();
 if(!t)return '';
 const m=chStoredMonths(t);
 return m==null?t:chYearsTxt(m);
}
/* وقت الحفظ: اللي بيتكتب بالسنة بيتحوّل لنص واضح بالسنة، ومفيش تغيير في مكان التخزين */
function chSince(v){
 const t=String(v==null?'':v).trim();
 if(!t)return '';
 const m=chInputMonths(t);
 return m==null?t:chYearsTxt(m);
}
/* الخانة بتورّي تفسيرها لما تسيبها: «3» تبقى «3 سنوات»، و«6 شهور» تفضل زي ما هي — مفيش لبس */
function chSinceEcho(el){
 if(!el)return;
 const v=chSince(el.value);
 if(v!==el.value)el.value=v;
}
function chRxSplit(t){const x=String(t==null?'':t).trim();if(!x)return [];return x.split(/\s*\+\s*/).map(y=>y.trim()).filter(Boolean)}
/* القايمة المقترحة = الأمراض القياسية + اللي هو ضافه بنفسه بزرار «＋ ضيف».
   مفيش أي تعلّم تلقائي من نصوص المرضى (جربناها وطلعت تسميات مش أمراض: «Sudden hearing loss…»). */
function chCustomNames(){
 const out=[],seen=new Set();
 const add=nm=>{const n=String(nm==null?'':nm).trim();if(n.length<2||n.length>60)return;const k=chKey(n);if(!k||seen.has(k))return;
  if(CHRONIC_DEFS.some(d=>nName(d[2])===k))return;seen.add(k);out.push(n)};
 try{JSON.parse(localStorage.getItem(CHCUSTOM_KEY)||'[]').forEach(add)}catch(e){}
 return out;
}
function chCustomSave(name){
 const n=String(name==null?'':name).trim();if(!n)return;
 try{const a=JSON.parse(localStorage.getItem(CHCUSTOM_KEY)||'[]');
  if(!a.some(x=>chKey(x)===chKey(n)))a.push(n);
  localStorage.setItem(CHCUSTOM_KEY,JSON.stringify(a.slice(-80)))}catch(e){}
}
/* صندوق تفاصيل المرض: واحد للثابت وواحد للمرض اللي كتبه بنفسه */

/* ===== وظائف الكلى: eGFR بمعادلة CKD-EPI 2021 (كرياتينين، بدون عامل العِرق) =====
   المصدر: Inker LA, et al. NEJM 2021;385:1737-1749 — المعادلة المنشورة، الحساب بس، مفيش أي تعديل جرعة هنا. */
function ckdEgfr(scr, age, female){
 const s=numOf(scr), a=numOf(age);
 if(s==null||s<=0||a==null||a<=0||a>120)return null;
 const k=female?0.7:0.9, al=female?-0.241:-0.302;
 const e=142*Math.pow(Math.min(s/k,1),al)*Math.pow(Math.max(s/k,1),-1.2)*Math.pow(0.9938,a)*(female?1.012:1);
 return Math.round(e*10)/10;
}
function ckdStage(e){
 if(e==null)return '';
 if(e>=90)return 'G1';
 if(e>=60)return 'G2';
 if(e>=45)return 'G3a';
 if(e>=30)return 'G3b';
 if(e>=15)return 'G4';
 return 'G5';
}
function ckdLineHTML(scr,age,female,idp){
 if(!(scr>0))return `<div class="snote" id="${idp}-egfr">اكتب الكرياتينين (mg/dL) عشان يتحسب الـeGFR.</div>`;
 if(!(age>0))return `<div class="snote" id="${idp}-egfr">السن مش مكتوب في الملف — eGFR محتاج السن.</div>`;
 if(female!==true&&female!==false)return `<div class="snote" id="${idp}-egfr">اختار النوع (ذكر/أنثى) — المعادلة مختلفة بينهم.</div>`;
 const e=ckdEgfr(scr,age,female);
 if(e==null)return `<div class="snote" id="${idp}-egfr">قيمة الكرياتينين مش مقروءة.</div>`;
 return `<div id="${idp}-egfr" style="margin-top:4px"><b style="font-size:15px">eGFR ${e} mL/min/1.73m²</b> <span style="color:#0b6e5d;font-weight:700">· ${ckdStage(e)}</span>
  ${scr>15?`<div style="margin-top:2px;color:#b45309;font-weight:700;font-size:12px">القيمة عالية جدًا للكرياتينين (${fmtNum(scr)} mg/dL) — راجع إنها مكتوبة صح (مثال: 1.9).</div>`:''}
  <div style="font-size:11px;color:#64748b">تقديري — CKD-EPI 2021 (كرياتينين، بدون عامل العِرق). مش بيفرّق بين قصور كلوي حاد ومزمن.</div></div>`;
}
/* كود المريض اللي الشاشة المفتوحة بتاعته — مش أي كود قديم فاضل من شاشة اتقفلت */
function curCode(){
 try{const v=(typeof view!=='undefined'&&view)?view:null;if(!v)return '';
  if(v.name==='addpatient')return (typeof NPC!=='undefined'&&NPC)?String(NPC):'';
  if(v.code&&['patient','visit','editvisit','rx','report','edithx','editcode'].indexOf(String(v.name))>=0)return String(v.code);
 }catch(e){}
 return ''}
function ckdCardHTML(key,prefix,p){
 const scr=p?String(p.creat||''):'', sex=p?String(p.sex||''):'';
 const idp=prefix+'-'+key;
 return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">
  <input class="fi" id="${idp}-creat" inputmode="decimal" placeholder="Creatinine mg/dL — مثال: 1.4" value="${esc(scr)}" oninput="ckdCalc('${prefix}','${key}')">
  <select class="fi" id="${idp}-sex" onchange="ckdCalc('${prefix}','${key}')">
   <option value="">النوع</option><option value="m"${sex==='m'?' selected':''}>ذكر</option><option value="f"${sex==='f'?' selected':''}>أنثى</option>
  </select></div><div id="${idp}-egfr"></div>`;
}
function ckdCalc(prefix,key){
 const idp=prefix+'-'+key;
 const scrEl=document.getElementById(idp+'-creat'), sexEl=document.getElementById(idp+'-sex');
 if(!scrEl)return;
 const scr=numOf(scrEl.value);
 const female=sexEl&&sexEl.value?sexEl.value==='f':null;
 let age=0;
 if(prefix==='np'){age=+((document.getElementById('npage')||{}).value||0)}
 else{const p=findPatient(curCode()||(typeof vCodeCur!=='undefined'&&vCodeCur)||(typeof chCode!=='undefined'&&chCode)||(window.__chCode||''));age=numOf(p&&p.age)||0}
 const box=document.getElementById(idp+'-egfr');
 if(box)box.outerHTML=ckdLineHTML(scr,age,female,idp);
}

function chBoxHTML(key,name){
 return `<div class="chronic-q" id="nchq-${key}" style="display:none">
  <div class="qt" dir="ltr" style="text-align:left">${esc(name)}</div>
  ${key==='other'?`<input class="fi" id="nchq-other-name" placeholder="اسم المرض — مثال: القولون العصبي" oninput="npSafetyRefresh()">`:''}
  ${key==='ckd'?ckdCardHTML('ckd','np',null):''}
  <input class="fi" id="nchq-${key}-since" placeholder="من كام سنة؟ مثال: 5 — أو 6 شهور" onblur="chSinceEcho(this)" onchange="chSinceEcho(this)">
  <div class="dd"><input class="fi" id="nchq-${key}-rxq" placeholder="العلاج — اكتب أو اختار من القايمة (تقدر تضيف أكتر من دوا)" oninput="npChronicDrugSearch('${key}',this.value)" autocomplete="off">
   <div class="ddlist" id="nchq-${key}-rxl" style="display:none"></div></div>
  <div class="chiprow" id="nchq-${key}-rxlist" style="margin:0"></div>
  <input class="fi" type="hidden" id="nchq-${key}-rx" oninput="chRxRender('${key}')">
  <div id="nchq-${key}-tx" style="font-size:12px;color:#666"></div>
  <select class="fi" id="nchq-${key}-ctrl">${ctrlOptionsHTML('')}</select>
 </div>`;
}
function npChExtraRender(){
 const eg=document.getElementById('npChExtraGrid'),eq=document.getElementById('npChExtraQs');
 if(eg)eg.innerHTML=NCHX.map((nm,i)=>`<label class="chk"><input type="checkbox" id="nchk-c${i}" onchange="npChkToggle('c${i}')"> ${esc(nm)}</label>`).join('');
 if(eq)eq.innerHTML=NCHX.map((nm,i)=>chBoxHTML('c'+i,nm)).join('');
}
function npChRender(){
 const g=document.getElementById('npChkGrid'),q=document.getElementById('npChkQs');
 if(!g||!q)return;
 g.innerHTML=CHRONIC_DEFS.map(([id,ar,en])=>`<label class="chk"><input type="checkbox" id="nchk-${id}" onchange="npChkToggle('${id}')"> ${en}</label>`).join('');
 q.innerHTML=CHRONIC_DEFS.map(([id,ar,en])=>chBoxHTML(id,en)).join('');
 NCHX=chCustomNames();
 npChExtraRender();
}
/* مرض مش في القايمة: بيتضاف، وبيفضل ظاهر المرات الجاية */
function npChAdd(){
 const el=document.getElementById('npchnew');if(!el)return;
 const nm=String(el.value||'').trim();
 if(nm.length<2){toast('اكتب اسم المرض الأول');el.focus();return}
 chCustomSave(nm);npChRender();
 const i=NCHX.findIndex(x=>chKey(x)===chKey(nm));
 if(i<0){toast('مش قادر يضيف المرض — جرّب تاني');return}
 const b=document.getElementById('nchk-c'+i);if(b){b.checked=true;npChkToggle('c'+i)}
 el.value='';npAutoSoon();
 toast('اتضاف للمرض المزمن: '+nm);
 const si=document.getElementById('nchq-c'+i+'-since');
 if(si)setTimeout(()=>{try{si.scrollIntoView({block:'center',behavior:'smooth'});si.focus()}catch(e){}},80);
}
/* الأدوية بتتخزن نص واحد مفصول بـ + زي الأول بالظبط — الخانات بقت شرائح بس */
function chRxRender(key){
 const box=document.getElementById('nchq-'+key+'-rxlist');if(!box)return;
 const hid=document.getElementById('nchq-'+key+'-rx');
 const list=chRxSplit(hid?hid.value:'');
 box.innerHTML=list.map((t,i)=>`<span class="chipbtn on" style="display:inline-flex;align-items:center;gap:6px;max-width:100%"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t)}</span><span onclick="chRxDel('${key}',${i})" style="cursor:pointer;font-weight:800;padding:0 2px">✕</span></span>`).join('');
}
function chRxSet(key,text){const hid=document.getElementById('nchq-'+key+'-rx');if(hid)hid.value=String(text==null?'':text).trim();chRxRender(key)}
function chRxAdd(key,text){
 const hid=document.getElementById('nchq-'+key+'-rx');if(!hid)return;
 const add=String(text==null?'':text).trim();if(!add)return;
 const list=chRxSplit(hid.value);
 if(!list.some(x=>medKey(x)===medKey(add)))list.push(add);
 hid.value=list.join(' + ');
 chRxRender(key);npSafetyRefresh();npAutoSoon();
}
function chRxDel(key,i){
 const hid=document.getElementById('nchq-'+key+'-rx');if(!hid)return;
 const list=chRxSplit(hid.value);list.splice(i,1);hid.value=list.join(' + ');
 chRxRender(key);npSafetyRefresh();npAutoSoon();
}
/* لو المسودة رجعت والقيم موجودة، نعلّم على المرض صاحبه */
function npChTicksFromValues(){
 const tick=key=>{const b=document.getElementById('nchk-'+key);if(!b||b.checked)return;
  const si=document.getElementById('nchq-'+key+'-since'),rx=document.getElementById('nchq-'+key+'-rx');
  if((si&&si.value.trim())||(rx&&rx.value.trim())){b.checked=true;npChkToggle(key)}};
 CHRONIC_DEFS.forEach(d=>tick(d[0]));
 NCHX.forEach((nm,i)=>tick('c'+i));
}
function npChronicCollected(){
 const out=[],seen=new Set();
 const push=(nm,si,rx,ct,extra)=>{const k=chKey(nm);if(!k||seen.has(k))return;seen.add(k);
  const row={name:nm,since:chSince(si),treatment:String(rx==null?'':rx).trim(),control:ct||''};
  if(extra){if(extra.creat!==undefined&&String(extra.creat||'').trim()!=='')row.creat=String(extra.creat).trim();if(extra.sex)row.sex=String(extra.sex)}
  out.push(row)};
 for(const [id,ar,en] of CHRONIC_DEFS){
  const b=document.getElementById('nchk-'+id);if(!b||!b.checked)continue;
  const nm=chNameFrom('nchq',id,en);if(!nm)continue;
  const si=document.getElementById('nchq-'+id+'-since'),rx=document.getElementById('nchq-'+id+'-rx'),ct=document.getElementById('nchq-'+id+'-ctrl');
  let ex=null;
  if(id==='ckd'){const _c=document.getElementById('np-ckd-creat'),_s=document.getElementById('np-ckd-sex');ex={creat:_c?_c.value:'',sex:_s?_s.value:''}}
  push(nm,si?si.value:'',rx?rx.value:'',ct?ct.value:'',ex);
 }
 NCHX.forEach((nm,i)=>{
  const b=document.getElementById('nchk-c'+i);if(!b||!b.checked)return;
  const si=document.getElementById('nchq-c'+i+'-since'),rx=document.getElementById('nchq-c'+i+'-rx'),ct=document.getElementById('nchq-c'+i+'-ctrl');
  push(nm,si?si.value:'',rx?rx.value:'',ct?ct.value:'');
 });
 return out;
}

const CHRONIC2INV={dm:'dm',htn:'htn',ihd:'ihd',hf:'hf',ckd:'ckd',asthma:'chest',thyroid:'thyroid',liver:'liver'};
let invState={};
/* ---- التحاليل المطلوبة: البحث العام هو نفس خانة الفحص على الشاشة — تكتب، تختار، والاسم يفضل مكتوب فيها ---- */
let INVMATCH={};
let INVSEL={};                                  /* التحاليل المختارة لكل خانة — الخانة بقت بحث بس، والمختار بيتحفظ من هنا */
function invInit(tid,clinic){
 invState[tid]={manual:false,clinic:clinic||null};
 const host=document.getElementById(tid+'-pick');if(!host)return;
 host.innerHTML=`<div class="chiprow" id="${tid}-invchips" style="margin-top:6px;display:none"></div>
 <select class="fi" id="${tid}-invsel" style="margin-top:6px" onchange="invState['${tid}'].manual=true;invShow('${tid}',this.value)"></select>
 <div class="chk-grid" id="${tid}-invpanel" style="margin-top:6px"></div>
 <div class="chk-grid" id="${tid}-usual" style="margin-top:6px"></div>`;
 /* اللي جاي من زيارة قديمة بيتفك شرائح، والخانة تبقى بحث بس */
 const inp0=document.getElementById(tid);
 INVSEL[tid]=inp0?invSegs(inp0.value):[];
 if(inp0)inp0.value='';
 invChipsRender(tid);
 invFreqRender(tid);
 try{invRefresh(tid)}catch(e){}
}
/* الخانة بتتكتب على شكل «تحليل - تحليل - …»؛ اللي بيتكتب دلوقتي هو آخر جزء */
function invSegs(v){return String(v==null?'':v).split(/\s+-\s+|,|\u060C|\/|\+|؛|;/).map(x=>x.trim()).filter(Boolean)}
function invQuery(tid){
 const inp=document.getElementById(tid);if(!inp)return '';
 return String(inp.value||'').trim();           /* الخانة بحث بس — المختار بيتحفظ من INVSEL */
}
/* بحث واحد في كل أقسام التحاليل، والنتايج مرتبة: المطابق بالحرف الأول */
function invMatch(t,limit){
 const out=[],seen=new Set();
 const toks=String(t||'').split(' ').filter(Boolean);
 for(const g of INVEST_GROUPS){
  const gar=g[1],tests=g[2]||[];
  const ng=nName(gar);
  for(const test of tests){
   if(seen.has(test))continue;
   const nt=nName(test);
   let ok=true;for(const k of toks){if(nt.indexOf(k)<0&&ng.indexOf(k)<0){ok=false;break}}
   if(!ok)continue;
   seen.add(test);
   let tier=4;
   if(nt===t)tier=0;
   else if(nt.startsWith(t))tier=1;
   else if(nt.split(' ').some(w=>w.startsWith(t))||ng.split(' ').some(w=>w.startsWith(t)))tier=2;
   out.push({t:test,s:gar,tier:tier});
  }
 }
 out.sort((a,b)=>a.tier-b.tier||a.t.length-b.t.length||a.t.localeCompare(b.t));
 return out.slice(0,limit||14).map(x=>({t:x.t,s:x.s}));
}
function invAll(){
 const out=[],seen=new Set();
 for(const g of INVEST_GROUPS){const tests=g[2]||[];for(const t of tests){if(seen.has(t))continue;seen.add(t);out.push({t:t,s:g[1]})}}
 return out;
}
/* ---- المختار بيتحفظ هنا، والخانة بقت بحث بس: تختار، الخانة تتفضى، والمؤشر يفضل جواها ---- */
function invSel(tid){if(!INVSEL[tid])INVSEL[tid]=[];return INVSEL[tid]}
function invSelHas(tid,test){const k=String(test||'').toLowerCase();return invSel(tid).some(function(x){return String(x).toLowerCase()===k})}
function invSelAdd(tid,test){const t=String(test==null?'':test).trim();if(!t)return;if(!invSelHas(tid,t))invSel(tid).push(t)}
function invSelDel(tid,test){const k=String(test||'').toLowerCase();INVSEL[tid]=invSel(tid).filter(function(x){return String(x).toLowerCase()!==k})}
function invChipsRender(tid){
 const el=document.getElementById(tid+'-invchips');if(!el)return;
 const l=invSel(tid);
 el.style.display=l.length?'flex':'none';
 el.innerHTML=l.map(function(t,i){return `<span class="chipbtn on" style="display:inline-flex;align-items:center;gap:6px;max-width:100%"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t)}</span><span onclick="invChipDel('${tid}',${i})" style="cursor:pointer;font-weight:800;padding:0 2px">✕</span></span>`}).join('');
}
function invChipDel(tid,i){
 const l=invSel(tid),t=l[i];if(t==null)return;
 invSelDel(tid,t);invChipsRender(tid);invFreqRender(tid);
 const sel=document.getElementById(tid+'-invsel');if(sel)invShow(tid,sel.value);
}
/* القيمة اللي بتتحفظ: نفس الشكل القديم «A - B - C» + أي نص حر لسه مكتوب في الخانة */
function invValue(tid){
 const inp=document.getElementById(tid);
 const raw=String(inp&&inp.value||'').trim();
 const free=raw?invCanon(raw)||raw:'';      /* نص مطابق لتحليل في الكتالوج بيتحفظ باسم الكتالوج */
 const out=invSel(tid).slice();
 if(free&&!out.some(function(x){return String(x).toLowerCase()===free.toLowerCase()}))out.push(free);
 return out.join(' - ');
}
function invSetValue(tid,text){
 INVSEL[tid]=invSegs(text);
 const inp=document.getElementById(tid);if(inp)inp.value='';
 invChipsRender(tid);invFreqRender(tid);
 const sel=document.getElementById(tid+'-invsel');if(sel)invShow(tid,sel.value);
}
function invRowsHTML(tid,rows){
 /* اللمس على الموبايل: بنختار من touchstart نفسه — أحيانًا الـclick مابيوصلش خالص على التليفون،
    وكانت النتيجة إن نص البحث هو اللي بيتحفظ بدل اسم التحليل. preventDefault بيمنع الـclick المكرر. */
 return rows.length?rows.map((r,i)=>`<div class="it" ontouchstart="event.preventDefault();invPickInline('${tid}',${i})" onmousedown="event.preventDefault()" onclick="invPickInline('${tid}',${i})">${esc(r.t)}<small>${esc(r.s)}</small></div>`).join('')
  :`<div class="it" style="color:#7c2d12">مفيش تحليل بالاسم ده في القايمة — كمّل كتابته في الخانة وهو هيتحفظ زي ما هو</div>`;
}
function invType(tid,showAll){
 invFreqRender(tid);
 const box=document.getElementById(tid+'-invlist');if(!box)return;
 const t=nName(invQuery(tid));
 if(!t){
  /* دوسة على الخانة من غير كتابة: القايمة الكاملة تحت إيده */
  if(!showAll){box.style.display='none';box.innerHTML='';INVMATCH[tid]=[];return}
  if(!INVEST_GROUPS.length){box.innerHTML='<div class="it">⏳ قايمة التحاليل لسه بتتحمل — استنى ثانية</div>';box.style.display='block';return}
  const all=invAll();INVMATCH[tid]=all;
  box.innerHTML=invRowsHTML(tid,all);
  box.style.display='block';box.scrollTop=0;return;
}
 if(!INVEST_GROUPS.length){box.innerHTML='<div class="it">⏳ قايمة التحاليل لسه بتتحمل — استنى ثانية</div>';box.style.display='block';return}
 const rows=invMatch(t,60);INVMATCH[tid]=rows;
 box.innerHTML=invRowsHTML(tid,rows);
 box.style.display='block';box.scrollTop=0;
}
let INVHIDE={};
function invHideLater(tid){clearTimeout(INVHIDE[tid]);INVHIDE[tid]=setTimeout(()=>{
 const b=document.getElementById(tid+'-invlist');if(b)b.style.display='none';
 invFreeCommit(tid);                                  /* نص سايبه في الخانة ومطابق لتحليل في الكتالوج؟ يتحول لاسمه الصح */
},250)}
/* لو الخانة فيها نص مطابق بالظبط لاسم تحليل في الكتالوج، بنحوّله لشرائح باسم الكتالوج نفسه */
function invCanon(s){
 const k=nName(s);if(!k)return '';
 for(const g of INVEST_GROUPS){for(const t of (g[2]||[])){if(nName(t)===k)return t}}
 return '';
}
function invFreeCommit(tid){
 const inp=document.getElementById(tid);if(!inp)return;
 const raw=String(inp.value||'').trim();if(!raw)return;
 const c=invCanon(raw);if(!c)return;
 invSelAdd(tid,c);inp.value='';
 invChipsRender(tid);invFreqRender(tid);
 const sel=document.getElementById(tid+'-invsel');if(sel)invShow(tid,sel.value);
}
function invPickInline(tid,i){
 const r=(INVMATCH[tid]||[])[i];if(!r)return;
 const inp=document.getElementById(tid);if(!inp)return;
 clearTimeout(INVHIDE[tid]);
 invSelAdd(tid,r.t);
 inp.value='';                                                 /* الخانة تتفضى عشان يكتب اللي بعده على طول */
 const box=document.getElementById(tid+'-invlist');if(box){box.style.display='none';box.innerHTML=''}
 invChipsRender(tid);
 invFreqRender(tid);
 const sel=document.getElementById(tid+'-invsel');
 if(sel)invShow(tid,sel.value);                                /* التحليل المختار بيتعلّم في قسمه */
 try{npSafetyRefresh()}catch(e){}
 try{inp.focus()}catch(e){}
}
function invSuggestIds(){
 const out=[];
 for(const cid of Object.keys(CHRONIC2INV)){
  const b=document.getElementById('nchk-'+cid)||document.getElementById('chk-'+cid);
  if(b&&b.checked&&!out.includes(CHRONIC2INV[cid]))out.push(CHRONIC2INV[cid]);}
 const dx=document.getElementById('npvdx')||document.getElementById('vdx')||document.getElementById('evdx');
 if(dx&&dx.value){const s=' '+dx.value.toLowerCase()+' ';
  for(const gid of Object.keys(INVEST_KW))if(INVEST_KW[gid].some(k=>s.includes(k))&&!out.includes(gid))out.push(gid);}
 return out;}
function invRefresh(tid){
 const st=invState[tid];if(!st)return;
 invFreqRender(tid);
 const sel=document.getElementById(tid+'-invsel');
 if(sel){
  const sug=invSuggestIds();
  const ordered=[...INVEST_GROUPS].sort((a,b)=>(sug.includes(b[0])?1:0)-(sug.includes(a[0])?1:0));
  sel.innerHTML=ordered.map(([gid,ar])=>`<option value="${gid}">${sug.includes(gid)?'⭐ ':''}${ar}</option>`).join('');
  if(!st.manual)sel.value=sug[0]||'general';
  invShow(tid,sel.value);
 }
 const box=document.getElementById(tid+'-invlist');
 if(box&&box.style.display!=='none')invType(tid);
}
function invClose(tid){const ov=document.getElementById(tid+'-invov');if(ov)ov.remove();}
function invOpen(tid){invType(tid);}
function invSearch(tid,q){const inp=document.getElementById(tid);if(inp&&q!=null)inp.value=q;invType(tid);}

/* ---- الأكثر طلبًا: من زياراته هو، آخر ١٢ شهر، بنفس كتابته ---- */
let INV_FREQ_DB=null,INV_FREQ_CACHE=null,INV_FREQ_CLINIC='';
function invFreqPass(cut,clinic){
 const map=new Map();
 (DB&&DB.patients||[]).forEach(function(p){
  if(!clinic||p.clinic!==clinic)return;                       /* عيادة واحدة بس: بيانات العيادتين مش بتتخلط */
  (p.visits||[]).forEach(function(v){
  const s=String(v.inv||'');if(!s.trim())return;
  if(cut){const t=Date.parse(String(v.d||'').slice(0,10)+'T00:00:00+02:00');if(!isNaN(t)&&t<cut)return;}
  s.split(/[,\u060C\/]| - |\+/).forEach(function(raw){
   const lab=raw.trim();if(!lab||lab.length>60)return;
   const k=nName(lab);if(!k||k.length<2)return;
   let e=map.get(k);if(!e){e={k:k,n:0,v:{}};map.set(k,e);}
   e.n++;const lk=lab.toLowerCase();e.v[lk]=e.v[lk]||{lab:lab,c:0};e.v[lk].c++;
  });});});
 const out=[];
 map.forEach(function(e){
  if(e.n<2)return;
  let best=null;for(const lk in e.v){if(!best||e.v[lk].c>best.c)best=e.v[lk];}
  out.push({k:e.k,label:best.lab,n:e.n});
 });
 out.sort(function(a,b){return b.n-a.n||a.label.length-b.label.length;});
 return out;
}
function invFreq(clinic){
 if(!clinic)return [];
 if(INV_FREQ_DB===DB&&INV_FREQ_CLINIC===clinic&&INV_FREQ_CACHE)return INV_FREQ_CACHE;
 let out=invFreqPass(Date.now()-365*864e5,clinic).slice(0,10);
 if(out.length<10){
  const have={};out.forEach(function(x){have[x.k]=1;});
  invFreqPass(0,clinic).forEach(function(x){if(out.length<10&&!have[x.k])out.push(x);});
 }
 INV_FREQ_DB=DB;INV_FREQ_CLINIC=clinic;INV_FREQ_CACHE=out;return out;
}
function invFreqClinic(tid){
 const st=invState[tid];
 if(st&&st.clinic)return st.clinic;
 const sel=document.getElementById('npclinic');                 /* شاشة مريض جديد: العيادة من الخانة */
 if(sel&&sel.value)return sel.value;
 return clinicFilter!=='all'?clinicFilter:'';
}
function invFreqRender(tid){
 const el=document.getElementById(tid+'-usual');if(!el)return;
 el.innerHTML=invFreqHTML(tid);}
function invFreqHTML(tid){
 const f=invFreq(invFreqClinic(tid));if(!f.length)return '';
 const have=invSel(tid).map(function(x){return nName(x);});
 return f.map(function(x){return `<label class="chk"><input type="checkbox" ${have.indexOf(x.k)>=0?'checked':''} onchange="invTick('${tid}',this.dataset.t,this.checked)" data-t="${esc(x.label)}"> ${esc(x.label)}</label>`;}).join('');
}
function invShow(tid,gid){
 const sr=document.getElementById(tid+'-invsrch');if(sr)sr.value='';
 const g=INVEST_GROUPS.find(x=>x[0]===gid);if(!g)return;
 invFreqRender(tid);
 document.getElementById(tid+'-invpanel').innerHTML=g[2].map(t=>`<label class="chk"><input type="checkbox" ${invSelHas(tid,t)?'checked':''} onchange="invTick('${tid}',this.dataset.t,this.checked)" data-t="${t}"> ${t}</label>`).join('');}
function invTick(tid,test,on){
 if(on)invSelAdd(tid,test);else invSelDel(tid,test);
 invChipsRender(tid);invFreqRender(tid);
 const sel=document.getElementById(tid+'-invsel');
 if(sel)invShow(tid,sel.value);}
let TOKSHORT=false;
function menuRefresh(){
 const b=document.getElementById('bkline');
 if(b){
  server('apiBackupStatus').then(function(r){
   const L=(r&&r.latest)||[];
   if(L.length&&L[0].at){const d=cairoStamp(L[0].at)||'';b.textContent='آخر نسخة على Drive: '+(d?d.replace('T',' ').slice(0,16):L[0].name);}
   else b.textContent='آخر نسخة على Drive: مفيش نسخة مسجلة';
  }).catch(function(){b.textContent='آخر نسخة على Drive: مش معروفة دلوقتي'});
 }
 const t=document.getElementById('tokwarn');
 if(t)t.style.display=TOKSHORT?'block':'none';
}
const DEMO_DRUGS=[
 {n:'Gastreg 200 mg tab',d:'1 tab',f:'3 times daily before meals',t:'2 weeks',c:'GI'},
 {n:'Colona tab',d:'1 tab',f:'3 times daily',t:'2 weeks',c:'GI'},
 {n:'Visceralgine 50 mg tab',d:'1 tab',f:'3 times daily',t:'1 week',c:'GI'},
 {n:'Ganaton 50 mg tab',d:'1 tab',f:'3 times daily before meals',t:'2 weeks',c:'GI'},
 {n:'Gastrobiotic 550 mg tab',d:'1 tab',f:'3 times daily',t:'10 days',c:'GI'},
 {n:'Prucasoft syrup',d:'15 ml',f:'once daily at night',t:'2 weeks',c:'GI'},
 {n:'Rowachol cap',d:'1 cap',f:'twice daily',t:'1 month',c:'GI'},
 {n:'Controloc 40 mg tab',d:'1 tab',f:'once daily before breakfast',t:'1 month',c:'GI'},
 {n:'Antodine 40 mg tab',d:'1 tab',f:'once daily at night',t:'2 weeks',c:'GI'},
 {n:'Vona 4 mg tab',d:'1 tab',f:'twice daily',t:'5 days',c:'GI'},
 {n:'Mellitofix Met 12.5/1000 tab',d:'1 tab',f:'twice daily with meals',t:'1 month',c:'Diabetes'},
 {n:'GLimet Forte 4/1000 tab',d:'1 tab',f:'once daily with breakfast',t:'1 month',c:'Diabetes'},
 {n:'Dapablix Met 10/1000 tab',d:'1 tab',f:'once daily',t:'1 month',c:'Diabetes'},
 {n:'Vilda 50 mg tab',d:'1 tab',f:'twice daily',t:'1 month',c:'Diabetes'},
 {n:'Tresiba FlexTouch 100 u/ml',d:'per glucose log',f:'once daily at night',t:'1 month',c:'Diabetes'},
 {n:'Lantus SoloStar 100 u/ml',d:'per glucose log',f:'once daily at night',t:'1 month',c:'Diabetes'},
 {n:'Concor 5 mg tab',d:'1 tab',f:'once daily',t:'1 month',c:'Cardiac'},
 {n:'Erastapex Co 20/5 mg tab',d:'1 tab',f:'once daily',t:'1 month',c:'Cardiac'},
 {n:'Exforge 5/160 mg tab',d:'1 tab',f:'once daily',t:'1 month',c:'Cardiac'},
 {n:'Ator 20 mg tab',d:'1 tab',f:'once daily at night',t:'1 month',c:'Cardiac'},
 {n:'Aspirin Protect 100 mg tab',d:'1 tab',f:'once daily after food',t:'1 month',c:'Cardiac'},
 {n:'Medodrine 2.5 mg tab',d:'1 tab',f:'twice daily',t:'2 weeks',c:'Cardiac'},
 {n:'Septazole tab',d:'2 tabs',f:'twice daily',t:'7 days',c:'Antibiotic'},
 {n:'Zithromax 500 mg tab',d:'1 tab',f:'once daily before food',t:'3 days',c:'Antibiotic'},
 {n:'Moxiflox 400 mg tab',d:'1 tab',f:'once daily',t:'5 days',c:'Antibiotic'},
 {n:'Macrofuran 100 mg cap',d:'1 cap',f:'twice daily after food',t:'7 days',c:'Antibiotic'},
 {n:'Augmentin 1 g tab',d:'1 tab',f:'twice daily',t:'7 days',c:'Antibiotic'},
 {n:'Nanazoxid 500 mg tab',d:'1 tab',f:'twice daily',t:'3 days',c:'Antibiotic'},
 {n:'Cetal 500 mg tab',d:'1-2 tabs',f:'3 times daily when needed',t:'5 days',c:'Pain'},
 {n:'Brufen 400 mg tab',d:'1 tab',f:'twice daily after food',t:'5 days',c:'Pain'},
 {n:'Celeborg 200 mg cap',d:'1 cap',f:'once daily after food',t:'7 days',c:'Pain'},
 {n:'Catafast 50 mg sachet',d:'1 sachet',f:'twice daily after food',t:'5 days',c:'Pain'},
 {n:'Zyrtic 10 mg tab',d:'1 tab',f:'once daily at night',t:'2 weeks',c:'Allergy'},
 {n:'Histazine 10 mg tab',d:'1 tab',f:'once daily',t:'2 weeks',c:'Allergy'},
 {n:'Telfast 180 mg tab',d:'1 tab',f:'once daily',t:'2 weeks',c:'Allergy'},
 {n:'Ventolin Evohaler 100 mcg',d:'2 puffs',f:'when needed',t:'1 month',c:'Chest'},
 {n:'Ferrodudenal cap',d:'1 cap',f:'once daily before food',t:'1 month',c:'Supplements'},
 {n:'Feroglobin cap',d:'1 cap',f:'once daily after food',t:'1 month',c:'Supplements'},
 {n:'Davalindi 1000 IU tab',d:'1 tab',f:'once daily',t:'2 months',c:'Supplements'},
 {n:'Cal-Mag tab',d:'1 tab',f:'once daily',t:'1 month',c:'Supplements'},
 {n:'Neurobion ampoule IM',d:'1 ampoule',f:'every other day',t:'6 ampoules',c:'Supplements'},
 {n:'Euthyrox 75 mcg tab',d:'1 tab',f:'once daily before breakfast',t:'1 month',c:'Thyroid'},
 {n:'Vermisol 40 mg/ml susp',d:'5 ml',f:'once daily',t:'3 days then repeat after 1 week',c:'Supplements'}
];
const DEMO_PATIENTS=[
 {code:'901',clinic:'abu',name:'أحمد عبد العزيز محمود',age:54,addr:'أبوكبير - شارع الجلاء',
  hx:'No surgeries. No known drug allergy.',
  meds:'Mellitofix Met 12.5/1000 1*2 + GLimet Forte 4/1000 1*1 + Erastapex Co 20/5 1*1',
  chronic:[
   {name:'Diabetes Mellitus',since:'2021',treatment:'Mellitofix Met 12.5/1000 1*2 + GLimet Forte 4/1000 1*1',control:'Controlled - last HbA1c 7.4%'},
   {name:'Hypertension',since:'2023',treatment:'Erastapex Co 20/5 1*1',control:'Not yet controlled - last BP 150/95'}],
  visits:[
  {d:'2026-10-12',cc:'ارتفاع سكر بالتحليل - عطش وجفاف',vit:'RBS 246 mg/dL, BP 138/86, HR 84, SO2 98%',exam:'Chest: clear. Heart: S1 S2 regular. Abdomen: lax, mild epigastric tenderness.',img:'',labs:'HbA1c 8.9% - FBS 198 mg/dL - Creatinine 0.9 mg/dL',dx:'Type 2 DM - uncontrolled',inv:'Fasting & 2h PP glucose after 2 weeks - Fasting lipid profile',rx:['Mellitofix Met 12.5/1000 1*2','Davalindi 1000 1*1'],notes:'طلب صائم وفاطر بعد أسبوعين'},
  {d:'2026-11-02',cc:'متابعة سكر',vit:'FBS 148 mg/dL, BP 132/84, HR 80, SO2 98%',exam:'',img:'',labs:'FBS 148 mg/dL',dx:'Type 2 DM - improving',inv:'',rx:['Mellitofix Met 12.5/1000 1*2','GLimet Forte 4/1000 1*1'],notes:'إضافة جليميبيريد'},
  {d:'2026-11-23',cc:'متابعة سكر + ضغط 150/95',vit:'RBS 132 mg/dL, BP 150/95, HR 78, SO2 99%',exam:'Chest: clear. No lower limb edema.',img:'',labs:'HbA1c 7.4% - LDL 118 mg/dL - Creatinine 1.0 mg/dL',dx:'T2DM + HTN',inv:'Urine albumin/creatinine ratio - Fundus examination',rx:['Mellitofix Met 12.5/1000 1*2','GLimet Forte 4/1000 1*1','Erastapex Co 20/5 1*1'],notes:'بدأ علاج للضغط'}]},
 {code:'902',clinic:'abu',name:'منى السيد إبراهيم',age:31,addr:'أبوكبير - حي السلام',
  hx:'No chronic illness. Appendectomy 2018. No known drug allergy.',meds:'',
  visits:[
  {d:'2026-11-10',cc:'مغص وانتفاخ بعد الأكل مع إمساك متقطع',vit:'BP 118/76, HR 88, SO2 99%',exam:'Abdomen: soft, mild diffuse tenderness, no rebound.',img:'',labs:'',dx:'IBS - constipation predominant',inv:'CBC - Stool analysis',rx:['Gastreg 200 1*3','Colona 1*3','Prucasoft 15 ml ليلاً'],notes:'تعديل نظام الأكل'}]},
 {code:'903',clinic:'abu',name:'محمود رجب حسان',age:42,addr:'أبوكبير - شارع البحر',
  hx:'H. pylori gastritis 2024, treated. Smoker (10 cigarettes/day).',meds:'',
  visits:[
  {d:'2026-09-28',cc:'حموضة وألم أعلى البطن',vit:'BP 124/80, HR 76, SO2 98%',exam:'Epigastric tenderness.',img:'',labs:'H. pylori stool antigen: positive',dx:'GERD - H. pylori +ve',inv:'Urea breath test after treatment',rx:['Controloc 40 1*1','Augmentin 1g 1*2'],notes:''}]},
 {code:'904',clinic:'abu',name:'فاطمة الزهراء محمد',age:26,addr:'أبوكبير - عزبة الشيخ',
  hx:'No medical or surgical history of note.',meds:'Ferrodudenal 1*1',
  visits:[
  {d:'2026-11-18',cc:'إرهاق ودوخة وتساقط شعر',vit:'BP 104/68, HR 96, SO2 99%',exam:'Pallor +. Chest: clear. Heart: soft systolic murmur.',img:'',labs:'Hb 10.2 g/dL - Ferritin 9 ng/mL - MCV 74 fL',dx:'Iron deficiency anemia',inv:'CBC + ferritin after 1 month',rx:['Ferrodudenal 1*1','Davalindi 1000 1*1'],notes:''}]},
 {code:'S901',clinic:'san',name:'سعاد محمد عبد الله',age:47,addr:'سنتريس - شارع المحطة',
  hx:'No surgeries.',meds:'Euthyrox 75 mcg 1*1',
  chronic:[
   {name:'Hypothyroidism',since:'2023',treatment:'Euthyrox 75 mcg 1*1',control:'Controlled - last TSH 4.1'}],
  visits:[
  {d:'2026-10-05',cc:'زيادة وزن وخمول وإمساك',vit:'BP 126/80, HR 64, SO2 98%',exam:'No goiter. Delayed ankle reflex relaxation.',img:'',labs:'TSH 9.8 mIU/L - FT4 normal',dx:'Hypothyroidism',inv:'Repeat TSH after 6 weeks',rx:['Euthyrox 75 mcg 1*1'],notes:''},
  {d:'2026-11-16',cc:'متابعة غدة',vit:'BP 122/78, HR 72, SO2 98%',exam:'',img:'',labs:'TSH 4.1 mIU/L',dx:'Hypothyroidism - on Euthyrox',inv:'Repeat TSH after 3 months',rx:['Euthyrox 75 mcg 1*1'],notes:'TSH نزل - نفس الجرعة'}]},
 {code:'S902',clinic:'san',name:'كريم عادل مصطفى',age:19,addr:'سنتريس - شارع المدرسة',
  hx:'No chronic illness.',meds:'',
  visits:[
  {d:'2026-11-25',cc:'كحة ورشح والتهاب حلق من ٣ أيام',vit:'Temp 37.4 C, BP 110/70, HR 92, SO2 99%',exam:'Throat: congested. Chest: clear.',img:'',labs:'',dx:'Acute URTI - viral',inv:'',rx:['Cetal 500 1*3','Zyrtic 10 1*1'],notes:'لا يوجد ارتفاع حرارة حالياً'}]},
 {code:'S903',clinic:'san',name:'هالة إبراهيم السيد',age:35,addr:'سنتريس - بجوار الوحدة الصحية',
  hx:'Recurrent UTI (2 episodes in 2025).',meds:'',
  visits:[
  {d:'2026-11-20',cc:'حرقان بول وتكرار التبول',vit:'BP 112/74, HR 88, SO2 99%',exam:'Suprapubic tenderness.',img:'',labs:'',dx:'UTI',inv:'Urine analysis & culture after treatment',rx:['Macrofuran 100 1*2','Cetal 500 عند اللزوم'],notes:''}]},
 {code:'S904',clinic:'san',name:'حسن علي عبد الرحمن',age:58,addr:'سنتريس - شارع البوسطة',
  hx:'Gallstones diagnosed 2023. Type 2 DM on metformin. No surgeries.',meds:'Metformin 850 1*2',
  visits:[
  {d:'2026-11-08',cc:'حصوة مرارة بالمتابعة - مغص مراري متكرر',vit:'BP 128/82, HR 76, SO2 98%',exam:'RUQ tenderness, Murphy sign negative.',img:'Abdominal US: multiple gallstones, no wall thickening, no pericholecystic fluid.',labs:'RBS 141 mg/dL',dx:'Gallstones - biliary colic',inv:'LFTs - Surgical consultation',rx:['Rowachol 1*2','Visceralgine 50 عند المغص'],notes:''}]}
];
/* ================= DATA LAYER ================= */
let DB={patients:[],drugs:[],testMode:true};
let DRUGS=[];
let DRUGIDX=null;
function drugIdx(){
 if(DRUGIDX&&DRUGIDX.src===DRUGS&&DRUGIDX.len===DRUGS.length)return DRUGIDX;
 const arr=[];
 for(let i=0;i<DRUGS.length;i++){
  const d=DRUGS[i]||{};
  const brand=nName(d.n)||'';
  const cls=String(d.c||'');
  const gen=nName(cls.split('|')[0]||'');
  arr.push({i:i,d:d,brand:brand,bw:brand.split(' '),gen:gen,gw:gen.split(/[ ,\/]+/),all:brand+' '+gen+' '+nName(cls)});
 }
 DRUGIDX={src:DRUGS,len:DRUGS.length,arr:arr};
 return DRUGIDX;
}
/* «الحالي» اتشالت من جنب اسم المرض — الحالة بقت على سطر العلاج لوحدها */
function ctrlShort(v){
 const t=String(v||'').trim();
 if(!t)return '';
 if(/^نعم/.test(t))return 'نعم';
 if(/^لأ|^لا/.test(t))return 'لأ';
 if(/جزئي/.test(t))return 'جزئيًا';
 return t;
}
/* القايمة بتفضل مفتوحة بعد الاختيار: أول اقتراحات جاهزة للدواء اللي بعده */
function ddTopDrugs(n){
 const arr=[];
 for(let i=0;i<DRUGS.length;i++){const sc=rxFreqScore(DRUGS[i]);if(sc>0)arr.push({i:i,s:sc})}
 arr.sort((a,b)=>b.s-a.s);
 const out=arr.slice(0,n||8).map(x=>x.i);
 for(let i=0;i<DRUGS.length&&out.length<(n||8);i++){if(out.indexOf(i)<0)out.push(i)}
 return out.map(i=>DRUGS[i]);
}
function ddKeepOpen(listEl,inputEl,render){
 if(!listEl||!inputEl)return;
 listEl.innerHTML=ddTopDrugs(8).map(d=>render(DRUGS.indexOf(d))).join('');
 fitDrop(listEl,inputEl);listEl.style.display='block';listEl.scrollTop=0;
 try{inputEl.focus()}catch(e){}
}
/* ===== الأكثر وصفًا: ترتيب الاقتراحات من روشتات زياراته هو =====
   بيتبني من rx_json في كل الزيارات، وبيفضّل العيادة اللي واقف فيها (وزن ×٢)،
   وبيتحدث لوحده لما الزيارات تتغير. مفيش أي كتابة على الشيت أو قايمة الأدوية. */
let RXF={san:new Map(),abu:new Map(),dirty:true,distinct:0,hits:0};
let RXKEY=null;
function rxKeyIndex(){
 if(RXKEY&&RXKEY.len===DRUGS.length)return RXKEY;
 const full=new Map(),name=new Map();
 for(let i=0;i<DRUGS.length;i++){const d=DRUGS[i];
  const f=nName(d.n+' '+(d.d||'')+' '+(d.f||''));
  if(!full.has(f))full.set(f,i);
  const nn=nName(d.n);if(!name.has(nn))name.set(nn,i);}
 RXKEY={len:DRUGS.length,full:full,name:name};return RXKEY;
}
function rxMatchIdx(str){
 const k=rxKeyIndex();const toks=nName(str).split(' ').filter(Boolean);
 if(!toks.length)return null;
 for(const mp of [k.full,k.name]){
  for(let n=toks.length;n>=1;n--){const i=mp.get(toks.slice(0,n).join(' '));if(i!=null)return i}
 }
 return null;
}
/* بصمة بيانات الزيارات: بتتغير بس لما الزيارات أو الروشتات تتغير — عليها بنكاش الحساب */
function rxFreqKey(){
 let n=0,h=0;
 for(const p of (DB&&DB.patients)||[]){
  for(const v of (p.visits||[])){
   n++;
   const s=String(v.id||v.cvid||'')+'|'+String(v.d||'')+'|'+(v.rx==null?'':String(v.rx));
   for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
  }}
 return 'n'+n+'_h'+h;
}
function rxFreqBuild(force){
 const key=rxFreqKey();
 if(!force){
  try{
   const c=JSON.parse(localStorage.getItem('clinic_rxf')||'null');
   if(c&&c.k===key&&Array.isArray(c.san)&&Array.isArray(c.abu)){
    RXF={san:new Map(c.san),abu:new Map(c.abu),dirty:false,distinct:c.d||0,hits:c.h||0,cached:true};
    return RXF;
   }
  }catch(e){}
 }
 const san=new Map(),abu=new Map();const seen=new Set();let hits=0;
 for(const p of (DB&&DB.patients)||[]){
  const cl=p.clinic==='abu'?'abu':'san',mp=cl==='abu'?abu:san;
  for(const v of (p.visits||[])){
   const arr=Array.isArray(v.rx)?v.rx:(v.rx?[v.rx]:[]);
   for(const x of arr){
    const i=rxMatchIdx(String(x==null?'':x));if(i==null)continue;
    mp.set(i,(mp.get(i)||0)+1);seen.add(i);hits++;
   }}}
 RXF={san:san,abu:abu,dirty:false,distinct:seen.size,hits:hits,cached:false};
 try{localStorage.setItem('clinic_rxf',JSON.stringify({k:key,san:[...san],abu:[...abu],d:seen.size,h:hits}))}catch(e){}
 return RXF;
}
function curClinic(){
 try{const e=document.getElementById('npclinic');if(e&&e.value)return e.value;
  if(typeof view!=='undefined'&&view&&view.code){const p=findPatient(view.code);if(p)return p.clinic}}catch(e){}
 return 'san';
}
function rxFreqScore(d){
 if(RXF.dirty)rxFreqBuild();
 const i=DRUGS.indexOf(d);if(i<0)return 0;
 const a=RXF.san.get(i)||0,b=RXF.abu.get(i)||0;
 return curClinic()==='abu'?(b*2+a):(a*2+b);
}
function dsubF(d){const n=rxFreqScore(d);return dsub(d)+(n?' · ⭐ الأكثر وصفًا ('+n+')':'')}
/* local, ranked search: exact > brand prefix > brand word prefix > generic prefix > substring.
   matches Arabic and English, ignores diacritics and alef/ta-marbuta variants, every word must hit.
   his own most-prescribed matches come first, exact brand still wins. */
/* المادة الفعالة متخزنة جوه cat بصيغة "Generic | Category" — بناخد الجزء اللي قبل الـ| */
function drugGenOf(name){
 const nm=String(name||'').trim();if(!nm)return '';
 for(const d of DRUGS){if(d&&d.n===nm){const g=String(d.c||'').split('|')[0].trim();return g?nName(g):''}}
 return '';
}
/* بدائل = أدوية تانية بنفس المادة الفعالة، الأكثر وصفًا الأول */
function drugAlts(name,limit){
 const g=drugGenOf(name);if(!g)return [];
 const nm=String(name||'').trim();const out=[];
 for(const d of DRUGS){
  if(!d||!d.n||d.n===nm)continue;
  const c=String(d.c||'');if(c.indexOf('|')<0)continue;         /* سطر مش بالصيغة دي: ما يكسرش البحث */
  const dg=nName(c.split('|')[0].trim());if(!dg||dg!==g)continue;
  out.push(d);
 }
 out.sort((a,b)=>rxFreqScore(b)-rxFreqScore(a));
 return out.slice(0,limit||8);
}
function drugHits(q){
 const t=nName(q);if(!t)return [];
 const idx=drugIdx();const toks=t.split(' ').filter(Boolean);
 const T=[[],[],[],[],[]];
 for(const e of idx.arr){
  let ok=true;for(const k of toks){if(e.all.indexOf(k)<0){ok=false;break}}
  if(!ok)continue;
  let tier;
  if(e.brand===t)tier=0;
  else if(e.brand.startsWith(t))tier=1;
  else if(e.bw.some(w=>w.startsWith(t)))tier=2;
  else if(e.gen.startsWith(t)||e.gw.some(w=>w.startsWith(t)))tier=3;
  else tier=4;
  T[tier].push(e.d);
 }
 const out=[];
 for(let ti=0;ti<T.length;ti++){for(const d of T[ti]){out.push({d:d,tier:ti});if(out.length>=60)break}}
 if(out.length>1){
  const sc=out.map((o,k)=>({o:o,k:k,f:rxFreqScore(o.d)}));
  sc.sort((a,b)=>{
   const a0=a.o.tier===0?0:1,b0=b.o.tier===0?0:1;
   if(a0!==b0)return a0-b0;
   if(b.f!==a.f)return b.f-a.f;
   if(a.o.tier!==b.o.tier)return a.o.tier-b.o.tier;
   return a.k-b.k;});
  return sc.map(x=>x.o.d);
 }
 return out.map(x=>x.d);
}
/* القايمة المنسدلة بتطفو فوق اللي بعدها (مش بتتقص على أول سطر) */
function ddFloat(el,anchor){
 const r=(anchor||el).getBoundingClientRect();
 el.style.position='fixed';el.style.zIndex='9999';
 el.style.left=Math.round(r.left)+'px';el.style.width=Math.round(r.width)+'px';
 el.style.background='#fff';el.style.borderRadius='12px';
 el.style.boxShadow='0 12px 30px rgba(0,0,0,.25)';
 const below=window.innerHeight-r.bottom-14,above=r.top-14;
 const up=below<220&&above>below;
 const h=Math.max(150,Math.min(340,up?above:below));
 el.style.maxHeight=Math.round(h)+'px';el.style.overflowY='auto';el.style.overscrollBehavior='contain';
 el.style.top=Math.round(up?Math.max(6,r.top-h-6):r.bottom+4)+'px';
}
function ddReposition(){
 document.querySelectorAll('.ddlist').forEach(x=>{
  if(x.style.display==='none'||!x.style.display)return;
  const a=x.__anchor;if(a&&document.body.contains(a))ddFloat(x,a);
  else{x.style.display='none'}});
}
function fitDrop(el,anchor){
 try{
  if(!el)return;
  if(el.closest&&el.closest('.dd.inline')){el.style.position='';el.style.maxHeight='';el.style.overflowY='';return}
  const box=el.parentElement;
  el.__anchor=anchor||(box?box.querySelector('input'):null);
  ddFloat(el,el.__anchor);
  if(!window.__ddHooked){
   window.__ddHooked=1;
   window.addEventListener('scroll',ddReposition,true);
   window.addEventListener('resize',ddReposition);
  }
 }catch(e){}
}
function dsub(d){const g=(d.c||'').split(' | ')[0].replace(/ \[default, review\]/,'');const fl=/default, review/.test(d.c||'')?'default, review':'';return [g||'غير مصنف',d.d,d.f,d.t,fl].filter(Boolean).join(' · ');}
/* ================= OFFLINE / API LAYER (PWA) ================= */
/* ===== a drug he types that is not in the list ===== */
let ADDQ='';
let DRUGQ=(function(){try{return JSON.parse(localStorage.getItem('clinic_drugq_v1')||'[]')}catch(e){return[]}})();
function drugqSave(){try{localStorage.setItem('clinic_drugq_v1',JSON.stringify(DRUGQ))}catch(e){}}
function addDrugQueued(name){const k=nName(name);if(k&&!DRUGQ.some(x=>nName(x)===k))DRUGQ.push(String(name).trim());drugqSave()}
async function flushDrugq(){
 if(!DRUGQ.length||!isGAS)return;
 const left=[];
 for(const nm of DRUGQ){try{await addDrugToList(nm)}catch(e){left.push(nm)}}
 DRUGQ=left;drugqSave();}
let ALT_GEN='',PENDING_GEN='',NEWGEN=null,NEWADD='';
/* أدوية شبه موجودة بنفس المادة الفعالة (نفس الـ generic/class) — من الفهرس المخزّن، مفيش قراءة جديدة */
function drugAltHits(q){
 const t=nName(q);if(!t||t.length<3)return{gen:'',list:[]};
 const idx=drugIdx();
 const toks=t.split(' ').filter(k=>k.length>=3&&!/^\d+([.,]\d+)?$/.test(k)&&!/^(mg|mcg|gm|ml|iu|tab|tabs|cap|caps|syr|susp|supp|cream|oint|drop|drops|sachet|vial|amp|inj)$/.test(k));
 if(!toks.length)return{gen:'',list:[]};
 const out=[];let gen='';
 for(const e of idx.arr){
  let ok=true;for(const k of toks){if(e.all.indexOf(k)<0){ok=false;break}}
  if(!ok)continue;
  if(e.brand===t)continue;                       /* هو نفسه في القايمة */
  out.push({d:e.d,gen:e.gen});
  if(!gen&&e.gen&&e.gen.indexOf(t)>=0)gen=e.gen;
 }
 if(!gen&&out.length)gen=out[0].gen||'';
 out.sort((a,b)=>rxFreqScore(b.d)-rxFreqScore(a.d));
 return{gen:gen,list:out.slice(0,8).map(x=>x.d),total:out.length};
}
function strengthOf(s){const m=String(s||'').match(/\b\d+(?:\.\d+)?\s*(?:mg|mcg|gm|g|iu|ml|%)\b(?:\s*\/\s*\d+(?:\.\d+)?\s*(?:ml|mg|gm|g))?/i);return m?m[0]:''}
function formOf(s){const f=String(s||'').match(/\b(tab|tabs|cap|caps|syr|susp|supp|cream|oint|drop|drops|sachet|vial|amp|inj)\b/i);return f?f[1]:''}
function takeAltGen(){const g=ALT_GEN||PENDING_GEN;ALT_GEN='';PENDING_GEN='';return g}
function doseFormTxt(d){
 const s=String((d&&d.n)||'');const a=strengthOf(s),b=formOf(s);
 return [a,b].filter(Boolean).join(' · ')||String((d&&d.d)||'');}
function altFillNew(addFn,listId,i){                 /* استكمال بيانات الدوا الجديد من دوا شبه — الاسم مبيتغيرش */
 const src=DRUGS[i];if(!src)return;
 const g=String(_gen(src)||'').split('|')[0].trim();
 const dose=strengthOf(src.n)||String(src.d||'').trim();
 const form=formOf(src.n)||'';
 NEWGEN={generic:g,dose:dose,form:form};NEWADD=addFn;
 const l=document.getElementById(listId);if(!l)return;
 l.innerHTML=`<div class="it" style="background:#f1f5f9;color:#0b4a6f;font-weight:700">«${esc(ADDQ)}» — الاسم هيفضل زي ما هو</div>
  <div class="it" style="background:#f8fafc;color:#334155">البيانات بتتكمل من: ${esc(src.n)}</div>
  <div style="padding:6px 10px"><label class="fl" style="margin-top:4px">المادة الفعالة (generic)</label>
   <input class="fi" id="ndg" value="${esc(g)}" placeholder="مثال: Bisoprolol">
   <label class="fl">التركيز</label><input class="fi" id="ndd" value="${esc(dose)}" placeholder="مثال: 5 mg">
   <label class="fl">الشكل</label><input class="fi" id="ndf" value="${esc(form)}" placeholder="مثال: tab">
   <button class="btn p" style="width:100%;margin-top:8px" onclick="altSaveNew()">ضيف «${esc(ADDQ)}» بالبيانات دي</button></div>`;
 l.style.display='block';l.scrollTop=0;}
function altSaveNew(){
 const v=id=>{const e=document.getElementById(id);return e?String(e.value||'').trim():''};
 NEWGEN={generic:v('ndg'),dose:v('ndd'),form:v('ndf')};
 const fn=NEWADD;if(!fn)return;
 try{window[fn]()}catch(e){toast('حصل خطأ: '+((e&&e.message)||e))}}

function drugSimilar(q){
 const k=nName(q);if(!k)return [];
 const out=[];
 for(const d of DRUGS){if(!d||!d.n)continue;if(nSimilar(k,nName(d.n))){out.push(d);if(out.length>=3)break}}
 return out;}
/* الشكل عائلة واحدة: tab / Tablet / tabs كلهم «tab» — عشان الشكل ما يتكررش في السطر */
const FORM_FAM=[[/tablet|\btabs?\b/i,'tab'],[/capsule|\bcaps?\b/i,'cap'],[/syrup|\bsyrp?\b|susp/i,'syr'],[/ampoule|\bamp\b/i,'amp'],[/vial|inject|\binj\b/i,'vial'],[/suppositor|\bsupp\b/i,'supp'],[/sachet|\bsach\b/i,'sachet'],[/spray/i,'spray'],[/inhal|nebule/i,'inh'],[/cream/i,'cream'],[/ointment|\boint\b/i,'oint'],[/drops|\bdrop\b/i,'drop'],[/lotion/i,'lotion'],[/\bgel\b/i,'gel']];
function formFam(s){const t=String(s||'').trim();if(!t)return '';for(const p of FORM_FAM){if(p[0].test(t))return p[1]}return ''}
/* سطر الدوا: الاسم زي ما هو، وبعده الجرعة والشكل لو مش موجودين فيه خلاص.
   شيت الأدوية فيه «Tablet» والاسم نفسه فيه «tab» — من غير الفحص ده السطر بيطلع «… tab Tablet». */
function drugText(d){
 const n=String((d&&d.n)||'').replace(/\s+/g,' ').trim();if(!n)return '';
 let out=n;
 const dd=String((d&&d.d)||'').replace(/\s+/g,' ').trim();
 if(dd&&n.toLowerCase().indexOf(dd.toLowerCase())<0)out+=' '+dd;
 const ff=String((d&&d.f)||'').replace(/\s+/g,' ').trim();
 if(ff&&FREQS.indexOf(ff)<0){
  const low=out.toLowerCase(),fl=ff.toLowerCase();
  const dup=low.indexOf(fl)>=0||(formFam(ff)!==''&&formFam(out)===formFam(ff));
  if(!dup)out+=' '+ff;
 }
 return out.replace(/\s+/g,' ').trim();
}
function drugByRxStr(t){
 const k=String(t||'').replace(/\s+/g,' ').trim();if(!k)return null;
 for(const d of DRUGS){if(!d)continue;const x=(d.n+' '+(d.d||'')+' '+(d.f||'')).replace(/\s+/g,' ').trim();if(x===k||drugText(d)===k)return d}
 return null;}
function rxUnc(t){const d=drugByRxStr(t);return !!(d&&!d.c)}
function drugByExactName(n){const k=nName(n);if(!k)return null;for(const d of DRUGS){if(d&&nName(d.n)===k)return d}return null}
/* مطابقة متساهلة: نفس الماركة + نفس الشكل مهما اتكتب التركيز (0.1% / 1mg/ml / 100ml) */
const FORM_WORDS={syp:'syrup',syr:'syrup',syrp:'syrup',tab:'tablet',tabs:'tablet',cap:'capsule',caps:'capsule',susp:'suspension',soln:'solution',sol:'solution',inj:'injection',amp:'ampoule',ampoule:'ampoule',drop:'drops',sach:'sachet',supp:'suppository',sr:'sr',xr:'xr',mr:'mr'};
const UNIT_TOK=/^(\d+|\d+(ml|l|mg|g|gm|mcg|kg|iu|%)|ml|l|mg|g|gm|mcg|kg|iu|%)$/;
function nForm(s){
 const t=nName(s).split(' ').map(w=>FORM_WORDS[w]||w).filter(w=>w&&!UNIT_TOK.test(w));
 return t.join(' ').replace(/\s+/g,' ').trim()}
function drugTolerant(n){
 const k=nForm(n);if(!k)return null;
 const cand=[];
 for(const d of DRUGS){if(d&&d.n&&nForm(d.n)===k)cand.push(d)}
 if(!cand.length)return null;
 /* الأرقام بتتقري من الاسم الخام (بالكسور) — «2.5» رقم واحد مش رقمين */
 const digits=w=>{const t=arNum(String(w||'')).toLowerCase().replace(/[^\d.]/g,' ');
  return (t.match(/\d+(?:\.\d+)?/g)||[]).map(x=>String(parseFloat(x)))};
 const want=digits(n);
 if(want.length){
  /* «هو نفسه» بس لو نفس الأرقام بالحرف — قوة مختلفة تفضل دوا مختلف */
  const full=cand.filter(d=>{const have=digits(d.n);return have.length===want.length&&want.every(x=>have.includes(x))});
  if(full.length)return full[0];
  return null;
 }
 /* مفيش تركيز مكتوب خالص والقايمة فيها تركيازات: مانفترضش أول دوا — الشاشة بتقول اختار صريح */
 return cand.some(d=>digits(d.n).length)?null:cand[0]}
function rxUncName(n){const d=drugByExactName(n);return !!(d&&!d.c)}
function drugFormKey(s){
 const t=nName(s).split(' '),forms=/^(cap|caps|tab|tabs|syr|susp|supp|cream|oint|drop|drops|sr|xr|retard|plus|forte)$/;
 const digits=t.filter(w=>/\d/.test(w)).join('-'),f=t.filter(w=>forms.test(w)).sort().join('-');
 return digits+'|'+f;}
function newDrugHTML(q,pickFn,addFn,listId){
 ADDQ=String(q||'').trim();
 const sim=drugSimilar(ADDQ),kq=drugFormKey(ADDQ),tol=drugTolerant(ADDQ);
 const same=sim.filter(d=>drugFormKey(d.n)===kq),diff=sim.filter(d=>drugFormKey(d.n)!==kq);
 if(!diff.length){                                              /* same brand word, other strength or form: say so */
  const b0=nName(ADDQ).split(' ')[0];
  if(b0&&b0.length>=4){for(const d of DRUGS){if(diff.length>=3)break;if(!d||!d.n)continue;
   if(nName(d.n).split(' ')[0]===b0&&drugFormKey(d.n)!==kq)diff.push(d)}}
 }
 const addLine=`<div class="it" onpointerdown="ddRowTap(event,()=>${addFn}())" onclick="ddRowClick(()=>${addFn}())">➕ ضيف «${esc(ADDQ)}» كدوا جديد (بيانات يدوية)</div>`;
 const alt=drugAltHits(ADDQ);
 let h='';
 if(alt.list.length){
  h+=`<div class="it" style="background:#eef6ff;color:#0b4a6f;font-weight:700">🔎 أدوية شبه موجودة${alt.gen?' — '+esc(alt.gen):''}${(alt.total&&alt.total>alt.list.length)?' (أول '+alt.list.length+' من '+alt.total+')':''} — اختار واحد لاستكمال بيانات «${esc(ADDQ)}»</div>`;
  h+=alt.list.map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>altFillNew('${addFn}','${listId}',${DRUGS.indexOf(d)}))" onclick="ddRowClick(()=>altFillNew('${addFn}','${listId}',${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(doseFormTxt(d))}${d.c?' · '+esc(String(d.c).split('|')[0].trim()):''}</small></div>`).join('');
 }else if(ADDQ.length>=3){
  h+=`<div class="it" style="background:#fff7ed;color:#7c2d12">مفيش دوا شبه في القايمة — كمّل بياناته يدوي</div>`;
 }
 if(tol&&!same.some(d=>d.n===tol.n)){
  h+='<div class="it" style="background:#eef6ff;color:#0b4a6f;font-weight:700">✅ الاسم ده هو نفسه في القايمة (نفس الماركة ونفس الشكل ونفس التركيز)</div>';
  h+=`<div class="it" onpointerdown="ddRowTap(event,()=>${pickFn}(${DRUGS.indexOf(tol)}))" onclick="ddRowClick(()=>${pickFn}(${DRUGS.indexOf(tol)}))">${esc(tol.n)}<small>${esc(dsubF(tol))}</small></div>`;
 }
 const noStr=!/\d/.test(String(ADDQ||''));
 if(same.length){
  h+='<div class="it" style="background:#fff7ed;color:#7c2d12;font-weight:700">'+(noStr?'⚠ مفيش تركيز مكتوب — اختار من القايمة':'⚠ في اسم قريب في القايمة — هو نفسه؟')+'</div>';
  h+=same.map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>${pickFn}(${DRUGS.indexOf(d)}))" onclick="ddRowClick(()=>${pickFn}(${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('');
  h+=`<div class="it" onpointerdown="ddRowTap(event,()=>${addFn}())" onclick="ddRowClick(()=>${addFn}())">➕ لأ، ضيف «${esc(ADDQ)}» كدوا جديد</div>`;
 }else if(diff.length){
  /* same brand, different strength or form: never offer it as "the same one" */
  h+='<div class="it" style="background:#fff7ed;color:#7c2d12;font-weight:700">'+(noStr?'⚠ مفيش تركيز مكتوب — اختار من القايمة':'⚠ الاسم قريب بس الجرعة أو الشكل مختلف — ده دوا مختلف')+'</div>';
  h+=addLine;
  h+=diff.map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>${pickFn}(${DRUGS.indexOf(d)}))" onclick="ddRowClick(()=>${pickFn}(${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(dsub(d))} — موجود في القايمة</small></div>`).join('');
 }else{
  h+=addLine;
 }
 return h;}
function drugWaitMsg(e){
 if(e&&e.code==='OFFLINE')return 'الدوا اتسجل في الزيارة — هيتضاف للقايمة لما النت يرجع';
 if(e&&e.code==='AUTH')return 'الدوا اتسجل في الزيارة — الكود السري غلط، فمش قادر يضيفه للقايمة';
 return 'الدوا اتسجل في الزيارة — محتاج تحديث Apps Script (apiAddDrug) عشان يتضاف للقايمة';
}
async function addDrugToList(name,extra){
 const nm=String(name||'').trim();if(!nm)throw new Error('اسم فاضي');
 const ex=extra||{};
 const man=String(ex.source||'')==='manual';
 /* من الروشتة مفيش مادة فعالة خالص (كانت بتتكتب غلط في ١٣ صف من ١٣) — بتتكتب بس من الشاشة اليدوية أو لما يأكدها */
 const g=man?String(ex.generic||'').trim():'',dose=String(ex.dose||'').trim(),form=String(ex.form||'').trim();
 if(!isGAS){const d={n:nm,d:dose,f:form,t:'',c:g,a:'',m:'',u:'added-from-rx'};DRUGS.push(d);DRUGIDX=null;return d}
 const r=await server('apiAddDrug',{name:nm,generic:g,dose:dose,form:form,source:(ex&&ex.source)||''});
 if(!r||!r.n)throw new Error('مش قادر يضيف الدوا');
 const d={n:r.n,d:r.d||dose,f:r.f||form,t:r.t||'',c:r.c||g,a:r.a||'',m:r.m||'',u:r.u||'added-from-rx'};
 const i=DRUGS.findIndex(x=>x.n===d.n);
 if(i<0){DRUGS.push(d);DRUGIDX=null;return d}
 DRUGS[i]=d;DRUGIDX=null;return DRUGS[i];}
const isGAS=true;
const API_URL=(window.CLINIC_API_URL||'').trim();
const TOK_KEY='clinic_tok',Q_KEY='clinic_queue_v1',Q_BAK='clinic_queue_bak_v1';
let API_CODE='';                    /* كود السيرفر المنشور — بيحدد لو مسح الزيارة متاح */
/* الكود السري: بيتخزن ملفوف بمفتاح AES-GCM غير قابل للاستخراج (المفتاح في IndexedDB).
   ترقية تلقائية: أي قيمة قديمة نص صريح في localStorage بتتلف وتتمسح أول ما النسخة دي تشتغل — من غير ما المستخدم يعمل حاجة. */
let TOK='';
const TOK_STORE='tokbox';
function getTok(){if(TOK)return TOK;try{return localStorage.getItem(TOK_KEY)||''}catch(e){return ''}}
async function tokSeal(plain){
 try{
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(plain));
  await KV.set(TOK_STORE,{iv:Array.from(iv),ct:Array.from(new Uint8Array(ct)),key:key});
  TOK=plain;
  try{localStorage.removeItem(TOK_KEY)}catch(e){}
  return true;
 }catch(e){return false}
}
async function tokOpen(){
 try{
  const b=await KV.get(TOK_STORE);
  if(!b||!b.key||!b.ct)return '';
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b.iv)},b.key,new Uint8Array(b.ct));
  return new TextDecoder().decode(pt);
 }catch(e){return ''}
}
async function tokInit(){
 let legacy='';try{legacy=localStorage.getItem(TOK_KEY)||''}catch(e){}
 if(legacy){TOK=legacy;await tokSeal(legacy);return}      /* ترقية تلقائية من النص الصريح القديم */
 TOK=await tokOpen();
}
function apiErr(msg,code){const e=new Error(msg);e.code=code;return e}
/* small IndexedDB key-value store */
const KV={_db:null,open(){return this._db||(this._db=new Promise((res,rej)=>{const r=indexedDB.open('clinic-kv',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
 async get(k){try{const db=await this.open();return await new Promise((res,rej)=>{const t=db.transaction('kv').objectStore('kv').get(k);t.onsuccess=()=>res(t.result);t.onerror=()=>rej(t.error)})}catch(e){return undefined}},
 async set(k,v){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}};
/* ---- queue of NEW visits waiting to be uploaded. Never deleted until the server confirms. ---- */
let QUEUE=[];let syncing=false,fromCache=false,cacheAt='';
function newCvid(){const a=new Uint8Array(12);crypto.getRandomValues(a);return 'cv-'+Date.now().toString(36)+'-'+Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')}
async function queueSave(){
 const j=JSON.stringify(QUEUE);
 let lsOk=true;try{localStorage.setItem(Q_BAK,j)}catch(e){lsOk=false}
 try{await KV.set('queue',QUEUE)}catch(e){if(!lsOk){toast('⚠ مفيش مساحة للتخزين — الزيارات المعلّقة مش متسجلة على الجهاز');throw e}}
 renderSync();}
async function queueLoad(){
 let a=[];try{a=(await KV.get('queue'))||[]}catch(e){}
 let b=[];try{b=JSON.parse(localStorage.getItem(Q_BAK)||'[]')}catch(e){}
 const m=new Map();a.concat(b).forEach(x=>{if(x&&x.cvid&&!m.has(x.cvid))m.set(x.cvid,x)});
 QUEUE=Array.from(m.values()).sort((x,y)=>x.ts-y.ts);
 if(QUEUE.length!==a.length||QUEUE.length!==b.length)await queueSave();}
function pendingFor(np){return QUEUE.filter(q=>q.clinic===np.clinic&&String(q.code).toUpperCase()===String(np.code).toUpperCase()&&!q.visitDone)}
function withPending(np){
 if(!np||!np.visits)return np;
 const pq=pendingFor(np);if(!pq.length)return np;
 np.visits=np.visits.filter(v=>!v.pending);
 pq.forEach(q=>{if(!np.visits.some(v=>v.cvid===q.cvid))np.visits.push(Object.assign({},q.v,{id:'',pending:true,cvid:q.cvid,perr:q.status==='error'?q.err:''}))});
 const fl=pq.filter(q=>q.flags).pop();if(fl)np.hx=setHxFlags(np.hx,fl.flags);
 return np;}
function applyPendingAll(){DB.patients.forEach(p=>withPending(p))}
/* ---- ملف جديد اتسجل والنت واقف/ضعيف: بيتحفظ على الجهاز وبيترفع لوحده لما النت يرجع ----
   السيرفر بيرجّع نفس الملف لو الكود والاسم موجودين (addPatient_ في Code.gs)، فالرفع المتكرر آمن. */
let NEWQ=[],newqSyncing=false;
const N_KEY='clinic_newpat_v1',N_BAK='clinic_newpat_bak_v1';
function newNid(){const a=new Uint8Array(12);crypto.getRandomValues(a);return 'np-'+Date.now().toString(36)+'-'+Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')}
async function newqSave(){
 const j=JSON.stringify(NEWQ);
 let lsOk=true;try{localStorage.setItem(N_BAK,j)}catch(e){lsOk=false}
 try{await KV.set('newpat',NEWQ)}catch(e){if(!lsOk){toast('⚠ مفيش مساحة للتخزين — الملف الجديد مش متسجل على الجهاز');throw e}}
 renderSync();}
async function newqLoad(){
 let a=[];try{a=(await KV.get('newpat'))||[]}catch(e){}
 let b=[];try{b=JSON.parse(localStorage.getItem(N_BAK)||'[]')}catch(e){}
 const m=new Map();a.concat(b).forEach(x=>{if(x&&x.nid)m.set(x.nid,x)});
 NEWQ=Array.from(m.values()).sort((x,y)=>x.ts-y.ts);}
function npPendItem(clinic,code){const c=nCode(code);return NEWQ.filter(x=>x.clinic===clinic&&nCode(x.code)===c)[0]}
function npPendTag(p){const it=p&&npPendItem(p.clinic,p.code);if(!it)return '';
 return ` <span style="display:inline-block;font-size:10.5px;background:#fff7ed;color:#7c2d12;border:1px solid #fdba74;border-radius:8px;padding:1px 7px;font-weight:700">⏳ مش مرفوع${it.status==='conflict'?' — محتاج قرار':''}</span>`}
function applyPendingNew(){
 for(const it of NEWQ){
  const has=DB.patients.some(p=>p.clinic===it.clinic&&nCode(p.code)===nCode(it.code));
  if(!has)DB.patients.push({clinic:it.clinic,code:it.code,name:it.name,age:it.age,addr:it.addr,hx:it.hx,meds:it.meds,chronic:it.chronic||[],visits:[],created:it.created||todayStr(),pendingNew:true});
 }}
async function enqNew(d){
 const it={nid:newNid(),clinic:d.clinic,code:String(d.code||'').trim().toUpperCase(),name:d.name,age:d.age,addr:d.addr,hx:d.hx,meds:d.meds,chronic:d.chronic||[],created:todayStr(),ts:Date.now(),status:'pending',err:''};
 NEWQ=NEWQ.filter(x=>!(x.clinic===it.clinic&&nCode(x.code)===nCode(it.code)));
 NEWQ.push(it);
 const np={clinic:it.clinic,code:it.code,name:it.name,age:it.age,addr:it.addr,hx:it.hx,meds:it.meds,chronic:it.chronic,visits:[],created:it.created,pendingNew:true};
 replacePatient(np);                                   /* الملف يبقى في الجهاز الأول، بعدين يتحفظ على القرص */
 await newqSave();
 try{await KV.set('db',DB)}catch(e){}
 return np;
}
async function syncNewQ(){
 if(newqSyncing||!NEWQ.length||!navigator.onLine||!getTok()||!API_URL)return;
 newqSyncing=true;renderSync();
 try{
  for(const it of NEWQ.slice()){
   if(it.status==='conflict')continue;                    /* مستني قرار — مفيش محاولة تانية */
   try{
    const np0=await api('apiAddPatient',[it.clinic,{code:it.code,name:it.name,age:it.age,addr:it.addr,hx:it.hx,meds:it.meds,chronic:it.chronic||[],dupOk:true}]);
    if(np0){
     /* السيرفر بيرجّع الملف الموجود لو نفس الكود ونفس الاسم (addPatient_ idempotent):
        بنضيف عليه اللي اتكتب على الموبايل قبل ما نشيل العنصر من الطابور — مفيش حاجة بتضيع */
     let np=np0,merged=false;
     try{if(npNeedsMerge(np0,it)){const m2=await npMergeInto(it,np0);if(m2&&m2.visits){np=m2;merged=true}}}catch(_){}
     NEWQ=NEWQ.filter(x=>x.nid!==it.nid);await newqSave();
     replacePatient(np);
     try{await KV.set('db',DB)}catch(e){}
     toast(merged?('اتفتح الملف الموجود '+it.code+' — اللي كتبته اتضاف عليه'):('اترفع ملف '+String(it.name||it.code)));
    }
   }catch(e){
    if(e.code==='OFFLINE'){break}
    if(e.code==='AUTH'){it.err=e.message;await newqSave();break}
    /* الكود بقى مستخدم على السيرفر (تسجيل تليجرام/جهاز تاني): بنشوف صاحبه مين قبل أي حكم */
    if(/مستخدم بالفعل|كان مستخدم/i.test(String(e.message||''))){
     let rr='conflict';
     try{rr=await npResolveTaken(it)}catch(_){rr='conflict'}
     if(rr==='merged')continue;
     if(rr==='retry'){it.status='pending';it.err='';await newqSave();break}
     if(!it.err)it.err=e.message;
     continue;
    }
    it.status='error';it.err=e.message;
    await newqSave();
   }
  }
 }finally{newqSyncing=false;renderSync();try{syncQueue();eqFlush()}catch(e){}}
}
/* ================= كود بقى مستخدم على السيرفر والملف جاي من الموبايل =================
   نفس الاسم = نفس العيان: بنفتح الملف الموجود ونضيف عليه اللي اتكتب على الموبايل — مفيش مريض جديد ومفيش كتابة فوق حد.
   اسم مختلف = وقفة: بنعرض الاسمين والكود وصاحب القرار هو. مفيش دمج ومفيش مسح ومفيش last-write-wins. */
async function npFreshPatients(){
 const nd=await api('apiInitLight');
 if(!nd||!nd.patients)throw apiErr('رد غير مفهوم من السيرفر','SERVER');
 return nd.patients;
}
function npMergeText(a,b){                     /* نصّين: بنحتفظ بالاتنين سطر ورا سطر، من غير تكرار */
 const A=String(a==null?'':a).trim(),B=String(b==null?'':b).trim();
 if(!B)return A;if(!A)return B;
 const have=new Set(A.split('\n').map(function(x){return nName(x)}));
 const add=B.split('\n').filter(function(x){return x.trim()&&!have.has(nName(x))});
 return add.length?A+'\n'+add.join('\n'):A;
}
function npMergeChronic(a,b){                  /* الأمراض المزمنة: اتحاد — مفيش بند بيتشال */
 const out=(Array.isArray(a)?a.slice():[]);
 const seen=new Set(out.map(function(x){return nName((x&&x.n)||x||'')}));
 (Array.isArray(b)?b:[]).forEach(function(x){const k=nName((x&&x.n)||x||'');if(k&&!seen.has(k)){seen.add(k);out.push(x)}});
 return out;
}
function npNeedsMerge(sp,it){                    /* الملف اللي رجع من السيرفر فيه حاجة أقل من اللي على الموبايل؟ */
 const t=function(v){return String(v==null?'':v).trim()};
 if(nName(sp.name)!==nName(it.name))return false;
 if(t(it.hx)&&npMergeText(sp.hx,it.hx)!==t(sp.hx))return true;
 if(t(it.meds)&&npMergeText(sp.meds,it.meds)!==t(sp.meds))return true;
 if(t(it.age)&&t(sp.age)!==t(it.age))return true;
 if(t(it.addr)&&t(sp.addr)!==t(it.addr))return true;
 const ch=npMergeChronic(sp.chronic,it.chronic);
 if(JSON.stringify(ch)!==JSON.stringify(sp.chronic||[]))return true;
 return false;
}
async function npMergeInto(it,sp){
 const f={},cur={hx:String(sp.hx==null?'':sp.hx).trim(),meds:String(sp.meds==null?'':sp.meds).trim()};
 const hx=npMergeText(cur.hx,it.hx);if(hx!==cur.hx)f.hx=hx;
 const meds=npMergeText(cur.meds,it.meds);if(meds!==cur.meds)f.meds=meds;
 if(!String(sp.age||'').trim()&&String(it.age||'').trim())f.age=String(it.age).trim();
 if(!String(sp.addr||'').trim()&&String(it.addr||'').trim())f.addr=String(it.addr).trim();
 const ch=npMergeChronic(sp.chronic,it.chronic);if(JSON.stringify(ch)!==JSON.stringify(sp.chronic||[]))f.chronic=ch;
 /* حاجة مختلفة في الاتنين: بتتكتب في التاريخ المرضي بدل ما تضيع */
 const notes=[];
 if(String(sp.age||'').trim()&&String(it.age||'').trim()&&String(sp.age).trim()!==String(it.age).trim())notes.push('(من تسجيل الموبايل: السن '+String(it.age).trim()+')');
 if(String(sp.addr||'').trim()&&String(it.addr||'').trim()&&String(sp.addr).trim()!==String(it.addr).trim())notes.push('(من تسجيل الموبايل: '+String(it.addr).trim()+')');
 if(notes.length){f.hx=npMergeText(f.hx!==undefined?f.hx:cur.hx,notes.join('\n'))}
 let np=sp;
 if(Object.keys(f).length){const r=await api('apiUpdatePatient',[it.clinic,it.code,f]);if(r&&r.visits)np=r}
 return np;
}
async function npResolveTaken(it){
 const list=await npFreshPatients();
 const sp=(list||[]).filter(function(p){return p.clinic===it.clinic&&nCode(p.code)===nCode(it.code)})[0];
 if(!sp){it.status='conflict';it.err='الكود '+it.code+' مستخدم على السيرفر — محتاج قرار';await newqSave();return 'conflict'}
 if(nName(sp.name)===nName(it.name)){          /* نفس العيان: نفتح ملفه ونضيف عليه */
  const np=await npMergeInto(it,sp);
  NEWQ=NEWQ.filter(function(x){return x.nid!==it.nid});await newqSave();
  replacePatient(np);try{await KV.set('db',DB)}catch(e){}
  toast('اتفتح الملف الموجود '+it.code+' — اللي كتبته اتضاف عليه');
  try{syncQueue()}catch(e){}
  return 'merged';
 }
 it.status='conflict';
 it.err='الكود '+it.code+' مستخدم لمريض تاني — '+String(sp.name||'');
 it.owner={code:sp.code,name:sp.name,age:sp.age,addr:sp.addr,clinic:sp.clinic};
 await newqSave();
 return 'conflict';
}
async function api(fn,args,ms){
 if(!API_URL)throw apiErr('التطبيق لسه مش متوصل بالسيرفر','NOCFG');
 const tok=getTok();if(!tok)throw apiErr('محتاج الكود السري','AUTH');
 if(!navigator.onLine)throw apiErr('مفيش نت — الإجراء ده محتاج اتصال','OFFLINE');
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),ms||45000);   /* أطول من قفل السيرفر (٢٠ ثانية) */
 let r;
 try{r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:tok,fn:fn,args:args||[]}),redirect:'follow',signal:ac.signal});}
 catch(e){
  if(e&&(e.name==='AbortError'||e.code===20||/abort/i.test(String(e&&e.message))))throw apiErr('السيرفر اتأخر في الرد — مش معروف إذا اتحفظ','TIMEOUT');
  throw apiErr('مفيش اتصال بالسيرفر','OFFLINE')}
 finally{clearTimeout(tm)}
 let o;try{o=await r.json()}catch(e){throw apiErr('رد غير مفهوم من السيرفر','OFFLINE')}
 if(!o.ok){if(o.error==='AUTH')throw apiErr('الكود السري غلط','AUTH');throw apiErr(o.error||'خطأ','SERVER')}
 return o.result;}
function server(fn){const args=[].slice.call(arguments,1);return api(fn,args)}
/* ---- sync ---- */
/* زيارة فاضية = مفيش أي بيانات غير التاريخ — ماتترفعش أبداً */
function visitEmptyQ(v){
 if(!v)return true;
 const t=x=>String(x==null?'':x).trim();
 const dx=t(v.dx);
 return !(t(v.cc)||t(v.vit)||t(v.exam)||t(v.labs)||t(v.img)||t(v.inv)||(dx&&dx!=='—')||
          (Array.isArray(v.rx)&&v.rx.filter(Boolean).length)||t(v.notes));
}
async function syncQueue(){
 if(syncing||!QUEUE.length||!navigator.onLine||!getTok()||!API_URL)return;
 syncing=true;renderSync();
 let altSwitched=false;
 try{
  for(const q of QUEUE.slice()){
   if(q.delPending)continue;                             /* زيارة في نافذة التراجع — متترفعش وهي بتتمسح */
   /* ملفه لسه في طابور الملفات الجديدة: الزيارة بتستنى لحد ما الملف يترفع،
      عشان ما تتحطش على ملف مريض تاني شايل نفس الكود */
   if(NEWQ.some(function(x){return x.clinic===q.clinic&&nCode(x.code)===nCode(q.code)}))continue;
   if(!q.visitDone&&visitEmptyQ(q.v)){                   /* زيارة فاضية: تتشال من الطابور بدل ما تفضل ترفض */
    QUEUE=QUEUE.filter(x=>x.cvid!==q.cvid);await queueSave();continue;
   }
   try{
    const sentV=JSON.stringify(q.v);
    let np=q.visitDone?null:await api('apiAddVisit',[q.clinic,q.code,{v:q.v,chronic:q.chronic||[],cvid:q.cvid}]);
    if(np){q.visitDone=true;q.sentV=sentV;q.status='pending';q.err='';await queueSave();
     try{const all=(np.visits||[]).filter(x=>x.id);
      let nv=all.filter(x=>x.d===q.v.d&&x.cc===q.v.cc).pop();          /* exact match when nothing changed */
      if(!nv)nv=all[all.length-1];                                      /* otherwise the newest row is the one just created */
      if(nv){SYNCVID[q.cvid]=nv.id;syncvidSave()}}catch(_){}}
    if(q.flags){
     const cur=np||findPatient(q.code,q.clinic);
     const hx=setHxFlags((cur&&cur.hx)||'',q.flags);
     np=await api('apiUpdatePatient',[q.clinic,q.code,{hx:hx,meds:(cur&&cur.meds)||''}]);
    }
    if(q.meds){
     const cur=np||findPatient(q.code,q.clinic);
     np=(await api('apiUpdatePatient',[q.clinic,q.code,{meds:q.meds}]))||cur;
    }
    if(q.visitDone&&q.sentV!==sentV){                 /* الزيارة اترفعت والنص اتغيّر بعدها — بنرفع التعديل قبل ما الطابور يشيلها */
     const vid=SYNCVID[q.cvid];
     if(vid){
      const np2=await api('apiUpdateVisit',[q.clinic,q.code,vid,{d:q.v.d,cc:q.v.cc,vit:q.v.vit,exam:q.v.exam,labs:q.v.labs,img:q.v.img,inv:q.v.inv,dx:q.v.dx,rx:q.v.rx,notes:q.v.notes},null]);
      q.sentV=sentV;await queueSave();
      if(np2&&np2.visits)np=np2;
     }
    }
    const still=QUEUE.find(x=>x.cvid===q.cvid);
    const unsent=(q.visitDone&&q.sentV!==sentV);      /* لسه فيه نص أحدث مرفوعش — الطابور مايشيلهاش */
    if(still&&(JSON.stringify(still.v)!==sentV||unsent)){/* اتعدلت وهي بتترفع — تفضل في الطابور للمرور الجاي */}else QUEUE=QUEUE.filter(x=>x.cvid!==q.cvid);
    await queueSave();
    if(np)replacePatient(np);
   }catch(e){
    if(e.code==='OFFLINE'){break}
    if(e.code==='AUTH'){q.err=e.message;await queueSave();break}
    /* «مفيش مريض بالكود … في …»: لو الملف موجود في العيادة التانية على الموبايل، بنحاول مرة واحدة هناك */
    const alt=['san','abu'].filter(c=>c!==q.clinic).map(c=>findPatient(q.code,c)).filter(Boolean)[0];
    if(alt&&!q._altTried){q._altTried=true;q.clinic=alt.clinic;q.status='pending';q.err='';altSwitched=true;await queueSave();continue}
    q.status='error';q.err=e.message;await queueSave();   /* kept, never dropped */
   }
  }
 }finally{syncing=false;renderSync();try{attFlush()}catch(e){}
  if(altSwitched)setTimeout(function(){try{syncQueue()}catch(e){}},60);   /* العنصر اللي اتنقل للعيادة التانية يتحاول على طول */if(view&&view.name==='patient'&&typeof go==='function'&&!document.querySelector('input:focus,textarea:focus')){}}
}
window.addEventListener('online',()=>{renderSync();syncNewQ();syncQueue();eqFlush()});
window.addEventListener('offline',renderSync);
document.addEventListener('visibilitychange',()=>{if(document.hidden)asFlush();else{syncNewQ();syncQueue();eqFlush()}});
window.addEventListener('pagehide',()=>asFlush());
setInterval(()=>{if(NEWQ.length)syncNewQ();if(QUEUE.length)syncQueue();if(EDITS.length)eqFlush();if(ATTPEND.length)attFlush()},30000);

/* ================= AUTOSAVE (groups A+B) ================= */
/* small fixed pill that shows the save state while editing */
let asbT=null;
function badge(msg,cls,autoHide){
 let b=document.getElementById('asbadge');
 if(!b){b=document.createElement('div');b.id='asbadge';document.body.appendChild(b)}
 b.className=cls||'';b.textContent=msg;b.style.display='block';b.style.opacity='1';
 const ap=document.getElementById('app');
 if(ap){if(ap.dataset.pb0===undefined)ap.dataset.pb0=ap.style.paddingBottom||'';
  requestAnimationFrame(()=>{const h=b.offsetHeight,ap2=document.getElementById('app');if(h&&ap2)ap2.style.paddingBottom=(h+24)+'px'});}
 clearTimeout(asbT);
 if(autoHide)asbT=setTimeout(()=>{b.style.opacity='0';setTimeout(()=>{if(b.style.opacity==='0')b.style.display='none'},400)},1600)}
function badgeHide(){const b=document.getElementById('asbadge');if(b)b.style.display='none';clearTimeout(asbT);
 const ap=document.getElementById('app');if(ap&&ap.dataset.pb0!==undefined)ap.style.paddingBottom=ap.dataset.pb0}
/* the autosave status line inside a form: part of the layout, so it never covers a field */
function asLine(txt,cls){
 const el=document.getElementById('asline');if(!el)return;
 el.className='asline on'+(cls?' '+cls:'');el.textContent=txt||'';
 clearTimeout(asLine._t);
 if(txt)asLine._t=setTimeout(()=>{const e=document.getElementById('asline');if(e){e.className='asline';e.textContent=''}},5000);
}
function asTime(){try{return new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
/* the same line, docked inside the sticky top bar: always visible, fixed height so nothing jumps */
function asDock(){
 const tb=document.querySelector('.topbar');if(!tb)return;
 let el=document.getElementById('asline');
 if(!el){el=document.createElement('div');el.id='asline';el.className='asline';tb.appendChild(el)}
 else if(el.parentNode!==tb)tb.appendChild(el);
}
/* ---- queue of EDITS made while offline (last value per field wins, retried like visits) ---- */
let EDITS=[],eqSyncing=false;
const E_KEY='clinic_edits_v1',E_BAK='clinic_edits_bak_v1';
function newEid(){const a=new Uint8Array(12);crypto.getRandomValues(a);return 'eq-'+Date.now().toString(36)+'-'+Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')}
async function eqSave(){
 const j=JSON.stringify(EDITS);
 let lsOk=true;try{localStorage.setItem(E_BAK,j)}catch(e){lsOk=false}
 try{await KV.set('edits',EDITS)}catch(e){if(!lsOk){toast('⚠ مفيش مساحة للتخزين — التعديلات المعلّقة مش متسجلة على الجهاز');throw e}}
 renderSync();}
async function eqLoad(){
 let a=[];try{a=(await KV.get('edits'))||[]}catch(e){}
 let b=[];try{b=JSON.parse(localStorage.getItem(E_BAK)||'[]')}catch(e){}
 const m=new Map();a.concat(b).forEach(x=>{if(x&&x.eid)m.set(x.eid,x)});
 EDITS=Array.from(m.values()).sort((x,y)=>x.ts-y.ts);}
function enqEdit(it){const old=EDITS.find(x=>x.key===it.key);if(old&&old.base)it.base=old.base;EDITS=EDITS.filter(x=>x.key!==it.key);EDITS.push(it);eqSave();renderSync()}
function applyEditToDB(it){
 const p=findPatient(it.code);if(!p||p.clinic!==it.clinic)return;
 if(it.kind==='patient'){if(it.fields.hx!=null)p.hx=it.fields.hx;if(it.fields.meds!=null)p.meds=it.fields.meds;}
 else if(it.kind==='visit'){const v=p.visits.find(x=>x.id===it.vid);if(v)Object.assign(v,it.fields);}}
function applyEditsAll(){EDITS.forEach(applyEditToDB)}
async function eqFlush(){
 if(eqSyncing||!EDITS.length||!navigator.onLine||!getTok()||!API_URL)return;
 eqSyncing=true;renderSync();
 /* جيب أحدث نسخة من السيرفر الأول عشان تعديل أقدم على الموبايل ميكتبش فوق تعديل أجدد على السيرفر */
 let fresh=null;
 try{fresh=await apiLoad()}catch(e){}
 if(!fresh||!fresh.patients){eqSyncing=false;renderSync();return}
 const sameP=(sp,f)=>Object.keys(f).every(k=>eqField(sp[k]==null?'':sp[k],f[k]==null?'':f[k]));
 const sameV=(sv,f)=>sv&&Object.keys(f).every(k=>eqField(sv[k]==null?'':sv[k],f[k]==null?'':f[k]));
 try{
  let dropped=0;
  for(const it of EDITS.slice()){
   if(it.status==='blocked')continue;                             /* v163: موقوف — مستني قرار المستخدم */
   if(it.status==='orphan')continue;                              /* مستني مراجعة الدكتور */
   if(it.status==='conflict')continue;                            /* مستني قرار المستخدم — مفيش إزعاج متكرر */
   if(npPendItem(it.clinic,it.code))continue;                     /* الملف لسه مش مرفوع — التعديل بيترفع بعد الإنشاء */
   const sp=fresh.patients.find(x=>x.clinic===it.clinic&&String(x.code).toUpperCase()===String(it.code).toUpperCase());
   if(!sp){it.status='orphan';it.err='الملف مش موجود على السيرفر — راجعه';await eqSave();continue}   /* يفضل في الطابور بحالة واضحة */
   if(it.kind==='patient'){
    /* v163: نفس بوابة الاسم عند التنفيذ — الحالة ممكن تكون اتغيرت بين اللحظة والتنفيذ */
    const _fn=String((it.fields&&it.fields.name!=null)?it.fields.name:'');
    if(_fn.trim()&&nName(_fn)!==nName(sp.name==null?'':sp.name)){
     it.status='blocked';it.err='الكود '+it.code+' مسجل باسم '+String(sp.name||'')+' — الاسم في الطابور مختلف، مش هيتكتب';await eqSave();continue}
    /* v163: ممنوع حقل فاضي يمسح قيمة موجودة */
    const _f={};
    Object.keys(it.fields||{}).forEach(function(k){const v=it.fields[k];
     if(k==='chronic'){if(Array.isArray(v)&&v.length)_f[k]=v;return}
     if(String(v==null?'':v).trim()!=='')_f[k]=v});
    if(!Object.keys(_f).length){EDITS=EDITS.filter(x=>x.eid!==it.eid);await eqSave();continue}
    it.fields=_f;
   }
   const sv=it.kind==='visit'?(sp.visits||[]).find(x=>x.id===it.vid):null;
   const already=it.kind==='patient'?sameP(sp,it.fields):sameV(sv,it.fields);
   let conflict=false;
   if(it.kind==='patient'&&!it.force){
    /* مقارنة بالحقول اللي شفناها آخر مرة من السيرفر — مش بساعة الجهاز */
    const snap=it.snap||(it.base&&Object.keys(it.base).length?it.base:null);
    if(snap)conflict=Object.keys(it.fields).some(k=>String(sp[k]==null?'':sp[k])!==String(snap[k]==null?'':snap[k])&&String(sp[k]==null?'':sp[k])!==String(it.fields[k]==null?'':it.fields[k]));
   }else if(it.kind!=='patient'){
    if(!sv)conflict=true;                                          /* الزيارة مش موجودة على السيرفر */
    else if(it.base)conflict=!sameV(sv,it.base);
    if(conflict&&sv)it.confFields0={d:String(sv.d||''),cc:String(sv.cc||''),vit:String(sv.vit||''),exam:String(sv.exam||''),labs:String(sv.labs||''),img:String(sv.img||''),inv:String(sv.inv||''),dx:String(sv.dx||''),rx:sv.rx||[],notes:String(sv.notes||'')};
   }
   if(already){EDITS=EDITS.filter(x=>x.eid!==it.eid);await eqSave();continue}
   if(conflict){
    const _same=dropSameTxt(it.confFields0||(sv?{cc:String(sv.cc||''),labs:String(sv.labs||''),dx:String(sv.dx||'')}:{}),it.fields);
    if(!Object.keys(_same.fields).length){it.base=null;it.status='pending';await eqSave();continue}
    it.status='conflict';it.confFields=_same.fields;
    await eqSave();confBar(sp,sv||{id:it.vid},_same.fields,it);replacePatient(sp);continue}
   try{
    const np=it.kind==='patient'?await api('apiUpdatePatient',[it.clinic,it.code,it.fields]):await api('apiUpdateVisit',[it.clinic,it.code,it.vid,it.fields,it.base||null]);
    if(np&&np.conflict){
     const _own=dropOurOwn(it.key,np.fields);
     if(!Object.keys(_own.fields).length){it.base=null;it.status='pending';await eqSave();continue}  /* كتابتنا إحنا */
     it.status='conflict';it.confFields=_own.fields;await eqSave();
     const _p=DB.patients.find(x=>x.clinic===it.clinic&&String(x.code).toUpperCase()===String(it.code).toUpperCase());
     const _v=_p?(_p.visits||[]).find(x=>x.id===it.vid):null;confBar(_p||{clinic:it.clinic,code:it.code},_v||{id:it.vid},np.fields||{},it);continue}
    EDITS=EDITS.filter(x=>x.eid!==it.eid);await eqSave();
    lwSet(it.key,it.fields||{});
    if(np){replacePatient(np);const fi=fresh.patients.findIndex(x=>x.clinic===np.clinic&&String(x.code).toUpperCase()===String(np.code).toUpperCase());if(fi>=0)fresh.patients[fi]=np}
   }catch(e){
    if(e.code==='OFFLINE'){break}
    if(e.code==='AUTH'){it.status='error';it.err=e.message;await eqSave();break}
    it.status='error';it.err=e.message;await eqSave();
   }
  }
  /* التعديلات المتعارضة بتفضل في الطابور لحد ما المستخدم يختار — مفيش تجاهل صامت */
 }finally{eqSyncing=false;renderSync()}
}
/* ---- one active autosave session ---- */
let AS=null;
function fieldsEq(a,b){const ka=Object.keys(a).sort(),kb=Object.keys(b).sort();if(ka.length!==kb.length)return false;return ka.every((k,i)=>k===kb[i]&&JSON.stringify(a[k])===JSON.stringify(b[k]))}
function undoShow(on){const b=document.getElementById('asundo');if(b)b.style.display=on?'':'none'}
function asSet(s){if(AS&&AS.key!==s.key)asFlush();if(AS&&AS.key===s.key)return;AS=s;AS.timer=null;AS.busy=false;AS.dirty=false;AS.pend=null}
function asFlush(){if(!AS)return;clearTimeout(AS.timer);const s=AS;AS=null;if(s.busy){s.dead=true;return}if(s.dirty){const f=s.read();s.dead=true;asCommit(s,f)}else s.dead=true}
function asChanged(){
 if(!AS)return;
 if(AS.valid&&!AS.valid()){clearTimeout(AS.timer);AS.dirty=false;badge(AS.badmsg||'راجع البيانات','err');return}
 const f=AS.read();
 if(AS.guard&&!AS.guard(f))return;
 if(fieldsEq(f,AS.base)){AS.dirty=false;clearTimeout(AS.timer);undoShow(false);badgeHide();return}
 AS.dirty=true;undoShow(true);
 badge('⏳ بيحفظ…','');
 clearTimeout(AS.timer);AS.timer=setTimeout(()=>asCommit(),1500)}
function asUndo(){if(!AS||!AS.snap)return;AS.write(AS.snap);asChanged()}
async function asCommit(sess,pref){
 sess=sess||AS;if(!sess)return;
 const f=pref||sess.read();
 if(fieldsEq(f,sess.base)){sess.dirty=false;if(sess===AS){undoShow(false);badgeHide()}return}
 if(sess.busy){sess.pend=f;return}
 sess.busy=true;sess.dirty=false;
 const pf=sess.toFields?sess.toFields(f):f;
 const show=sess===AS&&!sess.dead;
 if(show)badge('⏳ بيحفظ…','');
 try{
  const np=await sess.commit(pf);
  if(np&&np.conflict){
   const _own=dropOurOwn(sess.key,np.fields);
   if(!Object.keys(_own.fields).length){                 /* كله كتابتنا إحنا: نعيد بقاعدة محدّثة، مفيش بانر */
    sess.base=f;sess.busy=false;sess.dirty=false;
    vRebaseFrom(findPatient(sess.code)||{});
    if(!sess._retry){sess._retry=1;setTimeout(()=>{try{asCommit(sess,f)}catch(e){}},60)}
    return}
   const _same=dropSameTxt(_own.fields,pf);
   if(!Object.keys(_same.fields).length){                     /* نفس النص بمسافات/سطور مختلفة = مش تعارض */
    try{const np2=await server('apiUpdateVisit',sess.clinic,String(sess.code).toUpperCase(),sess.vid,pf,null);
     if(np2&&np2.visits){replacePatient(np2);sess.base=f;sess.busy=false;sess.dirty=false;lwSet(sess.key,pf);badge('✓ تم الحفظ','ok',true);return}}catch(e){}
    sess.base=f;sess.busy=false;sess.dirty=false;return}
   const _p=findPatient(sess.code);const _v=_p?(_p.visits||[]).find(x=>x.id===sess.vid):null;
   const _mine={eid:newEid(),key:sess.key,kind:sess.kind,clinic:sess.clinic,code:String(sess.code).toUpperCase(),vid:sess.vid||null,fields:pf,confFields:_same.fields,allFields:pf,base:null,ts:Date.now(),status:'conflict',err:''};
   enqEdit(_mine);                                            /* التعديل مايضيعش لو خرج من الشاشة */
   confBar(_p||{clinic:sess.clinic,code:sess.code},_v||{id:sess.vid},_same.fields||{},_mine);
   sess.base=f;sess.busy=false;if(show)badge('⚠ اتعدلت من جهاز تاني','err');return}
  if(np)replacePatient(np);
  lwSet(sess.key,pf);
  sess.base=f;
  if(sess.pend){const p2=sess.pend;sess.pend=null;sess.busy=false;asCommit(sess,p2);return}
  sess.busy=false;
  if(show){undoShow(true);badge('✓ تم الحفظ','ok',true)}
 }catch(e){
  if(sess.applyLocal)try{sess.applyLocal(pf)}catch(_){}
  enqEdit({eid:newEid(),key:sess.key,kind:sess.kind,clinic:sess.clinic,code:sess.code,vid:sess.vid||null,fields:pf,base:(sess.toFields?sess.toFields(sess.base):sess.base),ts:Date.now(),status:e.code==='OFFLINE'?'pending':'error',err:e.code==='OFFLINE'?'':String(e.message||e)});
  sess.base=f;
  if(sess.pend){const p2=sess.pend;sess.pend=null;sess.busy=false;asCommit(sess,p2);return}
  sess.busy=false;
  if(show)badge(e.code==='OFFLINE'?'⚠ هيتحفظ لما النت يرجع':'⚠ في مشكلة — هيتسجل لوحده','off');
 }
}
/* ask once before emptying a field that had text; declined = revert to last saved value */
function emptyGuard(map){
 return function(f){
  for(const k in map){
   if((AS.snap[k]||'').trim()&&!String(f[k]||'').trim()&&!AS['ok_'+k]){
    if(!confirm('الخانة دي كانت فيها كلام وهتتمسح. متأكد؟')){AS.write(AS.base);return false}
    AS['ok_'+k]=true;}}
  return true}}
function planNotes(oldNotes,t){
 let lines=String(oldNotes||'').split('\n'),done=false,out=[];
 for(const l of lines){if(/^\s*Plan:/i.test(l)){if(!done&&t){out.push('Plan: '+t)}done=true}else out.push(l)}
 if(!done&&t)out.unshift('Plan: '+t);
 return out.join('\n')}
function medsOf(v){const m=String((v&&v.notes)||'').match(/^\s*Meds:\s*(.+)$/mi);return m?m[1].trim():''}
function medsNotes(oldNotes,t){
 let lines=String(oldNotes||'').split('\n'),done=false,out=[];
 for(const l of lines){if(/^\s*Meds:/i.test(l)){if(!done&&t){out.push('Meds: '+t)}done=true}else out.push(l)}
 if(!done&&t)out.unshift('Meds: '+t);
 return out.join('\n')}
/* regular vs temporary on a picked drug: a suffix on the rx line, never a new sheet column */
function rxKindOf(txt){
 const s=String(txt||'');const m=s.match(/^(.*?)\s+\u2014\s+(\u0645\u0646\u062a\u0638\u0645|\u0645\u0624\u0642\u062a)(?:\s+(.*))?$/);
 if(!m)return {t:s.trim(),reg:false,tmp:false,dur:''};
 return {t:m[1].trim(),reg:m[2]==='\u0645\u0646\u062a\u0638\u0645',tmp:m[2]==='\u0645\u0624\u0642\u062a',dur:String(m[3]||'').trim()}}
function rxKindTxt(x){
 if(!x)return '';
 if(x.reg)return ' \u2014 \u0645\u0633\u062a\u0645\u0631';
 if(x.tmp)return ' \u2014 \u0645\u0624\u0642\u062a'+(String(x.dur||'').trim()?' '+String(x.dur).trim():'');
 return ''}
function mergeMeds(base,names){
 const parts=String(base||'').split(/\s*\+|\n/).map(x=>x.trim()).filter(Boolean);
 for(const nm of (names||[])){
  const k=nName(nm);if(!k||k.length<3)continue;
  if(!parts.some(pp=>{const q=nName(pp);return q.indexOf(k)>=0||(q.length>4&&k.indexOf(q)>=0)}))parts.push(nm);}
 return parts.join(' + ')}
/* regular meds: source of truth is the patient row (meds column), each visit keeps the copy it saw */
async function medsSync(clinic,code,text,np){
 if(text==null)return np;
 const q=findPatient(code);const cur=String((q&&q.meds)||'').trim();const nv=String(text||'').trim();
 if(nv===cur)return np;
 if(q)q.meds=nv;
 if(!isGAS)return np||q;
 try{return (await server('apiUpdatePatient',clinic,String(code).toUpperCase(),{meds:nv}))||np}
 catch(e){if(q)q.meds=cur;
  if(e.code==='OFFLINE'){enqEdit({eid:newEid(),key:'patient:'+clinic+':'+String(code).toUpperCase()+':meds',kind:'patient',clinic:clinic,code:String(code).toUpperCase(),vid:null,fields:{meds:nv},base:{meds:cur},ts:Date.now(),status:'pending',err:''});}
  return np}}
/* ================= LOCAL DRAFTS (group C creation forms, on the phone only) ================= */
let DRAFTS=(()=>{try{return JSON.parse(localStorage.getItem('clinic_drafts_v1')||'{}')}catch(e){return{}}})();
function drSave(){try{localStorage.setItem('clinic_drafts_v1',JSON.stringify(DRAFTS))}catch(e){}}
function drKey(){/* مسودة الشاشة للملف الجديد بس. شاشة الزيارة بتفتح فاضية دايماً — الزيارة بتتحفظ لوحدها،
   ومسودة قديمة كانت بتعيد نص شكوى محفوظ وتعمل زيارة وهمية. */
 if(view.name==='addpatient')return 'addpatient:'+(NPC||'new');return null}
let drT=null;
function drSoon(){const k=drKey();if(!k)return;clearTimeout(drT);drT=setTimeout(()=>drCapture(k),700)}
function drKick(e){const k=drKey();if(!k)return;const t=e&&e.target;if(t&&t.id&&(/^(npq|npvrxq|tokin)$/.test(t.id)||/-rxq$/.test(t.id)))return;drSoon()}
document.addEventListener('input',drKick);
document.addEventListener('change',drKick);
function drCapture(k){
 const o={ts:Date.now(),vals:{},checks:{},npItems:(typeof npItems!=='undefined'?npItems:[]).map(function(m){return (m&&typeof m==='object')?m:{n:String(m||'')}}),npvRx:(typeof npvRx!=='undefined'?npvRx:[]).map(x=>({n:x.n,t:x.t,note:x.note,freq:x.freq,when:x.when,al:x.al,fixm:x.fixm,unv:x.unv,reg:x.reg,tmp:x.tmp,dur:x.dur}))};
 document.querySelectorAll('#app .fi').forEach(el=>{if(!el.id)return;if(/^(npq|npvrxq)$/.test(el.id)||/-rxq$/.test(el.id))return;
  if(el.type==='checkbox'||el.type==='radio')o.checks[el.id]=el.checked;else o.vals[el.id]=el.value;});
 DRAFTS[k]=o;drSave();}
function drClear(k){if(DRAFTS[k]){delete DRAFTS[k];drSave()}}
/* مسودة ملف اتحفظ خلاص (الكود والاسم بقوا في الملفات): تتمسح قبل ما تترجّع — «ملف جديد» بيفتح فاضي */
function npDraftGuard(k){
 const o=DRAFTS[k];if(!o||!o.vals)return;
 const c=String(o.vals.npcode||'').trim().toUpperCase(),n=nName(o.vals.npname||'');
 if(!c||!n)return;
 const hit=DB.patients.filter(function(p){return nCode(p.code)===nCode(c)})[0];
 if(hit&&nName(hit.name)===n){delete DRAFTS[k];drSave();}
}
function drRestore(k){
 const o=DRAFTS[k];if(!o)return;
 Object.keys(o.checks||{}).forEach(id=>{const el=document.getElementById(id);if(el&&el.checked!==!!o.checks[id]){el.checked=!!o.checks[id];el.dispatchEvent(new Event('change',{bubbles:true}))}});
 Object.keys(o.vals||{}).forEach(id=>{const el=document.getElementById(id);if(el){el.value=o.vals[id];el.dispatchEvent(new Event('input',{bubbles:true}))}});
 if(view.name==='addpatient'&&o.npItems&&o.npItems.length){npItems=o.npItems.map(npNormItem).filter(Boolean);npMedsHTML()}
 if(view.name==='addpatient'){try{npChTicksFromValues()}catch(e){}}
 if(o.npvRx&&o.npvRx.length){npvRx=o.npvRx.map(x=>Object.assign({},x));npvRxHTML()}
 drBanner();}
function drBanner(){
 if(document.getElementById('drbanner'))return;
 const d=document.createElement('div');d.id='drbanner';
 d.style.cssText='background:#fff7ed;border:1px solid #f59e0b;border-radius:8px;padding:8px;margin:6px 0;font-size:13px';
 d.innerHTML='↩ رجّعنا المسودة اللي كانت محفوظة على الموبايل. <button class="btn s" style="padding:2px 10px;font-size:12px" onclick="drRestart()">ابدأ من جديد</button>';
 app.prepend(d);}
function drRestart(){const k=drKey();if(k)drClear(k);render();}

/* ---- auto refresh of the patient list (home screen only, never touches forms or unsent visits) ---- */
let lastRefAt=0,refreshing=false;
function updateRef(){const el=document.getElementById('lastref');if(!el)return;
 const t=lastRefAt?new Date(lastRefAt).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'';
 el.textContent=refreshing?'⏳ بيتحدث…':(fromCache?'⚠ من النسخة المحفوظة — اضغط للتحديث':(t?'آخر تحديث '+t+' · اضغط للتحديث':''))}
let BOOTED_AT=0;
async function refreshData(manual){
 if(refreshing||syncing||!navigator.onLine||!getTok()||!API_URL)return;
 /* بعد الفتح بدقايق: الفتح نفسه جاب أحدث نسخة، فمفيش داعي لنداء تاني فورًا */
 if(!manual&&BOOTED_AT&&Date.now()-BOOTED_AT<120000&&!fromCache)return;
 if(!manual&&(document.hidden||view.name!=='home'))return;
 refreshing=true;updateRef();
 try{
  const nd=await apiLoad();
  if(!nd||!nd.patients)throw new Error('bad');
  if(view.name!=='home'&&!manual){return}
  DB=nd;dupInvalidate();try{for(const _p of DB.patients){vCapture(_p);vRebaseFrom(_p)}}catch(e){}if(!DRUGS_LOADED)DRUGS=(DB.drugs||DRUGS);setTimeout(()=>{try{drugIdx()}catch(e){}},500);applyPendingAll();applyPendingNew();applyEditsAll();
  try{await attLoadList()}catch(e){}
  try{await KV.set('db',DB);await KV.set('db_at',new Date().toISOString())}catch(e){}
  fromCache=false;lastRefAt=Date.now();lastFp='';
  if(view.name==='home'){const qi=document.getElementById('q');const q=qi?qi.value.trim().toLowerCase():'';
   const list=allPatients().filter(p=>clinicFilter==='all'||p.clinic===clinicFilter).filter(p=>!q||searchHit(p,q));
   const r=document.getElementById('results');if(r)r.innerHTML=listCards(list,q)}
  renderSync();
 }catch(e){if(manual)toast('مفيش اتصال بالسيرفر دلوقتي')}
 finally{refreshing=false;updateRef()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{try{probeTick()}catch(e){}refreshData(false)},800)});
window.addEventListener('online',()=>setTimeout(()=>refreshData(false),1500));
window.addEventListener('focus',()=>setTimeout(()=>refreshData(false),800));
/* مفيش تحديث دوري: التحديث بيحصل عند رجوع التطبيق للمقدمة، وبعد أي حفظ، ولما النت يرجع،
   وبالسحب اليدوي — عشان حصة تشغيل السيرفر اليومية متخلصش من جهاز مفتوح. */
/* ---- cheap change probe: ask for a tiny fingerprint instead of the whole dataset ---- */
let fpTimer=null,lastFp='',noVerApi=false;
async function probeTick(){
 if(noVerApi||document.hidden||view.name!=='home'||!navigator.onLine||!getTok()||!API_URL||refreshing||syncing)return;
 try{
  const fp=await api('apiVersion',[],8000);if(fp&&fp.code)API_CODE=String(fp.code);
  if(fp&&fp.tokShort)TOKSHORT=true;
  const s=JSON.stringify(fp);
  if(!lastFp){lastFp=s;return}
  if(s!==lastFp){lastFp=s;refreshData(true)}
 }catch(e){if(e&&e.code==='SERVER')noVerApi=true}
}
/* الفحص الخفيف بيتكرر كل ٦٠ ثانية، وبس وهو على الرئيسية والتطبيق في المقدمة.
   التحميل التقيل مش بيتنفذ غير لما البصمة تتغير فعلاً. */
const PROBE_MS=60000;
function startProbe(){if(fpTimer)return;fpTimer=setInterval(function(){try{probeTick()}catch(e){}},PROBE_MS);
 setTimeout(function(){try{probeTick()}catch(e){}},1500)}
/* ---- status bar + pending list ---- */
function renderSync(){
 let el=document.getElementById('syncbar');
 if(!el){el=document.createElement('div');el.id='syncbar';el.onclick=showPending;document.body.insertBefore(el,document.body.firstChild)}
 const off=!navigator.onLine,n=QUEUE.length,ne=EDITS.length,nn=NEWQ.length,er=QUEUE.filter(q=>q.status==='error'||(q.err&&!q.visitDone)).length+EDITS.filter(x=>x.status==='error').length+NEWQ.filter(x=>x.status==='error'||x.status==='conflict').length;
 let t='',c='';
 if(er){t='⚠ '+er+' عنصر محتاج مراجعة (اضغط)';c='err'}
 else if(n||ne||nn){t=(off?'📴 مفيش نت — ':'')+'⏳ '+[nn?nn+' ملف جديد':'',n?n+' زيارة':'',ne?ne+' تعديل':''].filter(Boolean).join(' و ')+' في انتظار الرفع'+(syncing||eqSyncing||newqSyncing?' (بيترفع…)':'')+' (اضغط)';c='pend'}
 else if(off){t='📴 مفيش نت — شغال من النسخة المحفوظة'+(cacheAt?' ('+cacheAt+')':'')+'. تسجيل الزيارات الجديدة شغال.';c='off'}
 else if(fromCache){t='⚠ النسخة المعروضة محفوظة من '+cacheAt+' — مش متحدثة';c='off'}
 el.className=c;el.textContent=t;el.style.display=t?'block':'none';}
function showPending(){
 if(!QUEUE.length&&!EDITS.length&&!NEWQ.length)return;
 const old=document.getElementById('pendov');if(old)old.remove();
 const ov=document.createElement('div');ov.id='pendov';
 const rows=QUEUE.map(q=>{const p=findPatient(q.code,q.clinic);
  const alt=['san','abu'].filter(c=>c!==q.clinic).map(c=>findPatient(q.code,c)).filter(Boolean)[0];
  return `<div class="pr"><b>${esc(p?p.name:q.code)}</b> <span dir="ltr">${esc(q.code)}</span> — ${fD(q.v.d)}<br><small>${q.status==='error'||(q.err&&!q.visitDone)?'⚠ '+esc(q.err||'خطأ'):(q.visitDone?'اترفعت، باقي تحديث بيانات المريض':'⏳ في انتظار الرفع')}</small>
  <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">${alt?`<button class="btn s" style="flex:0 0 auto;font-size:11.5px;padding:5px 9px" onclick="pendMoveQ('${q.cvid}','${alt.clinic}')">ارفعها على ${alt.clinic==='san'?'سنتريس':'أبوكبير'}</button>`:''}<button class="btn s" style="flex:0 0 auto;font-size:11.5px;padding:5px 9px" onclick="pendDropQ('${q.cvid}')">مسح العنصر</button></div></div>`});
 const erows=EDITS.map(it=>{const p=findPatient(it.code,it.clinic);return `<div class="pr"><b>${esc(p?p.name:it.code)}</b> <span dir="ltr">${esc(it.code)}</span> — تعديل ${it.kind==='visit'?'زيارة':'بيانات'}<br><small>${it.status==='blocked'?'⛔ '+esc(it.err||'موقوف'):it.status==='error'?'⚠ '+esc(it.err||'خطأ'):'⏳ في انتظار الحفظ'}</small>
  <div style="display:flex;gap:6px;margin-top:6px"><button class="btn s" style="flex:0 0 auto;font-size:11.5px;padding:5px 9px" onclick="pendDropE('${it.eid}')">مسح العنصر</button></div></div>`});
 const nrows=NEWQ.map(it=>`<div class="pr"><b>${esc(it.name||it.code)}</b> <span dir="ltr">${esc(it.code)}</span> — ملف جديد<br><small>${it.status==='conflict'?'⛔ '+esc(it.err||'الكود مستخدم لمريض تاني'):it.status==='error'?'⚠ '+esc(it.err||'خطأ'):'⏳ في انتظار الرفع'}</small>
  <div style="display:flex;gap:6px;margin-top:6px">${it.status==='conflict'?`<button class="btn p" style="flex:1;font-size:11.5px;padding:5px 9px" onclick="cpOpen('${it.nid}')">مين صاحب الكود؟</button>`:''}<button class="btn s" style="flex:0 0 auto;font-size:11.5px;padding:5px 9px" onclick="pendDropN('${it.nid}')">مسح العنصر</button></div></div>`);
 ov.innerHTML=`<div class="box"><h3>عناصر في انتظار الرفع (${QUEUE.length+EDITS.length+NEWQ.length})</h3>${nrows.join('')+rows.join('')+erows.join('')}<div class="bt"><button class="btn p" id="pr-retry">إعادة المحاولة</button><button class="btn s" id="pr-exp">نسخ احتياطي كنص</button><button class="btn s" id="pr-x">إغلاق</button></div><small>العناصر دي محفوظة على الموبايل ومش هتتمسح إلا لما السيرفر يأكد استلامها.</small></div>`;
 document.body.appendChild(ov);
 document.getElementById('pr-x').onclick=()=>ov.remove();
 ov.onclick=e=>{if(e.target===ov)ov.remove()};                 /* الضغط على الخلفية الغامقة بيقفل كمان */
 window.pendDropQ=function(cvid){QUEUE=QUEUE.filter(x=>x.cvid!==cvid);queueSave().then(()=>{renderSync();const o=document.getElementById('pendov');if(o)o.remove();showPending();toast('اتشال من الطابور')})};
 window.pendDropE=function(eid){EDITS=EDITS.filter(x=>x.eid!==eid);eqSave().then(()=>{renderSync();const o=document.getElementById('pendov');if(o)o.remove();showPending();toast('اتشال من الطابور')})};
 window.pendDropN=function(nid){NEWQ=NEWQ.filter(x=>x.nid!==nid);newqSave().then(()=>{renderSync();const o=document.getElementById('pendov');if(o)o.remove();showPending();toast('اتشال من الطابور')})};
 window.pendMoveQ=function(cvid,clinic){const q=QUEUE.find(x=>x.cvid===cvid);if(!q)return;q.clinic=clinic;q.status='pending';q.err='';q._altTried=true;queueSave().then(()=>{renderSync();syncQueue();const o=document.getElementById('pendov');if(o)o.remove();toast('بيترفع على '+(clinic==='san'?'سنتريس':'أبوكبير'))})};
 document.getElementById('pr-exp').onclick=async()=>{const txt=JSON.stringify({visits:QUEUE,edits:EDITS},null,1);try{await navigator.clipboard.writeText(txt);toast('اتنسخ — الصقه في رسالة لنفسك')}catch(e){const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='width:100%;height:160px';ov.querySelector('.box').appendChild(ta);ta.select()}};
 document.getElementById('pr-retry').onclick=()=>{QUEUE.forEach(q=>{if(q.status==='error'){q.status='pending';q.err=''}});EDITS.forEach(it=>{if(it.status==='error'){it.status='pending';it.err=''}});NEWQ.forEach(it=>{if(it.status==='error'){it.status='pending';it.err=''}});Promise.all([queueSave(),eqSave(),newqSave()]).then(()=>{syncNewQ();syncQueue();eqFlush()});toast('بيحاول يرفع…');ov.remove()};
}

async function wipeDevice(){
 const n=(typeof QUEUE!=='undefined'&&QUEUE.length)||0;
 let m='هيتمسح الكود السري وكل بيانات المرضى من الموبايل ده. البيانات الأصلية على Google Sheets مش هتتأثر. تكمّل؟';
 if(n)m='⚠ فيه '+n+' زيارة لسه مش مرفوعة على السيرفر وهتضيع لو مسحت. الأفضل تفتح النت وتستنى المزامنة الأول.\n\n'+m;
 if(!confirm(m))return;
 try{localStorage.removeItem(TOK_KEY);localStorage.removeItem(Q_KEY);localStorage.removeItem(Q_BAK)}catch(e){}
 try{KV.set(TOK_STORE,null)}catch(e){}
 try{const k=[];for(let i=0;i<localStorage.length;i++){const x=localStorage.key(i);if(/^clinic/i.test(x))k.push(x)}k.forEach(x=>localStorage.removeItem(x))}catch(e){}
 try{if(KV._db){(await KV._db).close()}}catch(e){}
 try{await new Promise(r=>{const q=indexedDB.deleteDatabase('clinic-kv');q.onsuccess=q.onerror=q.onblocked=()=>r()})}catch(e){}
 location.reload();
}

/* ---- file menu + delete patient (typed-code confirmation, archived on the server) ---- */
function fileMenu(code){
 const p=findPatient(code);if(!p)return;
 const old=document.getElementById('fmov');if(old)old.remove();
 const ov=document.createElement('div');ov.id='fmov';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:60;display:flex;align-items:flex-end;justify-content:center';
 ov.innerHTML=`<div style="background:#fff;width:100%;max-width:520px;border-radius:16px 16px 0 0;padding:16px"><div style="font-weight:700;margin-bottom:10px">خيارات الملف — ${esc(p.name)}</div>
  <button class="btn s" style="width:100%;margin-bottom:8px" id="fm-hx">التاريخ المرضي والعلاج المستمر</button>
  <button class="btn s" style="width:100%;margin-bottom:8px" id="fm-ch">الأمراض المزمنة</button>
  <button class="btn s" style="width:100%;margin-bottom:8px;color:#b00020" id="fm-del">🗑 حذف الملف نهائياً</button>
  <button class="btn s" style="width:100%" id="fm-x">إغلاق</button></div>`;
 document.body.appendChild(ov);
 document.getElementById('fm-x').onclick=()=>ov.remove();
 document.getElementById('fm-hx').onclick=()=>{ov.remove();go('edithx',code)};
 document.getElementById('fm-ch').onclick=()=>{ov.remove();openChronicFromMenu(code)};
 document.getElementById('fm-del').onclick=()=>{ov.remove();deleteFlow(code)};
}
function openChronicFromMenu(code){
 const p=findPatient(code);if(!p)return;
 let box=document.getElementById('chronicbox');
 if(!box){box=document.createElement('div');box.id='chronicbox';box.style.display='';box.style.cssText='margin:10px 0;padding:10px;border:1px solid rgba(0,0,0,.15);border-radius:12px';app.insertBefore(box,app.firstChild);}
 box.style.display='';box.style.margin='10px 0';box.style.padding='10px';box.style.border='1px solid rgba(0,0,0,.15)';box.style.borderRadius='12px';
 chronicEdit(code);
 box.scrollIntoView({block:'center'});}
function deleteFlow(code){
 const p=findPatient(code);if(!p)return;
 if(QUEUE.some(q=>String(q.code).toUpperCase()===String(code).toUpperCase())){toast('فيه زيارات لسه مش مرفوعة للمريض ده. استنى لما تترفع الأول');return}
 if(!navigator.onLine){toast('الحذف محتاج نت');return}
 const ov=document.createElement('div');ov.id='delov';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:70;display:flex;align-items:center;justify-content:center;padding:14px';
 ov.innerHTML=`<div style="background:#fff;width:100%;max-width:440px;border-radius:14px;padding:16px">
  <div style="font-weight:800;color:#b00020;margin-bottom:8px">⚠ حذف ملف مريض</div>
  <div style="font-size:14px;line-height:1.7"><b>${esc(p.name)}</b> — كود <b dir="ltr">${esc(p.code)}</b> — ${esc(CLINICS[p.clinic].name)}<br>هيتمسح من الشيت هو و${p.visits.length} زيارة. (بيتحفظ منه نسخة مخفية في تاب Deleted جوه شيت العيادة دي بس.)</div>
  <label class="fl">اكتب كود المريض عشان تأكد</label>
  <input class="fi" id="delcode" dir="ltr" autocomplete="off" placeholder="${esc(p.code)}" style="margin-bottom:10px">
  <div style="display:flex;gap:8px"><button class="btn s" style="flex:1" id="del-x">إلغاء</button><button class="btn p" style="flex:1;background:#b00020;opacity:.45" id="del-go" disabled>احذف نهائياً</button></div></div>`;
 document.body.appendChild(ov);
 const inp=document.getElementById('delcode'),go_=document.getElementById('del-go');
 inp.oninput=()=>{const ok=inp.value.trim().toUpperCase()===String(p.code).toUpperCase();go_.disabled=!ok;go_.style.opacity=ok?1:.45};
 document.getElementById('del-x').onclick=()=>ov.remove();
 go_.onclick=async()=>{
  if(!confirm('آخر تأكيد: حذف ملف '+p.name+' ('+p.code+') نهائياً؟'))return;
  go_.disabled=true;go_.textContent='بيتحذف…';
  try{
   await server('apiDeletePatient',p.clinic,p.code,inp.value.trim(),p.rid,p.name);
   try{await refreshData(true)}catch(e){DB.patients=DB.patients.filter(x=>!(x.clinic===p.clinic&&String(x.code).toUpperCase()===String(p.code).toUpperCase()&&(p.rid?x.rid===p.rid:true)));try{await KV.set('db',DB)}catch(e2){}}
   ov.remove();toast('اتحذف الملف');go('home');
  }catch(e){go_.disabled=false;go_.textContent='احذف نهائياً';errToast(e)}
 };
 setTimeout(()=>inp.focus(),100);
}
/* ---- مسح زيارة واحدة: مسح فعلي للصف من الشيت (السيرفر v15) ---- */
function apiVisitDelete(){
 const n=parseInt(String(API_CODE||'').replace(/[^0-9]/g,''),10);
 return n>=15;
}
/* السيرفر v17 بيحفظ نسخة كاملة من الزيارة في تاب «أرشيف» قبل ما يمسحها */
function apiVisitArchive(){
 const n=parseInt(String(API_CODE||'').replace(/[^0-9]/g,''),10);
 return n>=17;
}
/* الحفظ بكود مستخدم (قاعدة ٢) محتاج السيرفر v14 — قبل كده بيقفل زي الأول */
function apiCodeReuse(){
 const n=parseInt(String(API_CODE||'').replace(/[^0-9]/g,''),10);
 return n>=14;
}
/* ---- مسح زيارة واحدة: مسح مؤجل ١٠ ثواني بزرار «تراجع» جوه التطبيق (مفيش صندوق متصفح) ----
   الصف مبيتمسحش من الشيت غير بعد ما العشرة ثواني تخلص، فـ«تراجع» بترجّع الزيارة زي ما كانت. */
let DELPEND = null, DELT = null;
function delBar() {
  let el = document.getElementById('delbar');
  if (!el) {
    el = document.createElement('div'); el.id = 'delbar';
    el.style.cssText = 'position:fixed;left:8px;right:8px;bottom:76px;z-index:100000;background:#1f2937;color:#fff;padding:10px 12px;border-radius:12px;font-size:13px;line-height:1.5;display:flex;align-items:center;gap:10px;box-shadow:0 6px 18px rgba(0,0,0,.3);direction:rtl';
    document.body.appendChild(el);
  }
  return el;
}
function delPaint(left) {
  const el = delBar(); el.innerHTML = '';
  const t = document.createElement('div'); t.style.flex = '1';
  t.innerHTML = '🗑 اتمسحت الزيارة — لسه مش متأكدة<div style="font-size:11.5px;opacity:.85">المسح من الشيت بعد ' + left + ' ثانية</div>';
  const b = document.createElement('button'); b.className = 'btn p';
  b.style.cssText = 'padding:6px 16px;font-size:13px;white-space:nowrap';
  b.textContent = 'تراجع'; b.onclick = delUndo;
  el.appendChild(t); el.appendChild(b);
}
function visitArchive(code, k) {
  const p = findPatient(code); if (!p) return;
  const v = p.visits[k]; if (!v) return;
  if (DELPEND) delCommit();                                   /* مسح واحد في المرة: اللي قبله يتم فوراً */
  if (v.pending) {                                            /* لسه مرفعتش: مفيش صف في الشيت أصلاً */
    const q = QUEUE.find(x => x.cvid === v.cvid) || null;
    if (q) q.delPending = true;                          /* مش هتترفع وهي في نافذة التراجع */
    const ix = p.visits.indexOf(v);
    p.visits.splice(ix, 1);
    DELPEND = { kind: 'pending', code: p.code, clinic: p.clinic, v: v, ix: ix, q: q };
  } else {
    if (!navigator.onLine) { toast('المسح محتاج نت'); return }
    if (!apiVisitDelete()) { toast('المسح محتاج تحديث السيرفر — كلم اللي بيظبطه'); return }
    const ix = p.visits.indexOf(v);
    p.visits.splice(ix, 1);
    DELPEND = { kind: 'server', code: p.code, clinic: p.clinic, v: v, ix: ix };
  }
  render();
  let left = 10; delPaint(left);
  clearInterval(DELT);
  DELT = setInterval(() => { left--; if (left <= 0) { clearInterval(DELT); DELT = null; delCommit() } else delPaint(left) }, 1000);
}
function delUndo() {
  if (!DELPEND) return;
  clearInterval(DELT); DELT = null;
  const d = DELPEND; DELPEND = null;
  const el = document.getElementById('delbar'); if (el) el.remove();
  const p = findPatient(d.code);
  if (p) p.visits.splice(Math.min(d.ix, p.visits.length), 0, d.v);
  if (d.kind === 'pending' && d.q) { delete d.q.delPending; if (!QUEUE.some(x => x.cvid === d.q.cvid)) QUEUE.push(d.q); queueSave() }
  render(); toast('رجعت الزيارة زي ما كانت');
}
function delCommit() {
  if (!DELPEND) return;
  clearInterval(DELT); DELT = null;
  const d = DELPEND; DELPEND = null;
  const el = document.getElementById('delbar'); if (el) el.remove();
  if (d.kind === 'pending') {
    QUEUE = QUEUE.filter(x => x.cvid !== (d.q && d.q.cvid)); queueSave();
    toast('اتشالت من الموبايل'); return;
  }
  (async () => {
    try {
      const np = await server('apiDeleteVisit', d.clinic, d.code, d.v.id);
      if (np) replacePatient(np);
      EDITS = EDITS.filter(x => !String(x.key || '').startsWith('visit:' + d.clinic + ':' + String(d.code).toUpperCase() + ':' + d.v.id)); eqSave();
      try { await KV.set('db', DB) } catch (e) {}
      toast(apiVisitArchive() ? 'اتمسحت الزيارة — وفيها نسخة في الأرشيف' : 'اتمسحت الزيارة');
      render();
    } catch (e) {
      const p = findPatient(d.code);
      if (p) p.visits.splice(Math.min(d.ix, p.visits.length), 0, d.v);   /* فشل المسح: الزيارة ترجع مكانها */
      render();
      if (e && e.code === 'OFFLINE') toast('مفيش نت — الزيارة متسمحتش، ورجعت مكانها');
      else errToast(e);
    }
  })();
}
/* ---- setup screen (token typed once on the phone) ---- */
function showSetup(e){
 setTop('<div class="tt">الإعداد</div>');
 const msg=!API_URL?'التطبيق لسه مش متوصل بالسيرفر. كلّم اللي جهّزه.':(e&&e.code==='AUTH'&&getTok()?'الكود السري غلط، جرّب تاني':'اكتب الكود السري مرة واحدة على الموبايل ده');
 app.innerHTML=`<div class="card" style="padding:16px"><div class="row"><b>${esc(msg)}</b></div>${API_URL?`<input class="fi" id="tokin" type="password" autocomplete="off" placeholder="الكود السري" dir="ltr" style="margin:10px 0"><button class="btn p" id="toksave">حفظ ودخول</button>`:''}</div>`;
 const b=document.getElementById('toksave');
 if(b)b.onclick=()=>{const v=document.getElementById('tokin').value.trim();if(!v)return;localStorage.setItem(TOK_KEY,v);location.reload()};
}

function dedupePatients(){try{const seen={};const out=[];for(const p of (DB.patients||[])){const k=[p.clinic,String(p.code||'').toUpperCase(),String(p.name||''),String(p.created||'')].join('|');if(seen[k]){out[seen[k]-1]=p;continue}seen[k]=out.push(p)}if(out.length!==(DB.patients||[]).length)DB.patients=out}catch(e){}}
function allPatients(){dedupePatients();return DB.patients}
function findPatient(code,clinic){const c=String(code).trim().toUpperCase();const hit=DB.patients.filter(p=>String(p.code).toUpperCase()===c);if(!hit.length)return undefined;if(clinic){const k=hit.find(p=>p.clinic===clinic);if(k)return k}if(hit.length>1){try{const k2=CURCLINIC?hit.filter(p=>p.clinic===CURCLINIC)[0]:null;if(k2)return k2}catch(e){}}return hit[0]}
/* المريض اللي الشاشة دي مفتوحة عليه: عيادة الشاشة الأول (اللي جيت من القايمة)، وبعدين البحث العادي.
   من غير كده، كود متكرر في العيادتين بيفتح الملف الغلط والزيارة بتترفع على العيادة الغلط (٣١/١٢). */
function patOf(code){
 const c=String((view&&view.clinic)||'').trim();
 if(c){const hit=findPatient(code,c);if(hit)return hit}
 return findPatient(code)||undefined;
}
/* ===== item 7: صورة الزيارة وقت ما التطبيق شافها =====
   كل حفظ بيبعت (base) = القيم اللي كانت معروضة وقت الفتح. لو السيرفر لقى حقل اتغير
   بعد كده والقيمة الجديدة مختلفة كمان، بيرفض الكتابة ويرجّع الحقول اللي اتغيرت،
   والمستخدم بيختار: يحتفظ بنسخته ولا ياخد نسخة السيرفر. */
const VBASE=new Map();
const VLAB={cc:'الشكوى',vit:'العلامات الحيوية',exam:'الفحص',labs:'التحاليل',img:'الأشعة',inv:'المطلوب',dx:'التشخيص',notes:'الملاحظات',rx:'العلاج',d:'التاريخ'};
function vkey(p,v){return String(p.clinic)+'|'+String(p.code).toUpperCase()+'|'+String(v&&v.id)}
/* تطبيع للمقارنة بس — النص اللي بيتكتب في الشيت يفضل زي ما هو.
   بيشيل \r، ويوحّد المسافات المتكررة، ويشيل المسافات والسطور الفاضية في الآخر.
   السبب: نفس النص بمسافة زيادة أو سطر جديد في الآخر كان بيتقرا «تعارض من جهاز تاني». */
function normTxt(x){
 return String(x==null?'':x).replace(/\r\n?/g,'\n').split('\n')
  .map(function(l){return l.replace(/[ \t\u00a0]+/g,' ').trim()})
  .filter(function(l,i,a){return !(l===''&&(i===0||i===a.length-1||a[i-1]===''))})
  .join('\n').trim();
}
function sameTxt(a,b){return normTxt(a)===normTxt(b)}
function asArr(x){try{const v=typeof x==='string'?JSON.parse(x):x;return Array.isArray(v)?v:null}catch(e){return null}}
function eqField(a,b){
 const A=asArr(a),B=asArr(b);
 if(A||B){const n=v=>(v||[]).map(function(x){return normTxt(x)});return JSON.stringify(n(A))===JSON.stringify(n(B))}
 return sameTxt(a,b);
}
/* يشيل من حقول التعارض اللي السيرفر شايفها اللي هي أصلاً نفس نصنا (مسافات/سطور مختلفة) */
function dropSameTxt(flds,mine){
 const out={};let dropped=0;
 Object.keys(flds||{}).forEach(function(k){
  if(mine&&mine[k]!==undefined&&eqField(flds[k],mine[k])){dropped++;return}
  out[k]=flds[k];});
 return {fields:out,dropped:dropped};
}
function vSnap(v){const o={};for(const k of ['d','cc','vit','exam','labs','img','inv','dx','notes'])o[k]=String((v&&v[k])==null?'':v[k]);
 o.rx=Array.isArray(v&&v.rx)?(v.rx||[]).slice():[];return o}
function vCapture(p){for(const v of ((p&&p.visits)||[])){const k=vkey(p,v);if(!VBASE.has(k))VBASE.set(k,vSnap(v))}}
function vBase(p,v){const k=vkey(p,v);if(!VBASE.has(k))VBASE.set(k,vSnap(v));return VBASE.get(k)}
function vRebase(p,v){try{VBASE.set(vkey(p,v),vSnap(v))}catch(e){}}
let CONF=null;
/* آخر قيمة كتبها التطبيق ده لكل زيارة — لو السيرفر فيها نفس القيمة دي يبقى ده حفظنا إحنا مش تعديل من جهاز تاني */
const LWROTE=new Map();
function lwSet(key,pf){try{LWROTE.set(String(key),Object.assign({},pf));lwSave()}catch(e){}}
/* كتابتنا إحنا بتتحفظ على الجهاز — عشان بعد reload التطبيق يفضل عارف إنه هو اللي كتب */
function lwSave(){try{const o={};LWROTE.forEach((v,k)=>o[k]=v);localStorage.setItem('clinic_lwrote',JSON.stringify(o))}catch(e){}}
function lwLoad(){try{const o=JSON.parse(localStorage.getItem('clinic_lwrote')||'{}');Object.keys(o||{}).forEach(k=>{if(o[k]&&typeof o[k]==='object')LWROTE.set(k,o[k])})}catch(e){}}
function dropOurOwn(key,flds){
 const last=LWROTE.get(String(key))||{};const out=Object.assign({},flds||{});let dropped=0;
 Object.keys(out).forEach(k=>{if(last[k]!==undefined&&eqField(last[k],out[k])){delete out[k];dropped++}});
 return {fields:out,dropped:dropped};
}
const CONFSEEN=new Map();      /* نفس التعارض اتسأل عليه قريب؟ مانزعجوش بيه تاني */
function confBar(p,v,fields,mine){
 const _k=[p.clinic,String(p.code),String(v&&v.id),JSON.stringify(fields||{})].join('|');
 const _now=Date.now(),_prev=CONFSEEN.get(_k)||{t:0,n:0};
 if(_prev.t&&_now-_prev.t<10*60*1000&&_prev.n<2){        /* تاني مرة في ١٠ دقايق: نحلّها في الصمت */
  CONFSEEN.set(_k,{t:_now,n:_prev.n+1});
  if(mine){mine.force=true;mine.base=null;mine.status='pending';mine.err='';
   const i=EDITS.findIndex(x=>x.key===mine.key);if(i>=0)EDITS[i]=mine;else EDITS.push(mine);
   try{eqSave();eqFlush()}catch(e){}}
  try{toast('اتحفظت نسختك — في جهاز تاني لسه بيعدّل نفس الزيارة')}catch(e){}
  return;}
 CONFSEEN.set(_k,{t:_now,n:0});
 CONF={clinic:p.clinic,code:String(p.code),vid:String(v&&v.id),fields:fields||{},mine:mine};
 let el=document.getElementById('confbar');
 if(!el){el=document.createElement('div');el.id='confbar';document.body.insertBefore(el,document.body.firstChild)}
 const rows=Object.keys(CONF.fields).map(k=>'<div style="font-size:12px;margin-top:2px"><b>'+(VLAB[k]||k)+':</b> <span dir="ltr">'+esc(String(CONF.fields[k]).slice(0,90))+'</span></div>').join('');
 el.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:10000;background:#fff4d6;border:2px solid #c9a227;border-radius:12px;padding:10px 12px;box-shadow:0 10px 24px rgba(0,0,0,.25);font-size:13px;direction:rtl';
 el.innerHTML='<b>الزيارة دي اتعدلت من جهاز تاني</b><div style="color:#7a5b12;margin-top:2px">السيرفر فيه قيمة مختلفة عن اللي عندك:</div>'+rows+
  '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn p" style="flex:1;font-size:12.5px" onclick="confKeepMine()">احتفظ بنسختي</button>'+
  '<button class="btn s" style="flex:1;font-size:12.5px" onclick="confUseServer()">نسخة السيرفر</button></div>';
}
function confHide(){const el=document.getElementById('confbar');if(el)el.remove()}
function confKeepMine(){
 const c=CONF;if(!c)return;CONF=null;confHide();
 if(c.mine){c.mine.force=true;c.mine.base=null;c.mine.status='pending';c.mine.err='';
  if(c.mine.allFields)c.mine.fields=c.mine.allFields;          /* نسختي = الزيارة كلها زي ما هي في الشاشة */
  const i=EDITS.findIndex(x=>x.key===c.mine.key);if(i>=0)EDITS[i]=c.mine;else EDITS.push(c.mine);eqSave();eqFlush()}
 else toast('هيتحفظ لما تفتح الزيارة تاني');
}
function confUseServer(){
 const c=CONF;if(!c)return;CONF=null;confHide();
 if(c.mine){EDITS=EDITS.filter(x=>x.eid!==c.mine.eid);eqSave()}
 try{refreshData(true)}catch(e){}
 toast('خدت نسخة السيرفر');
}
function vRebaseFrom(np){try{for(const v of ((np&&np.visits)||[]))VBASE.set(vkey(np,v),vSnap(v))}catch(e){}}
function dupInvalidate(){DUPCACHE=null}
function addPatientLocal(np){try{RXF.dirty=true}catch(e){}
 try{np=withPending(np)}catch(e){}
 const _i=DB.patients.findIndex(function(x){return x.clinic===np.clinic&&String(x.code||'').toUpperCase()===String(np.code||'').toUpperCase()&&String(x.name||'')===String(np.name||'')&&String(x.created||'')===String(np.created||'')});
 if(_i>=0)DB.patients[_i]=np;else DB.patients.push(np);dupInvalidate();}
function replacePatient(np){try{RXF.dirty=true}catch(e){}
 vRebaseFrom(np);                       /* القاعدة بتتحدّث لآخر نسخة من السيرفر — مش لقطة وقت الفتح */
 np=withPending(np);vCapture(np);const i=DB.patients.findIndex(p=>p.clinic===np.clinic&&p.code.toUpperCase()===np.code.toUpperCase());if(i>=0)DB.patients[i]=np;else DB.patients.push(np);dupInvalidate();}
function mergeChronic(p,list){
 if(!list||!list.length)return;
 p.chronic=p.chronic||[];
 const today=todayStr();
 for(const nc of list){
  const i=p.chronic.findIndex(c=>c.name===nc.name&&!c.stop);
  if(i<0){p.chronic.push(Object.assign({start:nc.since||today,stop:''},nc));continue}
  const cur=p.chronic[i];
  if(String(cur.treatment||'').trim()!==String(nc.treatment||'').trim()){
   cur.stop=today;                                        /* القديم بيتقفل بتاريخ النهاردة، مش بيتمسح */
   p.chronic.push(Object.assign({start:today,stop:''},nc));
  }else{
   if(nc.control!==undefined)cur.control=nc.control;
   if(!cur.start)cur.start=cur.since||'';
  }}}
/* ---- تحميل مجزّأ: المرضى والزيارات الأول، وقايمة الأدوية لما تفتح شاشة فيها دوا ----
   apiInitLight بيرجع كل حاجة ما عدا الأدوية (٠٫٨٨ ميجا). لو السيرفر لسه قديم، بنرجع لـapiInit. */
let DRUGS_LOADED=false,DRUGSP=null,API_LIGHT=true;
async function apiLoad(){
 if(API_LIGHT){
  try{return await api('apiInitLight',[],30000)}
  catch(e){if(e&&e.code==='SERVER'){API_LIGHT=false}else{throw e}}
 }
 return await api('apiInit',[],30000);
}
async function ensureDrugs(){
 if(DRUGS_LOADED)return DRUGS;
 if(DRUGSP)return DRUGSP;
 DRUGSP=(async()=>{
  try{
   const list=await api('apiDrugs',[],30000);
   if(Array.isArray(list)&&list.length){
    DRUGS=list;DRUGIDX=null;DRUGS_LOADED=true;
    try{await KV.set('drugs',DRUGS)}catch(e){}
    try{const l=document.getElementById('rxlist');if(l)l.innerHTML=rxListHTML()}catch(e){}
    try{if(document.getElementById('npvrxlist'))npvRxHTML()}catch(e){}
    /* القايمة وصلت متأخرة: نكسر الكاش ونعيد رسم بلوك السلامة وبلوك التداخلات */
    _fwMap=null;
    try{if(document.getElementById('vsafe'))vSafetyRefresh(vCodeCur)}catch(e){}
    try{if(document.getElementById('npsafe'))npSafetyRefresh()}catch(e){}
    try{if(document.getElementById('vddi'))ddiUpdate('vddi',ddiLabelsV())}catch(e){}
    try{if(document.getElementById('npddi'))ddiUpdate('npddi',ddiLabelsNP())}catch(e){}
   }
  }catch(e){}
  finally{DRUGSP=null}
  return DRUGS;
 })();
 return DRUGSP;
}
async function boot(){
 try{
  await tokInit();
  await queueLoad();
  await eqLoad();
  await newqLoad();
  lwLoad();                                   /* كتابتنا إحنا من آخر مرة — بتفضل معروفة بعد reload */
  const cached=await KV.get('db');
  /* الفتح السريع: لو في نسخة محفوظة على الجهاز، اعرضها على طول قبل أي نداء للسيرفر.
     التحديث بيحصل في الخلفية بعد الرسم، فمش بيوقف الفتح على نت الموبايل. */
  if(cached&&cached.patients&&cached.patients.length&&API_URL&&getTok()){
   DB=cached;fromCache=true;
   try{const t=await KV.get('db_at');cacheAt=t?new Date(t).toLocaleString('ar-EG',{dateStyle:'short',timeStyle:'short'}):''}catch(e){}
   DRUGS=DB.drugs||[];
   if(DRUGS.length)DRUGS_LOADED=true;
   init();renderSync();BOOTED_AT=Date.now();
  }
  try{
   if(!API_URL||!getTok())throw apiErr('setup',API_URL?'AUTH':'NOCFG');
   DB=await apiLoad();
   api('apiVersion',[],8000).then(function(vr){API_CODE=String((vr&&vr.code)||'')}).catch(function(){})
   try{await KV.set('db',DB);await KV.set('db_at',new Date().toISOString())}catch(e){}
   fromCache=false;lastRefAt=Date.now();
  }catch(e){
   if(e.message==='setup'||e.code==='NOCFG'||e.code==='AUTH'){showSetup(e);renderSync();return}
   if(cached){DB=cached;fromCache=true;const t=await KV.get('db_at');cacheAt=t?new Date(t).toLocaleString('ar-EG',{dateStyle:'short',timeStyle:'short'}):''}
   else throw e;
  }
  DRUGS=DB.drugs||[];
  if(DRUGS.length){DRUGS_LOADED=true}
  else{try{const cd=await KV.get('drugs');if(Array.isArray(cd)&&cd.length){DRUGS=cd;DRUGS_LOADED=true}}catch(e){}}   /* نسخة محفوظة للأوفلاين */
  BOOTED_AT=Date.now();
  setTimeout(()=>{try{drugIdx()}catch(e){}},500);applyPendingAll();applyPendingNew();applyEditsAll();
  setTimeout(()=>{try{rxFreqBuild()}catch(e){}},600);
  setTimeout(function(){try{attBoot()}catch(e){}},0)
 }catch(e){toast('مشكلة في تحميل البيانات: '+e.message);if(!DB||!DB.patients)DB={patients:[],drugs:[],testMode:false};}
 init();renderSync();syncNewQ();syncQueue();}
/* ================= HELPERS ================= */
function fmtD(x){x=String(x==null?'':x).trim();if(!x)return '';let m=x.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[3].padStart(2,'0')+'-'+m[2].padStart(2,'0')+'-'+m[1];if(/^\d{1,2}-\d{1,2}-\d{4}$/.test(x))return x;const d=new Date(x);if(!isNaN(d))return String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+d.getFullYear();return x}
function fD(x){return '<span dir="ltr" style="unicode-bidi:isolate">'+esc(fmtD(x))+'</span>'}
/* ===== ملفات قديمة (استيراد) — عرض بس، مفيش أي كتابة على الشيت =====
   العلامات: كود X، كود فيه -2، تاريخ إنشاء من غير وقت، أو نص استيراد في التاريخ المرضي. */
const OLD_MARK=/^(No code in source sheet|Code clash:|Current Medications:)/i;
const OLD_PH=/^(—|-|T|t|غير معروف|N\/A|n\/a|\?)$/;
/* سطور استيراد قديمة («من إمتى: ٢٠١٩») — مبتتطبعش في التقرير (قراره ٣١/١٢) */
const IMP_MARK=/^\s*(من\s*إمتى|من\s*امتى|العلاج\s*إيه|العلاج\s*ايه|من إمتى)\s*[:：]?/;
function isOldFile(p){
 if(!p)return false;
 const c=String(p.code||'');
 if(/^X\d+$/i.test(c)||/-\d+$/.test(c))return true;
 if(String(p.created||'').indexOf('T00:00:00')>0)return true;
 if(OLD_MARK.test(String(p.hx||'')))return true;
 return false;
}
/* البادج اتشال من رأس صفحة المريض بقرار د. محمد (١٤/١٢) — العلامة نفسها لسه شغالة في فلتر «ملفات قديمة» */
function oldBadge(p){
 return isOldFile(p)?'<span style="display:inline-block;font-size:10.5px;background:#fff4d6;color:#8a6d1b;border:1px solid #e6cf8b;border-radius:8px;padding:1px 7px;margin-inline-start:6px;font-weight:700">بيانات قديمة</span>':'';
}
function curMedsFromHx(p){const m=String((p&&p.hx)||'').match(/Current Medications:\s*(.+)/i);return m?m[1].trim():'';}
function needsReview(p){
 if(isOldFile(p))return true;
 if(!String((p&&p.age)||'').trim())return true;
 if(!((p&&p.visits)||[]).length)return true;
 return false;
}
let oldOnly=false;
function toggleOldOnly(){oldOnly=!oldOnly;renderHome();}
/* نفس الزرار اللي كان فوق في الرئيسية، بقى في القائمة الجانبية — الوظيفة والعدّاد زي ما هما */
function oldFilesMenu(){toggleOldOnly();try{window.scrollTo(0,0)}catch(e){}}
function parseD(x){x=String(x||'').trim().replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));const m=x.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/);if(!m)return '';const d=+m[1],mo=+m[2],y=+m[3];const t=new Date(y,mo-1,d);if(t.getFullYear()!==y||t.getMonth()!==mo-1||t.getDate()!==d)return '';return y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0')}
function todayStr(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
let view={name:'home'},clinicFilter='all',rxItems=[];
let padX={hx:'',co:'',rbs:'',bp:'',hr:'',so2:''};
let RXINV='';   /* التحاليل المطلوبة للزيارة اللي فتحنا منها الروشتة */
const app=document.getElementById('app'),topbar=document.getElementById('topbar'),fab=document.getElementById('fab'),padPrint=document.getElementById('padPrint'),reportPrint=document.getElementById('reportPrint');
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function setTop(html){topbar.innerHTML=html}
function saveFailMsg(e){
 const c=e&&e.code;
 if(c==='TIMEOUT')return 'السيرفر اتأخر في الرد — مش معروف إذا اتحفظ. حدّث وشوف قبل ما تعيد.';
 if(c==='OFFLINE')return 'مفيش نت — الحفظ مش اتحصل. اتأكد إن النت رجع وجرّب تاني.';
 if(c==='AUTH')return 'الكود السري غلط — الحفظ مش اتحصل.';
 if(c==='SERVER')return 'السيرفر رفض الحفظ: '+String((e&&e.message)||'').slice(0,120);
 return '';
}
function saveUncertain(e){
 try{
  const old=document.getElementById('savemsg');if(old)old.remove();
  const d=document.createElement('div');d.id='savemsg';
  d.style.cssText='position:fixed;left:8px;right:8px;top:10px;z-index:100000;background:#7c2d12;color:#fff;padding:10px 12px;border-radius:12px;font-size:13px;line-height:1.5;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;direction:rtl';
  const msg=saveFailMsg(e)||('حصل خطأ: '+String((e&&e.message)||e||'').slice(0,120));
  d.innerHTML=esc(msg)+'<div style="font-weight:800;margin-top:4px">اضغط هنا للتحديث</div>';
  d.onclick=()=>{d.remove();try{refreshData(true)}catch(_){}};
  document.body.appendChild(d);
  setTimeout(()=>{try{d.remove()}catch(_){}},12000);
 }catch(_){toast(saveFailMsg(e)||'حصل خطأ')}
}
function errToast(e){
 const m=saveFailMsg(e);
 if(m){saveUncertain(e);return}
 toast('حصل خطأ: '+((e&&e.message)||e))}
/* ================= PAD RENDER (A4, positions measured from his pad PDF) ================= */
const PADW=595.92,PADH=841.92;
/* قياس عرض النص عشان الحجم يظبط على المساحة المتاحة في الطباعة */
let _mctx=null;
function mUnits(text,weight){
 const s=String(text==null?'':text);
 try{
  if(!_mctx)_mctx=document.createElement('canvas').getContext('2d');
  if(_mctx&&_mctx.measureText){
   _mctx.font=(weight||'400')+' 100px "IBM Plex Sans Arabic","Noto Sans Arabic",sans-serif';
   const w=_mctx.measureText(s).width;
   if(w>0)return w;
  }
 }catch(e){}
 let w=0;for(const ch of s)w+=/[\u0600-\u06FF]/.test(ch)?50:53;
 return w;
}
function fitU(text,maxU,prefU,weight){
 const w=mUnits(text,weight);
 if(!w||!isFinite(w))return prefU;
 return Math.max(4.2,Math.min(prefU,maxU*0.96*100/w));   /* 4% أمان عشان مفيش نص يلمس الحد */
}
/* أسماء التحاليل الطويلة بتتقصر للطباعة عشان كل تحليل يفضل في سطر واحد */
const LAB_SHORT={
 'kidney function (urea, creatinine)':'KFT (urea/creat)',
 'liver enzymes (alt, ast)':'LFT (ALT/AST)',
 'creatinine + egfr':'Creat. + eGFR',
 'electrolytes (na, k)':'Na, K',
 'electrolytes (na, k, ca, po4)':'Na,K,Ca,PO4',
 'urine albumin/creatinine':'Urine alb/creat',
 'anti-glutamic acid decarboxylase antibody (anti-gad65)':'Anti-GAD65',
 'anti-islet antigen 2 antibody (ia2)':'Anti-IA2',
 'anti-zinc transporter 8 antibody (znt8)':'Anti-ZnT8',
 'anti-insulin antibody (iaa)':'Anti-IAA',
 'anti-thyroglobulin antibody (anti-tg)':'Anti-TG',
 'anti-neutrophil cytoplasmic antibody, proteinase 3 (anca-pr3)':'ANCA-PR3',
 'anti-neutrophil cytoplasmic antibody, myeloperoxidase (anca-mpo)':'ANCA-MPO',
 'extractable nuclear antigen panel (ena panel)':'ENA panel',
 'anti-phospholipid (acl, anti-\u03b22gp1, lupus anticoagulant)':'APL (aCL/\u03b22GP1)',
 'anti-smooth muscle ab (asma)':'ASMA',
 'anti-mitochondrial ab (ama)':'AMA',
 'anti-centromere / scl-70':'ACA / Scl-70',
 'anti-ro (ssa) + anti-la (ssb)':'Anti-Ro/La',
 'immunoglobulins (igg, iga, igm)':'IgG/IgA/IgM',
 'upper gi endoscopy + duodenal biopsy':'OGD + biopsy',
 'ferritin + s. iron + tibc':'Ferritin/Iron/TIBC',
 'ferritin + s. iron':'Ferritin + Iron',
 'b12 + folate':'B12 + Folate',
 'cbc + reticulocytes':'CBC + retic',
 'cbc with differential':'CBC + diff',
 'cbc (eosinophils)':'CBC (eos)',
 'cbc (platelets)':'CBC (PLT)',
 'hb electrophoresis (\u0644\u0648 \u0645\u062d\u062a\u0627\u062c)':'Hb electrophoresis',
 'stool occult blood':'Occult blood',
 'urine analysis + culture':'Urine + culture',
 'blood culture (\u0644\u0648 \u0645\u062d\u062a\u0627\u062c)':'Blood culture',
 'widal + brucella (\u0644\u0648 \u0645\u062d\u062a\u0627\u062c)':'Widal + Brucella',
 'abdominal ultrasound':'Abd. ultrasound',
 'renal ultrasound':'Renal US',
 'upper gi endoscopy':'Upper GI endosc.',
 'fecal calprotectin':'Calprotectin',
 'fundus examination':'Fundus exam',
 'foot examination':'Foot exam',
 'stress ecg / ct coronary':'Stress ECG / CT',
 'bilirubin (total, direct)':'Bilirubin (T/D)',
 'anti-endomysial ab (ema)':'Anti-EMA',
 'anti-tpo (\u0644\u0648 \u0645\u062d\u062a\u0627\u062c)':'Anti-TPO',
 'troponin (\u0644\u0648 \u0641\u064a \u0623\u0644\u0645 \u0635\u062f\u0631)':'Troponin',
 'bnp / nt-probnp':'BNP/NT-proBNP',
 'spirometry (pft)':'Spirometry',
 'lipase + amylase':'Lipase/Amylase',
 'anti-dsdna':'Anti-dsDNA',
 'h. pylori stool ag':'H. pylori stool',
 'h. pylori breath test':'H. pylori breath',
 'total ige':'Total IgE'
};
function labPrint(name){
 let t=String(name==null?'':name).trim();
 const key=t.toLowerCase();
 if(LAB_SHORT[key])return LAB_SHORT[key];
 t=t.replace(/\s*\((?:\u0644\u0648[^)]*)\)\s*$/,'').trim();           /* (لو محتاج) مش بتتطبع */
 const base=t.replace(/\s*\([^)]*\)\s*$/,'').trim();
 if(base.length>16){                                                       /* اسم طويل: نشيل القوس لو القوس لاتيني قصير */
  const par=(t.match(/\(([^)]*)\)\s*$/)||[])[1]||'';
  if(par&&par.length<=12&&/[A-Za-z]/.test(par)&&!/[\u0600-\u06FF]/.test(par))return par;
 }
 if(t.length>16){
  const first=t.split(',')[0].trim();
  if(first.length>=4&&first.length<t.length)t=first;
 }
 return t;
}
function padFieldsHTML(p,items,x,mode,inv){
 window.__PADARGS={p:p,items:items,x:x,mode:mode,inv:inv};
 const X=v=>mode==='pt'?(v*0.83243).toFixed(2)+'pt':(v/PADW*100).toFixed(3)+'%';
 /* v220: كل محتوى الباد اترفع ٢٠ مم لفوق (طلب د. محمد ٢/١) — المسافة من أعلى الورقة لأول سطر بتقل ٢٠ مم */
 const PADUP=67.35;                                  /* ٢٠ مم بوحدات الباد (الوحدة = ٠٫٨٤١٧٢pt) */
 const Y=v=>mode==='pt'?((v-PADUP)*0.84172).toFixed(2)+'pt':((v-PADUP)/PADH*100).toFixed(3)+'%';
 const FS=v=>mode==='pt'?(v*0.83243).toFixed(2)+'pt':(v/PADW*100).toFixed(3)+'cqw';
 const t=new Date(),dd=String(t.getDate()).padStart(2,'0'),mm=String(t.getMonth()+1).padStart(2,'0'),yy=String(t.getFullYear()).slice(2);
 let h='';
 /* بيانات المريض على سطر الباد المطبوع نفسه: الاسم / السن / الكود (فوق كل خط منقّط بتاعه) */
 const pn=String((p&&p.name)||''),pa=String((p&&p.age)||''),pc=String((p&&p.code)||'');
 const pv=12.4;                              /* v182: سطر المريض أكبر وخط عريض، وكل قيمة متوسّطة فوق نقطها */
 /* خانات الورقة المنقوطة بالسنتيمتر: الكود ٢٫٣١–٣٫٢٦، السن ٥٫١٥–٦٫١٠، الاسم ٨٫٦٥–١٢٫٥٠ */
 const CMU=34.0530;                          /* وحدة لكل سنتيمتر */
 const bX=(l,w)=>`left:${X(l*CMU)};width:${X(w*CMU)}`;
 h+=`<div class="f" dir="ltr" style="top:${Y(185)};${bX(2.31,0.95)};text-align:center;font-size:${FS(fitU(pc,0.95*CMU*1.08,pv,'700'))};line-height:1.05;white-space:nowrap;font-weight:700">${esc(pc)}</div>`;
 h+=`<div class="f" dir="ltr" style="top:${Y(185)};${bX(5.15,0.95)};text-align:center;font-size:${FS(fitU(pa,0.95*CMU*1.08,pv,'700'))};line-height:1.05;white-space:nowrap;font-weight:700">${esc(pa)}</div>`;
 h+=`<div class="f" style="top:${Y(185)};${bX(8.65,3.85)};text-align:center;font-size:${FS(fitU(pn,3.85*CMU,pv,'700'))};line-height:1.05;white-space:nowrap;font-weight:700">${esc(pn)}</div>`;
 /* v183: التاريخ بنفس شكل «20» المطبوع على الباد: سيريف عريض، ارتفاع الرقم ٢٫٤٢ مم، ونفس السطر */
 const DFT='font-family:\'Times New Roman\',Georgia,serif;font-weight:700;font-size:'+FS(11.8)+';line-height:1';
 h+=`<div class="f" dir="ltr" style="top:${Y(685.5)};left:${X(59.4)};width:${X(40.9)};text-align:center;${DFT}">${dd}</div>`;
 h+=`<div class="f" dir="ltr" style="top:${Y(685.5)};left:${X(104.2)};width:${X(18.7)};text-align:center;${DFT}">${mm}</div>`;
 h+=`<div class="f" dir="ltr" style="top:${Y(685.5)};left:${X(143.9)};width:${X(34)};text-align:left;${DFT}">${yy}</div>`;   /* سنتين ملزوقين في «20» المطبوعين على الباد */
 if(x.hx)h+=`<div class="f" dir="ltr" style="top:${Y(267)};left:${X(483)};width:${X(100)};font-size:${FS(8)}">${esc(x.hx)}</div>`;
 if(x.co)h+=`<div class="f" dir="ltr" style="top:${Y(306)};left:${X(483)};width:${X(100)};font-size:${FS(8)}">${esc(x.co)}</div>`;
 if(x.rbs)h+=`<div class="f" dir="ltr" style="top:${Y(315.5)};left:${X(524)};width:${X(58)};font-size:${FS(8.5)}">${esc(x.rbs)}</div>`;
 if(x.bp)h+=`<div class="f" dir="ltr" style="top:${Y(331.5)};left:${X(524)};width:${X(58)};font-size:${FS(8.5)}">${esc(x.bp)}</div>`;
 if(x.hr)h+=`<div class="f" dir="ltr" style="top:${Y(345)};left:${X(524)};width:${X(58)};font-size:${FS(8.5)}">${esc(x.hr)}</div>`;
 if(x.so2)h+=`<div class="f" dir="ltr" style="top:${Y(358.5)};left:${X(524)};width:${X(58)};font-size:${FS(8.5)}">${esc(x.so2)}</div>`;
 /* ===== الأدوية: كل دوا سطر واحد — الاسم شمال والتعليمات عربي يمين على نفس السطر =====
    الأماكن متظبطة على مسطرة الباد: أول سطر ١٠٫٦ سم من فوق، وكل سطر ٢٫٠٥ سم، والاسم يبدأ ٢٫٢ سم من الشمال ===== */
 const BASE0=289, SPMAX=69, LAST=608;          /* أول سطر ١٠٫٦ سم، آخر سطر مسموح ١٩٫٩ سم */
 const n=items.length;
 const DLEFT=74, DW=371;                       /* ٢٫٢ سم من الشمال لحد ١٣٫٢ سم */
 const AV=LAST-BASE0;
 const pref=n<=4?19:(n<=5?17.5:(n<=6?16.2:(n<=7?15:(n<=8?14:12.6))));
 /* v182: الاسم بيفضل وزن عادي. لو التعليمات العربي مش لاقية مكان على نفس السطر بتاع الاسم
    بتنزل في سطر تحته على اليمين — بدل ما تتضغط وتتصغّر. والمسافات بتتوازن لوحدها
    عشان الأدوية كلها تفضل جوه المساحة المسموحة (٨ أدوية اتجربت). */
 let dfs=pref, gapU=Math.max(12,SPMAX-1.32*pref), plan=[], total=0, guard=0;
 const build=()=>{
  plan=[]; total=0;
  items.forEach((m)=>{
   const num='';                       /* بدون ترقيم — الاسم الإنجليزي شمال والتعليمات العربي يمين */
   const ar=padNote(m);
   const nameMax=ar?DW*0.62:DW;
   const nsz=fitU(num+m.n,nameMax,dfs,'400');
   const nw=mUnits(num+m.n,'400')/100*nsz;    /* عرض الاسم بالوحدات */
   let asz=0, wrap=false;
   if(ar){
    const natural=dfs*0.92;
    const room=DW-nw-10;                       /* اللي فاضي على نفس السطر */
    if(mUnits(ar,'400')/100*natural<=room)asz=natural;
    else{ asz=fitU(ar,DW,dfs*0.92,'400'); wrap=true; }
   }
   const h=1.32*(nsz+(wrap?asz:0));
   plan.push({num,nm:m.n,ar,nsz,asz,wrap,h}); total+=h;
  });
  total+=gapU*(n-1);
 };
 build();
 while(total>AV&&guard++<160){
  if(gapU>14)gapU=Math.max(14,gapU-2);
  else if(dfs>7.2)dfs=Math.round((dfs-0.3)*10)/10;
  else break;
  build();
 }
 const top0=BASE0-1.04*dfs;
 let drugs=`<div class="f" dir="ltr" style="top:${Y(top0)};left:${X(DLEFT)};width:${X(DW)};height:${FS(AV+dfs*2)}">`;   /* ltr: الاسم الإنجليزي شمال والتعليمات العربي يمين */
 let cy=BASE0, seps=[];
 plan.forEach((r)=>{
  const top=cy-top0;
  drugs+=`<div style="position:absolute;top:${FS(top)};left:0;right:0;display:flex;align-items:baseline;justify-content:space-between;gap:${FS(10)}">`;
  drugs+=`<span dir="ltr" style="font-size:${FS(r.nsz)};font-weight:400;line-height:1.32;white-space:nowrap">${esc(r.num+r.nm)}</span>`;
  if(r.ar&&!r.wrap)drugs+=`<span dir="rtl" style="font-size:${FS(r.asz)};font-weight:400;color:#2b333b;line-height:1.32;white-space:nowrap;text-align:right">${esc(r.ar)}</span>`;
  drugs+='</div>';
  if(r.ar&&r.wrap)drugs+=`<div style="position:absolute;top:${FS(top+1.32*r.nsz)};left:0;right:0;text-align:right"><span dir="rtl" style="font-size:${FS(r.asz)};font-weight:400;color:#2b333b;line-height:1.32;white-space:nowrap">${esc(r.ar)}</span></div>`;
  seps.push(cy+r.h+gapU*0.5);
  cy+=r.h+gapU;
 });
 if(n>=8)seps.slice(0,-1).forEach(sy=>{
  drugs+=`<div style="position:absolute;top:${FS(sy-top0)};left:0;right:0;height:0.25mm;background-image:repeating-linear-gradient(to right,#000 0 0.42mm,transparent 0.42mm 0.93mm)"></div>`;
 });
 drugs+='</div>';

 /* ===== التحاليل المطلوبة: عمود أو أكتر على اليمين — مستحيل تخرج عن حد الباد ===== */
 let labsHTML='';
 const ALLL=labExpand(labLines(inv)).map(labPrint).filter(Boolean);
 const LABMAX=window.LABMAX||0;
 const LABS=LABMAX>0?ALLL.slice(0,LABMAX):ALLL;
 const LABREST=ALLL.length-LABS.length;
 if(LABS.length){
  const LTOP=454.6, LBOT=665, LH=LBOT-LTOP, LW=76, LL=503;
  const COLS=Math.max(1,Math.min(3,window.LABCOLS||1));
  /* عمود واحد = الشريط اللي على يمين الباد. أكتر من عمود = بناخد الشريط اللي بين الأدوية والعمود (أوسع) */
  const BANDL=COLS>1?449:LL, BANDW=COLS>1?(LL+LW-BANDL):LW;
  const COLW=(BANDW-(COLS-1)*5)/COLS;
  const NUMW=COLS>1?13:17, TXW=COLW-NUMW-1.5;
  const wid=s=>{const ws=String(s).split(/\s+/).filter(Boolean);let m=0;ws.forEach(function(t){const u=mUnits(t,'700')/100;if(u>m)m=u});return m||1};
  /* كل بند: عدد السطور اللي هيلفّها على عرض العمود، والارتفاع بالوحدات */
  const rowsOf=(fs)=>LABS.map(function(s){
   const w=mUnits(s,'700')/100*fs;                 /* عرض النص بالوحدات */
   const lines=Math.max(1,Math.ceil(w/TXW));
   return {s:s,lines:lines,h:lines*fs*1.22+fs*0.12};
  });
  let fs=10.2, guard=0;
  const totalH=(r)=>r.reduce(function(a,x){return a+x.h},0);
  while(totalH(rowsOf(fs))/COLS>LH&&fs>8.4&&guard++<60)fs=Math.round((fs-0.2)*10)/10;
  const rows=rowsOf(fs);
  /* الأعمدة بتتقسم بالنص بالظبط: كل عمود ديف لوحده — مش CSS columns، عشان نقدر نقيس ارتفاعه */
  const per=Math.ceil(rows.length/COLS),chunks=[];
  for(let c=0;c<COLS;c++)chunks.push(rows.slice(c*per,(c+1)*per));
  labsHTML=chunks.map(function(ch,ci){
   if(!ch.length)return '';
   return `<div class="f" data-labs="1" data-fs="${fs}" dir="ltr" style="top:${Y(LTOP)};left:${X(BANDL+ci*(COLW+5))};width:${X(COLW)};font-size:${FS(fs)};line-height:1.22">`+
    ch.map(function(r,i){
     const num=ci*per+i+1;
     return `<div data-labrow="1" style="display:flex;align-items:flex-start;gap:${FS(1.5)};break-inside:avoid;font-size:${FS(fs)};line-height:1.22;font-weight:700;margin:0 0 ${FS(fs*0.12)}">`+
      `<span dir="ltr" style="flex:none;width:${FS(NUMW)};text-align:right">${num}.</span>`+
      `<span dir="ltr" style="flex:1;min-width:0;white-space:normal;overflow-wrap:anywhere;text-align:left">${esc(String(r.s).replace(/-/g,'\u2011'))}</span>`+
      `</div>`}).join('')+'</div>';
  }).join('');
  if(LABREST>0){                                  /* اللي مش داخل: بيتكتب عدده — مش بيتقص في السكات */
   const note=`<div style="font-size:${FS(8)};font-weight:700;color:#333;margin-top:1px">+${LABREST} في الملف</div>`;
   const at=labsHTML.lastIndexOf('</div>');
   labsHTML=labsHTML.slice(0,at)+note+labsHTML.slice(at);
  }
 }
 if(!n)drugs='';                                  /* مفيش أدوية = مفيش بلوك فاضي */
 return h+drugs+labsHTML;
}
/* فصل نص «فحوصات مطلوبة» لبنود: فاصلة إنجليزية/عربية، فاصلة منقوطة، شرطة مائلة، سطر جديد، وشرطة بين مسافتين.
   اللي جوه قوس بيتساب زي ما هو (Liver enzymes (ALT, AST))، والشرطة جوه الكلمة (Anti-TPO) ما تتقسمش. */
function labLines(inv){
 const s=String(inv==null?'':inv),out=[];
 let cur='',depth=0;
 for(let i=0;i<s.length;i++){
  const ch=s[i];
  if(ch==='('||ch==='['){depth++;cur+=ch;continue}
  if(ch===')'||ch===']'){depth=Math.max(0,depth-1);cur+=ch;continue}
  if(depth===0){
   if(ch==='\n'||ch===','||ch==='\u060C'||ch===';'||ch==='\u061B'||ch==='|'||ch==='/'){out.push(cur);cur='';continue}
   if(ch==='-'&&/\s/.test(s[i-1]||' ')&&/\s/.test(s[i+1]||' ')){out.push(cur);cur='';continue}
  }
  cur+=ch;
 }
 out.push(cur);
 return out.map(function(x){return String(x).replace(/\s+/g,' ').trim()}).filter(Boolean);
}
/* ===== تفكيك البانلات المجمعة على الباد (قراره ٢/١): الطباعة بس — المخزّن في الزيارة ما يتغيّرش =====
   الجدول اللي وافق عليه بالحرف. أي بانل مش في الجدول بيفضل زي ما هو. Urine analysis و HbA1c ما بيتفككوش. */
const LAB_PANELS=[
 {k:['electrolytes','electrolyte','serum electrolytes','lytes','electrolyte profile'],c:['Serum Na','Serum K','Serum Ca']},
 {k:['kft','rft','kidney function','kidney function test','renal function','renal profile','kidney profile','kidney function tests'],c:['Urea','Creatinine','eGFR','Uric acid']},
 {k:['lft','liver function','liver function test','liver function tests','liver profile'],c:['AST','ALT','Bilirubin T&D','ALP','Albumin']},
 {k:['lipid profile','lipid','lipids','lipid panel','lipid profile fasting'],c:['Cholesterol total','LDL','HDL','TG']},
 {k:['coagulation','coagulation profile','coag','coagulation studies'],c:['PT','INR','APTT']},
 {k:['thyroid','thyroid profile','thyroid function','thyroid function test','tft','thyroid function tests'],c:['TSH','Free T4','Free T3']},
 {k:['cbc','complete blood count','complete blood picture','cbp','blood count'],c:['Hb','WBC','Platelets','Hct','MCV','Lymphocytes']},
 {k:['bone profile','bone','bone profile test'],c:['Ca','Phosphate','ALP','Vitamin D']},
 {k:['cardiac markers','cardiac enzymes','cardiac profile','cardiac marker'],c:['Troponin','CK-MB','CK total']},
 {k:['iron studies','iron profile','iron study'],c:['Iron','Ferritin','TIBC']},
 {k:['diabetes','diabetes profile','diabetic profile','dm profile','diabetes panel'],c:['Fasting glucose','PPBG']}
];
function labKey(s){
 return nName(String(s||'')).replace(/\([^)]*\)/g,' ').replace(/\b(profile|panel|studies|study|test|tests)\b/g,' ').replace(/\s+/g,' ').trim();
}
function labExpand(list){
 const out=[],seen=new Set();
 const push=function(name){
  const t=String(name==null?'':name).trim();const k=labKey(t);
  if(!k||seen.has(k))return;seen.add(k);out.push(t);
 };
 (list||[]).forEach(function(raw){
  const k=labKey(raw);
  const p=LAB_PANELS.filter(function(x){return x.k.indexOf(k)>=0})[0];
  if(p){p.c.forEach(push);return}
  push(raw);
 });
 return out;
}
/* ================= تسجيلات محتاجة قرار (تنبيه بس — مفيش منع) ================= */
function dupNorm(s){return nName(s||'')}
function dupLev(a,b){
 a=dupNorm(a);b=dupNorm(b);
 if(!a||!b)return 99;
 const m=a.length,n=b.length;if(Math.abs(m-n)>3)return (a.indexOf(b)>=0||b.indexOf(a)>=0)?Math.abs(m-n):99;   /* اسم جوّه اسم (زيادة اسم العيلة) بيتحسب تشابه */
 const dp=[];for(let i=0;i<=m;i++){dp[i]=[i]}
 for(let j=1;j<=n;j++)dp[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){
  dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 }
 return dp[m][n];
}
/* كل زوج ملفين في نفس العيادة: اسم مطابق / اسم متشابه / كود متكرر */
let DUPCACHE=null;
function dupIssues(){
 if(DUPCACHE)return DUPCACHE;
 const out=[];const byClinic={abu:[],san:[]};
 (DB.patients||[]).forEach(function(p){if(byClinic[p.clinic])byClinic[p.clinic].push(p)});
 Object.keys(byClinic).forEach(function(cl){
  const list=byClinic[cl];
  const codes={};
  list.forEach(function(p){const c=String(p.code||'').trim().toUpperCase();if(!c)return;(codes[c]=codes[c]||[]).push(p)});
  Object.keys(codes).forEach(function(c){
   if(codes[c].length>1){
    const arr=codes[c].slice().sort(function(a,b){return String(a.created||'').localeCompare(String(b.created||''))});
    for(let i=1;i<arr.length;i++)out.push({reason:'كود مستخدم أكتر من مرة',clinic:cl,older:arr[0],newer:arr[i],code:c});
   }
  });
  /* الأسماء: المقارنة جوه مجموعة الاسم الأول بس — مش كل ملف مع كل ملف (كانت بتاخد ثانيتين مع ١١٠٠ ملف) */
  const buckets={};
  list.forEach(function(p){const n=dupNorm(p.name);if(n.length<6)return;const k=n.split(' ')[0];(buckets[k]=buckets[k]||[]).push({p:p,n:n})});
  Object.keys(buckets).forEach(function(k){
   if(out.length>=300)return;                       /* سقف للعرض — الشاشة مش جدول مراجعة كامل */
   const b=buckets[k];if(b.length<2)return;
   for(let i=0;i<b.length&&out.length<300;i++)for(let j=i+1;j<b.length&&out.length<300;j++){
    const A=b[i].p,B=b[j].p;
    if(String(A.code||'').toUpperCase()===String(B.code||'').toUpperCase())continue;
    const na=b[i].n,nb=b[j].n;
    if(Math.abs(na.length-nb.length)>6&&na.indexOf(nb)<0&&nb.indexOf(na)<0)continue;
    let reason='';
    if(na===nb)reason='اسم مطابق حرفيًا';
    else{
     const _sh=Math.min(na.length,nb.length);
     if(dupLev(na,nb)<=2||(_sh>=8&&(na.indexOf(nb)>=0||nb.indexOf(na)>=0)))reason='اسم متشابه';
    }
    if(!reason)continue;
    const older=String(A.created||'')<=String(B.created||'')?A:B;
    const newer=older===A?B:A;
    out.push({reason:reason,clinic:cl,older:older,newer:newer,code:String(newer.code||'')});
   }
  });
 });
 return out;
}
function dupCount(){try{return dupIssues().length}catch(e){return 0}}
function renderDupQ(){
 const rows=dupIssues();
 setTop('<button class="back" onclick="go(\'home\')">→</button><div class="ptitle"><div class="nm">تسجيلات محتاجة قرار</div><div class="meta">ملفات ممكن تكون مكرّرة — تنبيه بس، مفيش حاجة اتقفلت</div></div>');
 if(!rows.length){app.innerHTML='<div class="empty" style="padding:18px">مفيش أي تسجيل محتاج قرار دلوقتي.</div>';return}
 app.innerHTML=rows.map(function(r,i){
  const o=r.older,n=r.newer;
  return '<div class="card" style="padding:10px 12px;margin-bottom:8px">'
   +'<div style="font-weight:800;font-size:13px;margin-bottom:4px">⚠️ '+esc(r.reason)+'</div>'
   +'<div style="font-size:12px;color:#556;margin-bottom:6px">العيادة: '+(CLINICS[r.clinic]?CLINICS[r.clinic].name:r.clinic)+' · الكود <b dir="ltr">'+esc(r.code)+'</b></div>'
   +'<div style="font-size:12px;margin-bottom:4px">الملف القديم: '+esc(o.name||'—')+' · '+(o.age?esc(o.age)+' سنة':'')+' · '+esc(String(o.created||'').slice(0,10))+'</div>'
   +'<div style="font-size:12px;margin-bottom:8px">الملف الجديد: '+esc(n.name||'—')+' · '+(n.age?esc(n.age)+' سنة':'')+' · '+esc(String(n.created||'').slice(0,10))+'</div>'
   +(DUPASK===i
     ? '<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:8px;font-size:12px">'
       +'<b>متأكد إنك تمسح الملف الجديد؟</b> '+esc(n.name||'')+' — كود <b dir="ltr">'+esc(String(n.code))+'</b>'
       +'<div style="font-size:11.5px;color:#7f1d1d;margin-top:4px">الملف بيتحفظ في النسخة الاحتياطية، والزيارات بتفضل في مكانها لو فيه ملف تاني بنفس الكود.</div>'
       +'<div style="display:flex;gap:6px;margin-top:8px">'
       +'<button class="btn s" style="font-size:12px;padding:7px 10px;color:#fff!important;background:#b91c1c!important;border-color:#b91c1c!important" onclick="dupDelete('+i+')">امسح خلاص</button>'
       +'<button class="btn s" style="font-size:12px;padding:7px 10px" onclick="dupDeleteAsk('+i+',false)">إلغاء</button>'
       +'</div></div>'
     : '<div style="display:flex;gap:6px;flex-wrap:wrap">'
       +'<button class="btn s" style="font-size:12px;padding:7px 10px" onclick="go(\'patient\',\''+esc(o.code)+'\')">افتح القديم</button>'
       +(String(o.code).toUpperCase()===String(n.code).toUpperCase()?'':'<button class="btn s" style="font-size:12px;padding:7px 10px" onclick="go(\'patient\',\''+esc(n.code)+'\')">افتح الجديد</button>')
       +'<button class="btn s" style="font-size:12px;padding:7px 10px;color:#b91c1c;border-color:#fecaca" onclick="dupDeleteAsk('+i+',true)">امسح الجديد</button>'
       +'</div>'
       +(String(o.code).toUpperCase()===String(n.code).toUpperCase()?'<div style="font-size:11.5px;color:#7f1d1d;margin-top:6px">الملفين بنفس الكود، والتطبيق بيفتح الأقدم — الجديد مش بيتفتح لوحده. لو مش محتاجه امسحه.</div>':''))
   +'</div>';
 }).join('');
}
let DUPASK=-1;
function dupDeleteAsk(i,on){DUPASK=on?i:-1;renderDupQ()}
async function dupDelete(i){
 const rows=dupIssues();const r=rows[i];if(!r)return;
 const n=r.newer;
 try{
  /* رقم الصف بيتغير مع أي تعديل في الشيت — بناخده من نسخة طازة قبل المسح */
  await refreshData(true);
  const same=(DB.patients||[]).filter(function(p){return p.clinic===n.clinic&&String(p.code||'').toUpperCase()===String(n.code||'').toUpperCase()&&String(p.name||'')===String(n.name||'')&&String(p.created||'')===String(n.created||'')});
  const tgt=same.length?same[same.length-1]:null;
  const rid=tgt&&tgt.rid;
  if(!rid){toast('اعمل تحديث وافتح الشاشة تاني','err');return}
  await server('apiDeletePatient',n.clinic,n.code,n.code,rid,n.name||'');
  DUPASK=-1;toast('اتمسح الملف الجديد');
  await refreshData(true);
  renderDupQ();
 }catch(e){toast('مش قادر يمسح: '+(e&&e.message?e.message:e),'err')}
}

/* ================= وصفات جاهزة (Templates) ================= */
let TEMPLATES=[],TPL_SRC='server',TPL_LOADING=false;
function tplLocal(){try{return JSON.parse(localStorage.getItem('clinic_tpls')||'[]')}catch(e){return []}}
function tplLocalSave(a){try{localStorage.setItem('clinic_tpls',JSON.stringify(a))}catch(e){}}
/* القالب اللي اتحفظ على الجهاز بسبب النت بيتسجل هنا، وبيترفع للسيرفر أول ما الشبكة ترجع */
function tplPend(){try{return JSON.parse(localStorage.getItem('clinic_tpls_pending')||'[]')}catch(e){return []}}
function tplPendSave(a){try{localStorage.setItem('clinic_tpls_pending',JSON.stringify(a))}catch(e){}}
function tplPendAdd(t){
 if(!t||!String(t.name||'').trim())return;
 const a=tplPend();const i=a.findIndex(function(x){return dupNorm(x.name)===dupNorm(t.name)});
 const row={id:t.id||'',name:t.name,items:t.items||[]};
 if(i>=0)a[i]=row;else a.push(row);
 tplPendSave(a);
}
let TPL_FLUSHING=false;
async function tplFlush(){
 if(TPL_FLUSHING)return;
 const a=tplPend();if(!a.length)return;
 TPL_FLUSHING=true;
 const left=[];
 for(const t of a){
  try{await server('apiSaveTemplate',{id:t.id||'',name:t.name,items:t.items||[]})}
  catch(e){left.push(t)}
 }
 tplPendSave(left);TPL_FLUSHING=false;
 if(left.length<a.length){try{await tplLoad(true)}catch(e){}}
}
let TPL_LOADED=false;
let TPL_SEQ=0;   /* كل تحميل بياخد رقم — رد قديم بيوصل متأخر مايلغيش الأحدث */
/* كاش الروشتات على الجهاز: القايمة تفتح فورًا من غير ما تستنى السيرفر، والتحديث يجري في الخلفية */
function tplCacheGet(){try{const a=JSON.parse(localStorage.getItem('clinic_tpls_cache')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function tplCacheSet(a){try{localStorage.setItem('clinic_tpls_cache',JSON.stringify(a||[]))}catch(e){}}
function tplGone(){try{const a=JSON.parse(localStorage.getItem('clinic_tpls_gone')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function tplGoneSet(a){try{localStorage.setItem('clinic_tpls_gone',JSON.stringify(a||[]))}catch(e){}}
function tplGoneAdd(id){const g=tplGone();if(g.indexOf(String(id))<0){g.push(String(id));tplGoneSet(g)}}
/* بعد ما السيرفر يرد: نشيل من قايمة المحذوف اللي بقى مش موجود على السيرفر (يعني المسح وصل) */
function tplGonePrune(list){try{const ids=(list||[]).map(function(x){return String(x.id)});const g=tplGone().filter(function(id){return ids.indexOf(id)>=0});tplGoneSet(g)}catch(e){}}
async function tplLoad(force){
 if(TPL_LOADED&&!force)return TEMPLATES;
 const seq=++TPL_SEQ;
 try{const r=await server('apiTemplates');
  if(seq!==TPL_SEQ)return TEMPLATES;
  TEMPLATES=Array.isArray(r)?r:tplLocal();TPL_SRC='server';TPL_LOADED=true;
  tplCacheSet(TEMPLATES);tplGonePrune(TEMPLATES);
  try{tplFlush()}catch(e){}}
 catch(e){if(seq!==TPL_SEQ)return TEMPLATES;
  if(!(TEMPLATES&&TEMPLATES.length)){TEMPLATES=tplLocal();TPL_SRC='local'}}
 return TEMPLATES;
}
function tplStripHTML(){
 const t=TEMPLATES||[];
 let h='<div class="card" style="padding:10px 12px;margin:0 0 10px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="font-size:13px;flex:1">روشتات جاهزة</b>'
  +'<span style="font-size:11px;color:#789">'+(t.length?t.length+' قالب':'مفيش قوالب لسه')+(TPL_SRC==='local'?' · على الجهاز':'')+'</span></div>';
 if(t.length){h+='<div style="display:flex;gap:6px;flex-wrap:wrap">'+t.map(function(x){
   return '<button class="chipbtn" style="padding:7px 12px;font-size:12.5px" onclick="tplPanel(\''+esc(String(x.id).replace(/'/g,''))+'\')">'+esc(x.name)+'</button>';
 }).join('')+'</div>';}
 h+='</div>';
 return h;
}
function tplById(id){for(const t of TEMPLATES)if(String(t.id)===String(id))return t;return null}
let TPLASK=null;
function tplDelAsk(id,on){TPLASK=on?String(id):null;const p=document.getElementById('tplpanel');if(p)p.remove();tplPanel(id)}
function tplPanel(id){
 const t=tplById(id);if(!t)return;
 const items=t.items||[];
 const ov=document.createElement('div');ov.id='tplpanel';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:70;display:flex;align-items:flex-end';
 ov.innerHTML='<div style="background:var(--t-card,#fff);color:var(--t-ink,#16222e);width:100%;max-height:82vh;border-radius:16px 16px 0 0;padding:14px 14px 18px;overflow:auto;direction:rtl">'
  +'<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><b style="flex:1;font-size:14.5px;white-space:nowrap">روشتة جاهزة — '+esc(t.name)+'</b>'
  +'<button class="btn s" style="flex:0 0 auto;font-size:12px;padding:5px 9px" onclick="document.getElementById(\'tplpanel\').remove()">إغلاق</button></div>'
  +'<div style="font-size:11.5px;color:#789;margin-bottom:10px">'+items.length+' أدوية'+(t.updated?' · آخر تحديث '+esc(String(t.updated).slice(0,10)):'')+'</div>'
  +items.map(function(m){return '<div class="rxitem" style="margin-bottom:6px"><div class="tx"><div class="a">'+esc(m.n||'')+'</div><div class="b">'+esc(m.d||'')+' · '+esc(m.f||'')+'</div>'
    +(m.freq?'<div class="b" dir="rtl" style="text-align:right;color:#0b6e5d;font-weight:700">'+esc(m.freq)+'</div>':'')+'</div></div>'}).join('')
  +'<div style="background:#f7fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px;font-size:11.5px;color:#556;margin:8px 0 10px">هتتضاف على الروشتة اللي قدامك — اللي فيها مش هيتشال.</div>'
  +'<button class="btn p" style="width:100%;padding:12px;font-size:14px;font-weight:700" onclick="tplApply(\''+esc(String(t.id).replace(/'/g,''))+'\')">نزّل الـ'+items.length+' أدوية على الروشتة</button>'
  +(TPLASK===String(t.id)
   ? '<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:9px;margin-top:8px;font-size:12.5px"><b>متأكد إنك تمسح القالب «'+esc(t.name)+'»؟</b>'
     +'<div style="display:flex;gap:6px;margin-top:8px">'
     +'<button class="btn s" style="flex:1;padding:9px;font-size:12.5px;color:#fff!important;background:#b91c1c!important;border-color:#b91c1c!important" onclick="tplDel(\''+esc(String(t.id).replace(/'/g,''))+'\')">امسح خلاص</button>'
     +'<button class="btn s" style="flex:1;padding:9px;font-size:12.5px" onclick="tplDelAsk(\''+esc(String(t.id).replace(/'/g,''))+'\',false)">إلغاء</button>'
     +'</div></div>'
   : '<div style="display:flex;gap:8px;margin-top:8px">'
     +'<button class="btn s" style="flex:1;padding:10px;font-size:12.5px" onclick="tplEdit(\''+esc(String(t.id).replace(/'/g,''))+'\')">عدّل القالب</button>'
     +'<button class="btn s" style="flex:1;padding:10px;font-size:12.5px;color:#b91c1c;border-color:#fecaca" onclick="tplDelAsk(\''+esc(String(t.id).replace(/'/g,''))+'\',true)">امسح القالب</button>'
     +'</div>')
  +'</div>';
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove()});
 document.body.appendChild(ov);
}
function tplApply(id){
 const t=tplById(id);if(!t)return;
 const items=t.items||[];
 let added=0;
 items.forEach(function(m){
  if(!m||!m.n)return;
  if(rxItems.some(function(x){return nName(x.n)===nName(m.n)}))return;
  rxItems.push({n:m.n,d:m.d||'',f:m.f||'',t:'',freq:m.freq||'',when:m.when||'',note:m.note||'',g:m.g||'',unc:!m.d});
  added++;
 });
 rxAck=false;
 const p=document.getElementById('tplpanel');if(p)p.remove();
 renderRx(rxCode);
 try{toast(added?('اتضاف '+added+' دوا للروشتة'):'كل أدوية القالب موجودة بالفعل')}catch(e){}
 if(added){try{server('apiTemplateUsed',t.id).catch(function(){})}catch(e){}}
}
function tplSaveAsk(){
 const box=document.getElementById('tplsavebox');if(!box)return;
 if(box.style.display!=='none'){box.style.display='none';box.innerHTML='';return}
 if(!rxItems.length){toast('الروشتة فاضية — ضيف أدوية الأول');return}
 box.style.display='block';
 box.innerHTML='<div style="display:flex;gap:6px;align-items:center;margin-top:8px">'
  +'<input class="fi" id="tplname" placeholder="اسم الروشتة الجاهزة (مثال: برد وأنفلونزا)" style="flex:1;margin:0" onkeydown="if(event.key===\'Enter\'){event.preventDefault();tplSaveCommit()}">'
  +'<button class="btn p" style="padding:8px 12px;font-size:12.5px" onclick="tplSaveCommit()">حفظ</button>'
  +'<button class="btn s" style="padding:8px 10px;font-size:12.5px" onclick="tplSaveAsk()">إلغاء</button></div>';
 setTimeout(function(){var i=document.getElementById('tplname');if(i)i.focus()},50);
}
function tplItemsNow(){return rxItems.map(function(m){return {n:m.n,d:m.d||'',f:m.f||'',freq:m.freq||'',when:m.when||'',note:m.note||'',g:m.g||'',reg:!!m.reg,tmp:!!m.tmp,dur:m.dur||''}})}
async function tplSaveCommit(){
 const i=document.getElementById('tplname');const nm=i?String(i.value||'').trim():'';
 if(!nm){toast('اكتب اسم للقالب');if(i)i.focus();return}
 const items=tplItemsNow();
 const _same=(TEMPLATES||[]).filter(function(t){return dupNorm(t.name)===dupNorm(nm)})[0];   /* نفس الاسم: بيحدّث القالب بدل ما يعمل نسخة */
 if(_same){await tplUpdate(_same.id,nm,items);return}
 const nid='T'+Date.now()+'-'+Math.random().toString(36).slice(2,6);   /* id من التطبيق: إعادة المحاولة بتحدّث نفس القالب */
 try{
  await server('apiSaveTemplate',{id:nid,name:nm,items:items});
  await tplLoad(true);TPL_SRC='server';
  toast('اتحفظت: '+nm);
 }catch(e){
  const loc=tplLocal();loc.push({id:nid,name:nm,items:items,updated:cairoNow()});
  tplLocalSave(loc);TEMPLATES=loc;TPL_SRC='local';tplPendAdd({id:nid,name:nm,items:items});
  toast('اتحفظت على الجهاز (السيرفر محتاج تحديث)');
 }
 const b=document.getElementById('tplsavebox');if(b){b.style.display='none';b.innerHTML=''}
 renderRx(rxCode);
}
/* تعديل القالب في شاشة لوحده — مش بيلمس الروشتة اللي قدام الدكتور */
let TPLE_ID='',TPLE_NAME='',TPLE_ITEMS=[],TPLE_HITS=[];
/* ---- زرار «روشتة جاهزة جديدة» من القائمة: نفس شاشة التعديل بس فاضية ---- */
let TPLE_NEW=false;
function tplNew(){
 TPLE_ID='';TPLE_NAME='';TPLE_ITEMS=[];TPLE_HITS=[];TPLE_NEW=true;
 try{tplLoad()}catch(e){}
 go('edittpl','NEW');
}
function tplEdit(id){
 const t=tplById(id);if(!t)return;
 const p=document.getElementById('tplpanel');if(p)p.remove();
 TPLE_ID=String(t.id);TPLE_NEW=false;TPLE_NAME=String(t.name||'');
 TPLE_ITEMS=(t.items||[]).map(function(m){return {n:m.n,d:m.d||'',f:m.f||'',freq:m.freq||'',when:(m.when===undefined?null:m.when),note:m.note||'',g:m.g||'',reg:!!m.reg,tmp:!!m.tmp,dur:m.dur||'',fixm:false}});
 TPLE_HITS=[];
 go('edittpl',TPLE_ID);
}
function tpleSearch(q){
 const l=document.getElementById('tple-list');if(!l)return;
 q=String(q||'').trim();
 if(!q){TPLE_HITS=[];l.style.display='none';l.innerHTML='';return}
 if(!DRUGS.length||!DRUGS_LOADED){l.innerHTML='<div class="it">⏳ قايمة الأدوية لسه بتحمّل — ثانية واحدة</div>';l.style.display='block';
  if(!tpleSearch._t){tpleSearch._t=setTimeout(function(){tpleSearch._t=null;const i=document.getElementById('tple-q');if(i&&String(i.value||'').trim())tpleSearch(i.value)},500)}
  return}
 TPLE_HITS=(typeof drugHits==='function'?drugHits(q):[]).slice(0,12);
 if(!TPLE_HITS.length){l.innerHTML='<div class="it">مفيش دوا بالاسم ده</div>';l.style.display='block';return}
 l.innerHTML=TPLE_HITS.map(function(d,i){return '<div class="it" onclick="tpleAdd('+i+')">'+esc(d.n||'')+'</div>'}).join('');
 l.style.display='block';
}
function tpleSyncName(){const i=document.getElementById('tple-name');if(i)TPLE_NAME=String(i.value||'')}
function tpleAdd(i){
 tpleSyncName();                                  /* الاسم اللي مكتوب ما يضيعش لما الشاشة تعيد الرسم */
 const d=TPLE_HITS[i];if(!d)return;
 if(TPLE_ITEMS.some(function(x){return nName(x.n)===nName(d.n)})){toast('الدوا ده موجود في القالب');return}
 const g=(String(d.c||'').split('|')[0]||'').trim();
 TPLE_ITEMS.push({n:d.n,d:d.d||'',f:d.f||'',freq:(FREQS.indexOf(d.f)>=0?d.f:''),when:null,note:d.m||g,g:g,reg:false,tmp:false,dur:'',fixm:!!d.m});
 TPLE_HITS=[];const q=document.getElementById('tple-q');if(q)q.value='';
 const l=document.getElementById('tple-list');if(l){l.style.display='none';l.innerHTML=''}
 renderEditTpl(TPLE_ID);
}
function tpleDel(i){tpleSyncName();TPLE_ITEMS.splice(i,1);renderEditTpl(TPLE_ID)}
function tplFreqSet(i,f){tpleSyncName();const m=TPLE_ITEMS[i];if(!m)return;m.freq=(String(m.freq||'')===f)?'':f;renderEditTpl(TPLE_ID)}
function tplKind(i,k){tpleSyncName();const m=TPLE_ITEMS[i];if(!m)return;
 if(k==='reg'){m.reg=!m.reg;if(m.reg)m.tmp=false}else{m.tmp=!m.tmp;if(m.tmp)m.reg=false}
 renderEditTpl(TPLE_ID)}
function tplWhenSet(i,w){tpleSyncName();const m=TPLE_ITEMS[i];if(!m)return;
 const was=String(m.when||'');
 m.when=(was===w)?'':w;
 if(m.when!=='أخرى'&&was==='أخرى'&&RXWHEN.indexOf(String(m.note||'').trim())<0)m.note='';
 renderEditTpl(TPLE_ID)}
function tpleBack(){if(TPLE_NEW){TPLE_NEW=false;TPLE_ID='';TPLE_ITEMS=[];go('home');return}if(rxCode){go('rx',rxCode)}else{go('home')}}
async function tpleSave(){
 tpleSyncName();
 const nm=String(((document.getElementById('tple-name')||{}).value)||'').trim();
 if(!nm){toast('اكتب اسم للقالب');return}
 if(!TPLE_ITEMS.length){toast('القالب مفيهوش أدوية');return}
 let id=String(TPLE_ID||'');
 if(!id){
  if(!TPL_LOADED){try{await tplLoad()}catch(e){}}
  const same=(TEMPLATES||[]).filter(function(t){return dupNorm(t.name)===dupNorm(nm)})[0];   /* نفس الاسم: بيحدّث بدل ما يعمل نسخة */
  if(same)id=String(same.id);
 }
 try{
  await server('apiSaveTemplate',{id:id,name:nm,items:TPLE_ITEMS});await tplLoad(true);TPL_SRC='server';
  toast(id?'اتحدّث القالب':'اتحفظت — هتلاقيها في روشتات جاهزة جوه شاشة الروشتة');
  TPLE_ID='';TPLE_ITEMS=[];TPLE_NEW=false;tpleBack();
 }catch(e){
  const loc=tplLocal();const i2=loc.findIndex(function(x){return String(x.id)===String(id)});
  if(i2>=0){loc[i2]={id:id,name:nm,items:TPLE_ITEMS,updated:cairoNow()};tplLocalSave(loc);TEMPLATES=loc;TPL_SRC='local';toast('اتحدّث على الجهاز (السيرفر محتاج تحديث)');TPLE_ID='';TPLE_ITEMS=[];TPLE_NEW=false;tpleBack()}
  else if(!id){loc.push({id:'L'+Date.now(),name:nm,items:TPLE_ITEMS,updated:cairoNow()});tplLocalSave(loc);TEMPLATES=loc;TPL_SRC='local';tplPendAdd({name:nm,items:TPLE_ITEMS});toast('اتحفظت على الجهاز (السيرفر محتاج تحديث)');TPLE_ID='';TPLE_ITEMS=[];TPLE_NEW=false;tpleBack()}
  else toast('مش قادر يحفظ: '+(e&&e.message?e.message:e),'err');
 }
}
function renderEditTpl(id){
 const _isNew=!TPLE_ID;
 setTop(`<button class="back" onclick="tpleBack()">→</button><div class="ptitle"><div class="nm">${_isNew?'روشتة جاهزة جديدة':'تعديل روشتة جاهزة'}</div><div class="meta">${_isNew?'اسم الروشتة + الأدوية — وتظهر في «روشتات جاهزة» جوه شاشة الروشتة':'التعديل هنا لوحده — الروشتة اللي قدامك مش بتتلمس'}</div></div>`);
 app.innerHTML=`
 <label class="fl">اسم الروشتة الجاهزة</label>
 <input class="fi" id="tple-name" value="${esc(TPLE_NAME)}" style="margin-bottom:10px">
 <label class="fl">زوّد دواء من القايمة</label>
 <div class="dd inline" style="flex:1"><input class="fi" id="tple-q" placeholder="اكتب أول حروف الدواء…" oninput="tpleSearch(this.value)" onblur="ddCloseList('tple-list','tple-q')" autocomplete="off">
  <div class="ddlist" id="tple-list" style="display:none"></div></div>
 <div class="sec">أدوية القالب (${TPLE_ITEMS.length})</div>
 <div id="tple-items">${TPLE_ITEMS.map(function(m,i){return drugRowHTML({m:m,i:i,title:m.n,sub:[m.d,m.f].filter(Boolean).join(' · '),fn:{del:'tpleDel',freq:'tplFreqSet',kind:'tplKind',when:'tplWhenSet',arr:'TPLE_ITEMS'}})}).join('')||'<div class="empty" style="padding:10px">القالب فاضي — زوّد دواء من فوق</div>'}</div>
 <div style="height:10px"></div>
 <button class="btn p" style="width:100%;padding:12px;font-size:14px;font-weight:700" onclick="tpleSave()">${_isNew?'حفظ الروشتة':'حفظ التعديل'}</button>
 <button class="btn s" style="width:100%;margin-top:8px;padding:11px" onclick="tpleBack()">${_isNew?'إلغاء':'إلغاء والرجوع'}</button>`;
}
async function tplUpdate(id,nmIn,itemsIn){
 const i=document.getElementById('tplname');const nm=nmIn||(i?String(i.value||'').trim():'');
 if(!nm){toast('اكتب اسم للقالب');return}
 const items=itemsIn||tplItemsNow();
 try{await server('apiSaveTemplate',{id:id,name:nm,items:items});await tplLoad(true);TPL_SRC='server';toast('اتحدّث القالب')}
 catch(e){
  const loc=tplLocal();const i2=loc.findIndex(function(x){return String(x.id)===String(id)});
  if(i2>=0){loc[i2]={id:id,name:nm,items:items,updated:cairoNow()};tplLocalSave(loc);TEMPLATES=loc;TPL_SRC='local';toast('اتحدّث على الجهاز (السيرفر محتاج تحديث)')}
  else{toast('مش قادر يحفظ: '+(e&&e.message?e.message:e),'err');return}
 }
 const b=document.getElementById('tplsavebox');if(b){b.style.display='none';b.innerHTML=''}
 renderRx(rxCode);
}
async function tplDel(id){
 const t=tplById(id);if(!t)return;
 tplGoneAdd(id);npvTplList(true);
 try{await server('apiDeleteTemplate',id);await tplLoad(true);toast('اتمسح القالب')}
 catch(e){const loc=tplLocal().filter(function(x){return String(x.id)!==String(id)});tplLocalSave(loc);TEMPLATES=loc;toast('اتمسح من الجهاز')}
 TPLASK=null;const p=document.getElementById('tplpanel');if(p)p.remove();
 try{renderRx(rxCode)}catch(e){}
}
/* ---- الروشتات الجاهزة جوه شاشة استكمال الملف ----
   الزرار جنب خانة Treatment بيفتح قايمة الروشتات، والاختيار بينزّل أدويتها على روشتة الزيارة
   اللي قدامه (npvRx) — ويفضل يعدّلها عادي. مابيلمسش روشتة شاشة الروشتة (rxItems). */
let TPLTGT='npv';                 /* npv = استكمال الملف · ev = تعديل زيارة */
function npvTplOpen(tgt){
 TPLTGT=(tgt==='ev'?'ev':'npv');
 let ov=document.getElementById('tplpanel');if(ov)ov.remove();
 ov=document.createElement('div');ov.id='tplpanel';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:70;display:flex;align-items:flex-end';
 ov.innerHTML='<div style="background:var(--t-card,#fff);color:var(--t-ink,#16222e);width:100%;max-height:82vh;border-radius:16px 16px 0 0;padding:14px 14px 18px;overflow:auto;direction:rtl">'
  +'<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="flex:1;font-size:14.5px">روشتات جاهزة</b>'
  +'<button class="btn s" style="flex:0 0 auto;font-size:12px;padding:5px 9px" onclick="document.getElementById(\'tplpanel\').remove()">إغلاق</button></div>'
  +'<input class="fi" id="tplq" placeholder="ابحث في الروشتات…" oninput="npvTplList()" style="margin-bottom:8px;font-size:13.5px">'
  +'<div id="tplplist" style="font-size:12.5px;color:#789;padding:6px 2px">⏳ بيحمّل الروشتات…</div></div>';
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove()});
 document.body.appendChild(ov);
 const cached=tplCacheGet();
 if(!(TEMPLATES&&TEMPLATES.length)&&cached.length){TEMPLATES=cached;TPL_SRC='server'}
 if(TEMPLATES&&TEMPLATES.length){npvTplList()}
 else{const b=document.getElementById('tplplist');if(b)b.innerHTML='<div class="tplsk"><i></i><i></i><i></i></div><div style="font-size:11.5px;color:#789;padding:2px">بنجيب الروشتات…</div>'}
 tplCountSync();
 tplLoad(true).then(function(){npvTplList(true);tplCountSync()}).catch(function(){npvTplList(true);tplCountSync()});
}
function tplCountSync(){const el=document.getElementById('vtplcount');if(!el)return;
 const n=(TEMPLATES||[]).length;el.textContent=n?String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]}):'';}
function tplItems(t){return ((t&&t.items)||[]).filter(function(m){return m&&m.n}).map(function(m){return {n:m.n,d:m.d||'',f:m.f||'',freq:m.freq||'',when:m.when||'',note:m.note||'',g:m.g||''}})}
function npvTplList(keepScroll){
 const box=document.getElementById('tplplist');if(!box)return;
 const sc=(keepScroll&&box.parentNode)?box.parentNode.scrollTop:0;
 npvTplRender();
 if(keepScroll&&box.parentNode)box.parentNode.scrollTop=sc;
}
let TPLDELASK=null;                       /* الروشتة اللي بيتأكد مسحها دلوقتي (تأكيد في نفس الصف، مش نافذة) */
function npvTplDelAsk(id){TPLDELASK=(TPLDELASK===String(id)?null:String(id));npvTplList(true)}
async function npvTplDel(id){
 const t=tplById(id);if(!t)return;
 TPLDELASK=null;
 await tplDel(id);                        /* نفس دالة المسح القديمة: apiDeleteTemplate + نسخة الجهاز لو النت وقع */
 npvTplList(true);
}
function npvTplRender(){
 const box=document.getElementById('tplplist');if(!box)return;
 const gone=tplGone();
 const t=(TEMPLATES||[]).filter(function(x){return gone.indexOf(String(x.id))<0});
 if(!t.length){box.innerHTML='<div style="padding:10px 2px;line-height:1.9;color:#556">مفيش روشتات جاهزة لسه.<br>افتح روشتة فيها الأدوية اللي بتتكرر واضغط «احفظ الروشتة دي كروشتة جاهزة».</div>';return}
 const q=(document.getElementById('tplq')||{}).value||'';
 const qq=nName(q);
 const list=qq?t.filter(function(x){return nName(x.name).indexOf(qq)>=0}):t;
 if(!list.length){box.innerHTML='<div style="padding:10px 2px;color:#556">مفيش روشتة بالاسم ده</div>';return}
 box.innerHTML=list.map(function(x){
  const n=String((x.items||[]).length).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]});
  const id=esc(String(x.id).replace(/'/g,''));
  const ask=TPLDELASK===String(x.id);
  return '<div class="rxitem" style="display:block;margin-bottom:6px">'
   +'<div style="display:flex;align-items:center;gap:8px"><div class="tx"><div class="a">'+esc(x.name)+'</div>'
   +'<div class="b">'+n+' أدوية'+(x.updated?' · آخر تحديث '+esc(String(x.updated).slice(0,10)):'')+'</div></div>'
   +'<button type="button" class="rm" style="flex:0 0 auto" title="امسح الروشتة" onclick="npvTplDelAsk(\''+id+'\')">✕</button></div>'
   +(ask
     ? '<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:9px;margin-top:7px;font-size:12.5px"><b>امسح الروشتة «'+esc(x.name)+'»؟</b>'
       +'<div style="display:flex;gap:6px;margin-top:8px">'
       +'<button type="button" class="btn s" style="flex:1;padding:9px;font-size:12.5px;color:#fff!important;background:#b91c1c!important;border-color:#b91c1c!important" onclick="npvTplDel(\''+id+'\')">امسح</button>'
       +'<button type="button" class="btn s" style="flex:1;padding:9px;font-size:12.5px" onclick="npvTplDelAsk(\''+id+'\')">إلغاء</button>'
       +'</div></div>'
     : '<div style="display:flex;gap:6px;margin-top:7px">'
       +'<button type="button" class="btn p" style="flex:1;padding:10px 0;font-size:12.5px" onclick="npvTplApply(\''+id+'\')">نزّلها على الزيارة</button>'
       +'</div>')
   +'</div>';
 }).join('')+(TPL_SRC==='local'?'<div style="font-size:11px;color:#a16207;margin-top:6px">الروشتات دي محفوظة على الجهاز</div>':'');
}
/* شاشة تعديل الزيارة: الروشتة سطر لكل دوا — بنضيف نفس السطر اللي التطبيق بيكتبه وقت الحفظ */
function evTplApply(t){
 const items=(t&&t.items)||[];let added=0;
 items.forEach(function(m){
  if(!m||!m.n)return;
  if(EDRX.some(function(x){return nName(x.n)===nName(m.n)}))return;
  const d=(typeof drugByExactName==='function'?drugByExactName(m.n):null);
  EDRX.push({n:m.n,t:drugText(m),freq:m.freq||'',when:(m.when===undefined?null:m.when),note:m.note||'',
   reg:!!m.reg,tmp:!!m.tmp,dur:m.dur||'',fixm:!!(d&&d.m),unc:!d});
  added++;
 });
 if(added)edRender();
 return added;
}
function npvTplApply(id){
 const t=tplById(id);if(!t)return;
 if(TPLTGT==='ev'&&document.getElementById('evrx')){   /* الهدف من الشاشة المفتوحة فعلاً، مش من آخر مرة */
  const n=evTplApply(t);
  const p2=document.getElementById('tplpanel');if(p2)p2.remove();
  toast(n?('اتضاف '+n+' دوا للروشتة'):'أدوية الروشتة دي موجودة بالفعل');
  if(n){try{server('apiTemplateUsed',t.id).catch(function(){})}catch(e){}}
  return;
 }
 const items=t.items||[];let added=0;
 items.forEach(function(m){
  if(!m||!m.n)return;
  const s=drugText(m);
  if(npvRx.some(function(x){return nName(x.n)===nName(m.n)||nName(x.t)===nName(s)}))return;
  const dg=DRUGS.find(function(d){return nName(d.n)===nName(m.n)});   /* نفس اللي بيحصل لما يختار الدوا بإيده */
  npvRx.push({n:m.n,t:s,note:m.note||'',freq:m.freq||'',when:m.when||'',al:dg?dAllowed(dg):[],fixm:false,unv:dg?dUnv(dg):'',unc:dg?!dg.c:!m.g});
  added++;
 });
 const p=document.getElementById('tplpanel');if(p)p.remove();
 npvRxHTML();try{vAutoSoon()}catch(e){}try{npAutoSoon()}catch(e){}
 toast(added?('اتضاف '+added+' دوا للروشتة'):'أدوية الروشتة دي موجودة بالفعل');
 if(added){try{server('apiTemplateUsed',t.id).catch(function(){})}catch(e){}}
}

/* ================= VIEWS ================= */
function render(){asFlush();fab.style.display='none';fab.innerHTML='';padPrint.innerHTML='';reportPrint.innerHTML='';
 document.querySelectorAll('[id$="-invov"]').forEach(function(e){e.remove()});   /* نافذة التحاليل بتتقفل مع تغيير الشاشة */
 var _tp=document.getElementById('tplpanel');if(_tp)_tp.remove();   /* لوحة الروشتة الجاهزة بتتقفل مع تغيير الشاشة */
 if(view.name!=='home'){try{ensureDrugs()}catch(e){}}
 if(view.name==='home')renderHome();
 else if(view.name==='patient')renderPatient(view.code,view.clinic);
 else if(view.name==='addpatient')renderAddPatient(view.code);
 else if(view.name==='visit')renderVisitForm(view.code);
 else if(view.name==='rx')renderRx(view.code);
 else if(view.name==='ref')renderRefScreen(view.code);
 else if(view.name==='report')renderReport(view.code,view.clinic);
 else if(view.name==='edithx')renderEditHx(view.code);
 else if(view.name==='editcode')renderEditCode(view.code);
 else if(view.name==='codepick')renderCodepick(view.code);
 else if(view.name==='editvisit')renderEditVisit(view.code);
 else if(view.name==='echo')renderEchoForm(view.code);
 else if(view.name==='mydrugs')renderMyDrugs();
 else if(view.name==='dupq')renderDupQ();
 else if(view.name==='edittpl')renderEditTpl(view.code);
}
/* ================= الأدوية الجديدة (اللي اتضافت من التطبيق) =================
   القايمة المشتركة واحدة (تاب Drugs)، واللي بيتضاف من هنا بيدخل فيها زي أي دوا تاني.
   العلامة اللي بنعرف بيها أدويته: عمود note_source = added-from-rx. مفيش تعديل ولا حذف لأي دوا موجود. */
const MYDRUG_MARK='added-manual';
function myDrugs(){return (DRUGS||[]).filter(d=>String(d&&d.u||'')===MYDRUG_MARK)}
function drugClassOf(d){const c=String((d&&d.c)||'');const i=c.indexOf('|');return i<0?'':c.slice(i+1).trim()}
function drugGenericOf(d){const c=String((d&&d.c)||'');const i=c.indexOf('|');return (i<0?c:c.slice(0,i)).trim()}
/* دوا اتضاف من روشتة ولسه ماتأكدش: مادته الفعالة مش معروفة، فمايدخلش فحص تداخل ولا جرعات
   وبيتعرض في الصف «من روشتة — محتاج تأكيد» لحد ما يأكده بضغطة. الصفوف القديمة (added-from-rx
   القديمة) بتتحسب غير مؤكدة كمان من غير ما يتغير فيها أي حاجة. */
function drugOfName(name){const k=nName(name);if(!k)return null;for(const d of (DRUGS||[])){if(d&&nName(d.n)===k)return d}return null}
function drugUnconfirmed(name){
 const d=drugOfName(name);if(!d)return false;
 const u=String(d.u||'').trim();
 return u==='added-from-rx'||u==='added-from-rx-unconfirmed';
}
function drugClasses(){const m=new Map();(DRUGS||[]).forEach(d=>{const k=drugClassOf(d);if(k)m.set(k,(m.get(k)||0)+1)});
 return [...m.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
/* كل دوا عليه علامة مصدر (من الشاشة دي أو من بحث الزيارة) كنص تابات — للمراجعة بره التطبيق */
function addedDrugsAll(){return (DRUGS||[]).filter(d=>/^added-(from-rx|manual)$/.test(String(d&&d.u||'')))}
function addedDrugsTSV(){
 return addedDrugsAll().slice().sort((a,b)=>String(a.n).localeCompare(String(b.n)))
  .map(d=>[String(d.n||''),drugGenericOf(d),String(d.d||''),drugClassOf(d),String(d.u||'')].join('\t')).join('\n');
}
async function copyAddedDrugs(){
 try{if(!(DRUGS&&DRUGS.length))await ensureDrugs()}catch(e){}
 const txt=addedDrugsTSV();
 if(!txt){toast('مفيش أدوية مضافة');return}
 const done=function(){toast('اتنسخ')};
 const fallback=function(){
  const ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');
  ta.style.cssText='position:fixed;top:-1000px;opacity:0';document.body.appendChild(ta);
  try{ta.select();ta.setSelectionRange(0,txt.length);const ok=document.execCommand('copy');ta.remove();ok?done():showCopyBox(txt)}
  catch(e){ta.remove();showCopyBox(txt)}
 };
 try{
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,fallback);
  else fallback();
 }catch(e){fallback()}
}
/* لو المتصفح رفض ينسخ، بنعرض النص نفسه في صندوق محدد — ينسخه بإيده من غير ما يتلخبط */
function showCopyBox(txt){
 const old=document.getElementById('copybox');if(old)old.remove();
 const d=document.createElement('div');d.id='copybox';
 d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:10001;display:flex;align-items:center;justify-content:center;padding:14px';
 d.innerHTML='<div style="background:#fff;border-radius:12px;padding:12px;width:100%;max-width:520px;direction:rtl">'
  +'<div style="font-weight:700;margin-bottom:6px">النص جاهز — اضغط مطوّل عليه وانسخه</div>'
  +'<div style="font-size:11.5px;color:#6b7c85;margin-bottom:8px">المتصفح رفض النسخ التلقائي. النص كله محدد تحت: اضغط عليه مطوّل واختار «نسخ»، أو Ctrl+C.</div>'
  +'<textarea id="copybox-t" readonly dir="ltr" style="width:100%;height:220px;font-size:12px;direction:ltr;text-align:left;border:1px solid #cfd8dc;border-radius:8px;padding:8px"></textarea>'
  +'<div style="display:flex;gap:8px;margin-top:8px"><button class="btn s" style="flex:1" onclick="document.getElementById(\'copybox\').remove()">إغلاق</button></div></div>';
 document.body.appendChild(d);
 const t=document.getElementById('copybox-t');t.value=txt;
 try{t.focus();t.select();t.setSelectionRange(0,txt.length)}catch(e){}
}
function serverMarksManual(){try{return localStorage.getItem('clinic_manual_mark_ok')==='1'}catch(e){return false}}
function setServerMarksManual(v){try{localStorage.setItem('clinic_manual_mark_ok',v?'1':'0')}catch(e){}}
function renderMyDrugs(){
 const list=myDrugs().slice().sort((a,b)=>String(a.n).localeCompare(String(b.n)));
 const cls=drugClasses().slice(0,400);
 setTop(`<button class="back" onclick="go('home')">→</button><div class="ptitle"><div class="nm">الأدوية الجديدة</div><div class="meta">اللي ضفتها بنفسك — ${list.length} دوا</div></div>`);
 app.innerHTML=`
 <div class="card" style="padding:12px">
  <div style="font-weight:700;margin-bottom:8px">ضيف دوا جديد</div>
  <label class="fl">اسم الدوا (زي ما هو مكتوب على العلبة)</label>
  <input class="fi" id="md-n" placeholder="مثال: Concor 5 mg tab" autocomplete="off">
  <label class="fl">المادة الفعالة</label>
  <input class="fi" id="md-g" placeholder="مثال: Bisoprolol" dir="ltr" autocomplete="off">
  <label class="fl">التركيز / الجرعة</label>
  <input class="fi" id="md-d" placeholder="مثال: 5 mg" dir="ltr" autocomplete="off">
  <label class="fl">التصنيف (اختار من الموجود أو اكتب تصنيف جديد)</label>
  <input class="fi" id="md-c" list="md-classes" placeholder="مثال: Anti-Hypertensive.Beta Blocker" dir="ltr" autocomplete="off">
  <datalist id="md-classes">${cls.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <div style="height:10px"></div>
  <button class="btn p" style="width:100%" onclick="addMyDrug()">+ ضيف للقايمة</button>
  <div style="font-size:11.5px;color:#6b7c85;margin-top:8px;line-height:1.5">الدوا بيتضاف للقايمة المشتركة (تاب Drugs) وبيدخل في بحث الأدوية في الزيارة زي أي دوا تاني. مفيش تعديل ولا حذف لأي دوا موجود.</div>
 </div>
 <div style="height:12px"></div>
 ${serverMarksManual()?'':`<div class="card" style="padding:10px 12px;margin-bottom:10px;background:#fff7ed;border:1px solid #fcd34d">
   <div style="font-weight:700;color:#7c2d12">السيرفر لسه محتاج تحديث</div>
   <div style="font-size:12.5px;color:#7c2d12;margin-top:4px;line-height:1.6">النسخة اللي على السيرفر مش بتسجّل إن الدوا اتضاف من الشاشة دي، فالشاشة مش هتقدر تعرض اللي هتضيفه هنا. الأدوية اللي بتضيفها بتتسجل عادي في القايمة وبتظهر في بحث الزيارة — بس التمييز بين المصدرين محتاج تحديث السيرفر.</div>
 </div>`}
 <div style="font-weight:700;margin:0 4px 8px">اللي ضفته قبل كده (${list.length})</div>
 <input class="fi" id="mdq" placeholder="دوّر في اللي ضفته…" oninput="mdFilter(this.value)" autocomplete="off" style="margin:0 0 10px">
 <input class="fi" id="mdall" placeholder="دوّر في كل الأدوية…" oninput="mdAllSearch(this.value)" autocomplete="off" style="margin:0 0 10px">
 <div id="mdallrows"></div>
 <div id="mdrows">
 ${list.length?list.map(d=>`<div class="card" style="padding:10px 12px;margin-bottom:8px">
   <div dir="ltr" style="font-weight:700;text-align:left">${esc(d.n)}</div>
   <div dir="ltr" style="font-size:12.5px;color:#0b6e5d;margin-top:2px;text-align:left">${esc(drugGenericOf(d)||'—')}</div>
   <div dir="ltr" style="font-size:11.5px;color:#6b7c85;margin-top:2px;text-align:left">${esc(drugClassOf(d)||'بدون تصنيف')}</div>
   ${d.d?`<div dir="ltr" style="font-size:11.5px;color:#6b7c85;margin-top:2px;text-align:left">${esc(d.d)}</div>`:''}
   <div style="margin-top:7px"><button class="btn s" style="font-size:11.5px;padding:5px 9px" onclick="dropFromNew(${JSON.stringify(String(d.n)).replace(/"/g,'&quot;')})">✕ شيله من القائمة</button></div>
  </div>`).join(''):'<div class="empty">لسه مضفتش أي دوا من الشاشة دي.</div>'}
 </div>
 <div style="height:90px"></div>`;
 window.scrollTo(0,0);
}
/* شيل الدوا من «الأدوية الجديدة» بس — الدوا بيفضل في القاعدة وبيظهر في بحث الزيارة */
/* فلتر شاشة «الأدوية الجديدة» — بيفلتر المعروض بس */
function mdAllSearch(q){
 const box=document.getElementById('mdallrows');if(!box)return;
 const t=nName(q);
 if(!t){box.innerHTML='';return}
 const hits=drugHits(q).slice(0,20);
 box.innerHTML=hits.length?hits.map(function(d){const c=String(d.c||'');const i=c.indexOf('|');
  return '<div class="card" style="padding:9px 12px;margin-bottom:6px"><div dir="ltr" style="font-weight:700;text-align:left">'+esc(d.n)+'</div><div dir="ltr" style="font-size:11.5px;color:#0b6e5d;text-align:left">'+esc((i<0?c:c.slice(0,i)).trim()||'—')+'</div><div dir="ltr" style="font-size:11px;color:#6b7c85;text-align:left">'+esc(i<0?'بدون تصنيف':c.slice(i+1).trim())+'</div></div>'}).join(''):'<div class="empty">مفيش دوا بالاسم ده في القايمة</div>';
}
function mdFilter(q){
 const box=document.getElementById('mdrows');if(!box)return;
 const t=nName(q);
 box.querySelectorAll('.card').forEach(c=>{c.style.display=(!t||nName(c.textContent).indexOf(t)>=0)?'':'none'});
}
async function dropFromNew(name){
 const nm=String(name||'');
 const d=myDrugs().filter(x=>String(x.n)===nm)[0];
 if(!d)return;
 if(!confirm('تشيل «'+d.n+'» من قائمة الأدوية الجديدة؟\nالدوا هيفضل في قاعدة الأدوية وبيظهر في بحث الزيارة زي ما هو.'))return;
 try{
  const r=await server('apiDropFromNew',d.n);
  if(r&&r.cleared){d.u='';toast('اتشال من القائمة — الدوا لسه في البحث');renderMyDrugs();return}
  if(r&&r.reason==='not-manual'){toast('الدوا ده مش مضاف من الشاشة دي');renderMyDrugs();return}
  toast('مفيش تغيير');
 }catch(e){
  const m=String((e&&e.message)||e);
  if(/UNKNOWN_FN|خطأ|SERVER/.test(m))toast('السيرفر لسه محتاج تحديث عشان الشيل يشتغل');
  else errToast(e);
 }
}
async function addMyDrug(){
 const n=String((document.getElementById('md-n')||{value:''}).value||'').trim();
 const g=String((document.getElementById('md-g')||{value:''}).value||'').trim();
 const dose=String((document.getElementById('md-d')||{value:''}).value||'').trim();
 const cl=String((document.getElementById('md-c')||{value:''}).value||'').trim();
 if(!n){toast('اكتب اسم الدوا الأول');return}
 const cat=[g,cl].filter(Boolean).join(' | ');
 try{
  const d=await addDrugToList(n,{generic:cat,dose:dose,source:'manual'});
  if(d){DRUGIDX=null;const i=DRUGS.findIndex(x=>String(x.n)===String(d.n));if(i>=0)DRUGS[i]=d;else DRUGS.push(d)}
  setServerMarksManual(!!(d&&String(d.u||'')==='added-manual'));
  toast(d&&String(d.u||'')==='added-manual'?'اتضاف للقايمة':'اتضاف للقايمة — السيرفر لسه محتاج تحديث عشان يظهر هنا');
  renderMyDrugs();
 }catch(e){errToast(e)}
}
/* ---- تسجيلات واردة من تليجرام (تاب Intake) ---- */
const INTAKE_ATTN={dup_same:1,dup_name:1,code_taken:1,error:1,dup_ask:1,name_dup_registered:1};   /* dup_ask = كود جديد واسم قريب: مفيش مريض اتعمل، محتاج قرار */   /* البانر للحالات اللي محتاجة قرار بس — التسجيل النضيف مش محتاج قرار */
const INTAKE_DECISION={dup_name:1,code_taken:1,dup_ask:1,error:1,name_dup_registered:1};   /* اللي محتاج قرار فعلًا — dup_same للعلم بس ومش بيتحسب */
/* v171: كل كارت بيتقفل لوحده. مفيش «إخفاء الكل» تاني، ومفيش قفل بالوقت —
   الصف بيفضل ظاهر لحد ما يتقفل بكارتـه، أو يتسجل مريض بنفس الاسم بعده. */
function intakeKey(r){return [cairoStamp(r.t)||String(r.t||''),r.clinic||'',String(r.code||''),String(r.ref||''),String(r.result||'')].join('|')}
function intakeLocalKeys(){try{const a=JSON.parse(localStorage.getItem('intake_seen_keys')||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function intakeStamp(r){const c=cairoStamp(r.t);const t=c?Date.parse(c+'+02:00'):NaN;return isNaN(t)?0:t}
/* ترحيل v171 (مرة واحدة على كل جهاز): الإخفاء القديم كان بالوقت وبزرار «إخفاء الكل»،
   والاتنين كانوا بيخفوا تسجيلات لسه محتاجة قرار. بنشيل علامة الوقت، وبنفكّ قفل كل صف
   لسه محتاج قرار واتقفل في آخر ٧ أيام. الأقدم من كده بيفضل مقفول (موجود في تاب Intake). */
function intakeMigrate(){
 try{
  if(localStorage.getItem('intake_v171')==='1')return;
  if(!(DB.intake||[]).length)return;                       /* البيانات لسه مجتش — منعلّمش حاجة */
  localStorage.setItem('intake_v171','1');
  localStorage.removeItem('intake_seen');
  const cut=Date.now()-7*86400000;
  const back={};
  (DB.intake||[]).forEach(r=>{
   if(!INTAKE_DECISION[String(r.result||'')])return;
   const nm=String(r.name||'').trim();
   if(!nm||nm.charAt(0)==='/')return;                      /* أوامر بوت تليجرام مش تسجيلات */
   if(intakeStamp(r)<cut)return;
   back[intakeKey(r)]=1;
  });
  const keep=intakeLocalKeys().filter(k=>!back[k]);
  localStorage.setItem('intake_seen_keys',JSON.stringify(keep));
 }catch(e){}
}
function intakeCreatedTimes(){                             /* آخر مرة اتسجل فيها ملف فعلي لكل اسم */
 const m={};
 (DB.intake||[]).forEach(r=>{
  if(String(r.result||'')!=='created')return;
  const k=String(r.clinic||'')+'|'+nName(r.name||'');
  const t=intakeStamp(r);
  if(!(k in m)||t>m[k])m[k]=t;
 });
 return m;
}
function intakeRows(){
 intakeMigrate();
 const done=new Set(intakeLocalKeys()),created=intakeCreatedTimes();
 return (DB.intake||[]).filter(r=>{
  const res=String(r.result||'');
  if(!INTAKE_ATTN[res])return false;
  if(done.has(intakeKey(r)))return false;
  const k=String(r.clinic||'')+'|'+nName(r.name||'');
  if(res!=='dup_same'&&created[k]&&created[k]>intakeStamp(r))return false;   /* اتسجل بعده بملف — خلص */
  return true;
 }).sort((a,b)=>intakeStamp(b)-intakeStamp(a));           /* الأحدث فوق */
}
function intakeLabel(r){
 const code=r.ref||r.code||'';
 if(r.result==='created')return 'اتسجل — كود '+code;
 if(r.result==='dup_same')return 'مسجل قبل كده — كود '+code;
 if(r.result==='dup_name')return 'الاسم متسجل قبل كده — كود '+code;
 if(r.result==='code_taken')return 'الكود '+(r.requested||r.code||'')+' مستخدم — مفيش ملف اتعمل';
 if(r.result==='name_dup_registered')return 'اتسجل بكود '+code+' — الاسم كان متسجل قبل كده';
 return '⚠ '+(r.note||'تسجيل فيه مشكلة');
}
function jsq(s){return String(s==null?'':s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function intakeHide(enc){try{const k=intakeLocalKeys();if(k.indexOf(enc)<0){k.push(enc);localStorage.setItem('intake_seen_keys',JSON.stringify(k.slice(-400)))}}catch(e){}}
function intakeFreeCode(clinic,want){                    /* الكود اللي جاي: اللي في الرسالة لو لسه فاضي، وإلا أول كود فاضي */
 const nm=c=>String(c||'').toUpperCase().replace(/^S/,'');
 const used=new Set((DB.patients||[]).filter(p=>p.clinic===clinic).map(p=>nm(p.code)));
 let c=String(want||'').trim().toUpperCase();
 if(c&&!used.has(nm(c)))return c;
 const mx=Math.max(0,...(DB.patients||[]).filter(p=>p.clinic===clinic).map(p=>parseInt(nm(p.code),10)||0));
 return (clinic==='san'?'S':'')+(mx+1);}
function intakeOpenNew(clinic,name,enc){                    /* مفيش ترقيم تلقائي: الاسم بس والكود هو يكتبه */
 const nm=String(name||'').trim();if(!nm)return;
 try{intakeHide(enc)}catch(e){}
 try{go('addpatient');
  setTimeout(function(){try{
   const c=document.getElementById('npclinic');if(c){c.value=clinic;c.dispatchEvent(new Event('change',{bubbles:true}))}
   const n=document.getElementById('npname');if(n){n.value=nm;n.dispatchEvent(new Event('input',{bubbles:true}))}
   const cd=document.getElementById('npcode');if(cd)cd.focus();
  }catch(e){}},120);
 }catch(e){}
}
async function intakeRegisterNew(clinic,name,wantCode,enc){
 const nm=String(name||'').trim();if(!nm)return;
 const code=intakeFreeCode(clinic,wantCode);
 try{
  const np=await server('apiAddPatient',clinic,{code:code,name:nm,age:'',addr:'',hx:'',meds:'',chronic:[]});
  if(np&&np.code){replacePatient(np);intakeHide(enc);toast('اتسجلت — كود '+np.code);go('patient',np.code);}
  else toast('مش قادر أسجلها — جرّب من «+ مريض جديد»');
 }catch(e){toast('مش قادر أسجلها: '+(e&&e.message?e.message:''));}}
/* ---- إجراءات جوه كارت القرار (v158): الكارت بيقول إيه اللي هيحصل ويخلي القرار في الإيد ---- */
let INTAKE_UI={};
function intakeUi(enc,patch){INTAKE_UI[enc]=Object.assign(INTAKE_UI[enc]||{},patch||{});if(view&&view.name==='home')renderHome()}
function intakeSuffix(clinic,want){                       /* نفس الكود، ولو متسجل نزوّد -2 و-3 … */
 const up=c=>String(c||'').trim().toUpperCase();
 const used=new Set((DB.patients||[]).filter(p=>p.clinic===clinic).map(p=>up(p.code)));
 const base=up(want);if(!base)return '';
 if(!used.has(base))return base;
 for(let n=2;n<=99;n++){const c=base+'-'+n;if(!used.has(c))return c}
 return base+'-'+String(Date.now()).slice(-4);
}
async function intakeCreate(clinic,name,code,enc){
 const nm=String(name||'').trim();if(!nm){toast('اكتب الاسم الأول');return}
 const c=intakeSuffix(clinic,code);
 try{
  const np=await server('apiAddPatient',clinic,{code:c,name:nm,age:'',addr:'',hx:'',meds:'',chronic:[]});
  if(np&&np.code){replacePatient(np);intakeUi(enc,{done:{code:np.code,name:nm},nameEdit:false,codeEdit:false});toast('اتسجلت — كود '+np.code);}
  else toast('مش قادر أسجلها — جرّب من «+ مريض جديد»');
 }catch(e){toast('مش قادر أسجلها: '+(e&&e.message?e.message:''));}
}
function intakeFinish(enc){delete INTAKE_UI[enc];try{intakeHide(enc)}catch(e){};renderHome()}
async function intakeDeleteNew(enc,clinic,code){       /* مسح الملف الجديد لو طلع نفس العيان — الملف القديم زي ما هو */
 try{
  await refreshData(true);
  const same=(DB.patients||[]).filter(p=>p.clinic===clinic&&String(p.code||'').toUpperCase()===String(code||'').toUpperCase());
  const tgt=same[same.length-1];
  if(!tgt||!tgt.rid){toast('اعمل تحديث وافتح الشاشة تاني','err');return}
  await server('apiDeletePatient',clinic,tgt.code,tgt.code,tgt.rid,tgt.name||'');
  toast('اتمسح الملف الجديد');
  intakeFinish(enc);
  await refreshData(true);
 }catch(e){toast('مش قادر يمسح: '+(e&&e.message?e.message:e),'err')}
}
let INTAKE_SHOWALL=false;
function intakeSection(){
 const rows=intakeRows();if(!rows.length)return '';
 const one=r=>{
  const enc=intakeKey(r);
  const ui=INTAKE_UI[enc]||{};
  const cl=r.clinic==='san'?'سنتريس':'أبوكبير';
  const t=cairoStamp(r.t);
  const nm=(ui.name!==undefined&&ui.name!=='')?ui.name:(r.name||'');
  const res=String(r.result||'');
  const codeP=(r.code&&findPatient(r.code))||null;         /* مين واخد الكود اللي جاي */
  const refP=(r.ref&&findPatient(r.ref))||null;
  const free=intakeSuffix(r.clinic,r.code||'');
  const when=t?esc(regText({created:t})):'';
  const head=`<div style="font-weight:800;font-size:13.5px">${esc(nm||r.name||'')}
    ${res==='code_taken'?'<span style="background:#fef3c7;color:#92400e;border:1px solid #fcd34d;border-radius:7px;padding:0 6px;font-size:11px;margin-inline-start:5px">كود مستخدم</span>':''}
    ${res==='dup_name'?'<span style="background:#fef3c7;color:#92400e;border:1px solid #fcd34d;border-radius:7px;padding:0 6px;font-size:11px;margin-inline-start:5px">الاسم متسجل</span>':''}</div>
   <div style="font-size:12px;color:#556;margin-top:2px">${cl}${r.code?' · الكود اللي جاي <b dir="ltr">'+esc(r.code)+'</b>':''}${when?' · '+when:''}</div>`;
  const oldBox=(p,label)=>p?`<div style="background:#f7fafc;border:1px solid #dfe7e9;border-radius:9px;padding:7px 8px;font-size:12px;color:#334;margin:7px 0 0;line-height:1.6"><b>${label}</b> ${esc(p.name||'')}${p.age?' · '+esc(p.age)+' سنة':''} · كود <b dir="ltr">${esc(p.code)}</b>
    <div style="margin-top:5px"><button class="btn s" style="padding:5px 9px;font-size:11.5px;border-radius:8px" onclick="event.stopPropagation();go('patient','${esc(p.code)}')">افتح الملف ده</button></div></div>`:'';
  const divider=txt=>`<div style="display:flex;align-items:center;gap:8px;margin:9px 0 7px;color:#92400e;font-size:11px;font-weight:700"><span>${txt}</span><span style="flex:1;height:1px;background:#fcd34d"></span></div>`;
  const act=(txt,fn,cls)=>`<button class="btn ${cls||'s'}" style="width:100%;margin-top:6px;font-size:12.5px;padding:9px 0;border-radius:10px;${cls==='p'?'':'color:#92400e;border-color:#fcd34d'}" onclick="event.stopPropagation();${fn}">${txt}</button>`;
  if(ui.done){                                            /* الحالة بعد التسجيل */
   return `<div class="it" style="border-color:#86efac;background:#f0fdf4">${head}
    <div style="font-size:12.5px;color:#166534;margin-top:6px;line-height:1.7"><b>اتسجلت — كود <span dir="ltr">${esc(ui.done.code)}</span></b>${ui.done.name?' · '+esc(ui.done.name):''}</div>
    <div style="display:flex;gap:6px;margin-top:6px">
     <button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();go('patient','${esc(ui.done.code)}')">افتح ملفها</button>
     <button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();intakeFinish('${jsq(enc)}')">تم — إخفاء</button>
    </div></div>`;
  }
  if(res==='code_taken'){
   return `<div class="it">${head}${oldBox(codeP,'الكود ده مسجّل لـ:')}
    ${divider('اختار إيه يحصل')}
    <div style="display:flex;align-items:center;gap:8px;background:#fff;border:1.5px dashed #0e7c7b;border-radius:10px;padding:7px 9px;font-size:12.5px">
     <span style="flex:1">تسجيلها بكود فاضي</span><b dir="ltr" style="color:#0b5f5e">${esc(free)}</b>
     <button style="border:none;border-radius:8px;background:var(--teal);color:#fff;font-weight:800;font-size:12px;padding:6px 10px;font-family:inherit" onclick="event.stopPropagation();intakeCreate('${jsq(r.clinic)}','${jsq(nm)}','${jsq(r.code||'')}','${jsq(enc)}')">استخدمه</button></div>
    ${ui.codeEdit?`<div style="display:flex;gap:6px;align-items:center;background:#fff;border:1.5px solid var(--teal);border-radius:10px;padding:6px 8px;margin-top:6px">
      <input id="ik-code" class="fi" dir="ltr" value="${esc(free)}" style="flex:1;margin:0;padding:7px 9px;font-size:13px">
      <button class="btn p" style="flex:0 0 auto;font-size:12px;padding:7px 10px;border-radius:9px" onclick="event.stopPropagation();intakeCreate('${jsq(r.clinic)}','${jsq(nm)}',(document.getElementById('ik-code')||{}).value||'','${jsq(enc)}')">سجّل</button></div>`
     :act('غيّر الكود بنفسي',`intakeUi('${jsq(enc)}',{codeEdit:true})`)}
    ${ui.nameEdit?`<div style="display:flex;gap:6px;align-items:center;background:#fff;border:1.5px solid var(--teal);border-radius:10px;padding:6px 8px;margin-top:6px">
      <input id="ik-name" class="fi" value="${esc(nm)}" style="flex:1;margin:0;padding:7px 9px;font-size:13px">
      <button class="btn p" style="flex:0 0 auto;font-size:12px;padding:7px 10px;border-radius:9px" onclick="event.stopPropagation();intakeUi('${jsq(enc)}',{name:(document.getElementById('ik-name')||{}).value||'',nameEdit:false})">حفظ</button></div>`
     :act('عدّل الاسم (الاسم مش كامل)',`intakeUi('${jsq(enc)}',{nameEdit:true})`)}
    ${act('افتح الملف القديم وأنا أراجع',`go('patient','${esc(codeP?codeP.code:'')}')`)}
    ${act('تم — إخفاء',`intakeFinish('${jsq(enc)}')`)}
    <div style="font-size:11px;color:#7c5a12;margin-top:6px;line-height:1.6">مفيش حاجة بتتمسح: الملف القديم وزياراته زي ما هو، والجديدة بتتسجل بملف لوحدها.</div></div>`;
  }
  if(res==='dup_name'){
   return `<div class="it">${head}${oldBox(refP,'الاسم ده مسجّل بكود تاني:')}
    ${divider('الاسم ناقص ولا الشخص مختلف؟')}
    <div style="display:flex;gap:6px;align-items:center;background:#fff;border:1.5px solid var(--teal);border-radius:10px;padding:6px 8px">
     <input id="ik-name2" class="fi" value="${esc(nm)}" placeholder="زوّد اسم العيلة" style="flex:1;margin:0;padding:7px 9px;font-size:13px">
     <button class="btn p" style="flex:0 0 auto;font-size:12px;padding:7px 10px;border-radius:9px" onclick="event.stopPropagation();intakeUi('${jsq(enc)}',{name:(document.getElementById('ik-name2')||{}).value||''})">زوّد الاسم</button></div>
    ${act('ده شخص مختلف — سجّلها بكود '+esc(r.code||''),`intakeCreate('${jsq(r.clinic)}','${jsq(nm)}','${jsq(r.code||'')}','${jsq(enc)}')`,'p')}
    ${act('افتح الملف القديم وأنا أراجع',`go('patient','${esc(refP?refP.code:'')}')`)}
    ${act('تم — إخفاء',`intakeFinish('${jsq(enc)}')`)}
    <div style="font-size:11px;color:#7c5a12;margin-top:6px;line-height:1.6">الكود <b dir="ltr">${esc(r.code||'')}</b> ${codeP?'مستخدم برضه':'مش مستخدم'} — التحذير ده للمراجعة.</div></div>`;
  }
  if(res==='dup_same'){
   return `<div class="it">${head}${oldBox(refP,'نفس العيان مسجّل:')}
    ${divider('مفيش حاجة هتتعمل — الملف موجود')}
    <div style="display:flex;gap:6px"><button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();go('patient','${esc(refP?refP.code:'')}')">افتح الملف</button>
     <button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();intakeFinish('${jsq(enc)}')">تم — إخفاء</button></div></div>`;
  }
  if(res==='name_dup_registered'){                        /* اتسجل رغم إن الاسم موجود — للمراجعة */
   const np=findPatient(r.code)||null,op=(r.ref&&findPatient(r.ref))||null;
   return `<div class="it" style="border-color:#86efac;background:#f0fdf4">${head}
    <div style="font-size:12.5px;color:#166534;margin-top:6px;line-height:1.7"><b>اتسجل — كود <span dir="ltr">${esc(r.code||'')}</span></b>${op?' · الاسم متسجل قبل كده بكود <span dir="ltr">'+esc(op.code)+'</span>':''}</div>
    <div style="display:flex;gap:6px;margin-top:7px">
     ${np?`<button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();go('patient','${esc(np.code)}')">افتح الملف الجديد</button>`:''}
     ${op?`<button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();go('patient','${esc(op.code)}')">افتح الملف القديم</button>`:''}
    </div>
    ${ui.delAsk?`<div style="display:flex;gap:6px;margin-top:6px">
      <button class="btn p" style="flex:1;font-size:12px;padding:8px 0;background:#b00020" onclick="event.stopPropagation();intakeDeleteNew('${jsq(enc)}','${jsq(r.clinic)}','${jsq(r.code||'')}')">متأكد — امسح الملف الجديد</button>
      <button class="btn s" style="flex:1;font-size:12px;padding:8px 0" onclick="event.stopPropagation();intakeUi('${jsq(enc)}',{delAsk:false})">إلغاء</button></div>`
     :`<button class="btn s" style="width:100%;margin-top:6px;font-size:12px;padding:8px 0;color:#b00020;border-color:#f3c4c4" onclick="event.stopPropagation();intakeUi('${jsq(enc)}',{delAsk:true})">نفس العيان — امسح الملف الجديد</button>`}
    <button class="btn s" style="width:100%;margin-top:6px;font-size:12px;padding:8px 0" onclick="event.stopPropagation();intakeFinish('${jsq(enc)}')">تم — إخفاء</button></div>`;
  }
  const p=(r.ref&&findPatient(r.ref))||null;
  return `<div class="it" ${p?`onclick="go('patient','${esc(p.code)}')" style="cursor:pointer"`:''}>
   <div style="font-weight:700">${esc(r.name||'')}${p?'':' <span style="font-weight:400;color:#b00020">(الملف مش موجود)</span>'}</div>
   <div style="font-size:12.5px;color:#556">${cl}${r.code?' · الكود اللي جاي '+esc(r.code):''} · ${esc(intakeLabel(r))}${when?' · '+when:''}</div>
   <button class="btn p" style="width:100%;margin-top:6px;font-size:12.5px" onclick="event.stopPropagation();intakeOpenNew('${jsq(r.clinic)}','${jsq(r.name)}','${jsq(enc)}')">سجلها كمريضة جديدة (اكتب الكود بنفسك)</button>
   <button class="btn s" style="width:100%;margin-top:6px;font-size:12.5px" onclick="event.stopPropagation();intakeFinish('${jsq(enc)}')">تم — إخفاء</button></div>`;};
 const need=rows.filter(r=>r.result!=='dup_same').length;
 const shown=INTAKE_SHOWALL?rows:rows.slice(0,8);
 const rest=rows.length-shown.length;
 return `<div class="box" style="margin:0 0 10px;border:1px solid #c9a227;background:#fffdf5">
  <div class="sec" style="margin-top:0">${need?'تسجيلات محتاجة قرار ('+need+')':'تسجيلات واردة ('+rows.length+')'}</div>
  ${shown.map(one).join('')}
  ${rest>0?`<button class="btn s" style="width:100%;margin-top:6px;font-size:12.5px" onclick="intakeShowAll(true)">شوف الباقي (${rest})</button>`:''}
  ${INTAKE_SHOWALL&&rows.length>8?`<button class="btn s" style="width:100%;margin-top:6px;font-size:12.5px" onclick="intakeShowAll(false)">اقفل الزيادة</button>`:''}</div>`;
}
function intakeShowAll(v){INTAKE_SHOWALL=!!v;if(view&&view.name==='home')renderHome();}
function renderHome(){
 if(typeof startProbe==='function')startProbe();
 setTop(`<h1>عيادات د. محمد عماد</h1><div class="sub">ملفات المرضى والروشتات — أبوكبير وسنتريس · البيانات محفوظة على Google Sheets</div>${DB.testMode?'<span class="demo">وضع تجريبي (TEST MODE)</span>':''}`);
 let list=allPatients().filter(p=>clinicFilter==='all'||p.clinic===clinicFilter);
 if(oldOnly)list=list.filter(needsReview);
 const oldN=allPatients().filter(p=>(clinicFilter==='all'||p.clinic===clinicFilter)&&needsReview(p)).length;
 app.innerHTML=`
 <div class="searchbox"><input id="q" placeholder="ابحث بالكود أو الاسم… مثال: 901 أو S901 أو أحمد" oninput="onSearch(this.value)"><span class="ic">🔍</span></div>
 <div class="tabs">
  <button class="${clinicFilter==='all'?'on':''}" onclick="setFilter('all')">الكل</button>
  <button class="${clinicFilter==='abu'?'on':''}" onclick="setFilter('abu')">أبوكبير</button>
  <button class="${clinicFilter==='san'?'on':''}" onclick="setFilter('san')">سنتريس</button>
 </div>
 <div style="margin:0 0 10px"><button class="btn p" style="width:100%" onclick="go('addpatient')">+ مريض جديد</button></div>
 <button class="menubtn" onclick="toggleMenu(true)" aria-label="القائمة">☰</button>
 <div id="sidemenu" class="sidemenu" onclick="if(event.target===this)toggleMenu(false)"><div class="sidebox">
  <div style="font-weight:700;margin-bottom:10px">الملفات</div>
  <button class="btn ${oldOnly?'p':'s'}" style="width:100%;margin-bottom:8px;font-size:13px" onclick="toggleMenu(false);oldFilesMenu()">🧾 ملفات قديمة محتاجة مراجعة (${oldN})${oldOnly?' — عرض الكل':''}</button>
  <button class="btn s" style="width:100%;margin-bottom:8px;font-size:13px" onclick="toggleMenu(false);go('mydrugs')">💊 الأدوية الجديدة (${myDrugs().length})</button>
  <button class="btn s" style="width:100%;margin-bottom:8px;font-size:13px" onclick="toggleMenu(false);tplNew()">＋ روشتة جاهزة جديدة</button>
  <button class="btn ${dupCount()?'p':'s'}" style="width:100%;margin-bottom:8px;font-size:13px" onclick="toggleMenu(false);go('dupq')">⚠️ تسجيلات محتاجة قرار (${dupCount()})</button>
  <button class="btn s" style="width:100%;margin-bottom:12px;font-size:12.5px" onclick="toggleMenu(false);copyAddedDrugs()">📋 انسخ كل اللي ضفته</button>
  <div style="font-weight:700;margin-bottom:12px">نسخ احتياطية</div>
  <button class="btn s" style="width:100%;margin-bottom:8px" onclick="toggleMenu(false);doBackupPrint()">📦 نسخة PDF لكل المرضى</button>
  <button class="btn s" style="width:100%;margin-bottom:8px" onclick="toggleMenu(false);doExportJSON()">⬇ نسخة JSON</button>
  <div id="bkline" style="font-size:11.5px;color:#6b7c85;margin:-2px 0 10px">آخر نسخة على Drive: …</div>
  <button class="btn s" style="width:100%;margin-bottom:8px;color:#b00020" onclick="toggleMenu(false);wipeDevice()">🔒 خروج ومسح بيانات الجهاز</button>
  <button class="btn s" style="width:100%;margin-top:6px" onclick="toggleMenu(false)">إغلاق</button>
  <div id="tokwarn" style="display:none;font-size:11px;color:#8a6d1b;margin-top:8px;line-height:1.5">الكود السري قصير (أقل من ١٢ حرف) — تحسين مش شرط، والتطبيق شغال بيه عادي</div>
   <div style="font-weight:700;margin:4px 0 8px">المظهر</div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
    <button class="btn s" id="themebtn" style="width:100%;padding:10px 4px;font-size:12.5px" onclick="themeToggle()">${themeLabel()}</button>
    <button class="btn s" id="fontbtn" style="width:100%;padding:10px 4px;font-size:12.5px" onclick="fontToggle()">${fontLabel()}</button>
   </div>
  <div id="buildtag" style="text-align:center;font-size:11.5px;color:#8b9aa3;margin-top:10px;direction:rtl">نسخة ${BUILD_TAG}</div>
 </div></div>
 <div id="lastref" onclick="refreshData(true)" style="text-align:center;font-size:11px;color:#6b7c85;margin:2px 0 6px;cursor:pointer"></div>
 ${intakeSection()}
 <div id="results">${listCards(list)}</div>`;
 updateRef();
}
function toggleMenu(o){const _m=document.getElementById("sidemenu");if(_m)_m.classList.toggle("open",!!o);if(o){try{menuRefresh()}catch(e){}}}

/* ---- registration date (Cairo time) ---- */
const CAIRO_FMT=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function cairoStamp(s){s=(s==null||typeof s==='object')?'':String(s).trim();if(!s)return '';
 if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s+'T00:00:00';
 if(/(Z|[+-]\d{2}:?\d{2})$/.test(s)){const d=new Date(s);if(isNaN(d))return '';const o={};CAIRO_FMT.formatToParts(d).forEach(x=>o[x.type]=x.value);return o.year+'-'+o.month+'-'+o.day+'T'+o.hour+':'+o.minute+':'+o.second}
 if(!/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2})?/.test(s))return '';
 return (s.slice(0,10)+'T'+s.slice(11,19)+':00').slice(0,19)}
function cairoNow(){return cairoStamp(new Date().toISOString())}
function isNewToday(p){const c=cairoStamp(p.created);return !!c&&c.slice(0,10)===cairoNow().slice(0,10)}
function todayKey(){return cairoNow().slice(0,10)}
function visitToday(p){const t=todayKey();return (p.visits||[]).some(v=>{const d=String(v.d||'').slice(0,10);if(d===t)return true;const c=cairoStamp(v.created||'');return !!c&&c.slice(0,10)===t})}
let INTK_CACHE=null,INTK_KEY='';
function intakeTodayMap(){                                  /* تسجيلات واردة النهاردة من السكرتيرة/تليجرام: مفتاح = عيادة|كود */
 const t=todayKey(),k=t+'|'+((DB.intake||[]).length);
 if(INTK_CACHE&&INTK_KEY===k)return INTK_CACHE;
 const m={};(DB.intake||[]).forEach(r=>{
  const c=cairoStamp(r.t);if(!c||c.slice(0,10)!==t)return;
  if(String(r.result||'')==='code_taken')return;              /* مفيش ملف اتعمل — مفيش علامة على حد */
  const code=String(r.code||'').trim().toUpperCase();if(!code)return;
  const key=String(r.clinic||'')+'|'+code;if(!m[key])m[key]=r;});
 INTK_CACHE=m;INTK_KEY=k;return m}
function intakeRowFor(p){return intakeTodayMap()[String(p.clinic||'')+'|'+String(p.code||'').trim().toUpperCase()]||null}
function actToday(p){return isNewToday(p)||visitToday(p)||!!intakeRowFor(p)}
function todayRank(p){if(isNewToday(p))return 0;if(visitToday(p))return 1;return 2}
function todayBadge(p){
 if(isNewToday(p))return '<span class="codechip" style="background:#c9a227;color:#fff;margin-inline-start:6px">جديد</span>';
 if(visitToday(p))return '<span class="codechip" style="background:#0b6e5d;color:#fff;margin-inline-start:6px">زيارة النهاردة</span>';
 if(intakeRowFor(p))return '<span class="codechip" style="background:#7a4bd6;color:#fff;margin-inline-start:6px">تسجيل وارد</span>';
 return ''}
/* السن جنب الاسم والكود في شريط الشاشات الداخلية — ومش بنطبع «سنة 0» ولا «· سنة» فاضية */
function ageSuffix(p){
 const raw=String((p&&p.age)!=null?p.age:'').trim();
 if(!raw)return '';
 const n=numOf(raw);
 if(n===0)return '';
 if(n==null)return ' · '+esc(raw)+' سنة';
 return ' · '+esc(fmtNum(n))+' سنة';
}
function regText(p){const c=cairoStamp(p.created);if(!c||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(c))return '';const d=c.slice(0,10).split('-');let t=d[2]+'/'+d[1]+'/'+d[0];
 if(c.slice(11,16)!=='00:00'||c.length>10){const h=+c.slice(11,13),m=c.slice(14,16);if(c.slice(11,19)!=='00:00:00')t+=' '+(h%12||12)+':'+m+(h<12?' ص':' م')}
 return t}
function regLine(p){const t=regText(p);return t?' · اتسجل '+t:''}
function newestFirst(list){return list.map((p,i)=>[p,i]).sort((a,b)=>{const x=cairoStamp(a[0].created),y=cairoStamp(b[0].created);return x<y?1:x>y?-1:a[1]-b[1]}).map(z=>z[0])}

/* ---- Arabic-insensitive search (search only, data is never changed) ---- */
function nrmAr(x){return String(x==null?'':x).toLowerCase()
 .replace(/[\u064B-\u065F\u0670\u0640]/g,'')
 .replace(/[\u0622\u0623\u0625\u0671]/g,'\u0627')
 .replace(/[\u0649\u0626]/g,'\u064A').replace(/\u0624/g,'\u0648').replace(/\u0629/g,'\u0647')
 .replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-0x0660)).replace(/[\u06F0-\u06F9]/g,c=>String(c.charCodeAt(0)-0x06F0))
 .replace(/\s+/g,' ').trim()}
function tightAr(x){return nrmAr(x).replace(/\s+/g,'')}
function searchHit(p,q){const n=nrmAr(q);if(!n)return true;
 const tn=n.replace(/\s+/g,'');
 return nrmAr(p.name).includes(n)||tightAr(p.name).includes(tn)||nrmAr(p.code).includes(n)}
function listCards(list,q){
 list=newestFirst(list);
 if(!list.length)return `<div class="empty">لا يوجد مريض بهذا البحث</div>`;
 const card=p=>`<div class="pcard" onclick="go('patient','${p.code}','${p.clinic}')">
  <div class="nm">${esc(p.name)}<span class="codechip">${esc(p.code)}</span>${todayBadge(p)}</div>
  <div class="meta">${p.age} سنة · ${CLINICS[p.clinic].name} · ${p.visits.length} زيارة${regLine(p)}</div></div>`;
 const nw=q?[]:list.filter(actToday),rest=q?list:list.filter(p=>!actToday(p));
 nw.sort((a,b)=>{const x=todayRank(a),y=todayRank(b);if(x!==y)return x-y;return newestFirst([a,b]).indexOf(a)===0?-1:1});
 return (nw.length?`<div class="sec">جديد النهارده (${nw.length})</div>`+nw.map(card).join('')+(rest.length?`<div class="sec">باقي المرضى</div>`:''):'')+rest.map(card).join('');}
function listCardsOld(list){
 if(!list.length)return `<div class="empty">لا يوجد مريض بهذا البحث</div>`;
 return list.map(p=>`<div class="pcard" onclick="go('patient','${p.code}','${p.clinic}')">
  <div class="nm">${esc(p.name)}<span class="codechip">${esc(p.code)}</span></div>
  <div class="meta">${p.age} سنة · ${CLINICS[p.clinic].name} · ${p.visits.length} زيارة</div></div>`).join('');}
function onSearch(v){
 const q=v.trim().toLowerCase();const list=allPatients().filter(p=>clinicFilter==='all'||p.clinic===clinicFilter)
  .filter(p=>!oldOnly||needsReview(p))
  .filter(p=>!q||searchHit(p,q));
 document.getElementById('results').innerHTML=listCards(list,q);}
function setFilter(f){clinicFilter=f;renderHome();const q=document.getElementById('q');q.focus();}
const FORMV=['visit','addpatient','edithx','editcode','editvisit'];
let HSTACK=[{name:'home'}];
function histD(){return (history.state&&history.state.d)||0}
function go(name,code,clinic){
 const d=histD();
 const pv=view?view.name:'';
 const pvView=view;                         /* الشاشة اللي بنسيبها — الحفظ بيحصل عليها قبل ما view يتغيّر */
 if(name!=='rx'&&name!=='visit'&&name!=='ref')VRXBACK=null;      /* نسخة الزيارة المؤقتة تروح لو مشينا لمكان تاني */
 if(pv==='visit'&&name!=='visit'){clearTimeout(VAUTO.timer);try{vLeaveCommit(pvView)}catch(e){}}
 if(pv==='addpatient'&&name!=='addpatient'){clearTimeout(NAUTO.timer);try{npAutoCommit(pvView)}catch(e){}}
 if(name==='home'){
  if(d>0){history.go(-d);return}      /* popstate renders home */
  view={name:'home'};HSTACK=[view];history.replaceState({v:view,d:0},'');
 }else{
  const prev=view&&view.name,below=HSTACK[d-1];
  view={name,code,clinic:clinic||null};
  if(name==='patient'&&FORMV.indexOf(prev)>=0&&d>0){
   if(below&&below.name==='patient'&&String(below.code).toUpperCase()===String(code).toUpperCase()){history.back();return}   /* form saved: back to the same patient entry */
   HSTACK[d]=view;history.replaceState({v:view,d:d},'');
  }else{HSTACK=HSTACK.slice(0,d+1);HSTACK.push(view);history.pushState({v:view,d:d+1},'')}
 }
 if(pv==='visit'&&name!=='visit')vCodeCur='';
 render();window.scrollTo(0,0);if(name==='home')setTimeout(()=>refreshData(false),300)}
window.addEventListener('popstate',e=>{const st=e.state;view=(st&&st.v)||{name:'home'};HSTACK=HSTACK.slice(0,((st&&st.d)||0)+1);HSTACK[(st&&st.d)||0]=view;render();window.scrollTo(0,0)});
try{history.replaceState({v:{name:'home'},d:0},'')}catch(e){}
/* ================= ADD PATIENT ================= */
let NPC=null;
/* ---- «باقي التاريخ» بلوك واحد مطوي، والشريط كله بيفتح ويقفل (طلب د. محمد ٢٩/١٢) ---- */
let NPXOPEN=false;
function npMoreToggle(){
 NPXOPEN=!NPXOPEN;
 const b=document.getElementById('npxmore');if(b)b.style.display=NPXOPEN?'':'none';
 const a=document.getElementById('npxarrow');if(a)a.textContent=NPXOPEN?'▴':'▾';
}
/* لو فيه حاجة متسجلة جوه البلوك، بيفتح لوحده — مفيش بيانات مريض تفضل مخفية */
function npMoreSync(){
 const b=document.getElementById('npxmore');if(!b)return;
 let has=false;
 b.querySelectorAll('input,textarea,select').forEach(function(e){
  if(e.type==='checkbox'){if(e.checked)has=true;return}
  if(String(e.value||'').trim())has=true;});
 NPXOPEN=has;
 b.style.display=has?'':'none';
 const a=document.getElementById('npxarrow');if(a)a.textContent=has?'▴':'▾';
}
function renderAddPatient(code){
 npAutoReset();
 setTop(`<button class="back" onclick="go('home')">→</button><div class="ptitle"><div class="nm">مريض جديد</div><div class="meta">الكود بتكتبه بنفسك — مفيش ترقيم تلقائي</div></div>`);
 asDock();
 app.innerHTML=`
 <label class="fl">العيادة</label>
 <select class="fi" id="npclinic" onchange="npDupCheck();invFreqRender('npvinv')"><option value="abu">عيادة أبوكبير</option><option value="san">عيادة سنتريس</option></select>
 <label class="fl">الكود (مطلوب — بتكتبه بنفسك)</label><input class="fi" id="npcode" dir="ltr" placeholder="${codePh()}" oninput="codeFix(this);npDupCheck()">
 <div class="empty" style="padding:2px 0 0;font-size:11.5px">مفيش ترقيم تلقائي. لو الكود مستخدم قبل كده أو الاسم متسجل قبل كده، هيقولك تنبيه — والملف بيتسجل عادي.</div>
 <label class="fl">الاسم</label><input class="fi" id="npname" placeholder="اسم المريض" oninput="npDupCheck()"><div id="npdup"></div>
 <label class="fl">السن</label><input class="fi" id="npage" type="text" inputmode="numeric" dir="ltr" placeholder="مثال: 45">
 <label class="fl">العنوان</label><input class="fi" id="npaddr" placeholder="القرية / الشارع">
 <label class="fl">التاريخ المرضي — الأمراض المزمنة (Chronic diseases)</label>
 <div class="chk-grid" id="npChkGrid"></div>
 <div id="npChkQs"></div>
 <div class="chk-grid" id="npChExtraGrid" style="margin-top:6px"></div>
 <div id="npChExtraQs"></div>
 <div style="display:flex;gap:6px;margin-top:6px;align-items:stretch">
  <input class="fi" id="npchnew" style="flex:1;margin:0" placeholder="مرض تاني مش في القايمة؟ اكتبه وضيفه" onkeydown="if(event.key==='Enter'){event.preventDefault();npChAdd()}">
  <button type="button" class="btn s" style="width:auto;flex:0 0 auto;margin:0;padding:0 14px" onclick="npChAdd()">＋ ضيف</button>
 </div>
 <div id="npxbar" onclick="npMoreToggle()" style="display:flex;align-items:center;gap:10px;background:#eaf3f4;border:1px solid #cfe0e3;border-radius:12px;padding:11px 13px;margin:12px 0 6px;cursor:pointer">
  <div style="flex:1;font-size:13px;font-weight:800;color:#0b4a5a">باقي التاريخ (عمليات / تاريخ عائلي / حساسية)</div>
  <div id="npxarrow" style="width:27px;height:27px;border-radius:50%;background:#0e7c7b;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;line-height:1">▾</div>
 </div>
 <div id="npxmore" style="display:none">
 <label class="fl">ملاحظات (مرض أو حاجة مش موجودة في الاختيارات فوق)</label><textarea class="fi" id="npnotes" placeholder="مثال: صدفية من 2015، أو أي مرض تاني"></textarea>
 <label class="fl">حساسية من أدوية أو حاجة معينة؟</label><input class="fi" id="npallergy" placeholder="مثال: حساسية بنسلين — أو اكتب لا يوجد" oninput="npSafetyRefresh()">
 <label class="fl">حمل / رضاعة (للمريضات)</label>
 <div class="chk-grid"><label class="chk"><input type="checkbox" id="nppreg" onchange="npPregChg('preg')"> 🤰 حمل</label><label class="chk"><input type="checkbox" id="npbf" onchange="npPregChg('bf')"> 🍼 رضاعة</label></div>
 <div class="tribox" id="nppreg-w" style="display:none"><div class="tl">أسبوع الحمل (١–٤٢)</div>
  <input class="fi" type="number" inputmode="numeric" min="1" max="42" id="nppregw" value="" dir="ltr" oninput="npSafetyRefresh()" style="text-align:right">
  <div class="tw" id="nppreg-warn" style="display:block">المدة بتتحسب من تاريخ التسجيل، وبتتقفل تلقائياً بعد ٤٢ أسبوع.</div></div>
 <div class="tribox" id="npbf-w" style="display:none"><div class="tl">شهر الرضاعة (١–٢٤)</div>
  <input class="fi" type="number" inputmode="numeric" min="1" max="24" id="npbfm" value="" dir="ltr" oninput="npSafetyRefresh()" style="text-align:right">
  <div class="tw" id="npbf-warn" style="display:block">المدة بتتحسب من تاريخ التسجيل، وبتتقفل تلقائياً بعد ٢٤ شهر.</div></div>
 <label class="fl">عمليات سابقة؟</label><input class="fi" id="npsurg" placeholder="مثال: استئصال مرارة 2019">
 <label class="fl">الأدوية اللي ماشي عليها حالياً</label>
 <div style="display:flex;gap:8px;align-items:flex-start">
  <div class="dd" style="flex:1"><input class="fi" id="npq" placeholder="اكتب أول حروف الدواء واختاره من القايمة…" oninput="npDrugSearch(this.value)" autocomplete="off">
  <div class="ddlist" id="npdlist" style="display:none"></div></div>
 </div>
 <div id="npmedslist" style="margin-top:6px"></div>
 <input class="fi" id="npmedsfree" placeholder="أدوية تانية مش في القايمة (اختياري)" oninput="npSafetyRefresh()">
 <label class="fl">حاجات تانية في التاريخ المرضي؟</label><textarea class="fi" id="npother" placeholder="اختياري"></textarea>
 </div>
 <div class="sec" style="margin:16px 0 2px">الزيارة الأولى (اختياري — لو اتملت أي حاجة هتتحفظ كزيارة رقم 1 في ملفه)</div>
 <label class="fl">Chief complaint — الشكوى</label><textarea class="fi" id="npvcc" placeholder="مثال: صداع ودوخة من ٣ أيام"></textarea>
 <label class="fl">Vital data (املا اللي موجود بس)</label>
 <div class="vit-grid">
  ${vitCellHTML('npv')}
  <div><div style="font-size:11.5px;color:#64748b">Other — أي حاجة تانية (اختياري)</div><input class="fi" id="npv-vother" name="npv-vother" dir="ltr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="…"></div>
 </div>
 <label class="fl">Examination — الفحص الإكلينيكي</label><textarea class="fi" id="npvexam" placeholder="Chest: clear. Abdomen: lax." dir="ltr"></textarea>
 <label class="fl">Investigation if available — تحاليل موجودة</label><textarea class="fi" id="npvlabs" placeholder="HbA1c 7.4% - LDL 118" dir="ltr"></textarea>
 <label class="fl">Radiology — أشعة / سونار</label><textarea class="fi" id="npvimg" placeholder="Abdominal US: ..." dir="ltr"></textarea>
 <label class="fl">Problem list</label><textarea class="fi" id="npvpl" placeholder="1. Uncontrolled T2DM  2. HTN  3. Obesity" dir="ltr"></textarea>
 <label class="fl">Diagnosis — التشخيص</label><input class="fi" id="npvdx" placeholder="مثال: T2DM uncontrolled + HTN" dir="ltr" oninput="invRefresh('npvinv')">
 <label class="fl">Investigation needed — فحوصات مطلوبة</label><div class="dd"><input class="fi" id="npvinv" placeholder="اكتب اسم التحليل — CBC, HbA1c, ANA, سونار…" dir="ltr" oninput="invType('npvinv')" onfocus="invType('npvinv',1)" onblur="invHideLater('npvinv')" autocomplete="off">
  <div class="ddlist" id="npvinv-invlist" style="display:none"></div></div>
 <div id="npvinv-pick"></div>
 <label class="fl">Plan — الخطة</label><textarea class="fi" id="npvplan" placeholder="مثال: تعديل جرعة، دايت، متابعة بعد أسبوعين"></textarea>
 <label class="fl">Treatment — الروشتة (اختر من القايمة)</label>
 <div style="display:flex;gap:8px;align-items:stretch">
  <div class="dd" style="flex:1;min-width:0"><input class="fi" id="npvrxq" placeholder="اكتب أول حروف الدواء واختاره…" oninput="npvDrugSearch(this.value)" onfocus="npvDrugFocus()" onblur="npvDrugBlur()" autocomplete="off">
  <div class="ddlist" id="npvrxl" style="display:none"></div></div>
  <button type="button" class="btn s" id="npvtplbtn" title="روشتات جاهزة" aria-label="روشتات جاهزة" style="flex:0 0 auto;width:46px;min-width:46px;padding:0;font-size:18px;line-height:1" onclick="npvTplOpen()">📋</button>
 </div>
 <div id="npvrxlist" style="margin-top:6px"></div>
 <div id="npsafe"></div>
 <div id="npddi"></div>
 <div style="height:96px"></div>`;   /* مساحة لشريط الطباعة الثابت تحت */
 npChRender();
 npItems=[];npMedsHTML();npvRx=[];npvRxHTML();invInit('npvinv');npChTxLines();npMoreSync();
 npDupCodeAck=false;NPC=null;const ep=code?findPatient(code):null;if(ep)npCompleteSetup(ep);
 try{npDraftGuard('addpatient:'+(NPC||'new'))}catch(e){}drRestore('addpatient:'+(NPC||'new'));
 /* زرار الطباعة الثابت تحت — نفس زرار شاشة الزيارة، عشان يقدر يطبع الروشتة وهو بيسجل الملف الجديد */
 fab.style.display='flex';fab.style.flexWrap='nowrap';
 fab.innerHTML=`<button class="btn p" id="nprxbtn" style="flex:1;padding:14px;font-size:15px;font-weight:800" onclick="npOpenRx()">🖨 طباعة الروشتة</button>`;}
let npvRx=[];
/* لما اللي مكتوب في الخانة يطابق مادة فعالة، بنقولها فوق النتايج */
function drugGenCaption(q,shown){
 const t=nName(q);if(!t)return '';
 let n=0;try{const idx=drugIdx();for(const e of idx.arr){if(!e.gen)continue;if(e.gen===t||e.gw.some(w=>w&&w.startsWith(t)))n++}}catch(e){return ''}
 if(!n)return '';
 const cnt=(shown&&shown<n)?`بيظهر أول ${shown} من ${n}`:`${n} دوا`;
 return `<div class="it" style="background:#eef6ff;color:#0b4a6f;font-weight:700">💊 مادة فعالة: ${esc(q)} — ${cnt} فيها</div>`;
}
function npvDrugSearch(q){
 const l=document.getElementById('npvrxl');q=q.trim();
 if(!q){npvDrugFocus();return}
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';fitDrop(l);l.style.display='block';return}
 const hits=drugHits(q);
 if(hits.length){l.innerHTML=drugGenCaption(q,hits.length)+hits.map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>npvPick(${DRUGS.indexOf(d)}))" onclick="ddRowClick(()=>npvPick(${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('');}
 else{l.innerHTML=newDrugHTML(q,'npvPick','npvAddNew','npvrxl');}
 fitDrop(l);l.style.display='block';}
async function npvAddNew(){
 const name=ADDQ;if(!name)return;
 if(!NEWGEN){npNewDrugForm('rx',name);return}          /* مفيش مادة فعالة: نطلبها الأول */
 const l=document.getElementById('npvrxl');const ex=NEWGEN;NEWGEN=null;
 try{
  if(l){l.innerHTML='<div class="it">⏳ بيضيف «'+esc(name)+'»…</div>';l.style.display='block';}
  const d=await addDrugToList(name,ex);
  const i=DRUGS.indexOf(d);
  if(ex&&ex.generic)PENDING_GEN=ex.generic;
  if(i>=0)npvPick(i);else npvPickRaw(d);
  toast('اتضاف للقايمة: '+d.n);
 }catch(e){
  addDrugQueued(name);
  npvPickRaw({n:name,d:'',f:'',c:'',a:'',m:'',u:'added-from-rx'});
  toast(drugWaitMsg(e));
 }
 if(l)l.style.display='none';}
/* نفس الدوا مايتكررش في الروشتة — المقارنة بعد تنضيف المسافات */
const FREQ_WORDS='كل ٢٤ ساعة|كل ١٢ ساعة|كل ٨ ساعات|كل ٦ ساعات|كل ٤ ساعات|مرة يوميًا|مرتين يوميًا|٣ مرات يوميًا|٤ مرات يوميًا|٥ مرات يوميًا|كل ٨ ساعات|كل ١٢ ساعة|مرة أسبوعيًا|عند اللزوم';
function rxDedupFreq(s){let t=String(s==null?'':s);const re=new RegExp('('+FREQ_WORDS+')(\\s*[،,]?\\s*—\\s*)\\1','g');
 let prev=null,guard=0;while(prev!==t&&guard++<5){prev=t;t=t.replace(re,'$1')}return t.replace(/\s+/g,' ').trim();}
function dedupeRx(list){
 const out=[],seen=new Set();
 for(const x of (list||[])){
  const k=String(x==null?'':x).replace(/\s+/g,' ').trim();
  if(!k||seen.has(k))continue;
  seen.add(k);out.push(String(x).trim());
 }
 return out;
}
function npvPickRaw(d){
 const s=drugText(d);
 if(!npvRx.some(x=>x.t===s)){const al=dAllowed(d);npvRx.push({n:d.n,t:s,note:d.m||'',freq:FREQS.includes(d.f)?d.f:(al.length===1?al[0]:''),when:null,al:al,fixm:!!d.m,unv:dUnv(d),unc:!d.c});}
 npvRxHTML();try{vAutoSoon()}catch(e){}}
function npvPick(i){
 const d=DRUGS[i];if(!d)return;const s=drugText(d);
 if(!npvRx.some(x=>x.t===s)){const al=dAllowed(d);npvRx.push({n:d.n,t:s,note:d.m||'',freq:FREQS.includes(d.f)?d.f:(al.length===1?al[0]:''),when:null,al:al,fixm:!!d.m,unv:dUnv(d),unc:!d.c});}
 const _q=document.getElementById('npvrxq'),_l=document.getElementById('npvrxl');
 if(_q)_q.value='';
 npvRxHTML();try{vAutoSoon()}catch(e){}
 try{toast('اتضاف للروشتة');const _el=document.getElementById('npvrxlist');if(_el&&_el.lastElementChild)_el.lastElementChild.scrollIntoView({block:'nearest'})}catch(e){}
 ddKeepOpen(_l,_q,i=>{const d=DRUGS[i];return `<div class="it" onpointerdown="ddRowTap(event,()=>npvPick(${i}))" onclick="ddRowClick(()=>npvPick(${i}))">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`});}
function npvRxDel(i){npvRx.splice(i,1);npvRxHTML();try{vAutoSoon()}catch(e){}}
function npvKind(i,k){const m=npvRx[i];if(!m)return;
 if(k==='reg'){m.reg=!m.reg;if(m.reg)m.tmp=false}else{m.tmp=!m.tmp;if(m.tmp)m.reg=false}
 npvRxHTML();try{vAutoSoon()}catch(e){}}
function npvRxHTML(){
 const el=document.getElementById('npvrxlist');if(!el)return;
 const _cw=curWt();
 npvRx.forEach(rxWhenFix);
 el.innerHTML=npvRx.map((m,i)=>`<div class="rxitem" style="display:block"><div style="display:flex;gap:8px;align-items:center"><div class="tx"><div class="a">${esc(m.t)}</div>${(()=>{const l=mgkgLine(m.n,String(m.t).slice(String(m.n).length),_cw);return l?`<div class="b" dir="ltr" style="font-size:11.5px;color:#1d4ed8">${esc(l)}</div>`:''})()}${(()=>{const v=syrLine(m.n,_cw);return v?`<div class="b" style="font-size:11.5px;color:#0b6e5d">${v}</div>`:''})()}${(()=>{const dv=doseVerdict(m.n,String(m.t).slice(String(m.n).length),_cw,m.f);return dv?`<div class="sun" style="color:#b45309;font-weight:700">⚠ ${esc(dv.ar)}</div>`:''})()}${(()=>{const du=doseUnchecked(m.n,String(m.t).slice(String(m.n).length),_cw);return du?`<div class="sun" style="color:#7c2d12">${esc(du)}</div>`:''})()}</div>
  <button class="rm" onclick="npvRxDel(${i})">✕</button></div>${m.unc?'<div class="chiprow" style="margin-top:6px"><span class="chipbtn on" style="pointer-events:none;background:#fff7ed;color:#7c2d12">غير مصنف — ضيفله generic في تاب Drugs</span></div>':''}
  <div class="chiprow" style="margin-top:6px;flex-wrap:nowrap;align-items:center;gap:6px"><button type="button" class="chipbtn ${m.reg?'on':''}" style="padding:4px 10px;font-size:11.5px" onclick="npvKind(${i},'reg')">مستمر</button><button type="button" class="chipbtn ${m.tmp?'on':''}" style="padding:4px 10px;font-size:11.5px" onclick="npvKind(${i},'tmp')">مؤقت</button><span style="width:1px;height:20px;background:#d6e0e3;margin:0 3px;flex:0 0 auto"></span>${freqChipsHTML(m.freq,'npvFreqSet',i)}</div>
  ${m.tmp?durHTML(m,i,'npvRx','try{vAutoSoon()}catch(e){}'):''}
  <div class="chiprow" style="margin-top:5px;flex-wrap:nowrap;gap:4px;overflow-x:auto">${RXWHEN.map(w=>`<button type="button" class="chipbtn ${String(m.when||'')===w?'on':''}" style="padding:2px 6px;font-size:10.5px;line-height:1.6;border-width:1px;white-space:nowrap" onclick="npvWhenSet(${i},'${w}')">${w}</button>`).join('')}<button type="button" class="chipbtn ${String(m.when||'')==='أخرى'?'on':''}" style="padding:2px 6px;font-size:10.5px;line-height:1.6;border-width:1px;white-space:nowrap" onclick="npvWhenSet(${i},'أخرى')">أخرى</button></div>
  ${String(m.when||'')==='أخرى'?`<input class="fi" style="margin-top:5px;padding:8px 10px;font-size:13px" placeholder="اكتب إمتى" value="${esc(m.note||'')}" oninput="npvRx[${i}].note=this.value">`:(m.fixm&&m.note?`<div class="chiprow" style="margin-top:5px"><span class="chipbtn on" style="pointer-events:none">${esc(m.note)}</span></div>`:'')}${m.unv||''}${uncChipHTML(m.n)}</div>`).join('');
 setTimeout(npSafetyRefresh,0);
 drSoon();}
function npChkToggle(id){
 const box=document.getElementById('nchk-'+id),q=document.getElementById('nchq-'+id);
 if(box&&q){
  q.style.display=box.checked?'grid':'none';
  if(box.checked)setTimeout(()=>{try{q.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}},60);
 }
 invRefresh('npvinv');}
function npChronicDrugSearch(id,q){
 const l=document.getElementById('nchq-'+id+'-rxl');if(!l)return;
 q=String(q==null?'':q).trim();
 if(!q){l.style.display='none';return}
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';l.style.display='block';return}
 const hits=drugHits(q);
 l.innerHTML=hits.map(d=>`<div class="it" onclick="npChronicPick('${id}',${DRUGS.indexOf(d)})">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('')
  +`<div class="it" style="color:#0b6e5d;font-weight:700" onclick="npChronicAddNew('${id}')">➕ ضيف «${esc(q)}» كدوا جديد للقايمة</div>`;
 l.style.display='block';l.scrollTop=0;}
function npChronicPick(id,i){
 const d=DRUGS[i];if(!d)return;
 chRxAdd(id,drugText(d));
 const q=document.getElementById('nchq-'+id+'-rxq');if(q)q.value='';
 const l=document.getElementById('nchq-'+id+'-rxl');if(l)l.style.display='none';}
async function npChronicAddNew(id){
 const q=document.getElementById('nchq-'+id+'-rxq');
 const name=q?String(q.value||'').trim():'';
 if(!name)return;
 const l=document.getElementById('nchq-'+id+'-rxl');
 try{
  if(l){l.innerHTML='<div class="it">⏳ بيضيف «'+esc(name)+'»…</div>';l.style.display='block'}
  const d=await addDrugToList(name);
  chRxAdd(id,drugText(d));
  toast('اتضاف للقايمة: '+d.n);
 }catch(e){
  addDrugQueued(name);
  chRxAdd(id,name);
  toast(drugWaitMsg(e));
 }
 if(q)q.value='';
 if(l)l.style.display='none';}
/* الاسم المخزّن: القائمة الثابتة زي ما هي، و«أخرى» بياخد الاسم المكتوب */
function chNameFrom(prefix,id,en){
 if(id!=='other')return en;
 const e=document.getElementById(prefix+'-other-name');
 return e?String(e.value||'').trim():'';
}
function isPresetCh(n){return CHRONIC_DEFS.some(([i,a,en])=>en===n)}
function freeChActive(list){return (list||[]).filter(c=>!c.stop&&!isPresetCh(c.name)).pop()||null}
let npItems=[];
/* ---- إضافة دوا جديد للقاعدة من غير ما يخرج من الشاشة ----
   المادة الفعالة إجبارية (قاعدة الأدوية كلها بالمادة الفعالة، والتداخلات بتتحسب عليها).
   لو مش عارفها بيكتب «غير معروف» والصف بيتعلّم كده في تاب الأدوية لحد ما يتراجع. */
function npNewDrugForm(target,q){
 const list=document.getElementById(target==='rx'?'npvrxl':'npdlist');if(!list)return;
 const name=String(q==null?'':q).trim();
 list.innerHTML=`<div class="it" style="background:#fff7ed;color:#7c2d12;font-weight:700">مش في القايمة — ضيفه للقاعدة</div>
  <div style="padding:8px 10px">
   <label class="fl" style="margin-top:2px">الاسم التجاري</label>
   <input class="fi" id="ndnm" value="${esc(name)}" placeholder="مثال: Elembosis">
   <label class="fl">المادة الفعالة (إجباري)</label>
   <input class="fi" id="ndg" placeholder="مثال: Sulodexide" autocomplete="off">
   <div class="chiprow" style="margin-top:4px"><button type="button" class="chipbtn" onclick="(document.getElementById('ndg')||{}).value='غير معروف'">مش عارفها — «غير معروف»</button></div>
   <label class="fl">التركيز (اختياري)</label>
   <input class="fi" id="ndd" dir="ltr" placeholder="مثال: 250 mg">
   <div style="display:flex;gap:6px;margin-top:8px">
    <button type="button" class="btn p" id="ndsave" style="flex:1" onclick="npNewDrugSave('${target}')">أضف للقاعدة</button>
    <button type="button" class="btn s" style="width:auto;flex:0 0 auto" onclick="npNewDrugCancel('${target}')">إلغاء</button>
   </div>
   <div class="empty" style="padding:4px 0 0;font-size:11.5px">الدوا بيتضاف لتاب الأدوية ويبقى متاح لكل المرضى، والتداخلات بتتحسب على المادة الفعالة.</div>
  </div>`;
 list.style.display='block';list.scrollTop=0;
 setTimeout(()=>{try{const g=document.getElementById('ndg');if(g)g.focus()}catch(e){}},60);
}
function npNewDrugCancel(target){const l=document.getElementById(target==='rx'?'npvrxl':'npdlist');if(l){l.style.display='none';l.innerHTML=''}}
async function npNewDrugSave(target){
 const v=id=>{const e=document.getElementById(id);return e?String(e.value||'').trim():''};
 const name=v('ndnm'),gen=v('ndg'),dose=v('ndd');
 if(!name){toast('اكتب اسم الدوا');const e=document.getElementById('ndnm');if(e)e.focus();return}
 if(!gen){toast('المادة الفعالة إجبارية — لو مش عارفها دوس «غير معروف»');const e=document.getElementById('ndg');if(e)e.focus();return}
 const btn=document.getElementById('ndsave');if(btn){btn.disabled=true;btn.textContent='بيضيف…'}
 try{
  const d=await addDrugToList(name,{generic:gen,dose:dose,source:'manual'});
  npNewDrugDone(target,d);
  toast(gen==='غير معروف'?'اتضاف للقاعدة — متعلّم «غير معروف» لحد ما تراجعه':'اتضاف للقاعدة: '+d.n);
 }catch(e){
  addDrugQueued(name);
  npNewDrugDone(target,{n:name,d:dose,f:'',c:gen,a:'',m:'',u:'added-manual'});
  toast(drugWaitMsg(e));
 }
}
function npNewDrugDone(target,d){
 if(target==='rx'){try{npvPickRaw(d)}catch(e){}}
 else{if(d&&d.n)npItemAdd(d.n,d);try{npMedsHTML()}catch(e){}}
 const l=document.getElementById(target==='rx'?'npvrxl':'npdlist');if(l){l.style.display='none';l.innerHTML=''}
 const q=document.getElementById(target==='rx'?'npvrxq':'npq');if(q)q.value='';
}
function npDrugSearch(q){
 const l=document.getElementById('npdlist');q=q.trim();
 if(!q){l.style.display='none';return}
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';fitDrop(l);l.style.display='block';return}
 const hits=drugHits(q);
 l.innerHTML=hits.map(d=>`<div class="it" onclick="npPick(${DRUGS.indexOf(d)})">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('')
  +(hits.length?'':'<div class="it" style="color:#7c2d12">مفيش دوا بالاسم ده في القايمة</div>')
  +`<div class="it" style="color:#0b6e5d;font-weight:700" onpointerdown="ddRowTap(event,()=>npNewDrugForm('meds',document.getElementById('npq').value))" onclick="ddRowClick(()=>npNewDrugForm('meds',document.getElementById('npq').value))">＋ أضف «${esc(q)}» للقاعدة</div>`;
 fitDrop(l);l.style.display='block';}
function npPick(i){
 const n=DRUGS[i].n;
 if(!npNames().some(function(x){return nName(x)===nName(n)}))npItemAdd(n,DRUGS[i]);
 document.getElementById('npq').value='';document.getElementById('npdlist').style.display='none';
 npMedsHTML();}
/* صفوف «العلاج المنتظم» في شاشة فتح ملف جديد — نفس صف الدوا الموحّد */
function npNames(){return (npItems||[]).map(function(m){return String((m&&m.n)||m||'')}).filter(Boolean)}
function npMedLine(m){
 if(!m)return '';
 const nm=String(m.n||'').trim();
 const fn=fnote(m);
 return nm+(fn?' — '+fn:'');
}
function npNormItem(x){
 if(x&&typeof x==='object'&&x.n)return {n:String(x.n),t:String(x.t||x.n),freq:String(x.freq||''),when:(x.when===undefined?null:x.when),note:String(x.note||''),reg:!!x.reg,tmp:!!x.tmp,dur:String(x.dur||''),fixm:!!x.fixm,unc:!!x.unc};
 const nm=String(x||'').trim();if(!nm)return null;
 return {n:nm,t:nm,freq:'',when:null,note:'',reg:false,tmp:false,dur:'',fixm:false,unc:true};
}
function npItemAdd(name,d){
 const nm=String(name||'').trim();if(!nm)return false;
 if(npNames().some(function(x){return nName(x)===nName(nm)}))return false;
 const dr=d||(typeof drugByExactName==='function'?drugByExactName(nm):null);
 const al=dr?dAllowed(dr):[];
 npItems.push({n:nm,t:nm,
  freq:(dr&&FREQS.indexOf(dr.f)>=0?dr.f:(al.length===1&&FREQS.indexOf(al[0])>=0?al[0]:'')),
  when:dr&&dr.m?dr.m:null,note:(dr&&dr.m)||'',reg:false,tmp:false,dur:'',fixm:!!(dr&&dr.m),unc:!dr});
 npMedsHTML();return true;
}
function npMedFreqSet(i,f){const m=npItems[i];if(!m)return;m.freq=(String(m.freq||'')===f)?'':f;npMedsHTML();}
function npMedKind(i,k){const m=npItems[i];if(!m)return;
 if(k==='reg'){m.reg=!m.reg;if(m.reg)m.tmp=false}else{m.tmp=!m.tmp;if(m.tmp)m.reg=false}
 npMedsHTML();}
function npMedWhenSet(i,w){const m=npItems[i];if(!m)return;
 const was=String(m.when||'');
 m.when=(was===w)?'':w;
 if(m.when!=='أخرى'&&was==='أخرى'&&RXWHEN.indexOf(String(m.note||'').trim())<0)m.note='';
 npMedsHTML();}
function npMedDel(i){npItems.splice(i,1);npMedsHTML();}
function npMedsHTML(){
 const el=document.getElementById('npmedslist');if(!el)return;setTimeout(npSafetyRefresh,0);
 el.innerHTML=npItems.map(function(m,i){return drugRowHTML({m:m,i:i,title:m.n,sub:[m.d,m.f].filter(Boolean).join(' · '),fn:{del:'npMedDel',freq:'npMedFreqSet',kind:'npMedKind',when:'npMedWhenSet',arr:'npItems'}})}).join('')||'<div class="empty" style="padding:10px">مفيش علاج مستمر — اختار من القايمة فوق</div>';
 drSoon();}
/* ---- العلاج المنتظم: اختيار من القاعدة، والنص الحر باقي متاح ----
   بيشتغل في شاشة الزيارة (#vmeds) وفي ملف المريض (#medstxt) بنفس السلوك.
   كل اختيار بيتضاف سطر لوحده في نفس الخانة، فالبيانات القديمة (نص حر) بتفضل زي ما هي
   ومفيش أي migration ولا تعديل على زيارات قديمة. الـ✕ بيظهر للسطور اللي اتضافت من
   الاختيار بس — النص القديم مالوش ✕ ومش بيتلمس. */
const MS={v:{inp:'vmedsq',list:'vmedsl',ta:'vmeds',chips:'vmedschips',pick:'vMedsPick',q:'vMedsSearch'},p:{inp:'medsq',list:'medsl',ta:'medstxt',chips:'medschips',pick:'pMedsPick',q:'pMedsSearch'}};
let MSPICK={v:new Map(),p:new Map()};
function msEl(tk){return document.getElementById(MS[tk].ta)}
function msLines(tk){const el=msEl(tk);return el?String(el.value||'').split('\n').map(x=>x.trim()).filter(Boolean):[]}
function msReset(tk){MSPICK[tk]=new Map()}
function msChips(tk){
 const box=document.getElementById(MS[tk].chips);if(!box)return;
 const lines=msLines(tk).map(x=>nName(x));
 const out=[];
 MSPICK[tk].forEach((txt,k)=>{if(lines.indexOf(k)<0){MSPICK[tk].delete(k);return}
  out.push(`<button type="button" class="chipbtn" style="font-size:11.5px" onclick="msDrop('${tk}',${JSON.stringify(txt).replace(/"/g,'&quot;')})">✕ ${esc(txt)}</button>`)});
 box.innerHTML=out.length?'<div class="chiprow" style="margin-top:6px;flex-wrap:wrap">'+out.join('')+'</div>':'';
}
function msDrop(tk,line){
 const el=msEl(tk);if(!el)return;
 const key=nName(line);
 const keep=String(el.value||'').split('\n').filter(x=>nName(x)!==key);
 el.value=keep.join('\n');
 MSPICK[tk].delete(key);
 try{el.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}
 msChips(tk);toast('اتشال من العلاج المستمر');
}
function msSearch(tk,q){
 const l=document.getElementById(MS[tk].list);if(!l)return;q=String(q||'').trim();
 if(!q){l.style.display='none';return}
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';l.style.display='block';return}
 const hits=drugHits(q);
 if(hits.length){l.innerHTML=drugGenCaption(q,hits.length)+hits.map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>${MS[tk].pick}(${DRUGS.indexOf(d)}))" onclick="ddRowClick(()=>${MS[tk].pick}(${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('');}
 else{l.innerHTML='<div class="it" style="background:#fff7ed;color:#7c2d12">مفيش دوا بالاسم ده في القايمة — اكتبه بنفسك في الخانة تحت</div>';}
 fitDrop(l);l.style.display='block';}
function msFocus(tk){ddOpenTop(MS[tk].list,MS[tk].pick,MS[tk].inp)}
function msBlur(tk){ddCloseList(MS[tk].list,MS[tk].inp)}
function msPick(tk,i){
 const d=DRUGS[i];if(!d||!d.n)return;
 const el=msEl(tk);if(!el)return;
 const line=(d.n+(d.d?' '+d.d:'')).replace(/\s+/g,' ').trim();
 const key=nName(line);
 if(msLines(tk).map(x=>nName(x)).indexOf(key)<0){
  const cur=String(el.value||'').replace(/\s+$/,'');
  el.value=(cur?cur+'\n':'')+line;
  MSPICK[tk].set(key,line);
  try{el.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}
  toast('اتضاف للعلاج المستمر: '+line);
 }else{toast('الدوا ده مكتوب في البند أصلاً')}
 msChips(tk);
 const l=document.getElementById(MS[tk].list),q=document.getElementById(MS[tk].inp);
 if(q)q.value='';
 if(l){try{ddKeepOpen(l,q,k=>{const x=DRUGS[k];return `<div class="it" onpointerdown="ddRowTap(event,()=>${MS[tk].pick}(${k}))" onclick="ddRowClick(()=>${MS[tk].pick}(${k}))">${esc(x.n)}<small>${esc(dsubF(x))}</small></div>`})}catch(e){l.style.display='none'}}
}
/* هوك فاضي: فحص التداخلات لسه مش مبني. مفيش أي جدول تداخلات ولا تخمين — بيرجّع [] دايماً. */
function medInteractions(names){return []}
function vMedsInter(){
 const el=document.getElementById('vmedsint');if(!el)return;
 let list=[];try{list=medInteractions(msLines('v'))||[]}catch(e){list=[]}
 el.innerHTML=(list&&list.length)?list.map(x=>`<div class="sun" style="color:#b45309;font-weight:700">⚠ ${esc(String(x))}</div>`).join(''):'';
}
/* شاشة الزيارة */
function vMedsSearch(q){msSearch('v',q)}
function vMedsFocus(){msFocus('v')}
function vMedsBlur(){msBlur('v')}
function vMedsPick(i){msPick('v',i);vMedsInter()}
/* ملف المريض */
function pMedsSearch(q){msSearch('p',q)}
function pMedsFocus(){msFocus('p')}
function pMedsBlur(){msBlur('p')}
function pMedsPick(i){msPick('p',i)}
function nName(x){return String(x||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim()}
function lev1(a,b){if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;if(a.length===b.length)return a.slice(i+1)===b.slice(i+1);if(a.length>b.length)[a,b]=[b,a];return a.slice(i)===b.slice(i+1)}
function nSimilar(a,b){if(!a||!b)return false;if(a===b)return true;if(a.length>=6&&b.length>=6&&lev1(a,b))return true;const ta=a.split(' '),tb=b.split(' ');const [sh,lo]=ta.length<=tb.length?[ta,tb]:[tb,ta];if(sh.length>=2&&sh.every(w=>lo.some(x=>x===w||(w.length>=4&&lev1(w,x)))))return true;if(ta.length===tb.length&&ta.length>=2&&ta.every((w,i)=>w===tb[i]||(w.length>=4&&lev1(w,tb[i]))))return true;return false}
function nCode(c){return String(c||'').trim().toUpperCase().replace(/^S(?=\d)/,'')}
function npCompleteSetup(p){
 NPC=p.code;
 setTop(`<button class="back" onclick="go('patient','${p.code}')">→</button><div class="ptitle"><div class="nm">استكمال ملف المريض</div><div class="meta">${esc(p.name)} — كود ${esc(p.code)}${ageSuffix(p)}</div></div>`);
 const set=(id,v)=>{const e=document.getElementById(id);if(e){e.value=v==null?'':v;e.disabled=true}};
 set('npclinic',p.clinic);set('npcode',p.code);set('npname',p.name);set('npage',p.age);set('npaddr',p.addr);
 const d=document.getElementById('npdup');if(d)d.innerHTML='';
 const f=document.getElementById('npcode');if(f&&f.previousElementSibling)f.previousElementSibling.textContent='الكود';
 npChronicPrefill(p);
 npChTxLines();
}
/* الشاشة بتفتح بنفس اللي في الملف: كل مرض مزمن حالي بيتعلّم عليه بتفاصيله */
function npChTxLines(){
 if(!NPC)return;
 const p=findPatient(NPC);if(!p)return;
 for(const [id,ar,en] of CHRONIC_DEFS){
  const box=document.getElementById('nchq-'+id+'-tx');if(!box)continue;
  const gs=chGroups(p.chronic).filter(g=>g.name===en);if(!gs.length){box.innerHTML='';continue}
  const g=gs[0];
  const curTx=g.cur.map(c=>c.treatment).filter(Boolean).join(' + ');
  box.innerHTML=(curTx?`<div style="margin-top:2px">الحالي: ${esc(curTx)}</div>`:'')+
   (g.old.length?`<details style="margin-top:2px"><summary style="cursor:pointer;font-weight:700">العلاج السابق (${g.old.length})</summary>${g.old.map(c=>`<div dir="ltr" style="text-align:left">${esc(c.treatment||'')}${c.stop?' — توقف '+esc(c.stop):''}</div>`).join('')}</details>`:'')+
   `<div style="display:flex;gap:12px;margin-top:3px;flex-wrap:wrap"><a onclick="npChTxMenu('${esc(p.code)}','${id}')" style="color:#0b6e5d;font-weight:700;cursor:pointer">تعديل العلاج</a><a onclick="npChRemove('${esc(p.code)}','${id}')" style="color:#b00020;font-weight:700;cursor:pointer">شيل المرض</a></div>`;
 }
}
/* شيل المرض من فورم المريض: بيتشال من الملف، والشيك بوكس بيتفضّى — نفس اللي في كارت الملف */
async function npChRemove(code,id){
 const en=(CHRONIC_DEFS.find(x=>x[0]===id)||[])[2];if(!en)return;
 const ok=await chRemoveName(code,en);
 if(!ok)return;
 const b=document.getElementById('nchk-'+id);
 if(b){b.checked=false;try{npChkToggle(id)}catch(e){}}
 ['since','rx','ctrl'].forEach(function(sf){const e=document.getElementById('nchq-'+id+'-'+sf);if(e)e.value=''});
 try{npChTxLines()}catch(e){}
 try{npAutoSoon()}catch(e){}
}
function npChTxMenu(code,id){
 const p=findPatient(code);if(!p)return;
 const en=(CHRONIC_DEFS.find(x=>x[0]===id)||[])[2];if(!en)return;
 const gi=chGroups(p.chronic).findIndex(g=>g.name===en);
 go('patient',code,CURCLINIC);                                  /* نفس المحرر، على كارت الملف */
 if(gi>=0)setTimeout(()=>{try{chTxMenu(code,gi)}catch(e){}},80);
}
function npChronicPrefill(p){
 const cur=(p&&p.chronic||[]).filter(c=>!c.stop);
 const free=freeChActive(p&&p.chronic);
 const seen=new Set();
 for(const [id,ar,en] of CHRONIC_DEFS){
  const l=id==='other'?(free||cur.filter(c=>c.name===en).pop()):cur.filter(c=>c.name===en).pop();
  if(!l)continue;
  const b=document.getElementById('nchk-'+id);if(!b)continue;
  b.checked=true;npChkToggle(id);
  if(id==='other'){const nm=document.getElementById('nchq-other-name');if(nm)nm.value=l.name||''}
  const si=document.getElementById('nchq-'+id+'-since');if(si)si.value=chDur(l.since);
  chRxSet(id,l.treatment||'');
  const ct=document.getElementById('nchq-'+id+'-ctrl');if(ct)ct.value=l.control||'';
  seen.add(chKey(id==='other'?String(l.name||''):en));
 }
 /* أمراض المريض نفسه اللي مش في القايمة: تتعرض في الشاشة دي بس — مش بتتضاف للقايمة المقترحة */
 const own=[];const freeK=free?chKey(free.name):'';
 for(const c of cur){
  const nm=String((c&&c.name)||'').trim();if(!nm||isPresetCh(nm))continue;
  const k=chKey(nm);if(!k||own.some(x=>chKey(x)===k))continue;
  if(freeK&&k===freeK)continue;                /* ظاهر في «أخرى» — مش محتاج شريحة زيادة */
  if(NCHX.some(x=>chKey(x)===k))continue;
  own.push(nm);
 }
 if(own.length){NCHX=NCHX.concat(own);npChExtraRender()}
 NPCHPREF=true;
 NCHX.forEach((nm,i)=>{
  const k=chKey(nm);
  if(seen.has(k))return;                       /* ظاهر فوق في «أخرى» — مفيش تكرار */
  const l=cur.filter(c=>chKey(c.name)===k).pop();if(!l)return;
  const b=document.getElementById('nchk-c'+i);if(!b)return;
  b.checked=true;npChkToggle('c'+i);
  const si=document.getElementById('nchq-c'+i+'-since');if(si)si.value=chDur(l.since);
  chRxSet('c'+i,l.treatment||'');
  const ct=document.getElementById('nchq-c'+i+'-ctrl');if(ct)ct.value=l.control||'';
  seen.add(k);
 });
}
function npDupInfo(){
 if(NPC)return {codeHit:null,codeSame:false,nameHits:[],otherHits:[]};
 const clinic=document.getElementById('npclinic').value,code=document.getElementById('npcode').value.trim(),name=nName(document.getElementById('npname').value);
 const self=(!NPC&&NAUTO&&NAUTO.code)?String(NAUTO.code).toUpperCase():'';
 const same=DB.patients.filter(p=>p.clinic===clinic&&!(self&&String(p.code).toUpperCase()===self)),other=DB.patients.filter(p=>p.clinic!==clinic);
 const codeHit=code?same.find(p=>nCode(p.code)===nCode(code)):null;
 const nameHits=name?same.filter(p=>nName(p.name)===name):[];      /* نفس الاسم بالحرف — مش شبه */
 const otherHits=name?other.filter(p=>nName(p.name)===name):[];
 return {codeHit,codeSame:!!(codeHit&&nName(codeHit.name)===name),nameHits,otherHits};}
function npNameParts(){return nName((document.getElementById('npname')||{}).value).split(' ').filter(Boolean).length}
/* الكود لو مستخدم لشخص تاني: بنحفظ بكود فرعي (الأصل-2، الأصل-3 …) بدل ما نوقف الحفظ */
function npFreeCode(code){
 const clinic=(document.getElementById('npclinic')||{}).value||'abu';
 const c=String(code||'').trim().toUpperCase();if(!c)return '';
 const taken=new Set(DB.patients.filter(p=>p.clinic===clinic).map(p=>String(p.code||'').toUpperCase()));
 if(!taken.has(c))return c;
 for(let n=2;n<=99;n++){const cand=c+'-'+n;if(!taken.has(cand))return cand}
 return c;}
let npDupCodeAck=false;
function npCodeAck(){npDupCodeAck=true;npDupCheck();npAutoSoon();toast('تمام — هيتحفظ بنفس الكود')}
function codePh(){const c=(document.getElementById('npclinic')||{}).value||'abu';return c==='san'?'مثال: S1296':'مثال: 752'}
function npDupCheck(){
 const el=document.getElementById('npdup');if(!el)return;
 /* v163: ولو الحفظ واقف على تعارض كود/اسم، الرسالة دي هي اللي تفضل معروضة — مش رسالة «هيتحفظ عادي» */
 const _b=(typeof NAUTO!=='undefined'&&NAUTO&&NAUTO.blocked)?String(NAUTO.blocked).toUpperCase():'';
 const _cur=String(((document.getElementById('npcode')||{}).value)||'').trim().toUpperCase();
 if(_b&&_cur===_b){const _o=npOwnerOf((document.getElementById('npclinic')||{}).value||'',_b);if(_o){npBlockOwner(_o,_b);return}}
 const r=npDupInfo();
 const row=p=>`<div style="margin-top:6px">• ${esc(p.name)} — كود <b dir="ltr">${esc(p.code)}</b>${p.age?' · '+esc(p.age)+' سنة':''}${p.addr?' · '+esc(p.addr):''}<br><button class="btn s" style="margin-top:4px;font-size:12.5px" onclick="go('patient','${esc(p.code)}')">افتح الملف ده</button></div>`;
 let h='';
 if(r.codeHit&&r.codeSame)h+=`<div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:8px;margin:6px 0;font-size:13px"><b>ℹ️ نفس الكود ونفس الاسم — ده نفس العيان:</b>${row(r.codeHit)}<div style="margin-top:6px;font-size:12.5px">لو كمّلت، هيتفتح الملف الموجود بدل ما يتعمل ملف جديد.</div></div>`;
 if(r.codeHit&&!r.codeSame){
  const fc=npFreeCode((document.getElementById('npcode')||{}).value||'');
  h+=`<div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:8px;margin:6px 0;font-size:13px"><b>⚠️ الكود ده مستخدم قبل كده لشخص تاني:</b>${row(r.codeHit)}<div style="margin-top:8px;font-size:12.5px">الملف هيتحفظ عادي — هيتحفظ بكود <b dir="ltr">${esc(fc)}</b> عشان زيارات الاتنين ما تتلخبطش.</div></div>`;}
 if(r.nameHits.length&&npNameParts()>=3)h+=`<div style="background:#fffbeb;border:1px solid #f59e0b;border-radius:8px;padding:8px;margin:6px 0;font-size:13px"><b>⚠️ الاسم ده متسجل قبل كده لملف تاني:</b>${r.nameHits.slice(0,5).map(row).join('')}<div style="margin-top:6px;font-size:12.5px">الملف هيتسجل عادي زي أي ملف جديد. لو ده نفس العيان، افتح ملفه القديم من الزرار.</div></div>`;
 if(r.otherHits.length)h+=`<div style="background:#eff6ff;border:1px solid #93c5fd;border-radius:8px;padding:8px;margin:6px 0;font-size:12.5px">ℹ️ نفس الاسم موجود في العيادة التانية (معلومة بس، السجلات منفصلة):${r.otherHits.slice(0,3).map(p=>`<div style="margin-top:4px">• ${esc(p.name)} — كود <span dir="ltr">${esc(p.code)}</span></div>`).join('')}</div>`;
 el.innerHTML=h;}
let CURCODE='',CURCLINIC='';
/* ---- التاريخ المرضي: كل بند بيتعدل في مكانه، وزر إضافة بند جديد (من إمتى / العلاج إيه) ---- */
function hxSave(code,hx){
 const p=findPatient(code);if(!p)return;
 const before=p.hx||'';
 const q=findPatient(code);if(q)q.hx=hx;
 (async()=>{try{if(isGAS)await server('apiUpdatePatient',p.clinic,String(code).toUpperCase(),{hx:hx});toast('اتحفظ')}
  catch(e){enqEdit({eid:newEid(),key:'patient:'+p.clinic+':'+String(code).toUpperCase()+':hx',kind:'patient',clinic:p.clinic,code:String(code).toUpperCase(),vid:null,fields:{hx:hx},base:{hx:before},ts:Date.now(),status:'pending',err:''});toast('هيتحفظ لما النت يرجع')}})();
}
function hxLineEdit(code,i){
 const p=findPatient(code);if(!p)return;
 const box=document.getElementById('hxbox');if(!box)return;
 const rows=[...box.children].filter(x=>x.classList.contains('row'));
 const row=rows[i];if(!row)return;
 const lines=String(p.hx||'').split('\n').filter(x=>x.trim());
 const cur=lines[i]||'';
 row.onclick=null;
 row.innerHTML=`<textarea class="fi" id="hxedit" style="min-height:62px">${esc(cur)}</textarea>
  <div style="font-size:11.5px;color:var(--mut);padding:2px 0">بيتحفظ لوحده — سيب السطر فاضي عشان تشيله</div>`;
 const ta=document.getElementById('hxedit');ta.focus();try{ta.setSelectionRange(ta.value.length,ta.value.length)}catch(_){}
 let done=false;
 const commit=()=>{
  if(done)return;done=true;
  const v=ta.value.trim();
  if(v===cur){go('patient',code,CURCLINIC);return}
  const ls=String((findPatient(code)||{}).hx||'').split('\n').filter(x=>x.trim());
  ls[i]=v;
  hxSave(code,ls.filter(x=>x&&x.trim()).join('\n'));
  go('patient',code,CURCLINIC);};
 ta.addEventListener('blur',()=>setTimeout(commit,120));
 ta.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();commit()}});
}
function hxAdd(code){
 const p=findPatient(code);if(!p)return;
 const box=document.getElementById('hxadd');if(!box)return;
 if(box.dataset.open==='1'){box.innerHTML='';box.dataset.open='';return}
 box.dataset.open='1';
 box.innerHTML=`<div style="margin-top:8px;border-top:1px dashed var(--line);padding-top:8px">
  <label class="fl">نوع البند</label>
  <select class="fi" id="hxk">
   <option value="Problem">مشكلة / تشخيص</option>
   <option value="Surgery">عملية سابقة</option>
   <option value="Drug allergy">حساسية دوائية</option>
   <option value="Family history">تاريخ عائلي</option>
   <option value="Other">بند حر</option></select>
  <label class="fl" style="margin-top:6px">من إمتى؟</label>
  <input class="fi" id="hxs" placeholder="مثال: 2021" dir="auto">
  <label class="fl" style="margin-top:6px">التفاصيل / العلاج إيه</label>
  <textarea class="fi" id="hxt" style="min-height:56px" placeholder="مثال: قسطرة قلب، بياخد Aspirin 81"></textarea>
  <div style="height:8px"></div>
  <button class="btn p" style="width:100%" onclick="hxAddSave('${p.code}')">إضافة للتاريخ المرضي</button>
  <div style="height:6px"></div>
  <button class="btn s" style="width:100%" onclick="hxAdd('${p.code}')">إلغاء</button></div>`;
 const t=document.getElementById('hxt');if(t)t.focus();
}
function hxAddSave(code){
 const p=findPatient(code);if(!p)return;
 const k=(document.getElementById('hxk')||{}).value||'';
 const since=((document.getElementById('hxs')||{}).value||'').trim();
 const txt=((document.getElementById('hxt')||{}).value||'').trim();
 if(!txt){toast('اكتب التفاصيل الأول');return}
 const line=(k&&k!=='Other'?k+': ':'')+txt+(since?' (since '+since+')':'');
 const hx=[String(p.hx||'').trim(),line].filter(Boolean).join('\n');
 hxSave(code,hx);
 go('patient',code,CURCLINIC);
}
function numEdit(code,field,elId,placeholder,msg){
 const p=findPatient(code);if(!p)return;
 const el=document.getElementById(elId);if(!el)return;
 el.onclick=null;
 el.innerHTML=`<input id="${elId}-in" dir="auto" inputmode="${field==='age'?'numeric':'text'}" value="${esc(p[field]||'')}" placeholder="${placeholder}" style="font-size:15px;font-weight:700;padding:3px 6px;border-radius:8px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14);color:inherit;width:100%;max-width:200px">
  <div style="font-size:11px;font-weight:400;opacity:.9;margin-top:2px">${msg}</div>`;
 const inp=document.getElementById(elId+'-in');inp.focus();
 try{inp.setSelectionRange(inp.value.length,inp.value.length)}catch(_){}
 const commit=async()=>{
  let v=String(inp.value||'').trim();
  if(field==='age'){v=numNorm(v);if(v&&!/^\d{1,3}$/.test(v)){toast('السن بالأرقام بس');return}
   if(v&&(+v<0||+v>120)){toast('السن مش منطقي');return}}
  if(v===String(p[field]||'')){go('patient',code,CURCLINIC);return}
  const pf={};pf[field]=v;
  const q=findPatient(code);if(q)q[field]=v;
  try{if(isGAS)await server('apiUpdatePatient',p.clinic,String(code).toUpperCase(),pf);toast('اتحفظ')}
  catch(e){enqEdit({eid:newEid(),key:'patient:'+p.clinic+':'+String(code).toUpperCase()+':'+field,kind:'patient',clinic:p.clinic,code:String(code).toUpperCase(),vid:null,fields:pf,base:null,snap:{name:String(p.name||''),age:String(p.age||''),addr:String(p.addr||''),hx:String(p.hx||''),meds:String(p.meds||'')},ts:Date.now(),status:'pending',err:''});toast('هيتحفظ لما النت يرجع')}
  go('patient',code,CURCLINIC);};
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit()}});
 inp.addEventListener('blur',()=>{setTimeout(commit,150)});
}
function ageEdit(code){numEdit(code,'age','npage','السن','السن بيتحفظ لوحده')}
function addrEdit(code){numEdit(code,'addr','npaddr','العنوان','العنوان بيتحفظ لوحده')}
function nameEdit(code){
 const p=findPatient(code);if(!p)return;
 const el=document.getElementById('nmname');if(!el)return;
 el.onclick=null;
 el.innerHTML=`<input id="nmtxt" dir="auto" value="${esc(p.name||'')}" style="font-size:17px;font-weight:800;padding:4px 6px;border-radius:8px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:inherit;width:100%;max-width:230px">
  <div style="font-size:11.5px;font-weight:400;opacity:.9;margin-top:3px">الاسم بيتحفظ لوحده. فاضي مش هيتحفظ.</div>
  <div id="nmerr" style="font-size:11.5px;font-weight:700;color:#ffe08a;margin-top:2px"></div>
  <button class="btn s" id="asundo" style="display:none;margin-top:6px;font-size:12px" onclick="asUndo()">↩ تراجع</button>`;
 const inp=document.getElementById('nmtxt');
 inp.focus();try{inp.setSelectionRange(inp.value.length,inp.value.length)}catch(_){}
 asSet({key:'patient:'+p.clinic+':'+p.code.toUpperCase()+':name',kind:'patient',clinic:p.clinic,code:p.code.toUpperCase(),vid:null,
  snap:{name:p.name||''},base:{name:p.name||''},
  read:()=>({name:String((document.getElementById('nmtxt')||{}).value||'').replace(/\s+/g,' ').trim()}),
  write:f=>{const e=document.getElementById('nmtxt');if(e)e.value=f.name},
  guard:f=>{const m=document.getElementById('nmerr');
   if(!f.name){if(m)m.textContent='الاسم مينفعش يبقى فاضي — سيبته زي ما هو';return false}
   if(m)m.textContent='';return true},
  applyLocal:pf=>{const q=findPatient(code);if(q)q.name=pf.name},
  commit:async pf=>{if(isGAS)return await server('apiUpdatePatient',p.clinic,String(code).toUpperCase(),{name:pf.name});
   const q=findPatient(code);if(q)q.name=pf.name}});
 inp.addEventListener('input',asChanged);
}
/* ترتيب الزيارات بالأحدث أولاً — بالتاريخ نفسه مش كنص (06-04-2026 قبل 07-03-2026) */
function visitStamp(v){
 const t=parseD(v&&v.d);
 if(!t)return null;
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
 if(!m)return null;
 return new Date(+m[1],+m[2]-1,+m[3]).getTime();
}
function visitsNewestFirst(p){
 const arr=((p&&p.visits)||[]).map((v,i)=>({v:v,i:i,t:visitStamp(v)}));
 arr.sort(function(a,b){
  if(a.t===null&&b.t===null)return b.i-a.i;
  if(a.t===null)return 1;                 /* بدون تاريخ في الآخر */
  if(b.t===null)return -1;
  if(a.t!==b.t)return b.t-a.t;
  return b.i-a.i;                         /* نفس اليوم: الأحدث إدخالاً الأول */
 });
 return arr;
}
function renderPatient(code,clinic){
 const _c=String(code).trim().toUpperCase();
 const _hits=DB.patients.filter(x=>String(x.code).toUpperCase()===_c);
 let p=clinic?_hits.filter(x=>x.clinic===clinic)[0]:null;
 if(!p&&!clinic&&_hits.length>1){
   setTop('<button class="back" onclick="go(\'home\')">→</button><div class="ptitle"><div class="nm">الكود '+esc(code)+' موجود في العيادتين</div><div class="meta">اختار الملف اللي تقصده</div></div>');
   app.innerHTML=_hits.map(function(x){return '<div class="pcard" onclick="go(\'patient\',\''+jsq(x.code)+'\',\''+jsq(x.clinic)+'\')"><div class="nm">'+esc(x.name)+'<span class="codechip">'+esc(x.code)+'</span></div><div class="meta">'+esc(CLINICS[x.clinic].name)+' · '+x.visits.length+' زيارة</div></div>'}).join('');
   return;
 }
 if(!p)p=_hits[0];
 if(!p)return renderHome();
 const c=CLINICS[p.clinic];
 CURCODE=p.code;CURCLINIC=p.clinic;
 setTop(`<button class="back" onclick="go('home')">→</button><div class="ptitle"><div class="nm" id="nmname" onclick="nameEdit('${p.code}')" style="cursor:pointer">${esc(p.name)}<span style="font-size:11px;opacity:.65;font-weight:400"> ✏️</span></div>
  <div class="meta">كود <b dir="ltr" onclick="go('editcode','${p.code}')" style="direction:ltr;cursor:pointer;border-bottom:1px dashed rgba(255,255,255,.55);padding-bottom:1px">${esc(p.code)}</b>${npPendTag(p)} · <b id="npage" onclick="ageEdit('${p.code}')" style="cursor:pointer;border-bottom:1px dashed rgba(255,255,255,.55);padding-bottom:1px">${p.age?esc(p.age)+' سنة':'السن؟'}</b> · ${c.name}${regLine(p)}<br><span id="npaddr" onclick="addrEdit('${p.code}')" style="cursor:pointer;border-bottom:1px dashed rgba(255,255,255,.4)">${esc(p.addr||'العنوان؟')}</span></div></div>`);
 const _vnf=visitsNewestFirst(p);const visits=_vnf.map(x=>x.v);
 const rxTxt=v=>(Array.isArray(v.rx)?v.rx:[v.rx||'']).map(x=>rxDedupFreq(x)).filter(x=>x&&x!=='—').join(' + ');
 const hasV=x=>{const s=String(x==null?'':x).trim();return !!s&&s!=='—'};
 const chAll=(p.chronic||[]);
 const chCur=chAll.filter(c=>!c.stop),chOld=chAll.filter(c=>c.stop);
 const chronicBlock=chCardHTML(p);
 const planOf=v=>{const m=String(v.notes||'').match(/^\s*Plan:\s*(.+)$/mi);return m?m[1].trim():''};
 const allV=_vnf.map(x=>({v:x.v,k:x.i}));
 const plans=allV.map(x=>({d:x.v.d,k:x.k,t:planOf(x.v)})).filter(x=>x.t);
 let planBody;
 if(plans.length){planBody=`<div class="row" id="plan-${plans[0].k}" onclick="go('editvisit','${p.code}|${plans[0].k}')" style="cursor:pointer"><b>آخر خطة (${fD(plans[0].d)}):</b><br>${esc(plans[0].t)}</div>`+
  (plans.length>1?`<details style="margin-top:6px"><summary style="font-size:12.5px;font-weight:700;cursor:pointer">الخطط السابقة (${plans.length-1})</summary>${plans.slice(1).map(x=>`<div class="row" id="plan-${x.k}" style="margin-top:6px;cursor:pointer" onclick="go('editvisit','${p.code}|${x.k}')"><b>${fD(x.d)}:</b><br>${esc(x.t)}</div>`).join('')}</details>`:'');}
 else planBody='';
 const firstCard=(!p.visits.length)?`<div class="visit" style="border:2px solid #c9a227;background:#fffaf0"><div class="row"><b>ملف جديد</b></div><div class="row" style="color:#666;font-size:13px">ابدأ الزيارة الأولى، وأضف التاريخ المرضي والأمراض المزمنة والأدوية من ⚙ خيارات الملف.</div><button class="btn p" style="width:100%;margin-top:6px" onclick="go('addpatient','${p.code}')">ابدأ الزيارة الأولى واستكمل الملف</button></div>`:'';
 const planBlock=plans.length?`<div class="sec">Plan — الخطة</div><div class="visit">${planBody}</div>`:'';
 const hxMeds=curMedsFromHx(p);
 const medsShown=String(p.meds||'').trim()||hxMeds;
 const medsAll=allV.map(x=>({d:x.v.d,k:x.k,t:medsOf(x.v)})).filter(x=>x.t&&x.t!==medsShown);
 const medsBlock=(medsShown||medsAll.length)?`<div class="sec">العلاج المستمر</div><div class="visit">
  ${medsShown?`<div class="row" id="medsrow" onclick="go('edithx','${p.code}')" style="cursor:pointer"><b>العلاج الحالي:</b>${String(p.meds||'').trim()?'':' <span style="font-size:11px;color:#8a6d1b">(مكتوب في التاريخ المرضي عند الاستيراد)</span>'}<br><span dir="ltr">${esc(medsShown)}</span></div>`:''}
  ${(hxMeds&&String(p.meds||'').trim()&&hxMeds!==String(p.meds||'').trim())?`<div class="row" style="font-size:12.5px;color:#8a6d1b"><b>من التاريخ المرضي عند الاستيراد:</b> <span dir="ltr">${esc(hxMeds)}</span></div>`:''}
  ${medsAll.length?`<details style="margin-top:6px"><summary style="font-size:12.5px;font-weight:700;cursor:pointer">العلاج في الزيارات السابقة (${medsAll.length})</summary>${medsAll.map(x=>`<div class="row" style="margin-top:6px"><b>${fD(x.d)}:</b><br><span dir="ltr">${esc(x.t)}</span></div>`).join('')}</details>`:''}
 </div>`:'';
 const hxLines=String(p.hx||'').split('\n').filter(x=>x.trim()&&!OLD_MARK.test(x.trim())&&!OLD_PH.test(x.trim()));
 const hxBlock=`<div id="hxbox" style="margin-top:8px">
  ${hxLines.length?hxLines.map((l,i)=>{const k=l.indexOf(':');const lab=k>0?l.slice(0,k).trim():'';const body=k>0?l.slice(k+1).trim():l.trim();
    return `<div class="row" onclick="hxLineEdit('${p.code}',${i})" style="cursor:pointer">${lab?`<b>${esc(lab)}:</b> `:''}${esc(body)}</div>`;}).join(''):''}
  <div class="row" onclick="hxAdd('${p.code}')" style="cursor:pointer;color:#0b6e5d;font-weight:700;font-size:13px">＋ إضافة بند (من إمتى / العلاج إيه)</div>
  <div id="hxadd"></div>
 </div>`;
 const summary=fileSummaryHTML(p);
 /* زيارة معمولة للإيكو بس (مفيش شكوى/فحص/دوا): بتتعلم «إيكو» عشان متبانش زيارة فاضية */
 const echoOnlyV=function(v){
  if(!echoOf(v))return false;
  const has=function(x){const t=String(x==null?'':x).trim();return !!t&&t!=='—'};
  return !has(v.cc)&&!has(v.vit)&&!has(v.exam)&&!has(v.img)&&!has(v.labs)&&!has(v.inv)&&!has(v.dx)&&!rxTxt(v)&&!has(echoClean(v.notes));
 };
 /* ---- الإيكو في الملف: كل إيكو بسطر، اللي اتكتب بس، والأقدم بيتشال ورا «المؤرشفة» ---- */
 const echoes=echoList(p);
 const echA=echoes.filter(x=>!x.e.arch),echR=echoes.filter(x=>x.e.arch);
 const echoRowHTML=function(x,arch){
  const e=x.e,vals=echoVals(e);
  const ef=(vals.filter(function(v){return v.k==='ef'})[0]||{}).val||'';
  const others=vals.filter(function(v){return v.k!=='ef'&&v.k!=='rwma'});
  const vl=(e.valves||[]).map(echoValveLine);
  const nt=String(e.n||'').trim();
  return `<div class="echorec">
   <div class="echod">${fD(x.d||'')}${(!arch&&x===echA[0])?'<span class="echonew">الأحدث</span>':''}${arch?'<span class="echoarch">مؤرشف</span>':''}${ef?`<span class="echoef">${esc(ef)}</span>`:''}</div>
   ${vl.length?`<div class="row" dir="ltr" style="text-align:left">${vl.map(esc).join('<br>')}</div>`:''}
   ${others.length?`<div class="row" dir="ltr" style="text-align:left">${others.map(function(v){return '<b>'+esc(v.lb)+'</b> '+esc(v.val)}).join(' · ')}</div>`:''}
   ${String(e.rwma||'').trim()?`<div class="row"><b>RWMA</b> <span dir="ltr" style="unicode-bidi:isolate">${esc(e.rwma)}</span></div>`:''}
   ${nt?`<div class="row"><b>ملاحظات:</b> ${esc(nt)}</div>`:''}
   <div class="echolinks">
    <a onclick="go('echo','${esc(p.code)}|${x.k}')">تعديل</a>
    ${!arch?`<a onclick="echoNew('${esc(p.code)}',${x.k})">إيكو متابعة +</a><a class="del" onclick="echoArchive('${esc(p.code)}',${x.k},1)">أرشفة</a>`:`<a onclick="echoArchive('${esc(p.code)}',${x.k},0)">استرجاع</a>`}
   </div>
  </div>`;
 };
 const echoSec=`<div class="sec">الإيكو${echA.length?' ('+echA.length+')':''}</div>
  ${echA.map(function(x){return echoRowHTML(x,false)}).join('')}
  <div class="echoadd" onclick="echoNew('${esc(p.code)}')">＋ إيكو جديد</div>
  ${echR.length?`<details style="margin-top:6px"><summary style="font-size:12.5px;font-weight:700;cursor:pointer">المؤرشفة (${echR.length})</summary>${echR.map(function(x){return echoRowHTML(x,true)}).join('')}</details>`:''}`;

 const _pc=pregCurrent(p);
 const _pcl=_pc?null:pregClosed(p);
 const pregBlock=_pc?`<div class="sec">حمل ورضاعة</div><div class="visit"><div class="row"><b>الوضع الحالي:</b> ${esc(pregCurrentAr(_pc))}</div>${_pc.from?`<div class="row" style="font-size:12px;color:#666">محسوب من زيارة ${fD(_pc.from.d)}${_pc.w0?' (كان أسبوع '+_pc.w0+' وقتها)':''}</div>`:''}<div class="row" style="padding-top:2px"><a onclick="pregClose('${p.code}')" style="color:#0b6e5d;font-size:12.5px;font-weight:700;cursor:pointer">🔒 اقفل الحالة</a></div></div>`
  :(_pcl?`<div class="sec">حمل ورضاعة</div><div class="visit"><div class="row" style="font-size:13px;color:#666">الحالة اتقفلت في ${fD(_pcl.at)} — مسجلة في ملاحظات زيارة ${fD(_pcl.v.d)}</div></div>`:'');
 const hasCh=chGroups(p.chronic).length>0;
 const hxCard=(hasCh||hxLines.length)?`<div class="sec">التاريخ المرضي</div><div class="visit">
  ${chronicBlock}
  ${hxLines.length?`<div style="border-top:1px dashed rgba(0,0,0,.18);margin:10px 0 8px"></div>
  <div style="font-size:12.5px;font-weight:700;color:var(--mut);margin-bottom:4px">باقي التاريخ (عمليات / تاريخ عائلي / حساسية)</div>
  ${hxBlock}`:''}</div>`:'';
 const chHost=hasCh?'':'<div id="chronicbox" style="display:none"></div>';
 app.innerHTML=pSaveBar(p)+summary+firstCard+pregBlock+hxCard+planBlock+medsBlock+echoSec+chHost+(visits.length?`<div class="sec">سجل الزيارات (${visits.length})</div>`:'')+
 (visits.map((v,i)=>`<div class="visit" id="vcard-${p.visits.indexOf(v)}">
   <div class="vd" onclick="go('editvisit','${p.code}|${p.visits.indexOf(v)}')" style="cursor:pointer">زيارة ${visits.length-i} — ${v.d?fD(v.d):'<span style="color:#b00020;font-weight:700">بدون تاريخ</span>'} ${v.pending?`<span class="pendtag">⏳ في انتظار الرفع${v.perr?' — '+esc(v.perr):''}</span>`:''}${echoOnlyV(v)?'<span class="echonew" style="margin-right:6px">إيكو</span>':''}</div>
   ${hasV(v.cc)?`<div class="row"><b>الشكوى:</b> ${esc(v.cc)}</div>`:''}
   ${hasV(v.vit)?`<div class="row"><b>العلامات الحيوية:</b> <span dir="ltr">${esc(v.vit)}</span></div>`:''}
   ${pregMarker(v).state?`<div class="row"${(pregNow(v)||{}).expired?' style="color:#8a8a8a"':''}><b>حمل ورضاعة:</b> ${esc(pregAr(v))}</div>`:''}
   ${hasV(v.exam)?`<div class="row"><b>الفحص:</b> ${esc(v.exam)}</div>`:''}
   ${hasV(v.img)?`<div class="row"><b>الأشعة / السونار:</b> ${esc(v.img)}</div>`:''}
   ${hasV(v.labs)?`<div class="row"><b>التحاليل:</b> <span dir="ltr">${esc(v.labs)}</span></div>`:''}
   ${hasV(v.dx)?`<div class="row"><b>التشخيص:</b> ${esc(v.dx)}</div>`:''}
   ${hasV(v.inv)?`<div class="row"><b>فحوصات مطلوبة:</b> ${esc(v.inv)}</div>`:''}
   ${rxTxt(v)?`<div class="row"><b>العلاج:</b> ${esc(rxTxt(v))}</div>`:''}
   ${hasV(echoClean(v.notes))?`<div class="row"><b>ملاحظات:</b> ${esc(echoClean(v.notes))}</div>`:''}
   <div id="attbox-${p.visits.indexOf(v)}"></div>
   ${apiVisitDelete()?`<div class="row" style="padding-top:0"><a onclick="visitArchive('${p.code}',${p.visits.indexOf(v)})" style="color:#b00020;font-size:12px;cursor:pointer">🗑 حذف الزيارة</a></div>`:''}
  </div>`).join(''))+`<div style="text-align:center;margin:26px 0 100px"><button class="btn s" style="font-size:12px;color:#888;padding:4px 12px" onclick="fileMenu('${p.code}')">⚙ خيارات الملف</button></div>`;
 try{attMountAll(p)}catch(e){}
 fab.style.display='flex';
 fab.style.flexWrap='wrap';
 const FB='flex:1 1 45%;font-size:14px;white-space:nowrap;padding:13px 4px';
 fab.innerHTML=`<button class="btn p" style="${FB}" onclick="startRx('${p.code}')">🖨 روشتة جديدة</button>
 <button class="btn p" style="${FB}" id="prefbtn" onclick="refOpen('${p.code}')">📄 خطاب تحويل</button>
 <button class="btn p" style="${FB}" onclick="go('report','${p.code}')">📄 التقرير</button>
 <button class="btn s" style="${FB}" onclick="go('visit','${p.code}','${p.clinic}')">+ زيارة</button>
`;}
/* ================= VISIT FORM ================= */
function renderVisitForm(code){
 vAutoReset(code);
 const p=patOf(code);
 const _pf=pregPrefill(p);
 setTop(`<button class="back" onclick="go('patient','${p.code}')">→</button><div class="ptitle"><div class="nm">زيارة جديدة</div><div class="meta">${esc(p.name)} — كود ${esc(p.code)}${ageSuffix(p)}</div></div>`);
 asDock();
 app.innerHTML=`
 <label class="fl">تاريخ الزيارة</label><input class="fi" type="text" name="vd" autocomplete="off" inputmode="numeric" dir="ltr" id="vd" value="${fmtD(todayStr())}" placeholder="DD-MM-YYYY" maxlength="10" style="text-align:right" oninput="vPregWarn('${p.code}')">
 <label class="fl">سبب الزيارة</label>
 <div class="chk-grid"><label class="chk"><input type="radio" name="vreason" id="vr-fu" value="متابعة" checked onchange="vReasonChg()"> متابعة</label><label class="chk"><input type="radio" name="vreason" id="vr-new" value="شكوى جديدة" onchange="vReasonChg()"> شكوى جديدة</label></div>
 <label class="fl" id="vcc-l">الشكوى الجديدة (لو في)</label><textarea class="fi" id="vcc" style="min-height:52px" placeholder="مثال: حموضة وألم أعلى البطن من أسبوع"></textarea>
 <label class="fl">العلامات الحيوية</label>
 <div id="vvit-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
  ${vitCellHTML('vv',' oninput="vitCompose()"')}
 </div>
 <input type="hidden" id="vvit"><input type="hidden" id="vvit-extra">
 <div id="vvit-old" style="display:none;margin-top:6px"><div style="font-size:11.5px;color:#64748b">ملاحظات حيوية (من النسخة القديمة)</div><div id="vvit-old-txt" dir="ltr" style="font-size:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:6px;text-align:left"></div></div>
 <label class="fl">الفحص الإكلينيكي</label><input class="fi" id="vexam" placeholder="Chest: clear. Abdomen: lax." dir="ltr">
 <label class="fl">الأشعة / السونار</label><input class="fi" id="vimg" placeholder="Abdominal US: ..." dir="ltr">
 <label class="fl">نتايج التحاليل المهمة</label><input class="fi" id="vlabs" placeholder="HbA1c 7.4% - LDL 118" dir="ltr">
 <label class="fl">الفحوصات المطلوبة</label><div class="dd"><input class="fi" id="vinv" placeholder="اكتب اسم التحليل — CBC, ANA, vitamin D, سونار…" dir="ltr" oninput="invType('vinv')" onfocus="invType('vinv',1)" onblur="invHideLater('vinv')" autocomplete="off">
  <div class="ddlist" id="vinv-invlist" style="display:none"></div></div>
 <div id="vinv-pick"></div>
 <label class="fl">حمل ورضاعة في الزيارة دي</label>
 <div class="chk-grid" id="vpreg-box"><label class="chk"><input type="checkbox" id="vpreg" ${_pf.preg?'checked':''} onchange="vPregChg('${p.code}','preg')"> 🤰 حامل</label><label class="chk"><input type="checkbox" id="vbf" ${_pf.bf?'checked':''} onchange="vPregChg('${p.code}','bf')"> 🍼 مرضع</label></div>
 <div class="tribox" id="vpreg-w" style="display:${_pf.preg?'block':'none'}"><div class="tl">أسبوع الحمل (١–٤٢)</div>
  <input class="fi" type="number" name="vpregw" autocomplete="off" inputmode="numeric" min="1" max="42" id="vpregw" value="${_pf.week||''}" dir="ltr" oninput="vPregWarn('${p.code}')" style="text-align:right">
  <div class="tw" id="vpreg-warn" style="display:none"></div></div>
 <div class="tribox" id="vbf-w" style="display:${_pf.bf?'block':'none'}"><div class="tl">شهر الرضاعة (١–٢٤)</div>
  <input class="fi" type="number" name="vbfm" autocomplete="off" inputmode="numeric" min="1" max="24" id="vbfm" value="${_pf.mon||''}" dir="ltr" oninput="vPregWarn('${p.code}')" style="text-align:right">
  <div class="tw" id="vbf-warn" style="display:none"></div></div>
 <label class="fl">التشخيص (Diagnosis)</label><input class="fi" id="vdx" placeholder="مثال: GERD">
 <label class="fl">العلاج المكتوب في الزيارة (اختر من القايمة)</label>
 <div class="dd"><input class="fi" id="npvrxq" placeholder="اكتب أول حروف الدواء واختاره…" oninput="npvDrugSearch(this.value)" onfocus="npvDrugFocus()" onblur="npvDrugBlur()" autocomplete="off">
  <div class="ddlist" id="npvrxl" style="display:none"></div></div>
 <div class="tplrow2">
 <button type="button" class="tplrow" id="vtplbtn" onclick="npvTplOpen()"><span class="ti">📋</span><span class="tt">روشتات جاهزة</span><span class="tn" id="vtplcount"></span><span class="tch">‹</span></button>
 </div>
 <div style="height:14px"></div>
 <div id="npvrxlist" style="margin-top:6px"></div>
 <div id="vsafe"></div>
 <div id="vddi"></div>
 <label class="fl">العلاج المستمر (اختار من القايمة — أو اكتب بنفسك تحت)</label>
 <div class="dd inline"><input class="fi" id="vmedsq" placeholder="اسم الدوا أو المادة الفعالة…" oninput="vMedsSearch(this.value)" onfocus="vMedsFocus()" onblur="vMedsBlur()" autocomplete="off">
  <div class="ddlist" id="vmedsl" style="display:none"></div></div>
 <textarea class="fi" id="vmeds" dir="ltr" style="margin-top:8px" placeholder="كل دوا في سطر — أو اكتب نص حر زي الأول">${esc(p.meds||'')}</textarea>
 <div id="vmedschips"></div>
 <div id="vmedsint"></div>
 <div class="empty" style="padding:0 0 4px">الاختيار من القايمة بيضيف سطر جديد تحت اللي مكتوب، ومش بيمسح أي نص قديم. لو غيّرته هنا بيتحدّث في ملف المريض، والنسخة القديمة بتفضل محفوظة في زيارة اليوم.</div>
 <label class="fl">Plan — الخطة (بتظهر في ملف المريض)</label><textarea class="fi" id="vplan" placeholder="مثال: تعديل جرعة، دايت، متابعة بعد أسبوعين"></textarea>
 <div id="attbox-new"></div>
 <div style="height:96px"></div>`;   /* مساحة لشريط الطباعة الثابت تحت */
 npvRx=[];vCodeCur=p.code;npvRxHTML();invInit('vinv',p.clinic);vSafetyRefresh(p.code);vPregWarn(p.code);msReset('v');msChips('v');
 try{attMountNew(p)}catch(e){}
 try{vRestoreForm(p.code)}catch(e){}
 /* زرار الطباعة ثابت تحت الشاشة — مش محتاج تدوّر عليه في آخر الفورم */
 fab.style.display='flex';fab.style.flexWrap='nowrap';
 fab.innerHTML=`<button class="btn p" id="vrxbtn" style="flex:1;padding:14px;font-size:15px;font-weight:800" onclick="vOpenRx()">🖨 طباعة الروشتة</button>`;}
let vCodeCur='';
/* ---- «الروشتة» من جوه الزيارة ----
   بيفتح شاشة الروشتة العادية لنفس المريض، ومعاها أدوية الزيارة اللي في الخانة دلوقتي.
   شاشة الزيارة بتتصور قبل الخروج وترجع زي ما هي بالظبط لما نرجع من الروشتة. */
let VRXBACK=null;
/* صف الدوا الواحد: بينقل بين الزيارة والروشتة والروشتة الجاهزة بنفس الحقول كلها.
   أي حقل جديد (منتظم/مؤقت/المدة/البدائل/التحذيرات) بيتضاف هنا مرة واحدة، مش في كل مكان لوحده.
   ده اللي كان بيضيّع منتظم/مؤقت/المدة في رحلة الزيارة ← الروشتة ← الزيارة. */
function drugRowMove(m){
 m=m||{};
 return {n:String(m.n||m.t||''),t:String(m.t||m.n||''),d:String(m.d||''),f:String(m.f||''),
  freq:String(m.freq||''),when:(m.when===undefined?null:m.when),note:String(m.note||''),g:String(m.g||''),
  reg:!!m.reg,tmp:!!m.tmp,dur:String(m.dur||''),
  al:(m.al||[]).slice(),fixm:!!m.fixm,unv:String(m.unv||''),unc:!!m.unc};
}
function vSnapForm(){
 const o={vals:{},inv:'',rx:[]};
 try{o.inv=invValue('vinv')}catch(e){}
 o.rx=(npvRx||[]).map(drugRowMove);
 document.querySelectorAll('#app input,#app textarea,#app select').forEach(function(e){
  if(!e.id)return;
  o.vals[e.id]={v:e.value,c:!!e.checked};
 });
 return o;
}
function vRestoreForm(code){
 if(!VRXBACK||VRXBACK.code!==String(code).toUpperCase())return;
 const snap=VRXBACK.snap;VRXBACK=null;
 Object.keys(snap.vals||{}).forEach(function(id){
  const e=document.getElementById(id);if(!e)return;
  const v=snap.vals[id];
  if(e.type==='checkbox'||e.type==='radio'){e.checked=!!v.c}
  else{e.value=v.v}
 });
 const vi=document.getElementById('vinv');if(vi)vi.value=snap.inv||'';
 try{npvRx=(snap.rx||[]).slice();npvRxHTML()}catch(e){}
 try{invInit('vinv',(findPatient(code)||{}).clinic)}catch(e){}
 try{                                            /* قسم الفحوصات المفتوح كان بترتيب المستخدم — يفضل زي ما هو */
  const ss=document.getElementById('vinv-invsel'),sv=snap.vals&&snap.vals['vinv-invsel'];
  if(ss&&sv&&ss.value!==sv.v){ss.value=sv.v;if(invState['vinv'])invState['vinv'].manual=true;invShow('vinv',ss.value)}
 }catch(e){}
 try{vitCompose()}catch(e){}
 try{const pg=document.getElementById('vpreg'),pw=document.getElementById('vpreg-w');if(pg&&pw)pw.style.display=pg.checked?'block':'none';
     const bf=document.getElementById('vbf'),fw=document.getElementById('vbf-w');if(bf&&fw)fw.style.display=bf.checked?'block':'none';}catch(e){}
 try{msChips('v')}catch(e){}
 try{vPregWarn(code)}catch(e){}
}
/* نفس زرار الطباعة لكن من شاشة تعديل الزيارة: الأدوية من خانة الروشتة، والتحاليل من «فحوصات مطلوبة» */
function evOpenRx(){
 /* شاشة تعديل الزيارة بتشيل الكود في view.code على شكل «S1413|2» — لازم الكود لوحده */
 const code=String((view&&view.code)||'').split('|')[0].toUpperCase();if(!code)return;
 const p=findPatient(code);if(!p)return;
 edSyncLines();
 const items=EDRX.map(function(m){const r=drugRowMove(m);r.al=[];r.unv='';return r});
 if(!items.length){toast('مفيش أدوية مكتوبة في الزيارة دي');return}
 VRXBACK={code:code,snap:null,at:Date.now()};
 pendRx={code:code,items:items};
 RXINV=(function(){try{return invValue('evinv')||''}catch(e){return ''}})();
 startRx(code);
}
/* ===== طباعة الروشتة من شاشة المريض الجديد =====
   الملف بيتحفظ الأول (نفس الحفظ التلقائي) عشان الاسم والسن والكود يطلعوا على الباد صح،
   وبعد كده تفتح شاشة الروشتة بنفس الأدوية. الرجوع بيرجع لنفس الفورم بنفس اللي مكتوب فيه. */
let NPRXBACK=null;
async function npOpenRx(){
 const codeEl=document.getElementById('npcode'),nameEl=document.getElementById('npname');
 const code=String((codeEl&&codeEl.value)||'').trim().toUpperCase();
 const name=String((nameEl&&nameEl.value)||'').trim();
 if(!code){toast('اكتب كود المريض الأول');if(codeEl)codeEl.focus();return}
 if(!name){toast('اكتب اسم المريض الأول');if(nameEl)nameEl.focus();return}
 if(!(npvRx||[]).length){toast('مفيش أدوية في الروشتة');return}
 /* الملف عادةً اتحفظ لوحده وهو بيكتب. لو لسه، بنحفظ ونستنى شوية بس من غير ما الزرار يعلّق */
 let p=findPatient(code);
 if(!p){
  try{await Promise.race([npAutoCommit(view),new Promise(function(r){setTimeout(r,2500)})])}catch(e){}
  p=findPatient(String((NAUTO&&NAUTO.code)||code).toUpperCase())||findPatient(code);
 }
 if(!p){toast('الملف لسه بيتحفظ — استنى لحظة وجرّب تاني');return}
 const pc=p.code;
 try{drCapture(drKey())}catch(e){}
 NPRXBACK={code:pc};
 pendRx={code:p.code,items:(npvRx||[]).map(drugRowMove)};
 RXINV=(function(){try{return invValue('npvinv')||''}catch(e){return ''}})();
 startRx(p.code);
}
function vOpenRx(){
 const code=String((view&&view.code)||'').toUpperCase();if(!code)return;
 const p=findPatient(code);if(!p)return;
 /* الزيارة تتسجل قبل ما الروشتة تفتح: لو رجع من الروشتة على الرئيسية بدل الرجوع،
    آخر اللي كتبه مايضيعش (كان بيتلغي مع الحفظ التلقائي) */
 try{clearTimeout(VAUTO.timer)}catch(e){}
 let _okGo=true;
 try{_okGo=(vLeaveCommit(view)!==false)}catch(e){}
 if(!_okGo)return;
 VRXBACK={code:code,snap:vSnapForm(),at:Date.now()};
 const items=(npvRx||[]).map(drugRowMove);
 pendRx={code:code,items:items};
 RXINV=(function(){try{return invValue('vinv')||invValue('npvinv')||''}catch(e){return ''}})();
 startRx(p.code);
}
function rxBack(code){
 const _c=String(code||'').toUpperCase();
 if(NPRXBACK&&String(NPRXBACK.code||'').toUpperCase()===_c){
  NPRXBACK=null;
  go('addpatient');
  /* الحفظ التلقائي يكمّل على نفس الملف اللي اتحفظ، مش يعمل ملف تاني */
  try{NAUTO.code=_c;NAUTO.last=''}catch(e){}
  return;
 }
 if(VRXBACK&&VRXBACK.code===_c){
  /* أي دوا اتزود أو اتعدل في الروشتة يرجع للزيارة — المطبوع والمسجل يبقوا نفس الحاجة.
     (شاشة تعديل الزيارة ليها مسارها، snap فيها null) */
  try{if(VRXBACK.snap&&Array.isArray(rxItems)){VRXBACK.snap.rx=rxItems.map(drugRowMove);npvRx=VRXBACK.snap.rx.slice()}}catch(e){}
  go('visit',code);return}
 go('patient',code);
}
function vPregLine(p){const f=hxFlags(p.hx);const a=[];if(f.preg)a.push('🤰 حمل'+(f.tri?' (ثلث '+f.tri+')':''));if(f.bf)a.push('🍼 رضاعة');return a.length?'مسجّل: '+a.join(' · '):''}
function vReasonChg(){const n=document.getElementById('vr-new').checked;document.getElementById('vcc-l').textContent=n?'الشكوى الجديدة':'الشكوى الجديدة (لو في)';}

/* ===== الأمراض المزمنة: كل مرض بيتجمع لوحده، والعلاج الحالي واللي قبله ===== */
function chKey(x){return nName(String(x||'')).replace(/\s+/g,' ').trim()}
function chTxOk(t){return String(t||'').trim().length>=2}          /* «T» أو فاضي مش علاج */
function chGroups(list){
 const order=[],g={};
 for(const c of (list||[])){
  const k=chKey(c&&c.name)||('#'+order.length);
  if(!g[k]){g[k]={name:String((c&&c.name)||'').trim(),cur:[],old:[]};order.push(k)}
  else if(String((c&&c.name)||'').trim().length>g[k].name.length){g[k].name=String(c.name).trim()}
  (c.stop?g[k].old:g[k].cur).push(c);
 }
 return order.map(k=>{
  const grp=g[k];
  const uniq=arr=>{const seen=new Set(),out=[];for(const c of arr){const t=String(c.treatment||'').trim();if(!chTxOk(t))continue;const key=chKey(t);if(seen.has(key))continue;seen.add(key);out.push(c)}return out};
  grp.cur=uniq(grp.cur);grp.old=uniq(grp.old);
  return grp;});
}
/* التحكم في المرض: العرض إنجليزي، والقيمة المخزنة زي ما هي */
const CTRL_OPTS=[['نعم، متسيطر عليه','Controlled'],['جزئياً','Partially controlled'],['لأ، مش متسيطر','Not controlled']];
function ctrlLabel(v){
 const t=String(v||'').trim();
 if(!t)return '';
 const f=CTRL_OPTS.find(o=>o[0]===t);if(f)return f[1];
 if(/^نعم/.test(t))return 'Controlled';
 if(/جزئي/.test(t))return 'Partially controlled';
 if(/^لأ|^لا/.test(t))return 'Not controlled';
 return t;
}
function ctrlOptionsHTML(sel){
 return '<option value="">Control</option>'+CTRL_OPTS.map(o=>`<option value="${esc(o[0])}" ${sel===o[0]?'selected':''}>${esc(o[1])}</option>`).join('');
}
/* اختصارات الأسماء الثابتة — للعرض بس، الاسم المخزّن زي ما هو */
const CH_ABBR={'Diabetes Mellitus':'DM','Hypertension':'HTN','Ischemic Heart Disease':'IHD','Heart Failure':'HF','Chronic Kidney Disease':'CKD','Asthma / COPD':'BA/COPD','Chronic Liver Disease':'CLD','Hypothyroidism':'HT','Other':'Other'};
function chAbbr(name){return CH_ABBR[name]||''}
function chCardHTML(p){
 const gs=chGroups(p.chronic);
 if(!gs.length)return '<div id="chronicbox" style="display:none"></div>';
 return `<div id="chronicbox"><div style="font-size:12.5px;font-weight:700;color:var(--mut);margin-bottom:4px">الأمراض المزمنة</div>`+
  gs.map((g,gi)=>`<div class="chg" id="chg-${gi}" data-name="${esc(g.name)}" style="padding:6px 0;border-bottom:1px dashed rgba(0,0,0,.08)">
   <div dir="ltr" onclick="chRowMenu('${esc(p.code)}',${gi})" style="text-align:left;font-size:14px;font-weight:700;color:#111;line-height:1.35;cursor:pointer;display:flex;align-items:baseline;gap:6px"><bdi>${esc(g.name)}</bdi>${chAbbr(g.name)?` <span style="font-size:14px;font-weight:700;color:#111">(${esc(chAbbr(g.name))})</span>`:''}${(g.cur[0]&&g.cur[0].since)?` <span style="font-size:12.5px;font-weight:400;color:#888;white-space:nowrap">من ${esc(chDur(g.cur[0].since))}</span>`:''}<span style="margin-left:auto;color:#0b6e5d;font-size:13px;font-weight:700">⋯</span></div>
   ${g.cur.map(c=>`${c.treatment?`<div dir="ltr" style="text-align:left;color:#222">${esc(c.treatment)}</div>`:''}${c.control?`<div dir="ltr" style="text-align:left;color:#666;font-size:12.5px">Control: ${esc(ctrlLabel(c.control))}</div>`:''}`).join('')}
   <div class="row" style="padding:4px 0"><a onclick="chTxMenu('${esc(p.code)}',${gi})" style="color:#0b6e5d;font-weight:700;font-size:12.5px;cursor:pointer">تعديل العلاج</a></div>
   ${g.old.length?`<details style="margin-top:2px"><summary style="font-size:12.5px;font-weight:700;cursor:pointer;color:#555">العلاج السابق (${g.old.length})</summary>${g.old.map(c=>`<div dir="ltr" style="text-align:left;color:#555;font-size:12.5px;margin-top:4px">${esc(c.treatment||'')}${c.stop?` <span style="color:#4b5563">— توقف ${esc(c.stop)}</span>`:''}</div>`).join('')}</details>`:''}
  </div>`).join('')+`</div>`;
}
/* العلاج المنتظم بيتعاد بناؤه من علاجات الأمراض المزمنة الحالية + أي سطر كتبه بنفسه */
/* مفتاح مقارنة لسطور العلاج: كلمة الشكل بتتشال من الطرفين عشان «… tab» و«… tab Tablet»
   يتحسبوا نفس الدوا (الشيت بيقول Tablet والاسم آخره tab) — من غير ما يتغير النص المخزّن */
const FORM_WORD_RE=/\b(tablet|tablets|tab|tabs|capsule|capsules|cap|caps|syrup|syr|suspension|susp|ampoule|amp|vial|injection|inj|suppository|supp|sachet|sachets|spray|inhaler|nebule|cream|ointment|oint|drops|drop|lotion|gel)\b/g;
function medKey(s){return nName(s).replace(FORM_WORD_RE,' ').replace(/\s+/g,' ').trim()}
function chDrugKeys(list){
 const k=new Set();
 for(const c of (list||[])){if(c.treatment)k.add(medKey(c.treatment))}
 return k;
}
function rebuildMeds(p,list){
 const known=chDrugKeys(list),cur=[],manual=[];
 for(const c of (list||[])){if(!c.stop&&c.treatment)cur.push(String(c.treatment).trim())}
 for(const part of String((p&&p.meds)||'').split(' + ')){
  const t=part.trim();if(!t)continue;
  if(known.has(medKey(t)))continue;
  manual.push(t);
 }
 const out=[],seen=new Set();
 for(const t of cur.concat(manual)){const k=medKey(t);if(!k||seen.has(k))continue;seen.add(k);out.push(t)}
 return out.join(' + ');
}
/* ===== شيل المرض من الملف: دوس على اسم المرض نفسه — القائمة فيها «شيل المرض» جنب «تعديل العلاج» ===== */
function chRowMenu(code,gi){
 const p=findPatient(code);if(!p)return;
 const g=chGroups(p.chronic)[gi];if(!g)return;
 const old=document.getElementById('chmov');if(old)old.remove();
 const ov=document.createElement('div');ov.id='chmov';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:60;display:flex;align-items:flex-end;justify-content:center';
 const cur=g.cur.map(c=>String(c.treatment||'').trim()).filter(Boolean).join(' + ');
 ov.innerHTML=`<div style="background:#fff;width:100%;max-width:520px;border-radius:16px 16px 0 0;padding:16px">
  <div dir="ltr" style="text-align:left;font-size:16px;font-weight:800;color:#111">${esc(g.name)}${chAbbr(g.name)?` (${esc(chAbbr(g.name))})`:''}</div>
  ${cur?`<div dir="ltr" style="text-align:left;font-size:12.5px;color:#555;margin-top:2px">${esc(cur)}</div>`:''}
  <div id="chmov-body">
   <div style="display:flex;gap:8px;margin-top:14px">
    <button class="btn p" style="flex:1;font-size:14px;padding:13px 6px" id="chmov-tx">تعديل العلاج</button>
    <button class="btn s" style="flex:1;font-size:14px;padding:13px 6px;color:#b00020;border-color:#e7b4b4" id="chmov-rm">شيل المرض</button>
   </div>
   <button class="btn s" style="width:100%;margin-top:8px;font-size:13px" id="chmov-x">إغلاق</button>
  </div></div>`;
 document.body.appendChild(ov);
 ov.onclick=function(e){if(e.target===ov)ov.remove()};
 document.getElementById('chmov-x').onclick=function(){ov.remove()};
 document.getElementById('chmov-tx').onclick=function(){ov.remove();try{chTxMenu(code,gi)}catch(e){}};
 document.getElementById('chmov-rm').onclick=function(){
  const b=document.getElementById('chmov-body');if(!b)return;
  b.innerHTML=`<div style="margin-top:14px;font-size:13px;color:#333;line-height:1.7">هيتشال المرض ده من ملف المريض، ومن خطاب التحويل:
   <div dir="ltr" style="text-align:left;font-weight:800;font-size:14px;color:#b00020;margin:4px 0">${esc(g.name)}${chAbbr(g.name)?` (${esc(chAbbr(g.name))})`:''}</div>
   باقي الأمراض وعلاجها ما بيتغيروش.</div>
   <div style="display:flex;gap:8px;margin-top:12px">
    <button class="btn" style="flex:1;font-size:14px;padding:13px 6px;background:#b00020;color:#fff" id="chmov-yes">شيل المرض</button>
    <button class="btn s" style="flex:1;font-size:14px;padding:13px 6px" id="chmov-no">إلغاء</button>
   </div>`;
  document.getElementById('chmov-no').onclick=function(){ov.remove()};
  document.getElementById('chmov-yes').onclick=async function(){
   const btn=document.getElementById('chmov-yes');if(btn){btn.disabled=true;btn.textContent='بيشيل…'}
   const ok=await chRemoveName(code,g.name);
   ov.remove();
   if(ok)go('patient',code,CURCLINIC);
  };
 };
}
/* دواء المرض اللي بيتشال بيتشال معاه من العلاج المنتظم — الباقي زي ما هو */
function chStripMeds(meds,gone){
 if(!gone||!gone.size)return meds;
 const out=[],seen=new Set();
 for(const part of String(meds==null?'':meds).split(' + ')){
  const t=part.trim();if(!t)continue;
  const k=nName(t);if(!k||gone.has(k)||seen.has(k))continue;seen.add(k);out.push(t);
 }
 return out.join(' + ');
}
async function chRemoveName(code,name){
 if(CHBUSY)return false;
 const p=findPatient(code);if(!p)return false;
 const k=chKey(name);if(!k)return false;
 const gone=new Set();
 for(const c of (p.chronic||[]))if(chKey(c.name)===k&&c.treatment)gone.add(nName(String(c.treatment).trim()));
 const list=(p.chronic||[]).filter(c=>chKey(c.name)!==k);
 for(const c of list)if(c.treatment)gone.delete(nName(String(c.treatment).trim()));   /* دوا مشترك مع مرض تاني بيفضل */
 const newMeds=chStripMeds(rebuildMeds(p,list),gone);
 CHBUSY=true;
 try{
  const fields={chronic:list};
  if(newMeds!==String(p.meds||''))fields.meds=newMeds;
  const np=await server('apiUpdatePatient',p.clinic,String(code).toUpperCase(),fields);
  if(np)replacePatient(np);else replacePatient(Object.assign({},p,{chronic:list,meds:newMeds}));
  toast('اتشال من الملف');
 }catch(e){
  replacePatient(Object.assign({},p,{chronic:list,meds:newMeds}));
  saveUncertain(e);
 }finally{CHBUSY=false}
 return true;
}
function chTxMenu(code,gi){
 const p=findPatient(code);if(!p)return;
 const g=chGroups(p.chronic)[gi];if(!g)return;
 const el=document.getElementById('chg-'+gi);if(!el)return;
 const cur=g.cur.map(c=>c.treatment).filter(Boolean).join(' + ');
 el.innerHTML=`<div dir="ltr" style="text-align:left;font-size:19px;font-weight:700;color:#111">${esc(g.name)}${chAbbr(g.name)?` (${esc(chAbbr(g.name))})`:''}</div>
  ${cur?`<div style="font-size:12.5px;color:#555;margin:4px 0">العلاج الحالي: ${esc(cur)}</div>`:''}
  <div class="chips" style="display:flex;flex-wrap:wrap;gap:6px">
   <button class="btn s" style="font-size:12.5px" onclick="chTxApply('${esc(p.code)}',${gi},'keep')">مستمر على نفس العلاج</button>
   <button class="btn s" style="font-size:12.5px" onclick="chTxAsk('${esc(p.code)}',${gi},'change')">يتغير لنوع تاني</button>
   <button class="btn s" style="font-size:12.5px" onclick="chTxAsk('${esc(p.code)}',${gi},'add')">يضاف نوع تاني</button>
   <button class="btn s" style="font-size:12.5px;color:#b00020" onclick="chTxApply('${esc(p.code)}',${gi},'stop')">يتوقف</button>
  </div>
  <div id="chtx-in"></div>`;
}
function chTxAsk(code,gi,kind){
 const p=findPatient(code);if(!p)return;
 const g=chGroups(p.chronic)[gi];if(!g)return;
 const box=document.getElementById('chtx-in');if(!box)return;
 box.innerHTML=`<div style="margin-top:6px"><label class="fl" style="margin-top:2px">${kind==='change'?'العلاج الجديد':'العلاج اللي هيتضاف'} (من قايمة الأدوية)</label>
  <div style="display:flex;gap:8px;align-items:flex-start">
  <div class="dd inline" style="flex:1"><input class="fi" id="chtx-name" placeholder="اكتب أول حروف الدواء واختاره…" style="font-size:13px" oninput="chTxSearch(this.value)" onfocus="chTxFocus()" onblur="chTxBlur()" autocomplete="off">
   <div class="ddlist" id="chtx-list" style="display:none"></div></div>
  </div>
  <div style="display:flex;gap:6px;margin-top:6px"><button class="btn p" style="font-size:12.5px" onclick="chTxApply('${esc(p.code)}',${gi},'${kind}')">حفظ</button>
  <button class="btn s" style="font-size:12.5px" onclick="chTxMenu('${esc(p.code)}',${gi})">إلغاء</button></div></div>`;
 const i=document.getElementById('chtx-name');if(i)i.focus();
}
let CHBUSY=false;
function chTxFocus(){ddOpenTop('chtx-list','chTxPick','chtx-name')}
function chTxBlur(){ddCloseList('chtx-list','chtx-name')}
function chTxSearch(q){
 const l=document.getElementById('chtx-list');if(!l)return;q=String(q||'').trim();
 if(!q){chTxFocus();return}
 ddInlineCSS();
 const hits=drugHits(q);
 l.innerHTML=hits.length?(drugGenCaption(q,hits.length)+hits.map(d=>`<div class="it" onmousedown="event.preventDefault()" onclick="chTxPick(${DRUGS.indexOf(d)})">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join(''))
  :`<div class="it" style="color:#7c2d12">مفيش دوا بالاسم ده في القايمة — اكتبه بنفسك في الخانة</div>`;
 l.style.display='block';l.scrollTop=0;}
function chTxPick(i){
 const d=DRUGS[i];if(!d)return;
 const inp=document.getElementById('chtx-name');if(inp)inp.value=(d.n+(d.d?' '+d.d:'')).replace(/\s+/g,' ').trim();
 const l=document.getElementById('chtx-list');if(l)l.style.display='none';}
async function chTxApply(code,gi,kind){
 if(CHBUSY)return;                                     /* دوسة تانية وإحنا بنحفظ = مفيش تكرار */
 const p=findPatient(code);if(!p)return;
 const g=chGroups(p.chronic)[gi];if(!g)return;
 const btn=document.querySelector('#chtx-in .btn.p');if(btn){btn.disabled=true;btn.textContent='بيحفظ…'}
 const today=todayStr();
 let list=(p.chronic||[]).map(c=>Object.assign({},c));
 if(kind==='keep'){chTxMenu(code,gi);return}
 let newName='';
 if(kind==='change'||kind==='add'){
  const el=document.getElementById('chtx-name');newName=el?String(el.value||'').trim():'';
  if(!newName){toast('اكتب اسم العلاج');if(el)el.focus();return}
 }
 if(kind==='change'||kind==='stop'){
  list=list.map(c=>{if(c.name===g.name&&!c.stop){c.stop=today;c.changed=today}return c});
 }
 if(kind==='change'||kind==='add'){
  const dup=list.some(c=>!c.stop&&chKey(c.name)===chKey(g.name)&&chKey(c.treatment)===chKey(newName));
  if(dup){CHBUSY=false;if(btn){btn.disabled=false;btn.textContent='حفظ'}toast('العلاج ده مضاف بالفعل');return}
  list.push({name:g.name,since:(g.cur[0]&&g.cur[0].since)||'',start:today,treatment:newName,control:(kind==='change'?((g.cur[0]||{}).control||''):''),stop:'',changed:today});
 }
 CHBUSY=true;
 try{
  const fields={chronic:list};
  const newMeds=rebuildMeds(p,list);
  if(newMeds!==String(p.meds||''))fields.meds=newMeds;
  const np=await server('apiUpdatePatient',p.clinic,String(code).toUpperCase(),fields);
  if(np)replacePatient(np);else{replacePatient(Object.assign({},p,{chronic:list,meds:newMeds}))}
  toast(kind==='change'?'اتغير العلاج — القديم في العلاج السابق':kind==='add'?'اتضاف العلاج التاني':kind==='stop'?'العلاج اتوقف':'زي ما هو');
 }catch(e){
  replacePatient(Object.assign({},p,{chronic:list}));
  saveUncertain(e);
 }
 CHBUSY=false;
 go('patient',code,CURCLINIC);
}
let CHSAVE={timer:null};
function chronicEdit(code){
 const p=findPatient(code);if(!p)return;
 try{window.__chCode=code}catch(e){}
 const box=document.getElementById('chronicbox');if(!box)return;
 box.innerHTML=`<div style="font-size:12.5px;font-weight:700;color:var(--mut);margin-bottom:4px">الأمراض المزمنة</div><div>
  <div id="chkGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"></div>
  <div id="chkQs"></div>
  <div class="empty" style="padding:6px 0">التعديل بيتحفظ لوحده — مفيش زرار حفظ</div>
  <div class="row" onclick="go('patient','${esc(p.code)}')" style="cursor:pointer;color:#0b6e5d;font-weight:700">✓ خلاص، اقفل</div></div>`;
 renderChronicChecklist(p);
 box.querySelectorAll('input,select').forEach(el=>{
  if(el.__ch)return;el.__ch=1;
  el.addEventListener('change',()=>chronicSaveSoon(code,0));
  el.addEventListener('blur',()=>chronicSaveSoon(code,0),true);
  /* مفيش حفظ أثناء الكتابة: كل وقفة كانت بتعمل سجل جديد مبتور — بقى الحفظ لما يسيب الحقل */});
 /* eGFR يظهر من أول فتحة لو الكرياتين محفوظ — من غير ما حد يلمس الحقل (ومفيش نداء لو الحقل فاضي) */
 try{const _ck=document.getElementById('chk-ckd'),_ce=document.getElementById('chq-ckd-creat');
  if(_ck&&_ck.checked&&_ce&&String(_ce.value||'').trim()!=='')ckdCalc('chq','ckd');}catch(e){}
}
function chronEq(a,b){
 if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
 const k=x=>[x&&x.name||'',x&&x.since||'',x&&x.treatment||'',x&&x.control||''].join('\u0001');
 const A=a.map(k).sort(),B=b.map(k).sort();
 return A.every((v,i)=>v===B[i]);}
function chronicSaveSoon(code,ms){clearTimeout(CHSAVE.timer);CHSAVE.timer=setTimeout(()=>chronicSave(code),ms||900)}
function chronicTimeline(old,wanted){
 const today=todayStr();
 const out=(old||[]).map(x=>Object.assign({},x));
 /* شيل العلامة من المرض = المرض بيتشال من الملف خالص (قاعدته ١٢-١٢)، مش بيتقفل بتاريخ */
 for(let i=out.length-1;i>=0;i--){
  const c=out[i];
  if(!wanted.some(w=>chKey(w.name)===chKey(c.name)))out.splice(i,1);
 }
 for(const w of wanted){
  const cur=out.filter(x=>chKey(x.name)===chKey(w.name)&&!x.stop).pop();
  const ck=(row,src)=>{if(src&&src.creat!==undefined&&String(src.creat||'').trim()!=='')row.creat=String(src.creat).trim();if(src&&src.sex)row.sex=String(src.sex);return row};
  if(!cur){out.push(ck({name:w.name,since:w.since,start:w.since||today,treatment:w.treatment,control:w.control,stop:''},w));continue}
  if(String(cur.treatment||'').trim()!==String(w.treatment||'').trim()){
   cur.stop=today;
   const row=ck({name:w.name,since:w.since||cur.since||'',start:today,treatment:w.treatment,control:w.control,stop:''},w);
   if(row.creat===undefined&&cur.creat!==undefined)row.creat=cur.creat; if(!row.sex&&cur.sex)row.sex=cur.sex;
   out.push(row);
  }else{
   if(w.control!==undefined&&w.control!==cur.control)cur.control=w.control;
   if(w.creat!==undefined&&String(w.creat||'').trim()!==''&&String(w.creat).trim()!==String(cur.creat||''))cur.creat=String(w.creat).trim();
   if(w.sex&&w.sex!==cur.sex)cur.sex=String(w.sex);
   if(w.since&&w.since!==cur.since){const oldS=cur.since;cur.since=w.since;if(!cur.start||cur.start===oldS)cur.start=w.since;}
   if(!cur.start)cur.start=cur.since||'';
  }}
 return out}
/* حماية البتر: قيمة أقصر وطالعة من نفس آخر قيمة محفوظة = نص كلام لسه، ما تتحفظش */
function chronicNoTrunc(old,wanted){
 const out=(wanted||[]).map(w=>Object.assign({},w));
 for(const w of out){
  const cur=(old||[]).filter(x=>chKey(x.name)===chKey(w.name)&&!x.stop).pop();
  if(!cur)continue;
  const a=String(cur.treatment||'').trim(),b=String(w.treatment||'').trim();
  if(a&&b&&b.length<a.length&&a.toLowerCase().indexOf(b.toLowerCase())===0)w.treatment=a;
 }
 return out
}
async function chronicSave(code){
 const p=findPatient(code);if(!p)return;
 const list=chronicTimeline(p.chronic||[],chronicNoTrunc(p.chronic||[],collectChronic(p)));
 if(JSON.stringify(list)===JSON.stringify(p.chronic||[]))return;
 try{
  const fields={chronic:list};
  const _gone=new Set();
  for(const c of (p.chronic||[]))if(!list.some(l=>chKey(l.name)===chKey(c.name))&&c.treatment)_gone.add(nName(String(c.treatment).trim()));
  for(const c of list)if(c.treatment)_gone.delete(nName(String(c.treatment).trim()));
  const newMeds=chStripMeds(rebuildMeds(p,list),_gone);
  if(newMeds!==String(p.meds||''))fields.meds=newMeds;
  const np=await server('apiUpdatePatient',p.clinic,String(code).toUpperCase(),fields);
  if(np&&chronEq(np.chronic,list)){replacePatient(np);toast('اتحفظ')}
  else{
   replacePatient(Object.assign({},np||p,{chronic:list}));
   enqEdit({eid:newEid(),key:'patient:'+p.clinic+':'+String(code).toUpperCase()+':chronic',kind:'patient',clinic:p.clinic,code:String(code).toUpperCase(),vid:null,fields:{chronic:list},base:{},ts:Date.now(),status:'pending',err:'',force:true});
   toast('السيرفر رجّع نسخة قديمة — الـCode.gs محتاج Deploy جديد. تعديلك محفوظ هنا وهيتحفظ لما يتحدث')}}
 catch(e){
  if(typeof navigator!=='undefined'&&navigator.onLine===false){
   enqEdit({eid:newEid(),key:'patient:'+p.clinic+':'+String(code).toUpperCase()+':chronic',kind:'patient',clinic:p.clinic,code:String(code).toUpperCase(),vid:null,fields:{chronic:list},base:{},ts:Date.now(),status:'pending',err:''});
   toast('هيتحفظ لما النت يرجع');return;
  }
  saveUncertain(e);
 }
}
function renderChronicChecklist(p){
 const g=document.getElementById('chkGrid'),q=document.getElementById('chkQs');
 const has=en=>{const l=(p.chronic||[]).filter(c=>c.name===en&&!c.stop);return l.length?l[l.length-1]:null};
 const free=freeChActive(p.chronic);
 g.innerHTML=CHRONIC_DEFS.map(([id,ar,en])=>`<label class="chk"><input type="checkbox" id="chk-${id}" ${(id==='other'?(free||has(en)):has(en))?'checked':''} onchange="chronicToggle('${id}')"> ${en}</label>`).join('');
 q.innerHTML=CHRONIC_DEFS.map(([id,ar,en])=>{const ex=id==='other'?(free||has(en)):has(en);return `<div class="chronic-q" id="chq-${id}" style="display:${ex?'grid':'none'}">
  <div class="qt" dir="ltr" style="text-align:left">${en}</div>
  ${id==='other'?`<input class="fi" id="chq-other-name" placeholder="اسم المرض — مثال: القولون العصبي" value="${free?esc(free.name):''}">`:''}
  ${id==='ckd'?ckdCardHTML('ckd','chq',ex||null):''}
  <input class="fi" id="chq-${id}-since" placeholder="من كام سنة؟ مثال: 5 — أو 6 شهور" value="${ex?esc(chDur(ex.since)):''}" onblur="chSinceEcho(this)" onchange="chSinceEcho(this)">
  <input class="fi" id="chq-${id}-rx" placeholder="العلاج اللي بياخده ليه" value="${ex?esc(ex.treatment||''):''}">
  <select class="fi" id="chq-${id}-ctrl">${ctrlOptionsHTML(ex?ex.control:'')}</select>
 </div>`}).join('');}
function chronicToggle(id){
 const box=document.getElementById('chk-'+id),q=document.getElementById('chq-'+id);
 if(box&&q)q.style.display=box.checked?'grid':'none';
 invRefresh('vinv');}
function collectChronic(p){
 const out=[];
 for(const [id,ar,en] of CHRONIC_DEFS){
  const box=document.getElementById('chk-'+id);
  if(!box||!box.checked)continue;
  const nm=chNameFrom('chq',id,en);
  if(!nm)continue;                       /* «أخرى» من غير اسم — مفيش صف فاضي */
  const _row={name:nm,since:chSince(document.getElementById('chq-'+id+'-since').value),
   treatment:document.getElementById('chq-'+id+'-rx').value.trim(),control:document.getElementById('chq-'+id+'-ctrl').value};
  if(id==='ckd'){const _c=document.getElementById('chq-ckd-creat'),_s=document.getElementById('chq-ckd-sex');
   if(_c)_row.creat=String(_c.value||'').trim(); if(_s)_row.sex=String(_s.value||'');}
  out.push(_row);}
 const ob=document.getElementById('chk-other');
 if(ob&&ob.checked&&!chNameFrom('chq','other','Other')&&p){
  (p.chronic||[]).filter(c=>!c.stop&&!isPresetCh(c.name)).forEach(c=>{
   if(!out.some(o=>o.name===c.name))out.push({name:c.name,since:c.since||c.start||'',treatment:c.treatment||'',control:c.control||''})});}
 return out;}
let EDRX=[];
let EVCODE='',EVACK=null,EVNO=null;
function edRxHTML(){
 const el=document.getElementById('edrxlist');if(!el)return;
 el.innerHTML=EDRX.map(function(m,i){return drugRowHTML({m:m,i:i,title:m.n,sub:'',fn:{del:'edDel2',freq:'edFreqSet2',kind:'edKind2',when:'edWhenSet',arr:'EDRX'},after:'edSyncLines()'})}).join('')||'<div class="empty" style="padding:10px">مفيش أدوية — اختار من الخانة فوق</div>';
 try{evSafetyRefresh()}catch(e){}
}
function evRxSig(){return EDRX.map(x=>String(x.t||'')).sort().join('|')}
function evCtxNow(p){
 const a=document.getElementById('evpreg'),b=document.getElementById('evbf');
 const w=+(document.getElementById('evpregw')||{}).value||0;
 let vit='';try{vit=readVitFields()}catch(e){}
 return{preg:!!(a&&a.checked),tri:triOfWeek(w),week:w,bf:!!(b&&b.checked),allergy:allergyOf(p&&p.hx),age:(p&&p.age)||'',wt:weightFor(p&&p.age,vit)}}
function evSafetyRefresh(){
 const el=document.getElementById('evsafe');if(!el)return;
 const p=findPatient(EVCODE);if(!p){el.innerHTML='';return}
 try{
  const items=EDRX.map(x=>drugItem(x.t));const ctx=evCtxNow(p);
  const r=safetyCheck(items.concat(regularItems(p)),ctx);
  const lab=new Set(items.map(i=>i.label));
  r.alerts=r.alerts.filter(a=>a.who.some(w=>lab.has(w)));r.unchecked=r.unchecked.filter(x=>lab.has(x));
  el.innerHTML=(items.length||ctx.preg||ctx.bf)?safeHTML(r,ctx):'';
 }catch(e){el.innerHTML=''}
}
/* بوابة التأكيد: مرة واحدة في أول حفظ بعد ما يضيف/يشيل دوا — تحذير مش منع */
function evGate(){
 return function(f){
  try{
   evSafetyRefresh();
   const p=findPatient(EVCODE);if(!p)return true;
   const items=EDRX.map(x=>drugItem(x.t));if(!items.length)return true;
   const ctx=evCtxNow(p);const r=safetyCheck(items.concat(regularItems(p)),ctx);
   const lab=new Set(items.map(i=>i.label));
   const sev=r.alerts.filter(a=>a.sev==='h'&&a.who.some(w=>lab.has(w)));
   if(!sev.length)return true;
   const sig=evRxSig();
   if(EVACK===sig)return true;
   if(EVNO===sig)return false;                       /* رفض خلاص على نفس التركيبة — مش بنسأل تاني */
   const ok=confirm('⚠ تحذير شديد في الروشتة:\n\n'+vSevText(sev)+'\n\nأحفظ التعديل زي ما هو؟');
   if(ok){EVACK=sig;EVNO=null;vHoldHide();return true}
   EVNO=sig;evHoldShow(sev,sig);return false;
  }catch(e){return true}
 }}
/* شريط «مش متحفظ» بتاع كارت التعديل — فيه زرار حفظ صريح، مش منع نهائي */
function evHoldShow(sev,sig){
 vHoldHide();
 const b=document.createElement('div');b.id='vhold';
 b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#7f1d1d;color:#fff;padding:10px 12px;font-size:12.5px;direction:rtl;box-shadow:0 -2px 10px rgba(0,0,0,.25)';
 b.innerHTML='<div style="font-weight:800;margin-bottom:4px">⚠ التعديل مش متحفظ — فيه تحذير شديد</div>'
  +'<div style="white-space:pre-wrap;font-size:11.5px;line-height:1.5">'+esc(vSevText(sev))+'</div>'
  +'<button class="btn p" style="width:100%;margin-top:8px;background:#fff;color:#7f1d1d" onclick="evHoldSave()">احفظ على أي حال</button>'
  +'<button class="btn s" style="width:100%;margin-top:6px" onclick="vHoldHide()">مش هحفظ دلوقتي</button>';
 document.body.appendChild(b);
}
function evHoldSave(){EVACK=EVNO;EVNO=null;vHoldHide();try{asChanged()}catch(e){}}
function edKind(i,k){const m=EDRX[i];if(!m)return;
 if(k==='reg'){m.reg=!m.reg;if(m.reg)m.tmp=false}else{m.tmp=!m.tmp;if(m.tmp)m.reg=false}
 edRxHTML();asChanged()}
function edFreqSet(i,f){if(!EDRX[i])return;EDRX[i].freq=EDRX[i].freq===f?'':f;edRxHTML();asChanged();}
function edRxDel(i){EDRX.splice(i,1);edRxHTML();asChanged();}
/* ================= EDIT VISIT ================= */
/* ===== اختيار الدواء في شاشة تعديل الزيارة — نفس قايمة الأدوية بتاعة الزيارة الأولى ===== */
let EVRXHITS=[];
function evRxHide(){const l=document.getElementById('evrxq-list');if(l){l.style.display='none';l.innerHTML=''}}
function evRxBlur(){setTimeout(function(){try{evRxHide()}catch(e){}},180)}
function evRxSearch(q){
 const l=document.getElementById('evrxq-list');if(!l)return;
 q=String(q||'').trim();
 if(!q){EVRXHITS=[];evRxHide();return}
 if(!DRUGS.length||!DRUGS_LOADED){                        /* القايمة لسه بتحمّل: بنقول كده ونعيد البحث لوحدنا */
  l.innerHTML='<div class="it">⏳ قايمة الأدوية لسه بتحمّل — ثانية واحدة</div>';l.style.display='block';
  const _n=(evRxSearch._n||0)+1;evRxSearch._n=_n;
  if(_n<=8&&!evRxSearch._t){evRxSearch._t=setTimeout(function(){evRxSearch._t=null;const i=document.getElementById('evrxq');if(i&&String(i.value||'').trim())evRxSearch(i.value)},500)}
  return;
 }
 evRxSearch._n=0;
 EVRXHITS=(typeof drugHits==='function'?drugHits(q):[]).slice(0,12);
 if(!EVRXHITS.length){l.innerHTML='<div class="it">مفيش دوا بالاسم ده — اكتبه بالإيد في الخانة تحت</div>';l.style.display='block';return}
 l.innerHTML=EVRXHITS.map(function(d,i){return '<div class="it" onclick="evRxAddIdx('+i+')">'+esc(d.n||'')+'</div>'}).join('');
 l.style.display='block';
}
function evRxAddIdx(i){const d=EVRXHITS[i];if(d)evRxAdd(d.n)}
function evRxAdd(name){
 if(!name)return;
 if(!edAddDrug(name))toast('الدوا ده موجود في الروشتة');
 const q=document.getElementById('evrxq');if(q)q.value='';
 evRxHide();EVRXHITS=[];
 try{toast('اتضاف للروشتة')}catch(e){}
}
/* سطر زيارة قديم → صف دوا */
function evLineToItem(line){
 const raw=String(line||'').trim();if(!raw)return null;
 let nm=raw,rest='';
 const k=raw.indexOf(' — ');
 if(k>=0){nm=raw.slice(0,k).trim();rest=raw.slice(k+3).trim()}
 let reg=false,tmp=false,dur='';
 if(/ — (منتظم|مستمر)$/.test(raw)){reg=true;nm=nm.replace(/ — (منتظم|مستمر)$/,'').trim();rest=rest.replace(/\s*[—\u2014-]\s*(منتظم|مستمر)\s*$/,'').trim()}
 const _mt=rest.match(/\s*[—\u2014-]\s*مؤقت\s*(.*)$/);
 if(_mt){tmp=true;dur=(_mt[1]||'').trim();rest=rest.slice(0,_mt.index).trim()}
 const mt=rest.match(/^مؤقت\s*(.*)$/);
 const parts=rest.split('،').map(function(x){return x.trim()}).filter(Boolean);
 let freq=parts[0]||'',when='',note='';
 if(/^(منتظم|مستمر|مؤقت)/.test(freq)){freq=''}
 const wparts=parts.slice(freq?1:0);
 if(mt){tmp=true;dur=mt[1]||''}
 wparts.forEach(function(w){
  if(w==='منتظم'||w==='مستمر'){reg=true;return}
  if(/^مؤقت/.test(w)){tmp=true;dur=w.replace(/^مؤقت\s*/,'');return}
  if(RXWHEN.indexOf(w)>=0){when=w;return}
  note=note?note+'، '+w:w;
 });
 if(RXWHEN.indexOf(note)>=0){when=note;note=''}
 else if(note)when='أخرى';
 const d=(typeof drugByExactName==='function'?drugByExactName(nm):null);
 return {n:nm,t:nm,freq:freq,when:when||null,note:note,reg:reg,tmp:tmp,dur:dur,
  fixm:!!(d&&d.m),unc:!d};
}
/* الصفوف هي المصدر — والخانة المخفية بتتكتب منها عشان الحفظ التلقائي يفضل زي ما هو */
function edSyncLines(){
 const ta=document.getElementById('evrx');if(!ta)return;
 const lines=EDRX.map(drugLineOf).filter(Boolean);
 const v=lines.join('\n');
 if(ta.value!==v){ta.value=v;try{ta.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}}
}
function edRender(){edRxHTML();edSyncLines();try{asChanged()}catch(e){}}
function edFreqSet2(i,f){const m=EDRX[i];if(!m)return;m.freq=(String(m.freq||'')===f)?'':f;edRender();}
function edKind2(i,k){const m=EDRX[i];if(!m)return;
 if(k==='reg'){m.reg=!m.reg;if(m.reg)m.tmp=false}else{m.tmp=!m.tmp;if(m.tmp)m.reg=false}
 edRender();}
function edWhenSet(i,w){const m=EDRX[i];if(!m)return;
 const was=String(m.when||'');
 m.when=(was===w)?'':w;
 if(m.when!=='أخرى'&&was==='أخرى'&&RXWHEN.indexOf(String(m.note||'').trim())<0)m.note='';
 edRender();}
function edDel2(i){EDRX.splice(i,1);edRender();}
function edAddDrug(name){
 const nm=String(name||'').trim();if(!nm)return false;
 if(EDRX.some(function(x){return nName(x.n)===nName(nm)}))return false;
 const d=(typeof drugByExactName==='function'?drugByExactName(nm):null);
 const al=d?dAllowed(d):[];
 EDRX.push({n:nm,t:nm,freq:(d&&FREQS.indexOf(d.f)>=0?d.f:(al.length===1&&FREQS.indexOf(al[0])>=0?al[0]:'')),
  when:d&&d.m?d.m:null,note:(d&&d.m)||'',reg:false,tmp:false,dur:'',fixm:!!(d&&d.m),unc:!d});
 edRender();return true;
}
function renderEditVisit(arg){
 const [code,ks]=String(arg).split('|');const k=+ks;const p=patOf(code),v=p.visits[k];
 const pm=String(v.notes||'').match(/^\s*Plan:\s*(.+)$/mi);
 const echoLine=(String(v.notes||'').match(/^\s*Echo:.*$/mi)||[''])[0];   /* سطر الإيكو بيفضل زي ما هو */
 const rest=echoStrip(String(v.notes||'')).split('\n').filter(l=>!/^\s*(Plan|Meds|Preg):/i.test(l)).join('\n');
 const vm0=medsOf(v)||String(p.meds||'');
 const rx=(Array.isArray(v.rx)?v.rx:[v.rx||'']).join('\n');
 setTop(`<button class="back" onclick="go('patient','${p.code}')">→</button><div class="ptitle"><div class="nm">تعديل زيارة</div><div class="meta">${esc(p.name)} — كود ${esc(p.code)}${ageSuffix(p)}</div></div>`);
 const T=(id,lb,val,ltr)=>`<label class="fl">${lb}</label><textarea class="fi" id="${id}" ${ltr?'dir="ltr"':''}>${esc(val||'')}</textarea>`;
 app.innerHTML=`<div class="empty" style="padding:2px 0 8px;color:#0b6e5d">التعديلات بتتحفظ لوحدها أثناء الكتابة. تقدر ترجّع الزيارة الأصلية من الزرار اللي تحت لحد ما تخرج من الصفحة دي.</div>
 <label class="fl">تاريخ الزيارة</label><input class="fi" type="text" inputmode="numeric" dir="ltr" id="evd" value="${esc(fmtD(v.d))}" placeholder="DD-MM-YYYY" maxlength="10" style="text-align:right">
 ${T('evcc','الشكوى',v.cc)}${vitFieldsHTML(v)}${evPregUI(v)}${T('evexam','الفحص',v.exam)}${T('evimg','الأشعة / السونار',v.img)}${T('evlabs','التحاليل',v.labs,1)}<label class="fl">فحوصات مطلوبة</label><div class="dd"><input class="fi" id="evinv" dir="ltr" placeholder="اكتب اسم التحليل — CBC, ANA, vitamin D, سونار…" value="${esc(v.inv||'')}" oninput="invType('evinv')" onfocus="invType('evinv',1)" onblur="invHideLater('evinv')" autocomplete="off"><div class="ddlist" id="evinv-invlist" style="display:none"></div></div><div id="evinv-pick"></div>${T('evdx','التشخيص',v.dx,1)}
 <label class="fl">الروشتة (كل دواء في سطر)</label>
 <div style="display:flex;gap:8px;align-items:stretch">
  <div class="dd" style="flex:1;min-width:0"><input class="fi" id="evrxq" placeholder="اكتب أول حروف الدواء واختاره — بيتضاف في الروشتة تحت" oninput="evRxSearch(this.value)" onblur="ddCloseList('evrxq-list','evrxq')" autocomplete="off">
  <div class="ddlist" id="evrxq-list" style="display:none"></div></div>
  <button type="button" class="btn s" id="evtplbtn" title="روشتات جاهزة" aria-label="روشتات جاهزة" style="flex:0 0 auto;width:46px;min-width:46px;padding:0;font-size:18px;line-height:1" onclick="npvTplOpen('ev')">📋</button>
 </div>
 <div id="edrxlist"></div>
 <textarea class="fi" id="evrx" dir="ltr" style="display:none">${esc(rx||'')}</textarea>
 <button type="button" class="btn p" id="evrxbtn" style="width:100%;margin-top:8px;padding:14px;font-size:15px;font-weight:800" onclick="evOpenRx()">🖨 طباعة الروشتة</button>
 <div style="font-size:11.5px;color:#5b6b7c;text-align:center;margin-top:4px">يفتح الروشتة بأدوية الزيارة دي ويطبعها على الباد</div>${T('evmeds','العلاج المستمر (بيتحدّث في ملف المريض)',vm0,1)}${T('evplan','Plan — الخطة',pm?pm[1].trim():'')}${T('evn','ملاحظات',rest)}<div id="attbox-${v.id}"></div>
 <div style="height:6px"></div>
 <button class="btn s" id="asundo" style="display:none;width:100%;margin-bottom:8px" onclick="asUndo()">رجّع الزيارة الأصلية</button>
 <button class="btn p" style="width:100%" onclick="go('patient','${p.code}')">تم</button>`;
 const vid=v.id;setTimeout(function(){try{attMount('attbox-'+vid,p,v,'edit')}catch(e){}},0);
 try{EDRX=(Array.isArray(v.rx)?v.rx:[v.rx||'']).map(evLineToItem).filter(function(x){return x&&x.n});EVCODE=p.code;edRxHTML()}catch(e){}
 const snap={d:v.d,cc:v.cc,vit:v.vit,exam:v.exam,img:v.img,labs:v.labs,inv:v.inv,dx:v.dx,rx:Array.isArray(v.rx)?v.rx.slice():[v.rx||''],notes:v.notes||''};
 asSet({key:'visit:'+p.clinic+':'+p.code.toUpperCase()+':'+vid,kind:'visit',clinic:p.clinic,code:p.code.toUpperCase(),vid:vid,
  snap:snap,base:snap,
  valid:()=>!!parseD(document.getElementById('evd').value),
  badmsg:'⏳ اكتب التاريخ صح الأول (DD-MM-YYYY)',
  read:()=>{const g=id=>document.getElementById(id).value.trim();const pl=g('evplan').replace(/\s*\n+\s*/g,' / ');
   const r=g('evrx').split('\n').map(x=>x.trim()).filter(Boolean);
   const md=mergeMeds(g('evmeds'),EDRX.filter(x=>x.reg).map(x=>x.t));
   const _pg=evPregRead(v);
   return {d:parseD(g('evd')),cc:g('evcc')||'—',vit:readVitFields(),exam:g('evexam'),img:g('evimg'),labs:g('evlabs'),inv:invValue('evinv'),dx:g('evdx')||'—',rx:r.length?r:[],notes:(_pg?_pg+'\n':'')+medsNotes([pl?'Plan: '+pl:'',g('evn')].filter(Boolean).join('\n'),md)+(echoLine?'\n'+echoLine:'')}},
  write:f=>{const S=(id,val)=>{document.getElementById(id).value=val==null?'':val};
   S('evd',fmtD(f.d));S('evcc',f.cc);writeVitFields(f.vit);S('evexam',f.exam);S('evimg',f.img);S('evlabs',f.labs);invSetValue('evinv',f.inv);S('evdx',f.dx);
   S('evrx',(Array.isArray(f.rx)?f.rx:[f.rx||'']).join('\n'));
   const m2=String(f.notes||'').match(/^\s*Plan:\s*(.+)$/mi);S('evplan',m2?m2[1].trim():'');
   S('evmeds',medsOf(f)||String(p.meds||''));
   S('evn',echoStrip(String(f.notes||'')).split('\n').filter(l=>!/^\s*(Plan|Meds|Preg):/i.test(l)).join('\n'));evPregWrite(f)},
  applyLocal:pf=>{const q=findPatient(code),w=q&&q.visits.find(x=>x.id===vid);if(w)Object.assign(w,pf)},
  commit:async pf=>{let r;const _q=findPatient(code),_w=_q&&_q.visits.find(x=>x.id===vid);
   if(_w){const _s=vSnap(_w);VBASE.set(vkey(_q,_w),_s)}   /* القاعدة = آخر نسخة شفناها من السيرفر، مش لقطة وقت الفتح */
   if(isGAS)r=await server('apiUpdateVisit',p.clinic,code,vid,pf,_w?vBase(_q,_w):null);else{if(_w)Object.assign(_w,pf)}
   const me=document.getElementById('evmeds');const newest=(p.visits[p.visits.length-1]||{}).id===vid;
   return await medsSync(p.clinic,code,newest?(medsOf(pf)||(me?me.value.trim():'')):null,r)}});
 try{invInit('evinv',p.clinic)}catch(e){}          /* شرائح الفحوصات — نفس اللي في الزيارة الأولى */
 ['evd','evcc','ev-rbs','ev-bp','ev-hr','ev-so2','ev-temp','ev-rr','ev-vother','evexam','evimg','evlabs','evinv','evdx','evrx','evmeds','evplan','evn'].forEach(id=>document.getElementById(id).addEventListener('input',asChanged));}
/* ================= الإيكو — Echocardiography =================
   كل إيكو بيتسجل جوه الزيارة بتاعته في سطر واحد في الملاحظات:  Echo: {...}
   ليه؟ الزيارة هي الصف اللي بيتحفظ ويترفع ويتزامن أصلاً — فالإيكو بياخد نفس المسار
   من غير أي عمود جديد في الشيت ومن غير أي تحديث للسيرفر (نفس طريقة Preg: اللي قبله).
   اللي بيتكتب بس هو اللي بيظهر في الملف وفي التقرير — الخانات الفاضية بتتشال.
   المدى الطبيعي اللي في الخانات الباهتة من ASE/EACVI 2015 (+2016 للدياسيتوليك، و2025 للقلب الأيمن). */
const ECHO_RE=/^[ \t]*Echo:[ \t]*(\{.*\})[ \t]*$/im;   /* سطر واحد بس — عشان الملاحظات ممكن يكون فيها سطور تانية */
const ECHO_VALVES=['Aortic','Mitral','Tricuspid','Pulmonary'];
const ECHO_TYPES=['stenosis','regurgitation','mixed'];
const ECHO_SEVS=['mild','moderate','severe'];
const ECHO_EFFS=['none','mild','moderate','large'];
const ECHO_GRAD={Aortic:'mean > 40 = severe',Mitral:'mean > 10 = severe'};
const ECHO_X=[
 {k:'lvedd',lb:'LVEDD',u:'mm',ph:'42–58'},
 {k:'lvesd',lb:'LVESD',u:'mm',ph:'25–40'},
 {k:'ivsd',lb:'IVSd',u:'mm',ph:'6–10'},
 {k:'lvpwd',lb:'LVPWd',u:'mm',ph:'6–10'},
 {k:'la',lb:'LA',u:'mm',ph:'30–40'},
 {k:'root',lb:'Aortic root',u:'mm',ph:'28–40'},
 {k:'rv',lb:'RV',u:'mm',ph:'25–41'},
 {k:'fs',lb:'FS',u:'%',ph:'25–43'},
 {k:'e',lb:'E',u:'m/s',ph:'حسب العمر',rt:1},
 {k:'a',lb:'A',u:'m/s',ph:'حسب العمر',rt:1},
 {k:'ea',lb:'E/A',u:'',ph:'0.8–2.0'},
 {k:'ep',lb:'e′',u:'cm/s',ph:'7 أو أكتر',rt:1},
 {k:'eep',lb:'E/e′',u:'',ph:'أقل من 8',rt:1},
 {k:'tr',lb:'TR velocity',u:'m/s',ph:'≤ 2.8'}
];
function echoOf(v){
 const m=String((v&&v.notes)||'').match(ECHO_RE);if(!m)return null;
 let o;try{o=JSON.parse(m[1])}catch(e){return null}
 if(!o||typeof o!=='object')return null;
 o.valves=Array.isArray(o.valves)?o.valves.filter(function(x){return x&&x.v}):[];
 o.x=(o.x&&typeof o.x==='object'&&!Array.isArray(o.x))?o.x:{};
 return o;
}
function echoStrip(n){return String(n||'').split('\n').filter(function(l){return !ECHO_RE.test(l)}).join('\n')}
function echoClean(n){return notesNoPreg(echoStrip(n))}     /* اللي بيتعرض في الملف وبيتطبع */
function echoPut(notes,obj){
 const lines=String(notes||'').split('\n').filter(function(l){return l.trim()&&!ECHO_RE.test(l)});
 if(obj)lines.push('Echo: '+JSON.stringify(obj));
 return lines.join('\n');
}
function echoISO(e,v){
 const d=String((e&&e.d)||'').trim();
 if(/^\d{4}-\d{2}-\d{2}$/.test(d))return d;
 const pd=parseD(d);if(pd)return pd;
 return String((v&&v.d)||'');
}
function echoList(p){
 const out=[];
 ((p&&p.visits)||[]).forEach(function(v,i){const e=echoOf(v);if(e)out.push({v:v,k:i,e:e,d:echoISO(e,v)})});
 out.sort(function(a,b){const x=String(a.d||''),y=String(b.d||'');if(x!==y)return x<y?1:-1;return b.k-a.k});
 return out;
}
function echoValveLine(v){
 const t=String((v&&v.t)||''),s=String((v&&v.s)||'');
 return String((v&&v.v)||'')+(t?' — '+t:'')+(s?' · '+s:'');
}
function echoVals(e){                                   /* اللي اتكتب بس */
 const out=[],x=(e&&e.x)||{};
 const push=function(k,lb,val){const s=String(val==null?'':val).trim();if(s&&s!=='—')out.push({k:k,lb:lb,val:s})};
 push('ef','EF',(e&&e.ef)?e.ef+'%':'');
 push('pasp','PASP',(e&&e.pasp)?e.pasp+' mmHg':'');
 push('rwma','RWMA',e&&e.rwma);
 ECHO_X.forEach(function(f){push(f.k,f.lb,(x[f.k]?x[f.k]+(f.u?' '+f.u:''):''))});
 push('grad','Gradient',(e&&e.grad)?e.grad+' mmHg':'');
 push('eff','Pericardial effusion',(e&&e.eff)?e.eff:'');
 return out;
}
function echoNorm(e,di){
 const o={d:di};
 ['ef','pasp','rwma','grad','eff','n'].forEach(function(k){const s=String(e[k]==null?'':e[k]).trim();if(s)o[k]=s});
 const x={};ECHO_X.forEach(function(f){const s=String((e.x||{})[f.k]==null?'':e.x[f.k]).trim();if(s)x[f.k]=s});
 if(Object.keys(x).length)o.x=x;
 const vs=(e.valves||[]).filter(function(v){return v&&v.v}).map(function(v){return {v:v.v,t:String(v.t||'').toLowerCase(),s:String(v.s||'').toLowerCase()}});
 if(vs.length)o.valves=vs;
 if(e.arch){o.arch=1;if(e.archAt)o.archAt=e.archAt}
 return o;
}
/* ---------- الشاشة ---------- */
let ECHOST=null;
function echoNew(code,fromK){
 go('echo',String(code)+'|new'+(fromK!=null&&fromK!==''?'|'+fromK:''));
}
function echoGradPh(e){
 const v=((e&&e.valves)||[])[0];
 if(!v||!ECHO_GRAD[v.v])return 'سجّل الرقم';
 return ECHO_GRAD[v.v];
}
function renderEchoForm(arg){
 const parts=String(arg).split('|');
 const code=parts[0],ks=parts[1],ref=parts[2];
 const p=patOf(code);
 const isNew=(ks==='new'||ks===''||ks==null);
 const k=isNew?-1:+ks;
 const v=isNew?null:(p.visits||[])[k];
 if(!isNew&&!v)return renderPatient(p.code);
 const e=(!isNew&&echoOf(v))||{d:todayStr(),valves:[],x:{}};
 const lastAll=echoList(p).filter(function(x){return !x.e.arch&&x.k!==k});
 ECHOST={code:p.code,k:k,isNew:isNew,e:e,open:false,dirty:false,last:(lastAll.length?lastAll[0]:null)};
 ECHOST.open=!!(Object.keys(e.x||{}).length||e.grad||e.eff);
 setTop(`<button class="back" onclick="echoBack()">→</button><div class="ptitle"><div class="nm">${isNew?'إيكو جديد':'تعديل الإيكو'}</div><div class="meta">${esc(p.name)} — كود ${esc(p.code)}${ageSuffix(p)}</div></div>`);
 asDock();
 app.innerHTML=`<div id="echobody">${echoBodyHTML()}</div>
 <div style="height:10px"></div>
 <button class="btn p" id="echosave" style="width:100%;padding:15px;font-size:15.5px;font-weight:800" onclick="echoSave()">${isNew?'حفظ الإيكو':'حفظ التعديل'}</button>
 ${(!isNew&&v)?`<div style="text-align:center;margin:12px 0 4px"><a onclick="echoArchive('${esc(p.code)}',${k},1)" style="color:#b00020;font-size:12.5px;font-weight:700;cursor:pointer">🗄 أرشفة الإيكو</a></div>`:''}
 <div style="height:120px"></div>`;
}
function echoRepaint(){const b=document.getElementById('echobody');if(b)b.innerHTML=echoBodyHTML()}
function echoBodyHTML(){
 const e=ECHOST.e,isNew=ECHOST.isNew;
 const dt=fmtD(echoISO(e,null)||todayStr());
 const vchips=ECHO_VALVES.map(function(n){
  const on=(e.valves||[]).some(function(x){return x.v===n});
  return `<button type="button" class="chipbtn${on?' on':''}" onclick="echoValveAdd('${n}')">${n}</button>`;
 }).join('');
 const vcards=(e.valves||[]).map(function(vv,i){
  return `<div class="echovcard">
   <div class="echovhd"><span dir="ltr">${esc(vv.v)}</span><button type="button" class="echox" onclick="echoValveAdd('${esc(vv.v)}')" aria-label="شيل الصمام">✕</button></div>
   <div class="echosub">نوع الإصابة</div>
   <div class="chiprow">${ECHO_TYPES.map(function(t){return `<button type="button" class="chipbtn${vv.t===t?' on':''}" onclick="echoValveSet(${i},'t','${t}')">${t}</button>`}).join('')}</div>
   <div class="echosub">Severity</div>
   <div class="chiprow">${ECHO_SEVS.map(function(s){return `<button type="button" class="chipbtn${vv.s===s?' on':''}" onclick="echoValveSet(${i},'s','${s}')">${s}</button>`}).join('')}</div>
  </div>`;
 }).join('');
 const xf=ECHO_X.map(function(f){
  return `<div><label class="fl" dir="ltr" style="text-align:right">${f.lb}${f.u?` <span class="echou">${f.u}</span>`:''}</label><input class="fi eph" id="ed-${f.k}" placeholder="${f.ph}" dir="ltr" style="text-align:${f.rt?'right':'left'}" value="${esc(((e.x||{})[f.k])||'')}"></div>`;
 });
 let xgrid='';for(let i=0;i<xf.length;i+=2)xgrid+=`<div class="echogrid">${xf[i]}${xf[i+1]||''}</div>`;
 const effchips=ECHO_EFFS.map(function(s){
  return `<button type="button" class="chipbtn${(e.eff===s)?' on':''}" onclick="echoEffSet('${s}')">${s}</button>`;
 }).join('');
 const last=ECHOST.last;
 const refLine=(isNew&&last)?`<div class="echohint" style="margin-bottom:6px">آخر إيكو: <b>${fD(last.d||'')}</b>${(()=>{const ef=(echoVals(last.e).filter(x=>x.k==='ef')[0]||{}).val;return ef?' — <b>'+esc(ef)+'</b>':''})()} (للمقارنة بس — مش بيتنسخ)</div>`:'';
 return `<div class="echocard">
  <div class="echohd">الإيكو — Echocardiography <span class="badge">${isNew?'جديد':'تعديل'}</span></div>
  ${refLine}
  <label class="fl">تاريخ الإيكو</label>
  <input class="fi" type="text" inputmode="numeric" id="ed-date" dir="ltr" value="${esc(dt)}" placeholder="DD-MM-YYYY" maxlength="10" style="text-align:right" oninput="echoDirty()">
  <div class="echogrid" style="margin-top:8px">
   <div><label class="fl" dir="ltr" style="text-align:right">EF <span class="echou">%</span></label><input class="fi eph" id="ed-ef" placeholder="55–70" dir="ltr" style="text-align:left" value="${esc(e.ef||'')}" oninput="echoDirty()"></div>
   <div><label class="fl" dir="ltr" style="text-align:right">PASP <span class="echou">mmHg</span></label><input class="fi eph" id="ed-pasp" placeholder="&lt; 35" dir="ltr" style="text-align:left" value="${esc(e.pasp||'')}" oninput="echoDirty()"></div>
  </div>
  <label class="fl" dir="ltr" style="text-align:right">Regional wall motion abnormality</label>
  <input class="fi eph" id="ed-rwma" placeholder="Hypokinesia — inferior wall" dir="ltr" style="text-align:right" value="${esc(e.rwma||'')}" oninput="echoDirty()">
  <label class="fl">الصمام المصاب</label>
  <div class="chiprow">${vchips}</div>
  ${vcards}
  <label class="fl">ملاحظات</label>
  <textarea class="fi" id="ed-n" rows="2" style="min-height:46px" placeholder="ملاحظات حرة" oninput="echoDirty()">${esc(e.n||'')}</textarea>
  <div class="echoadd" onclick="echoMoreToggle()">${ECHOST.open?'▴ اقفل باقي القيم':'＋ باقي القيم'}</div>
  ${ECHOST.open?`<div class="echoextra">
   <div class="t">باقي القيم</div>
   <div class="echohint" style="margin-bottom:6px">الرقم الباهت = المدى الطبيعي (ASE/EACVI). اللي تكتبه بس هو اللي يفضل ظاهر بعد الحفظ.</div>
   ${xgrid}
   <label class="fl" dir="ltr" style="text-align:right">Gradient <span class="echou">mmHg</span></label>
   <input class="fi eph" id="ed-grad" placeholder="${esc(echoGradPh(e))}" dir="ltr" style="text-align:left" value="${esc(e.grad||'')}" oninput="echoDirty()">
   <div class="echohint">الرقم الباهت بيتغير حسب الصمام المختار.</div>
   <label class="fl" dir="ltr" style="text-align:right">Pericardial effusion</label>
   <div class="chiprow">${effchips}</div>
  </div>`:''}
  <div class="echohint">الأرقام الباهتة جوه الخانات هي المدى الطبيعي — بتفضل ظاهرة كتذكير وبتختفي أول ما تكتب.</div>
 </div>`;
}
function echoDirty(){if(ECHOST)ECHOST.dirty=true}
function echoGrab(){
 if(!ECHOST)return null;
 const g=function(id){const el=document.getElementById(id);return el?String(el.value||'').trim():''};
 const e=ECHOST.e;
 const di=parseD(g('ed-date'));
 if(di)e.d=di;
 e.ef=g('ed-ef');e.pasp=g('ed-pasp');e.rwma=g('ed-rwma');e.grad=g('ed-grad');e.n=g('ed-n');
 e.x=e.x||{};ECHO_X.forEach(function(f){e.x[f.k]=g('ed-'+f.k)});
 return e;
}
function echoValveAdd(name){
 if(!ECHOST)return;echoGrab();
 const e=ECHOST.e;e.valves=e.valves||[];
 const i=e.valves.findIndex(function(x){return x.v===name});
 if(i>=0)e.valves.splice(i,1);else e.valves.push({v:name,t:'',s:''});
 ECHOST.dirty=true;echoRepaint();
}
function echoValveSet(i,f,val){
 if(!ECHOST)return;echoGrab();
 const vv=(ECHOST.e.valves||[])[i];if(!vv)return;
 vv[f]=(vv[f]===val?'':val);
 ECHOST.dirty=true;echoRepaint();
}
function echoEffSet(val){
 if(!ECHOST)return;echoGrab();
 const e=ECHOST.e;e.eff=(e.eff===val?'':val);
 ECHOST.dirty=true;echoRepaint();
}
function echoMoreToggle(){
 if(!ECHOST)return;echoGrab();
 ECHOST.open=!ECHOST.open;echoRepaint();
}
function echoBack(){
 if(ECHOST&&ECHOST.dirty&&!confirm('الإيكو ده مش متحفظ — تخرج من غير حفظ؟'))return;
 const c=ECHOST?ECHOST.code:(view.code||'');
 go('patient',c);
}
/* ---------- الحفظ ---------- */
async function echoCreate(p,obj){
 const iso=echoISO(obj,null)||todayStr();
 const v={d:iso,cc:'—',vit:'',exam:'',img:'',labs:'',inv:'',dx:'—',rx:[],notes:echoPut('',obj)};
 const cvid=newCvid();
 QUEUE.push({cvid:cvid,clinic:p.clinic,code:String(p.code).toUpperCase(),v:v,chronic:[],flags:null,ts:Date.now(),status:'pending'});
 try{await queueSave()}catch(e){}
 applyPendingAll();renderSync();
 try{syncQueue()}catch(e){}
 return 'ok';
}
async function echoWrite(p,v,obj){
 const code=String(p.code).toUpperCase();
 const notes=echoPut(v?v.notes:'',obj);
 const fields={notes:notes};
 if(v&&v.pending&&v.cvid){
  const q=QUEUE.find(function(x){return x.cvid===v.cvid});
  if(q){q.v.notes=notes;try{await queueSave()}catch(e){}applyPendingAll();return 'ok'}
 }
 if(!v||!v.id){if(v)v.notes=notes;return 'ok'}
 try{
  if(!navigator.onLine)throw Object.assign(new Error('offline'),{code:'OFFLINE'});
  let np=await server('apiUpdateVisit',p.clinic,code,v.id,fields,vBase(p,v));
  if(np&&np.conflict&&np.fields&&np.fields.notes!=null){
   /* الملاحظات اتعدلت من جهاز تاني: بنحتفظ بنص السيرفر وبنحط الإيكو بتاعنا فوقه */
   const merged=echoPut(String(np.fields.notes),obj);
   np=await server('apiUpdateVisit',p.clinic,code,v.id,{notes:merged},null);
   if(np&&np.visits){replacePatient(np);return 'ok'}
   throw Object.assign(new Error('conflict'),{code:'CONFLICT'});
  }
  if(np&&np.visits){replacePatient(np);return 'ok'}
  if(np&&np.conflict)throw Object.assign(new Error('conflict'),{code:'CONFLICT'});
  v.notes=notes;return 'ok';
 }catch(err){
  v.notes=notes;
  enqEdit({eid:newEid(),key:'visit:'+p.clinic+':'+code+':'+v.id,kind:'visit',clinic:p.clinic,code:code,vid:v.id,fields:fields,base:{},ts:Date.now(),status:(err.code==='CONFLICT'?'conflict':'pending'),err:(err.code==='CONFLICT'?'الزيارة اتعدلت من جهاز تاني':''),force:true});
  return err.code==='CONFLICT'?'conflict':'pending';
 }
}
async function echoSave(){
 if(!ECHOST)return;
 const p=patOf(ECHOST.code);if(!p)return;
 const e=echoGrab();
 const di=parseD(String((document.getElementById('ed-date')||{}).value||''))||echoISO(e,null);
 if(!di){toast('اكتب تاريخ الإيكو صح الأول (DD-MM-YYYY)');return}
 const obj=echoNorm(e,di);
 const any=(obj.ef||obj.pasp||obj.rwma||obj.grad||obj.n||obj.eff||(obj.valves&&obj.valves.length)||(obj.x&&Object.keys(obj.x).length));
 if(!any){toast('مفيش أي قيمة مكتوبة — اكتب حاجة الأول');return}
 const btn=document.getElementById('echosave');
 if(btn){btn.disabled=true;btn.textContent='بيحفظ…'}
 let r='ok';
 try{
  if(ECHOST.isNew)r=await echoCreate(p,obj);
  else r=await echoWrite(p,(p.visits||[])[ECHOST.k],obj);
 }catch(err){r='pending'}
 if(btn){btn.disabled=false;btn.textContent=ECHOST.isNew?'حفظ الإيكو':'حفظ التعديل'}
 if(r==='conflict')toast('⚠ اتحفظ على الجهاز — الزيارة اتعدلت من جهاز تاني، راجعها');
 else if(r==='pending')toast('⏳ الإيكو محفوظ على الجهاز — هيترفع لما النت يرجع');
 else toast('✓ الإيكو اتحفظ');
 ECHOST.dirty=false;
 go('patient',p.code,p.clinic);
}
async function echoArchive(code,k,on){
 const p=findPatient(code);if(!p)return;
 const v=(p.visits||[])[k];if(!v)return;
 const e=echoOf(v);if(!e)return;
 if(on&&!confirm('أرشفة الإيكو ده؟\n\nهيختفي من الملف والتقرير، ومش بيتمسح — تقدر ترجعه من «المؤرشفة».'))return;
 const obj=Object.assign({},e);
 if(on){obj.arch=1;obj.archAt=todayStr()}else{delete obj.arch;delete obj.archAt}
 const r=await echoWrite(p,v,obj);
 render();
 if(on)toast(r==='pending'?'🗄 اتأرشف على الجهاز — هيترفع مع النت':'🗄 الإيكو اتأرشف');
 else toast('✓ الإيكو رجع زي ما كان');
}

/* ================= EDIT HISTORY ================= */
function renderEditHx(code){
 const p=findPatient(code);
 setTop(`<button class="back" onclick="go('patient','${p.code}')">→</button><div class="ptitle"><div class="nm">التاريخ المرضي والأدوية المستمرة</div><div class="meta">${esc(p.name)} — كود ${esc(p.code)}</div></div>`);
 app.innerHTML=`
 <label class="fl">التاريخ المرضي (طبي / جراحي)</label><textarea class="fi" id="ehx" placeholder="مثال: قسطرة قلب 2022. لا حساسية دوائية معروفة.">${esc(p.hx||'')}</textarea>
 <label class="fl">الأدوية المستمرة عليها</label><textarea class="fi" id="emeds" dir="ltr" placeholder="Mellitofix Met 12.5/1000 1*2 + Erastapex Co 20/5 1*1">${esc(p.meds||'')}</textarea>
 <div class="empty" style="padding:2px 0 6px">بيتحفظ لوحده أثناء الكتابة. بتتعدل بس لما العلاج يتغير، والتقرير بياخدها تلقائياً.</div>
 <button class="btn s" id="asundo" style="display:none;width:100%;margin-bottom:8px" onclick="asUndo()">↩ تراجع</button>
 <div style="height:6px"></div>
 <button class="btn p" style="width:100%" onclick="go('patient','${p.code}')">تم</button>`;
 asSet({key:'patient:'+p.clinic+':'+p.code.toUpperCase()+':hx',kind:'patient',clinic:p.clinic,code:p.code.toUpperCase(),vid:null,
  snap:{hx:p.hx||'',meds:p.meds||''},base:{hx:p.hx||'',meds:p.meds||''},
  read:()=>({hx:document.getElementById('ehx').value.trim(),meds:document.getElementById('emeds').value.trim()}),
  write:f=>{document.getElementById('ehx').value=f.hx;document.getElementById('emeds').value=f.meds},
  guard:emptyGuard({hx:'ehx',meds:'emeds'}),
  applyLocal:pf=>{const q=findPatient(code);if(q){q.hx=pf.hx;q.meds=pf.meds}},
  commit:async pf=>{if(isGAS)return await server('apiUpdatePatient',p.clinic,code,{hx:pf.hx,meds:pf.meds});const q=findPatient(code);if(q){q.hx=pf.hx;q.meds=pf.meds}}});
 document.getElementById('ehx').addEventListener('input',asChanged);
 document.getElementById('emeds').addEventListener('input',asChanged);}


/* ===== change a patient's code (visits move with it) ===== */
function renderEditCode(code){
 const p=findPatient(code);
 setTop(`<button class="back" onclick="go('patient','${p.code}')">→</button><div class="ptitle"><div class="nm">تعديل كود المريض</div><div class="meta">${esc(p.name)} — ${CLINICS[p.clinic].name}</div></div>`);
 app.innerHTML=`
 <div class="empty" style="padding:2px 0 8px">الكود الحالي: <b dir="ltr">${esc(p.code)}</b>. كل زيارات المريض (${p.visits.length}) بتنتقل معاه للكود الجديد، ومفيش حاجة بتتمسح.</div>
 <label class="fl">الكود الجديد</label><input class="fi" id="ncode" dir="ltr" autocomplete="off" placeholder="${p.clinic==='san'?'مثال: S1250':'مثال: 745'}" oninput="codeFix(this);ecCheck('${p.code}')">
 <div id="ecmsg" class="empty" style="padding:4px 0"></div>
 <button class="btn p" style="width:100%" id="ecbtn" onclick="ecSave('${p.code}')" disabled>تغيير الكود</button>`;}
function ecNorm(v){return String(arNum(v||'')).replace(/\s+/g,'').toUpperCase()}
/* الكود بيتكتب عربي كتير (٤٥٦) — بيتحول لاتيني في الخانة نفسها، والسيرفر كمان بيطبّعه */
function codeFix(el){try{const v=String(el.value||'');const n=arNum(v);if(n!==v){const p=el.selectionStart;el.value=n;try{el.setSelectionRange(p,p)}catch(e){}}}catch(e){}}
function ecCheck(code){
 const p=findPatient(code),n=ecNorm(document.getElementById('ncode').value),m=document.getElementById('ecmsg'),b=document.getElementById('ecbtn');
 b.dataset.armed='';b.textContent='تغيير الكود';
 if(!n){m.textContent='';b.disabled=true;return}
 if(n===p.code.toUpperCase()){m.textContent='ده نفس الكود الحالي';b.disabled=true;return}
 const dup=allPatients().find(x=>x.clinic===p.clinic&&x.code.toUpperCase()===n);
 if(dup){m.innerHTML='⛔ الكود <b dir="ltr">'+esc(n)+'</b> مستخدم بالفعل في نفس العيادة — مش هينفع';m.style.color='#b3261e';b.disabled=true;return}
 m.style.color='';m.textContent='الكود متاح';b.disabled=false;}
async function ecSave(code){
 const p=findPatient(code),n=ecNorm(document.getElementById('ncode').value),b=document.getElementById('ecbtn');
 if(!n)return;
 if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent='اضغط تاني للتأكيد: '+code+' ← '+n;return}
 b.disabled=true;
 try{
  /* ملف لسه مش مرفوع (في طابور الرفع): الكود بيتغيّر على الموبايل بس.
     نداء السيرفر هنا كان بيغيّر كود ملف مريض تاني بيشيل نفس الكود — ممنوع. */
  const _pend=NEWQ.some(function(x){return x.clinic===p.clinic&&nCode(x.code)===nCode(p.code)});
  if(_pend){
   const old=String(p.code).toUpperCase();
   NEWQ.forEach(function(x){if(x.clinic===p.clinic&&nCode(x.code)===nCode(old)){x.code=n;x.owner=null}});
   QUEUE.forEach(function(q){if(q.clinic===p.clinic&&String(q.code).toUpperCase()===old)q.code=n});
   EDITS.forEach(function(e2){if(e2.clinic===p.clinic&&String(e2.code).toUpperCase()===old)e2.code=n});
   p.code=n;
   await newqSave();await queueSave();await eqSave();
   toast('تم تغيير الكود — هيتحفظ بالكود '+n);go('patient',n);return;
  }
  if(isGAS){const np=await server('apiChangeCode',p.clinic,code,n);replacePatientByOld(p,np);}
  else{const old=p.code.toUpperCase();p.code=n;p.visits.forEach(v=>{if(v.id&&String(v.id).toUpperCase().startsWith(old+'-'))v.id=n+String(v.id).slice(old.length)});}
  toast('تم تغيير الكود');go('patient',n);
 }catch(e){errToast(e);b.disabled=false;b.dataset.armed='';b.textContent='تغيير الكود';}}
function replacePatientByOld(oldp,np){const i=DB.patients.indexOf(oldp);if(i>=0)DB.patients[i]=np;else DB.patients.push(np);}

/* ===== مين صاحب الكود؟ (ملف من الموبايل + كود بقى مستخدم على السيرفر باسم تاني) =====
   مفيش دمج ومفيش مسح ومفيش last-write-wins: هو اللي بيختار، والتاني بيفضل في «عناصر في انتظار الرفع». */
function cpOpen(nid){const it=NEWQ.filter(function(x){return x.nid===nid})[0];if(!it)return;go('codepick',nid);}
function cpFreeCode(clinic,code,list){
 const taken=new Set((list||[]).filter(function(p){return p.clinic===clinic}).map(function(p){return String(p.code||'').toUpperCase()}));
 const base=String(code||'').toUpperCase();
 for(let n=2;n<=99;n++){const c=base+'-'+n;if(!taken.has(c))return c}
 return '';
}
function renderCodepick(nid){
 const it=NEWQ.filter(function(x){return x.nid===nid})[0];
 if(!it){go('home');return}
 const own=it.owner||{};
 setTop(`<button class="back" onclick="go('home')">→</button><div class="ptitle"><div class="nm">مين صاحب الكود ${esc(it.code)}؟</div><div class="meta">مفيش حاجة بتتمسح — الملفين بيفضلوا زي ما هما</div></div>`);
 app.innerHTML=`
 <div class="pcard" style="border:2px solid #0e7c7b;background:#f0fafa">
  <div class="nm">📱 الملف اللي سجلته على الموبايل</div>
  <div class="meta">${esc(it.name||'')} · كود <b dir="ltr">${esc(it.code)}</b>${it.age?' · '+esc(it.age)+' سنة':''}${it.addr?' · '+esc(it.addr):''}</div>
 </div>
 <div class="pcard">
  <div class="nm">☁️ الملف الموجود على السيرفر</div>
  <div class="meta">${esc(own.name||'—')} · كود <b dir="ltr">${esc(own.code||it.code)}</b>${own.age?' · '+esc(own.age)+' سنة':''}${own.addr?' · '+esc(own.addr):''}</div>
 </div>
 <button class="btn p" style="width:100%;margin-bottom:8px" onclick="cpMine('${it.nid}')">الكود لملفي — الملف التاني يتنقل لكود تاني</button>
 <button class="btn s" style="width:100%;margin-bottom:8px" onclick="cpTheirs('${it.nid}')">الكود للملف التاني — ملفي ياخد كود تاني</button>
 <button class="btn s" style="width:100%" onclick="go('home')">سيبها لحد ما أقرر</button>
 <div class="empty" style="padding:10px 0">ملفك بيفضل في «عناصر في انتظار الرفع» لحد ما تختار. اللي بتختاره هو اللي ياخد الكود، والتاني بيتنقل بكل زياراته — مفيش مريض بيتحذف ومفيش زيارة بتتمسح.</div>`;
}
async function cpMine(nid){
 const it=NEWQ.filter(function(x){return x.nid===nid})[0];if(!it)return;
 try{
  const list=await npFreshPatients();
  const free=cpFreeCode(it.clinic,it.code,list);
  if(!free){toast('مفيش كود فاضي قريب — اختار كود تاني لملفك');return}
  await api('apiChangeCode',[it.clinic,it.code,free]);      /* بينقل الملف التاني بكل زياراته — مفيش مسح */
  it.status='pending';it.err='';it.owner=null;await newqSave();
  toast('اتنقل الملف التاني لـ '+free+' — ملفك بيترفع بالكود '+it.code);
  syncNewQ();syncQueue();go('home');
 }catch(e){errToast(e)}
}
async function cpTheirs(nid){
 const it=NEWQ.filter(function(x){return x.nid===nid})[0];if(!it)return;
 try{
  const list=await npFreshPatients();
  const free=cpFreeCode(it.clinic,it.code,list);
  if(!free){toast('مفيش كود فاضي قريب — اكتب كود تاني بنفسك');return}
  const old=String(it.code).toUpperCase();
  it.code=free;it.status='pending';it.err='';it.owner=null;
  const p=DB.patients.filter(function(x){return x.clinic===it.clinic&&String(x.code).toUpperCase()===old})[0];
  if(p)p.code=free;
  QUEUE.forEach(function(q){if(q.clinic===it.clinic&&String(q.code).toUpperCase()===old)q.code=free});
  await newqSave();await queueSave();
  syncNewQ();syncQueue();
  toast('ملفك بقى بالكود '+free+' — بيترفع');
  go('home');
 }catch(e){errToast(e)}
}

/* ===== زرار الحفظ في ملف المريض: بيطمنه إن اللي كتبه اتسجل على الموبايل ===== */
function pSaveBar(p){
 return `<div style="display:flex;gap:8px;align-items:center;margin:8px 0 4px">
  <button class="btn s" style="width:auto;flex:0 0 auto;font-size:12.5px;padding:8px 12px" id="psavebtn" onclick="pSaveNow('${jsq(p.code)}','${jsq(p.clinic)}')">💾 حفظ على الجهاز</button>
  <span id="psavemsg" style="font-size:12px;color:var(--mut)"></span></div>`;
}
function pPendCount(code,clinic){
 const c=String(code).toUpperCase();
 const q=QUEUE.filter(function(x){return x.clinic===clinic&&String(x.code).toUpperCase()===c&&!x.visitDone}).length;
 const e=EDITS.filter(function(x){return x.clinic===clinic&&String(x.code).toUpperCase()===c}).length;
 const n=NEWQ.filter(function(x){return x.clinic===clinic&&String(x.code).toUpperCase()===c}).length;
 return q+e+n;
}
async function pSaveNow(code,clinic){
 const b=document.getElementById('psavebtn'),m=document.getElementById('psavemsg');
 try{
  await Promise.all([queueSave(),eqSave(),newqSave()]);
  try{await KV.set('db',DB)}catch(e){}
  if(navigator.onLine){try{syncNewQ();syncQueue();eqFlush()}catch(e){}await new Promise(function(r){setTimeout(r,700)})}
  const n=pPendCount(code,clinic);
  const t=n?('✓ اتحفظ على الجهاز — '+n+' في انتظار الرفع'):(navigator.onLine?'✓ محفوظ على السيرفر':'✓ اتحفظ على الجهاز');
  if(m)m.textContent=t;
  if(b)b.textContent='✓ اتحفظ';
  toast(t);
 }catch(e){
  const t='⚠ مش قادر يحفظ — '+String((e&&e.message)||'');
  if(m)m.textContent=t;toast(t);
 }
}
/* ===== mixed Arabic / English direction per line ===== */
function fixBidi(root){
 root.querySelectorAll('.visit .row:not([data-bd])').forEach(r=>{
  r.setAttribute('data-bd','1');
  const kids=Array.from(r.childNodes);if(!kids.length)return;
  const hasBr=kids.some(n=>n.nodeName==='BR');
  const segs=[];let cur=[];
  for(const n of kids){if(n.nodeName==='BR'){segs.push(cur);cur=[]}else cur.push(n)}segs.push(cur);
  if(!hasBr){
   const f=kids[0];
   if(f&&f.nodeName==='B'&&kids.length>1){const w=document.createElement('div');w.className='bd-v';w.setAttribute('dir','auto');kids.slice(1).forEach(n=>w.appendChild(n));f.classList.add('lbl');r.appendChild(w);}
   else if(!(f&&f.nodeName==='B')){r.setAttribute('dir','auto');}
  }else{
   r.innerHTML='';
   segs.forEach((sg,i)=>{const w=document.createElement('div');w.className='bd-v';if(i>0)w.setAttribute('dir','auto');sg.forEach(n=>w.appendChild(n));r.appendChild(w);});
  }});
 root.querySelectorAll('.rxitem .a,.rxitem .b,.ddlist .it,.dd .it,.ptitle .nm,.ptitle .meta,.vd').forEach(e=>{if(!e.hasAttribute('dir')&&!e.querySelector('button'))e.setAttribute('dir','auto')});
 root.querySelectorAll('input.fi,textarea.fi').forEach(e=>{if(e.type==='hidden'||e.type==='radio'||e.type==='checkbox')return;if(!e.hasAttribute('data-d0')){e.setAttribute('data-d0',e.getAttribute('dir')||'rtl');}fixInDir(e)});
}
/* ===== العلامات الحيوية: قراءة السطر القديم وتفكيكه لمربعات ===== */
function parseVit(raw){
 const out={rbs:'',bp:'',hr:'',so2:'',temp:'',rr:'',wt:'',extra:''};
 let s=String(raw==null?'':raw);
 if(!s.trim())return out;
 const num=x=>String(x).replace(/\.0+$/,'');
 const take=(re,key,fn)=>{const m=s.match(re);if(m){const v=fn(m);if(v!=null){out[key]=v;s=s.replace(m[0],' ')}}};
 take(/\bRBS\b\s*[:=]?\s*([0-9]{2,3}(?:\.[0-9]+)?)/i,'rbs',m=>num(m[1]));
 take(/\bBP\b\s*[:=]?\s*([0-9]{2,3})\s*[\/\\-]\s*([0-9]{2,3})/i,'bp',m=>num(m[1])+'/'+num(m[2]));
 take(/\b(?:HR|PR|Pulse)\b\s*[:=]?\s*([0-9]{2,3}(?:\.[0-9]+)?)/i,'hr',m=>num(m[1]));
 take(/\b(?:SO2|SpO2|O2sat|Sat)\b\s*[:=]?\s*([0-9]{2,3}(?:\.[0-9]+)?)/i,'so2',m=>num(m[1]));
 take(/\b(?:Temp|Temperature)\b\s*[:=]?\s*([0-9]{2}(?:\.[0-9])?)/i,'temp',m=>num(m[1]));
 take(/\bRR\b\s*[:=]?\s*([0-9]{1,3}(?:\.[0-9]+)?)/i,'rr',m=>num(m[1]));
 take(/\b(?:Weight|Wt)\b\s*[:=]?\s*([0-9]{1,3}(?:\.[0-9]+)?)/i,'wt',m=>num(m[1]));
 out.extra=s.replace(/\b(?:mmHg|mmhg|mg\/dl|mg%|bpm|cpm|kg)\b/gi,' ')
   .replace(/°c/gi,' ').replace(/%/g,' ')
   .replace(/\(\s*\)|\[\s*\]/g,' ')
   .replace(/^[\s,;·•|\/\\-]+/,'').replace(/[\s,;·•|\/\\-]+$/,'')
   .replace(/\s{2,}/g,' ').replace(/\s*,\s*,+/g,',').trim();
 return out;
}

/* ===== العلامات الحيوية: كل واحدة في خانة لوحدها، والنص المتخزن يفضل زي ما هو =====
   الشكل اتغير بس؛ النص اللي بيتحفظ لسه بنفس صيغة buildVit (RBS 148, BP 120/80, Weight 70 …)
   فكل الحسابات اللي بتقرا الوزن أو الضغط ملمسناهاش. */
function vitCompose(){
 const g=id=>{const e=document.getElementById(id);return e?String(e.value||'').trim():''};
 const txt=buildVit({rbs:g('vv-rbs'),bp:g('vv-bp'),hr:g('vv-hr'),rr:g('vv-rr'),temp:g('vv-temp'),so2:g('vv-so2'),wt:g('vv-wt'),extra:g('vvit-extra')});
 const h=document.getElementById('vvit');if(h)h.value=txt;
 try{if(typeof vSafetyRefresh==='function'&&typeof vCodeCur!=='undefined'&&vCodeCur)vSafetyRefresh(vCodeCur)}catch(e){}
 return txt;
}
function vitFill(txt){
 const t=String(txt||'');
 const one=(re)=>{const m=t.match(re);return m?m[1]:''};
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v||''};
 set('vv-rbs',one(/RBS\s*([\d.]+)/i));
 set('vv-bp',one(/BP\s*([\d./]+)/i));
 set('vv-hr',one(/HR\s*([\d.]+)/i));
 set('vv-rr',one(/RR\s*([\d.]+)/i));
 set('vv-temp',one(/Temp\s*([\d.]+)/i));
 set('vv-so2',one(/SO2\s*([\d.]+)/i));
 set('vv-wt',one(/Weight\s*([\d.]+)/i));
 const known=/RBS\s*[\d.]+|BP\s*[\d./]+|HR\s*[\d.]+|RR\s*[\d.]+|Temp\s*[\d.]+|SO2\s*[\d.]+|Weight\s*[\d.]+/gi;
 const rest=t.replace(known,'').replace(/[,;]+/g,' ').replace(/\s+/g,' ').trim();
 const ex=document.getElementById('vvit-extra');if(ex)ex.value=rest;
 const box=document.getElementById('vvit-old'),tx=document.getElementById('vvit-old-txt');
 if(box&&tx){if(rest){tx.textContent=rest;box.style.display='block'}else{tx.textContent='';box.style.display='none'}}
 return vitCompose();
}

function buildVit(f){
 const p=[];
 if(f.rbs)p.push('RBS '+f.rbs);
 if(f.bp)p.push('BP '+f.bp);
 if(f.hr)p.push('HR '+f.hr);
 if(f.rr)p.push('RR '+f.rr);
 if(f.temp)p.push('Temp '+f.temp);
 if(f.so2)p.push('SpO2 '+f.so2+'%');
 if(f.wt)p.push('Weight '+f.wt);
 if(f.extra)p.push(String(f.extra).trim());
 return p.join(', ');
}
/* تعريف واحد للعلامات الحيوية: نفس الترتيب ونفس الاسم ونفس الوحدة في كل الشاشات */
const VITDEF=[
 {k:'rbs',  lab:'RBS — سكر عشوائي (mg/dL)',      ph:'148',   mode:'decimal'},
 {k:'bp',   lab:'BP — ضغط الدم (mmHg)',           ph:'120/80',mode:'text'},
 {k:'hr',   lab:'HR — النبض (نبضة/دقيقة)',        ph:'76',    mode:'numeric'},
 {k:'rr',   lab:'RR — التنفس (نفس/دقيقة)',        ph:'18',    mode:'numeric'},
 {k:'temp', lab:'Temp — الحرارة (°C)',            ph:'37.2',  mode:'decimal'},
 {k:'so2',  lab:'SpO2 — الأكسجين (%)',            ph:'98',    mode:'numeric'},
 {k:'wt',   lab:'Weight — الوزن (kg)',            ph:'85',    mode:'decimal'}
];
const VITATTR='dir="ltr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"';
const VITLABEL='font-size:11.5px;color:#64748b';
function vitCellHTML(prefix,extraOnInput){
 return VITDEF.map(function(d){
  const id=prefix+'-'+(d.k==='so2'&&prefix==='npv'?'spo2':d.k);
  return '<div><div style="'+VITLABEL+'">'+d.lab+'</div><input class="fi" id="'+id+'" name="'+id+'" '+VITATTR+' inputmode="'+d.mode+'" placeholder="'+d.ph+'"'+(extraOnInput||'')+'></div>';
 }).join('');
}
function vitFieldsHTML(v){
 const f=parseVit(v&&v.vit);
 const cell=(id,lb,ph,mode)=>`<div><div style="font-size:12.5px;font-weight:700;color:#4b5563;margin-bottom:2px">${lb}</div><input class="fi" id="${id}" name="${id}" dir="ltr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" inputmode="${mode||'numeric'}" placeholder="${ph}" value="${esc(f[id.replace('ev-','')]||'')}" style="width:100%"></div>`;
 return `<label class="fl">العلامات الحيوية (كل خانة اختيارية)</label>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
  ${VITDEF.map(function(d){const id='ev-'+d.k;return `<div><div style="font-size:12.5px;font-weight:700;color:#4b5563;margin-bottom:2px">${d.lab}</div><input class="fi" id="${id}" name="${id}" dir="ltr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" inputmode="${d.mode}" placeholder="${d.ph}" value="${esc(f[d.k]||'')}" style="width:100%"></div>`}).join('')}
 </div>
 <div style="font-size:12.5px;font-weight:700;color:#4b5563;margin:8px 0 2px">ملاحظات حيوية (من النسخة القديمة)</div>
 <input class="fi" id="ev-vother" placeholder="أي حاجة تانية في العلامات (بتتحفظ زي ما هي)" value="${esc(f.extra)}">`;
}
function readVitFields(){
 const g=id=>{const e=document.getElementById(id);return e?String(e.value||'').trim():''};
 return buildVit({rbs:g('ev-rbs'),bp:g('ev-bp'),hr:g('ev-hr'),so2:g('ev-so2'),temp:g('ev-temp'),rr:g('ev-rr'),wt:g('ev-wt'),extra:g('ev-vother')});
}
function writeVitFields(v){
 const f=parseVit(v);
 const S=(id,val)=>{const e=document.getElementById(id);if(e)e.value=val||''};
 S('ev-rbs',f.rbs);S('ev-bp',f.bp);S('ev-hr',f.hr);S('ev-so2',f.so2);S('ev-temp',f.temp);S('ev-rr',f.rr);S('ev-vother',f.extra);
}
function fixInDir(e){e.setAttribute('dir',e.value?'auto':(e.getAttribute('data-d0')||'rtl'))}
document.addEventListener('input',ev=>{const e=ev.target;if(e&&e.classList&&e.classList.contains('fi')&&e.hasAttribute('data-d0'))fixInDir(e)});
let _bdT=null;new MutationObserver(()=>{clearTimeout(_bdT);_bdT=setTimeout(()=>fixBidi(document.body),30)}).observe(document.body,{childList:true,subtree:true});
/* ================= CLINICAL SAFETY AID (interactions / pregnancy / lactation / allergy) ================= */
const SAFE_NOTE='⚠️ التنبيهات دي مساعدة بس: مش كاملة ومش بديل عن حكمك الإكلينيكي. لو مفيش تنبيه، ده مش معناه إن مفيش تداخل أو خطورة. القرار ليك.';
const SAFE_COVER='الأدوية مفحوصة من الـ generic (المادة الفعالة) مش من اسم التجاري. اللي متغطى: تداخلات: Statins مع Clarithromycin/Erythromycin/fibrates/amiodarone/CCB، ACEi/ARB مع K-sparing وK وNSAIDs وبعض، NSAIDs مع anticoagulants وantiplatelets، Warfarin مع antibiotics وazoles وamiodarone، Sildenafil/Tadalafil مع Nitrates، beta-blockers مع verapamil/diltiazem، Digoxin، Clopidogrel مع PPI، Fluoroquinolones/Tetracyclines/Levothyroxine مع Ca/Fe/Mg/antacids، Methotrexate، Colchicine، Theophylline، Lithium، Tramadol مع SSRIs، Sulfonylureas، تكرار نفس المادة. حمل: ACEi/ARB وWarfarin وDOACs وStatins وNSAIDs وTetracyclines وFluoroquinolones وAminoglycosides وMethotrexate وMisoprostol وValproate وAmiodarone وغيرهم. رضاعة: قايمة أقصر (Methotrexate، Amiodarone، Codeine، Statins، Atenolol وغيرهم). حساسية: Penicillins وSulfa وNSAIDs/Aspirin وMacrolides وQuinolones وTetracyclines + أي اسم دوا أو مادة مكتوبة في خانة الحساسية. السن: فلاج مراجعة بس — السن المرجعي اللي عندنا مش متحقق من نشرة مصرية، ومبيقولش إن الدوا ممنوع ومبيوقفش الحفظ. مش متغطى: أي دوا أو زوج مش في القايمة دي، الجرعات، الكلى والكبد، الأكل والأعشاب.';
const TAGS=[
['acei',/\b\w+pril(at)?\b/],['arb',/\b\w+sartan\b/],['raas',/aliskiren|sacubitril/],
['kspar',/spironolactone|eplerenone|amiloride|triamterene/],['ksupp',/potassium (chloride|citrate|bicarbonate|gluconate)/],
['nsaid',/ibuprofen|diclofenac|naproxen|ketoprofen|piroxicam|meloxicam|celecoxib|etoricoxib|indomethacin|ketorolac|lornoxicam|mefenamic|flurbiprofen|nimesulide|aceclofenac|etodolac|tenoxicam|dexibuprofen|dexketoprofen|nabumetone|parecoxib/],
['vka',/warfarin|acenocoumarol|coumarin/],['doac',/rivaroxaban|apixaban|dabigatran|edoxaban/],['heparin',/heparin|enoxaparin|nadroparin|fondaparinux/],
['aspirin',/acetylsalicylic|aspirin/],['p2y12',/clopidogrel|ticagrelor|prasugrel|ticlopidine/],
['simva',/simvastatin|lovastatin/],['atorva',/atorvastatin/],['statin',/atorvastatin|simvastatin|rosuvastatin|pravastatin|lovastatin|fluvastatin|pitavastatin/],
['macrocyp',/clarithromycin|erythromycin|telithromycin/],['macro',/clarithromycin|erythromycin|azithromycin|roxithromycin|telithromycin/],
['pde5',/sildenafil|tadalafil|vardenafil|avanafil/],['nitrate',/isosorbide|nitroglycerin|glyceryl trinitrate|nicorandil/],
['bblock',/\b\w+lol\b/],['ncc',/verapamil|diltiazem/],['amio',/amiodarone/],['digoxin',/digoxin/],['ppi_cyp',/omeprazole|esomeprazole/],['ppi',/omeprazole|esomeprazole|pantoprazole|lansoprazole|rabeprazole|dexlansoprazole/],
['fq',/ciprofloxacin|levofloxacin|moxifloxacin|ofloxacin|norfloxacin|gatifloxacin|gemifloxacin/],['tetra',/doxycycline|tetracycline|minocycline|lymecycline/],
['su',/glibenclamide|glyburide|glimepiride|gliclazide|glipizide/],['steroid',/prednisolone|prednisone|dexamethasone|methylprednisolone|hydrocortisone|betamethasone/],
['chel',/\bcalcium\b|magnesium|\biron\b|ferrous|ferric|\bzinc\b|alumin|sucralfate|antacid/],['levo',/levothyroxine/],
['mtx',/methotrexate/],['smx',/sulphamethoxazole|sulfamethoxazole|trimethoprim/],['azole',/fluconazole|miconazole|ketoconazole|itraconazole|voriconazole/],
['metro',/metronidazole|tinidazole/],['colch',/colchicine/],['theo',/theophylline|aminophylline/],['lithium',/lithium/],['thiazide',/hydrochlorothiazide|indapamide|chlorthalidone/],
['tramadol',/tramadol/],['ssri',/sertraline|fluoxetine|paroxetine|citalopram|escitalopram|venlafaxine|duloxetine/],['gem',/gemfibrozil/],['fibrate',/fenofibrate|bezafibrate|ciprofibrate/],
['allopurinol',/allopurinol/],['azathioprine',/azathioprine/],['rifampicin',/rifampicin|rifampin/],
['penicillin',/amoxicillin|ampicillin|penicillin|piperacillin|cloxacillin|flucloxacillin|clavulan/],['ceph',/\bcef\w+|\bceph\w+/],['sulfa',/sulphamethoxazole|sulfamethoxazole|sulfasalazine|sulfadiazine|\bsulfa\w*|\bsulpha\w*/]
];
const IR=[ // [tagA,tagB,sev,arabic]
['simva','macrocyp','h','Simvastatin/Lovastatin مع Clarithromycin/Erythromycin: خطر Rhabdomyolysis. الـlabel بيمنع الجمع.'],
['atorva','macrocyp','m','Atorvastatin مع Clarithromycin/Erythromycin: بيرفع مستوى الـstatin وخطر Myopathy. قلل الجرعة أو وقفه أثناء الكورس.'],
['simva','amio','m','Simvastatin/Lovastatin مع Amiodarone: خطر Myopathy. الـlabel بيحدد حد أقصى للجرعة.'],
['simva','ncc','m','Simvastatin/Lovastatin مع Verapamil/Diltiazem: خطر Myopathy. الـlabel بيحدد حد أقصى للجرعة.'],
['statin','gem','m','Statin مع Gemfibrozil: خطر Myopathy/Rhabdomyolysis أعلى من الـfibrates التانية. يفضل تجنبه.'],
['acei','kspar','m','ACEi مع مدر حافظ للبوتاسيوم: خطر Hyperkalemia. تابع K والكرياتينين.'],
['arb','kspar','m','ARB مع مدر حافظ للبوتاسيوم: خطر Hyperkalemia. تابع K والكرياتينين.'],
['acei','ksupp','m','ACEi مع Potassium: خطر Hyperkalemia. تابع K.'],
['arb','ksupp','m','ARB مع Potassium: خطر Hyperkalemia. تابع K.'],
['acei','arb','m','ACEi + ARB: Dual RAAS blockade. خطر Hyperkalemia وفشل كلوي، ومش مفضل.'],
['acei','nsaid','m','ACEi مع NSAID: خطر إصابة كلوية (أكتر مع مدر)، وبيقلل مفعول الضغط.'],
['arb','nsaid','m','ARB مع NSAID: خطر إصابة كلوية (أكتر مع مدر)، وبيقلل مفعول الضغط.'],
['nsaid','vka','h','NSAID مع Warfarin: خطر نزف عالي (GI وغيره).'],
['nsaid','doac','h','NSAID مع anticoagulant: خطر نزف عالي.'],
['nsaid','heparin','h','NSAID مع Heparin/LMWH: خطر نزف عالي.'],
['nsaid','aspirin','m','NSAID مع Aspirin: خطر نزف GI، وIbuprofen ممكن يقلل أثر الـaspirin على الصفائح.'],
['nsaid','p2y12','m','NSAID مع Clopidogrel/Ticagrelor: خطر نزف GI.'],
['vka','aspirin','m','Warfarin مع Aspirin: زيادة النزف. أحياناً مقصود، راجع الاحتياج.'],
['vka','p2y12','m','Warfarin مع Clopidogrel: زيادة النزف. أحياناً مقصود، راجع الاحتياج.'],
['doac','aspirin','m','DOAC مع Aspirin: زيادة النزف. راجع الاحتياج.'],
['doac','p2y12','m','DOAC مع Clopidogrel: زيادة النزف. راجع الاحتياج.'],
['vka','metro','h','Warfarin مع Metronidazole: ارتفاع INR شديد وخطر نزف.'],
['vka','smx','h','Warfarin مع Co-trimoxazole: ارتفاع INR شديد وخطر نزف.'],
['vka','azole','h','Warfarin مع Azole antifungal: ارتفاع INR وخطر نزف.'],
['vka','amio','h','Warfarin مع Amiodarone: ارتفاع INR وخطر نزف. اضبط الجرعة وتابع.'],
['vka','macro','m','Warfarin مع Macrolide: ممكن يرفع INR. تابع INR.'],
['vka','fq','m','Warfarin مع Fluoroquinolone: ممكن يرفع INR. تابع INR.'],
['vka','rifampicin','m','Warfarin مع Rifampicin: بيقلل مفعول Warfarin جداً. تابع INR.'],
['pde5','nitrate','h','Sildenafil/Tadalafil مع Nitrates: هبوط ضغط حاد وخطير. ممنوع الجمع.'],
['bblock','ncc','h','Beta-blocker مع Verapamil/Diltiazem: خطر Bradycardia وAV block وهبوط القلب.'],
['digoxin','macrocyp','m','Digoxin مع Clarithromycin/Erythromycin: ارتفاع مستوى Digoxin. تابع الأعراض والمستوى.'],
['digoxin','amio','m','Digoxin مع Amiodarone: ارتفاع مستوى Digoxin. قلل الجرعة وتابع.'],
['digoxin','ncc','m','Digoxin مع Verapamil: ارتفاع مستوى Digoxin وبطء. تابع.'],
['p2y12','ppi_cyp','m','Clopidogrel مع Omeprazole/Esomeprazole: بيقلل التفعيل (CYP2C19). الـFDA بتنصح بتجنبه. Pantoprazole أنسب.'],
['fq','su','m','Fluoroquinolone مع Sulfonylurea: خطر Hypoglycemia. تابع السكر.'],
['fq','steroid','m','Fluoroquinolone مع Corticosteroid: خطر تمزق الأوتار.'],
['fq','chel','m','Fluoroquinolone مع Ca/Fe/Mg/Zn/antacids: بتقلل الامتصاص. افصل بينهم ساعتين على الأقل.'],
['fq','amio','m','Fluoroquinolone مع Amiodarone: خطر QT prolongation.'],
['tetra','chel','m','Tetracycline/Doxycycline مع Ca/Fe/Mg/Zn/antacids: بتقلل الامتصاص. افصل بينهم.'],
['levo','chel','m','Levothyroxine مع Ca/Fe/Mg/antacids: بتقلل الامتصاص. افصل 4 ساعات.'],
['mtx','smx','h','Methotrexate مع Co-trimoxazole: سمية على النخاع (Pancytopenia). تجنبه.'],
['mtx','nsaid','m','Methotrexate مع NSAID: ارتفاع مستوى MTX وسمية، خصوصاً مع الجرعات العالية.'],
['colch','macrocyp','h','Colchicine مع Clarithromycin: سمية Colchicine خطيرة. تجنبه أو قلل الجرعة بحذر.'],
['theo','fq','m','Theophylline مع Ciprofloxacin وأمثاله: ارتفاع مستوى Theophylline.'],
['theo','macrocyp','m','Theophylline مع Clarithromycin/Erythromycin: ارتفاع مستوى Theophylline.'],
['lithium','nsaid','m','Lithium مع NSAID: ارتفاع مستوى Lithium وسمية.'],
['lithium','acei','m','Lithium مع ACEi: ارتفاع مستوى Lithium.'],
['lithium','arb','m','Lithium مع ARB: ارتفاع مستوى Lithium.'],
['lithium','thiazide','m','Lithium مع Thiazide: ارتفاع مستوى Lithium.'],
['tramadol','ssri','m','Tramadol مع SSRI/SNRI: خطر Serotonin syndrome وتشنجات.'],
['su','smx','m','Sulfonylurea مع Co-trimoxazole: خطر Hypoglycemia.'],
['su','azole','m','Sulfonylurea مع Azole antifungal: خطر Hypoglycemia.'],
['ssri','vka','m','SSRI مع Warfarin: زيادة النزف.'],
['ssri','nsaid','m','SSRI مع NSAID: زيادة خطر نزف GI.'],
['allopurinol','azathioprine','h','Allopurinol مع Azathioprine: سمية نخاع شديدة. لازم تقليل جرعة Azathioprine.']
];
const PREG=[ // [regex, sev, arabic]
[/\b\w+pril(at)?\b/,'h','ACEi: سمية على الجنين (فشل كلوي، Oligohydramnios). ممنوع في الحمل. وقفه واستبدله.'],
[/\b\w+sartan\b/,'h','ARB: سمية على الجنين (فشل كلوي، Oligohydramnios). ممنوع في الحمل. وقفه واستبدله.'],
[/aliskiren|sacubitril/,'h','دوا RAAS: سمية على الجنين. ممنوع في الحمل.'],
[/warfarin|acenocoumarol/,'h','Warfarin/Acenocoumarol: Embryopathy ونزف للجنين. غالباً ممنوع، والـLMWH هو المفضل (إلا قرار متخصص في الصمامات الميكانيكية).'],
[/rivaroxaban|apixaban|dabigatran|edoxaban/,'m','DOAC: مفيش بيانات كافية في الحمل. يتجنب والـLMWH هو المفضل.'],
[/atorvastatin|simvastatin|rosuvastatin|pravastatin|lovastatin|fluvastatin|pitavastatin/,'m','Statin: الـFDA (2021) شالت المنع المطلق لكن لسه بتنصح بإيقافه لأغلب الحوامل. قرارك حسب الحالة.'],
[/methotrexate|leflunomide|mycophenolate|misoprostol|valproate|valproic|isotretinoin|thalidomide|ribavirin/,'h','دوا Teratogenic. ممنوع في الحمل.'],
[/amiodarone/,'h','Amiodarone: مشاكل في غدة الجنين الدرقية ونمو. يتجنب إلا للضرورة القصوى.'],
[/doxycycline|tetracycline|minocycline|lymecycline/,'h','Tetracyclines: بتأثر على أسنان وعظام الجنين. ممنوعة في الحمل.'],
[/streptomycin|kanamycin|gentamicin|amikacin|tobramycin|neomycin/,'m','Aminoglycoside: خطر على سمع الجنين (خصوصاً Streptomycin/Kanamycin). تجنبه إلا للضرورة.'],
[/ciprofloxacin|levofloxacin|moxifloxacin|ofloxacin|norfloxacin/,'m','Fluoroquinolone: بيتجنب غالباً في الحمل إلا لو مفيش بديل.'],
[/sulphamethoxazole|sulfamethoxazole|trimethoprim/,'m','Co-trimoxazole: يتجنب في الثلث الأول (Folate antagonist) وقرب الولادة (Kernicterus).'],
[/nitrofurantoin/,'m','Nitrofurantoin: يتجنب قرب الولادة (Hemolysis للمولود) وفي الثلث الأول لو في بديل.'],
[/fluconazole/,'m','Fluconazole: الجرعات العالية أو المتكررة مرتبطة بتشوهات. تجنبه لو في بديل.'],
[/clarithromycin/,'m','Clarithromycin: بيانات متضاربة عن خطر في الحمل. يفضل بديل (Azithromycin أو Penicillin).'],
[/ibuprofen|diclofenac|naproxen|ketoprofen|piroxicam|meloxicam|celecoxib|etoricoxib|indomethacin|ketorolac|lornoxicam|mefenamic|flurbiprofen|nimesulide|aceclofenac|etodolac|tenoxicam|dexibuprofen|dexketoprofen|nabumetone/,'m','NSAID: تجنبه من أسبوع 20 (خطر على كلى الجنين وقلة السائل)، ومن أسبوع 30 (غلق Ductus). الثلث الأول: قرار حذر. Paracetamol أأمن.'],
[/acetylsalicylic|aspirin/,'m','Aspirin: جرعة المسكن تتجنب. الجرعة الصغيرة (75–150 mg) بتتكتب تحت إشراف متابعة الحمل.'],
[/empagliflozin|dapagliflozin|canagliflozin|ertugliflozin/,'m','SGLT2 inhibitor: مش موصى بيه في الحمل (خصوصاً الثلث الثاني والثالث).'],
[/sitagliptin|vildagliptin|linagliptin|saxagliptin|alogliptin|semaglutide|liraglutide|dulaglutide|exenatide/,'m','DPP-4/GLP-1: بيانات قليلة في الحمل. الـInsulin هو المفضل.'],
[/glibenclamide|glyburide|glimepiride|gliclazide|glipizide/,'m','Sulfonylurea: الـInsulin هو المفضل في الحمل. هبوط سكر المولود ممكن.'],
[/atenolol/,'m','Atenolol: ممكن يبطئ نمو الجنين. Labetalol أو Methyldopa أو Nifedipine بدائل أشهر.'],
[/spironolactone/,'m','Spironolactone: بيانات محدودة (Anti-androgenic). يتجنب لو في بديل.'],
[/carbimazole|methimazole|thiamazole/,'m','Carbimazole/Methimazole: تشوهات في الثلث الأول. Propylthiouracil هو المفضل في الثلث الأول.'],
[/lithium/,'m','Lithium: خطر على قلب الجنين (الثلث الأول). قرار تخصصي.'],
[/codeine|tramadol/,'m','Opioid: يتجنب إلا للضرورة (خطر انسحاب للمولود، تثبيط تنفس قرب الولادة).'],
[/diazepam|alprazolam|bromazepam|clonazepam|lorazepam/,'m','Benzodiazepine: يتجنب غالباً، وخصوصاً قرب الولادة.'],
[/pseudoephedrine/,'m','Pseudoephedrine: يتجنب في الثلث الأول.'],
[/clopidogrel|ticagrelor|prasugrel/,'m','Antiplatelet: بيانات قليلة في الحمل. قرارك حسب الضرورة.']
];
const LACT=[
[/methotrexate|amiodarone|ergotamine|isotretinoin/,'h','دوا لا يُنصح به مع الرضاعة (سمية على الرضيع).'],
[/codeine/,'h','Codeine: الـFDA بتنصح بتجنبه مع الرضاعة (خطر تثبيط تنفس للرضيع).'],
[/tramadol/,'m','Tramadol: يتجنب لو في بديل (تهدئة وتثبيط تنفس للرضيع).'],
[/lithium/,'m','Lithium: بيدخل اللبن بنسبة عالية. يحتاج متابعة تخصصية.'],
[/atorvastatin|simvastatin|rosuvastatin|pravastatin|lovastatin|fluvastatin|pitavastatin/,'m','Statin: الـlabel بينصح بتجنبه مع الرضاعة (بيانات قليلة).'],
[/atenolol/,'m','Atenolol: بيتركز في اللبن (بطء وزرقان للرضيع). فيه بدائل أأمن.'],
[/\b\w+sartan\b/,'m','ARB: بيانات قليلة مع الرضاعة. فيه بدائل مفضلة.'],
[/\b(?!enalapril|captopril)\w+pril\b/,'m','ACEi: Enalapril وCaptopril هما المفضلين في الرضاعة، والباقي بيانات قليلة.'],
[/empagliflozin|dapagliflozin|canagliflozin|ertugliflozin|sitagliptin|vildagliptin|linagliptin|saxagliptin|semaglutide|liraglutide|dulaglutide/,'m','دوا سكر حديث: بيانات قليلة مع الرضاعة. فيه بدائل (Metformin أو Insulin).'],
[/rivaroxaban|apixaban|dabigatran|edoxaban/,'m','DOAC: بيانات قليلة مع الرضاعة (Warfarin وHeparin متوافقين).'],
[/doxycycline|tetracycline|minocycline|lymecycline/,'m','Tetracycline: الكورس القصير مقبول، والطويل يتجنب.'],
[/nitrofurantoin/,'m','Nitrofurantoin: يتجنب لو الرضيع أقل من شهر أو عنده G6PD deficiency.'],
[/sulphamethoxazole|sulfamethoxazole|trimethoprim/,'m','Co-trimoxazole: يتجنب لو الرضيع طفل مبتسر أو عنده يرقان أو G6PD deficiency.'],
[/diazepam|alprazolam|bromazepam|clonazepam|lorazepam/,'m','Benzodiazepine: ممكن يسبب نعاس للرضيع. استخدم أقل جرعة ومدة.'],
[/pseudoephedrine/,'m','Pseudoephedrine: ممكن يقلل اللبن ويعمل هياج للرضيع.'],
[/chlorphenamine|chlorpheniramine|diphenhydramine|promethazine|hydroxyzine/,'m','Antihistamine مهدئ: ممكن يسبب نعاس للرضيع ويقلل اللبن.'],
[/misoprostol/,'m','Misoprostol: ممكن يسبب إسهال للرضيع.'],
[/acetylsalicylic|aspirin/,'m','Aspirin: جرعة المسكن تتجنب (الجرعة الصغيرة 75–100 mg مقبولة).']
];
const ALG=[ // [allergy-text regex, drug regex, label, sev]
[/penicillin|بنسلين|amoxi|أموكس|اموكس|augmentin|اوجمنتين|أوجمنتين|ampicillin|flucloxacillin|cloxacillin/,/amoxicillin|ampicillin|penicillin|piperacillin|cloxacillin|flucloxacillin|clavulan/,'Penicillin','h'],
[/penicillin|بنسلين|amoxi|أموكس|اموكس|augmentin|اوجمنتين|أوجمنتين|ampicillin/,/\bcef\w+|\bceph\w+/,'Penicillin (Cephalosporin: حساسية متقاطعة ~1–2%، وأقل مع الجيل الثالث)','m'],
[/sulfa|sulpha|سلفا|septazole|bactrim|co-?trimoxazole/,/sulphamethoxazole|sulfamethoxazole|sulfasalazine|sulfadiazine|\bsulfa\w*|\bsulpha\w*/,'Sulfa','h'],
[/aspirin|nsaid|اسبرين|أسبرين|brufen|voltaren|مسكنات|بروفين|فولتارين/,/ibuprofen|diclofenac|naproxen|ketoprofen|piroxicam|meloxicam|celecoxib|etoricoxib|indomethacin|ketorolac|lornoxicam|mefenamic|flurbiprofen|nimesulide|aceclofenac|etodolac|tenoxicam|acetylsalicylic|aspirin/,'NSAIDs/Aspirin','h'],
[/erythro|zithro|clarithro|macrolide|ماكرولايد|ميكرولايد|azithro/,/clarithromycin|erythromycin|azithromycin|roxithromycin/,'Macrolide','h'],
[/quinolone|cipro|levoflox|moxiflox|كينولون|سيبرو/,/ciprofloxacin|levofloxacin|moxifloxacin|ofloxacin|norfloxacin/,'Quinolone','h'],
[/tetracycl|doxy|تتراسيكلين/,/doxycycline|tetracycline|minocycline/,'Tetracycline','h']
];
let _fwMap=null;
function _fw(){if(_fwMap)return _fwMap;_fwMap={};for(const d of DRUGS){const g=_gen(d);if(!g)continue;const w=d.n.split(/[\s\-]/)[0].toLowerCase();if(w.length>=4&&!_fwMap[w])_fwMap[w]=g;}return _fwMap;}
function _gen(d){return d&&d.c&&d.c.includes(' | ')?d.c.replace(/ \[default, review\]/,'').split(' | ')[0]:'';}
function _ings(g){return (g||'').toLowerCase().replace(/\[.*?\]/g,'').replace(/\(.*?\)/g,'').split('+').map(s=>s.trim()).filter(Boolean);}
function drugIngs(name){ /* مصدر واحد للمادة الفعالة: قايمة الأدوية الأول، وبعدها اسم المادة نفسه. كل البلوكات بتسأل هنا */
 if(drugUnconfirmed(name))return [];                 /* غير مؤكد = مفيش مطابقة تداخل ولا حمل */
 const l=ingList(name);if(l.length)return l;
 const k=nName(name);if(k&&DDI.idx&&DDI.idx.has(k))return [k];
 return [];}
function drugItem(name){if(drugUnconfirmed(name))return{label:name,ings:[],known:true,unc:true};const l=drugIngs(name);if(l.length)return{label:name,ings:l,known:true};return textItem(name);}
function textItem(chunk){const t=chunk.trim();const w=t.split(/[\s\-\/(]/)[0].toLowerCase();const m=_fw();
 if(m[w])return{label:t,ings:_ings(m[w]),known:true};
 const lc=t.toLowerCase();const hit=TAGS.some(([_,re])=>re.test(lc));
 return{label:t,ings:[lc],known:hit};}
function textItems(txt){return (txt||'').split(/\s\+\s|\n|،|؛|;/).map(s=>s.trim()).filter(s=>s.length>=3).map(textItem);}
function tagsOf(it){const s=new Set();for(const g of it.ings)for(const [t,re] of TAGS)if(re.test(g))s.add(t);return s;}
function hxFlags(hx){hx=hx||'';const m=hx.match(/Pregnancy:\s*yes(?:\s*\(\s*(?:trimester\s*(\d)|week\s*(\d{1,2}))\s*\))?/i);
 const bm=hx.match(/Breastfeeding:\s*yes(?:\s*\(\s*month\s*(\d{1,2})\s*\))?/i);
 const tri=m&&m[1]?+m[1]:0,week=m&&m[2]?+m[2]:0;
 return{preg:!!m,tri:tri||triOfWeek(week),week:week,bf:!!bm,bfMon:bm&&bm[1]?+bm[1]:0};}
/* ---- حمل ورضاعة لكل زيارة: بتتخزن في notes كـ "Preg: pregnant (T2)" / "Preg: breastfeeding" ---- */
/* ---- حمل ورضاعة لكل زيارة: مربوطة بتاريخ الزيارة، والوضع الحالي بيتحسب كل مرة ----
   التخزين في notes: "Preg: pregnant (W12)" / "Preg: breastfeeding (M5)"
   والقديم "Preg: pregnant (T2)" بيتقرا كمان (الثلث بيتحوّل لأسبوع تقريبي للحساب بس). */
const PREG_WEEKS=42,BF_MONTHS=24;
function pregMarker(v){const m=String((v&&v.notes)||'').match(/^\s*Preg:\s*(pregnant|breastfeeding)(?:\s*\(\s*([TWM])\s*(\d{1,2})\s*\))?([^\n]*)/mi);
 if(!m)return{state:'',unit:'',n:0,closed:''};
 const c=String(m[4]||'').match(/closed\s*([0-9]{2}-[0-9]{2}-[0-9]{4})/i);
 return{state:String(m[1]).toLowerCase(),unit:String(m[2]||'').toUpperCase(),n:m[3]?+m[3]:0,closed:c?c[1]:''}}
function triOfWeek(w){return !w||w<1?0:(w<=13?1:(w<=27?2:3))}
function pregWeekOf(m){if(!m||m.state!=='pregnant')return 0;if(m.unit==='W')return m.n;if(m.unit==='T')return [9,20,33][Math.min(Math.max(m.n||1,1),3)-1];return 0}
function pregAnchor(v){const d=String((v&&v.d)||'').trim();const iso=/^\d{4}-\d{2}-\d{2}/.test(d)?d.slice(0,10):parseD(d);
 if(iso)return iso;const c=cairoStamp((v&&v.created)||'');return c?c.slice(0,10):''}
function daysSinceIso(iso){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(iso||'')))return NaN;
 const a=String(iso).split('-').map(Number),b=cairoNow().slice(0,10).split('-').map(Number);
 return Math.round((Date.UTC(b[0],b[1]-1,b[2])-Date.UTC(a[0],a[1]-1,a[2]))/86400000)}
function pregNow(v){                                  /* وضع الزيارة دي دلوقتي */
 const m=pregMarker(v);if(!m.state)return null;
 const days=daysSinceIso(pregAnchor(v));
 let s;
 if(m.state==='pregnant'){const w0=pregWeekOf(m);const w=isNaN(days)?w0:w0+Math.floor(days/7);
  s={state:'pregnant',unit:m.unit,n:m.n,w0:w0,cur:w,tri:triOfWeek(w),expired:!!w&&w>PREG_WEEKS,noDate:isNaN(days)||!w0}}
 else{const m0=(m.unit==='M'?m.n:0);const mo=isNaN(days)?m0:m0+Math.floor(days/30.4375);
  s={state:'breastfeeding',unit:m.unit,n:m.n,m0:m0,cur:mo,tri:0,expired:!!mo&&mo>BF_MONTHS,noDate:isNaN(days)||!m0}}
 if(m.closed){s.closedAt=m.closed;s.expired=true}        /* اتقفلت بالسجل: مش حالة حالية */
 return s}
/* آخر حالة اتقفلت (عشان الشاشة تقول اتقفلت في إمتى، والشيت يبقى مطابق) */
function pregClosed(p){
 const vs=(p&&p.visits)||[];let best=null;
 vs.forEach(v=>{const m=pregMarker(v);if(!m.state||!m.closed)return;const a=pregAnchor(v);if(!best||(a&&a>best.a))best={v:v,a:a,at:m.closed}});
 return best}
/* بتكتب الإغلاق على سطر Preg نفسه في ملاحظات الزيارة، وباقي الملاحظات زي ما هي */
function pregCloseNotes(n,ds){
 const s=String(n||'');
 const m=s.match(/^(\s*Preg:\s*(?:pregnant|breastfeeding)[^\n]*)$/mi);
 if(!m)return s;
 if(/closed\s*[0-9]{2}-[0-9]{2}-[0-9]{4}/i.test(m[1]))return s;
 return s.replace(m[1],m[1].replace(/\s+$/,'')+' \u2014 closed '+ds)}
function pregCurrent(p){                              /* الوضع الحالي للملف: من آخر زيارة فيها تسجيل */
 const vs=(p&&p.visits)||[];let best=null;
 vs.forEach(v=>{const m=pregMarker(v);if(!m.state)return;const a=pregAnchor(v);if(!best||(a&&a>best.a))best={v:v,a:a}});
 if(best){const s=pregNow(best.v);if(!s)return null;
  if(s.expired)return null;                           /* عدّت المدة → الحالة اتقفلت */
  return Object.assign({},s,{from:best.v})}
 const f=hxFlags(p&&p.hx);                            /* توافق قديم: من التاريخ المرضي */
 if(f.preg){const days=daysSinceIso((cairoStamp(p&&p.created)||'').slice(0,10));
  const w0=f.week||(f.tri?[9,20,33][Math.min(Math.max(f.tri,1),3)-1]:0);
  const w=(w0&&!isNaN(days))?w0+Math.floor(days/7):w0;
  if(w&&w>PREG_WEEKS)return null;
  return{state:'pregnant',unit:'W',n:w0,w0:w0,cur:w,tri:triOfWeek(w),legacy:true,noDate:!w0||isNaN(days)}}
 if(f.bf){const mo0=f.bfMon||0;const days=daysSinceIso((cairoStamp(p&&p.created)||'').slice(0,10));
  const mo=(mo0&&!isNaN(days))?mo0+Math.floor(days/30.4375):mo0;
  if(mo&&mo>BF_MONTHS)return null;
  return{state:'breastfeeding',m0:mo0,cur:mo,legacy:true,noDate:!mo0||isNaN(days)}}
 return null}
function pregVisitAr(v){const s=pregNow(v);if(!s)return '';
 if(s.state==='pregnant'){const own=s.w0?('أسبوع '+s.w0+(s.unit==='T'?' — ثلث '+s.n:'')+' في الزيارة'):'';
  if(s.expired)return 'حامل'+(own?' ('+own+')':'')+' — عدّى ٤٢ أسبوع، الحالة اتقفلت';
  if(s.cur&&s.w0&&s.cur!==s.w0)return 'حامل ('+own+') — دلوقتي أسبوع '+s.cur;
  return 'حامل'+(own?' ('+own+')':'')}
 const own=s.m0?('شهر '+s.m0+' في الزيارة'):'';
 if(s.expired)return 'مرضع'+(own?' ('+own+')':'')+' — عدّى ٢٤ شهر، الحالة اتقفلت';
 if(s.cur&&s.m0&&s.cur!==s.m0)return 'مرضع ('+own+') — دلوقتي شهر '+s.cur;
 return 'مرضع'+(own?' ('+own+')':'')}
async function pregClose(code){
 const p=findPatient(code);if(!p)return;
 const s=pregCurrent(p);
 const v=s&&s.from?s.from:((pregClosed(p)||{}).v||null);
 if(!v){toast('مفيش زيارة فيها تسجيل حمل أو رضاعة');return}
 if(v.pending||!v.id){toast('الزيارة دي لسه مش مرفوعة — استنى لما تترفع');return}
 const ds=fmtD(todayStr());
 const nn=pregCloseNotes(v.notes,ds);
 if(nn===String(v.notes||'')){toast('الحالة مقفولة بالفعل');return}
 try{
  const np=await server('apiUpdateVisit',p.clinic,p.code,v.id,{notes:nn},vBase(p,v));
  if(np&&np.conflict){confBar(p,v,np.fields,{eid:newEid(),key:'visit:'+p.clinic+':'+String(p.code).toUpperCase()+':'+v.id+':preg',kind:'visit',clinic:p.clinic,code:String(p.code).toUpperCase(),vid:v.id,fields:{notes:nn},base:null,ts:Date.now(),status:'pending',err:''});toast('الزيارة اتعدلت من جهاز تاني');return}
  if(np)replacePatient(np);
  try{await KV.set('db',DB)}catch(e){}
  render();toast('اتقفلت الحالة — اتسجلت في ملاحظات زيارة '+fmtD(v.d));
 }catch(e){errToast(e)}
}
function pregCurrentAr(s){if(!s)return '';
 if(s.state==='pregnant')return s.noDate?'حامل (بدون تاريخ بداية — محسوبة من التاريخ المرضي)':('حامل — أسبوع '+(s.cur||s.w0||'؟'));
 return s.noDate?'مرضع (بدون تاريخ بداية — محسوبة من التاريخ المرضي)':('مرضع — شهر '+(s.cur||s.m0||'؟'))}
function pregEn(v){const m=pregMarker(v);if(!m.state)return '';
 if(m.state==='pregnant'){const w=pregWeekOf(m);return 'Pregnant'+(w?' (week '+w+')':(m.unit==='T'?' (trimester '+m.n+')':''))}
 return 'Breastfeeding'+(m.unit==='M'&&m.n?' (month '+m.n+')':'')}
function pregAr(v){return pregVisitAr(v)}
function pregNoteLine(nf){if(!nf)return '';
 const st=nf.preg?('pregnant'+(nf.week?' (W'+nf.week+')':(nf.tri?' (T'+nf.tri+')':''))):(nf.bf?('breastfeeding'+(nf.mon?' (M'+nf.mon+')':'')):'');
 return st?'Preg: '+st:''}
function notesNoPreg(n){return String(n||'').split('\n').filter(l=>!/^\s*Preg:/i.test(l)).join('\n')}
function pregPrefill(p){const s=pregCurrent(p);if(!s)return{preg:false,bf:false,week:'',mon:''};
 if(s.state==='pregnant')return{preg:true,bf:false,week:(s.cur||s.w0||''),mon:''};
 return{preg:false,bf:true,week:'',mon:(s.cur||s.m0||'')}}
function vPregChg(code,which){const a=document.getElementById('vpreg'),b=document.getElementById('vbf');if(!a||!b)return;
 if(which==='preg'&&a.checked)b.checked=false;if(which==='bf'&&b.checked)a.checked=false;
 const w=document.getElementById('vpreg-w'),m=document.getElementById('vbf-w');
 if(w)w.style.display=a.checked?'block':'none';if(m)m.style.display=b.checked?'block':'none';
 vPregWarn(code);vSafetyRefresh(code);}
function pregWarnText(kind,n,dateIso){                       /* تنبيه بس — مش رفض */
 const max=kind==='preg'?PREG_WEEKS:BF_MONTHS;
 if(!n)return{t:'اكتب '+(kind==='preg'?'أسبوع الحمل':'شهر الرضاعة')+' عشان الحالة تتحسب صح',amber:false};
 if(n<1||n>max)return{t:'الرقم لازم يكون من ١ لـ'+max+' — تنبيه للعلم بس، مش رفض',amber:true};
 const days=daysSinceIso(dateIso);
 if(!isNaN(days)&&days>0){const adv=kind==='preg'?Math.floor(days/7):Math.floor(days/30.4375);const now=n+adv;
  if(now>max)return{t:'بالحساب من تاريخ الزيارة المدة دي خلصت فعلاً ('+(kind==='preg'?'أسبوع ':'شهر ')+now+') — الحالة هتتسجّل زي ما هي وهتتقفل تلقائياً. تنبيه للعلم، مش رفض.',amber:true}}
 return{t:'',amber:false}}
function pregPutWarn(id,kind,n,iso){const el=document.getElementById(id);if(!el)return;const r=pregWarnText(kind,n,iso);
 el.style.display=r.t?'block':'none';el.textContent=r.t;el.style.color=r.amber?'#b06a00':'#556'}
function vPregWarn(code){const dEl=document.getElementById('vd');const iso=dEl?parseD(dEl.value):'';
 const a=document.getElementById('vpreg'),b=document.getElementById('vbf');
 const w=+(document.getElementById('vpregw')||{}).value||0,m=+(document.getElementById('vbfm')||{}).value||0;
 pregPutWarn('vpreg-warn','preg',a&&a.checked?w:0,iso);
 pregPutWarn('vbf-warn','bf',b&&b.checked?m:0,iso);}
function evPregUI(v){const f=pregMarker(v);const w=pregWeekOf(f),mo=(f.state==='breastfeeding'&&f.unit==='M')?f.n:'';
 return `<label class="fl">حمل ورضاعة في الزيارة دي</label>
  <div class="chk-grid"><label class="chk"><input type="checkbox" id="evpreg" ${f.state==='pregnant'?'checked':''} onchange="evPregChg('preg')"> 🤰 حامل</label><label class="chk"><input type="checkbox" id="evbf" ${f.state==='breastfeeding'?'checked':''} onchange="evPregChg('bf')"> 🍼 مرضع</label></div>
  <div class="tribox" id="evpreg-w" style="display:${f.state==='pregnant'?'block':'none'}"><div class="tl">أسبوع الحمل (١–٤٢)</div>
   <input class="fi" type="number" inputmode="numeric" min="1" max="42" id="evpregw" value="${w||''}" dir="ltr" oninput="evPregWarn()" style="text-align:right">
   <div class="tw" id="evpreg-warn" style="display:none"></div></div>
  <div class="tribox" id="evbf-w" style="display:${f.state==='breastfeeding'?'block':'none'}"><div class="tl">شهر الرضاعة (١–٢٤)</div>
   <input class="fi" type="number" inputmode="numeric" min="1" max="24" id="evbfm" value="${mo||''}" dir="ltr" oninput="evPregWarn()" style="text-align:right">
   <div class="tw" id="evbf-warn" style="display:none"></div></div>`}
function evPregChg(which){const a=document.getElementById('evpreg'),b=document.getElementById('evbf');if(!a||!b)return;
 if(which==='preg'&&a.checked)b.checked=false;if(which==='bf'&&b.checked)a.checked=false;
 const w=document.getElementById('evpreg-w'),m=document.getElementById('evbf-w');
 if(w)w.style.display=a.checked?'block':'none';if(m)m.style.display=b.checked?'block':'none';
 evPregWarn();asChanged()}
function evPregWarn(){const dEl=document.getElementById('evd');const iso=dEl?parseD(dEl.value):'';
 const a=document.getElementById('evpreg'),b=document.getElementById('evbf');
 const w=+(document.getElementById('evpregw')||{}).value||0,m=+(document.getElementById('evbfm')||{}).value||0;
 pregPutWarn('evpreg-warn','preg',a&&a.checked?w:0,iso);
 pregPutWarn('evbf-warn','bf',b&&b.checked?m:0,iso)}
function evPregRead(v){const a=document.getElementById('evpreg'),b=document.getElementById('evbf');
 if(!a&&!b)return pregNoteLine(pregMarker(v));
 const w=+(document.getElementById('evpregw')||{}).value||0,m=+(document.getElementById('evbfm')||{}).value||0;
 return pregNoteLine({preg:!!(a&&a.checked),week:w,bf:!!(b&&b.checked),mon:m})}
function evPregWrite(f){const _pm=pregMarker(f);const _a=document.getElementById('evpreg'),_b=document.getElementById('evbf');
 if(_a)_a.checked=_pm.state==='pregnant';if(_b)_b.checked=_pm.state==='breastfeeding';
 const _w=document.getElementById('evpregw'),_m=document.getElementById('evbfm');
 if(_w)_w.value=pregWeekOf(_pm)||'';if(_m)_m.value=(_pm.state==='breastfeeding'&&_pm.unit==='M')?_pm.n:'';
 const ww=document.getElementById('evpreg-w'),mm=document.getElementById('evbf-w');
 if(ww)ww.style.display=_pm.state==='pregnant'?'block':'none';if(mm)mm.style.display=_pm.state==='breastfeeding'?'block':'none';
 evPregWarn()}
function setHxFlags(hx,f){const lines=(hx||'').split('\n').filter(l=>!/^(Pregnancy|Breastfeeding):/i.test(l.trim()));
 if(f.preg)lines.push('Pregnancy: yes'+(f.tri?` (trimester ${f.tri})`:''));
 if(f.bf)lines.push('Breastfeeding: yes');
 return lines.join('\n').trim();}
function allergyOf(hx){return (hx||'').split('\n').filter(l=>/allerg|حساس/i.test(l)).join(' ; ').replace(/^.*?Drug allergy:\s*/i,'');}
/* ================= الوزن التقديري والجرعة بالـmg/kg =================
   الوزن بيتقدّر من السن بس (APLS) — المعادلة في مكان واحد، لو اتغيرت تتغير من هنا بس:
   أقل من سنة: (الشهور + ٩) ÷ ٢ · من ١ لـ١٠ سنين: ٢ × (السن + ٤) · فوق ١٠: ٣ × السن + ٧
   أي حساب مبني عليه لازم يتكتب جنبه إنه تقدير من السن، مش وزن مقاس. */
const WT_RULE={
 under1:function(months){return (months+9)/2},
 y1to10:function(age){return 2*(age+4)},
 over10:function(age){return 3*age+7}};
/* مدى المعادلة: أقل من سنة · 1-10 سنين · أكبر من 10 (والنسخة اللي عندنا بتستخدم 3×السن+7 فوق 10).
   فوق 12 سنة مفيش تقدير — لازم وزن مقاس. التقدير مرجع مراجعة، مش جرعة ولا default. */
const WT_EST_MAX_AGE=12;
const AR_D='٠١٢٣٤٥٦٧٨٩';
function arNum(s){return String(s==null?'':s).replace(/[٠-٩]/g,d=>AR_D.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));}
/* رقم من أي كتابة: أرقام عربية/فارسية، الفاصلة العشرية العربية ٫ أو الفاصلة العادية، ومسافات أو حروف حواليه */
function numNorm(s){return arNum(s).replace(/[٫،,]/g,'.').replace(/[^0-9.\-]/g,'')}
function numOf(s){const v=parseFloat(numNorm(s));return isFinite(v)?v:null}
function fmtNum(x){return String(Math.round(x*10)/10);}
function estWeightKg(ageYears){
 const a=numOf(ageYears);
 if(!(a>0))return null;
 if(a>=WT_EST_MAX_AGE)return null; /* بره مدى المعادلة: مفيش تقدير */
 const w=a<1?WT_RULE.under1(a*12):(a<=10?WT_RULE.y1to10(a):WT_RULE.over10(a));
 return Math.round(w*10)/10;}
/* وزن الحالة: الوزن المكتوب في العلامات الحيوية لو موجود (أدق)، وإلا المقدّر من السن */
function vitWeight(txt){
 const m=String(txt||'').match(/Weight\s*([0-9٠-٩۰-۹.,٫]+)/i);
 const w=m?numOf(m[1]):null;
 return (w&&w>0)?w:null;}
function lastVit(p){
 const vs=((p&&p.visits)||[]).slice().sort((a,b)=>String(b&&b.d).localeCompare(String(a&&a.d)));
 for(const v of vs){if(vitWeight(v&&v.vit))return v.vit;}
 return '';}
function pedsAge(ageYears){
 const n=(ageYears===''||ageYears==null||numOf(ageYears)==null)?null:numOf(ageYears);
 return (n!=null&&n<15)?n:null;}
function weightFor(ageYears,vitText){
 /* الوزن وحساب الجرعة للأطفال بس: السن متسجل وأقل من ١٥. الكبار مفيش وزن ولا mg/kg ولا سم. */
 const an=pedsAge(ageYears);
 if(an==null)return null;
 const rec=vitWeight(vitText);
 if(rec)return{kg:rec,est:false,age:an};
 const kg=estWeightKg(ageYears);
 return kg?{kg:kg,est:true,age:an}:null;}
function wtTag(w){return w?(w.est?'مقدّر — مرجع مراجعة':'متسجل'):'';}
function wtTxt(w){return w?(fmtNum(w.kg)+' كجم '+(w.est?'مقدّر من السن (APLS) — تقديري للمراجعة، مش وزن مقاس ولا جرعة':'متسجل في العلامات الحيوية')):'';}
/* ---- تركيز المنتجات المركّبة: المكوّن اللي قاعدة الجرعة بتحسب عليه ----
   اسم المنتج المركّب بيقول المجموع (156 مجم/5 مل) والقاعدة بتحسب على الأموكسيسيلين.
   كل صف بمصدره؛ ok:false معناها «مراجعة» — مصدر مش نشرة شركة أو محسوب. */
const PROD_CONC=[
 {re:/augmentin\s*156\s*mg\s*\/?\s*5\s*ml/i,comp:'amoxicillin',mgPerMl:25,ok:false,
  src:'نشرة صيدلية مصرية (اطلاع ١٢/١٢/٢٠٢٦): ١٢٥ مجم أموكسيسيلين + ٣١٫٢٥ كلافولانيك لكل ٥ مل'},
 {re:/augmentin\s*312(\.5)?\s*mg\s*\/?\s*5\s*ml/i,comp:'amoxicillin',mgPerMl:50,ok:false,
  src:'محسوب: ٢٥٠ أموكسيسيلين + ٦٢٫٥ كلافولانيك لكل ٥ مل — مفيش نشرة'},
 {re:/augmentin\s*457\s*mg\s*\/?\s*5\s*ml/i,comp:'amoxicillin',mgPerMl:80,ok:true,
  src:'نشرة GSK: ٤٠٠ أموكسيسيلين + ٥٧ كلافولانيك لكل ٥ مل'},
 {re:/augmentin\s*duo\s*228/i,comp:'amoxicillin',mgPerMl:40,ok:true,
  src:'نشرة GSK: ٢٠٠ أموكسيسيلين + ٢٨٫٥ كلافولانيك لكل ٥ مل'},
 {re:/augmentin\s*es-?\s*600/i,comp:'amoxicillin',mgPerMl:120,ok:true,
  src:'FDA label (مراجعة ٧/٢٠٢٦): ٦٠٠ أموكسيسيلين + ٤٢٫٩ كلافولانيك لكل ٥ مل'},
 {re:/augmentin\s*62\.5\s*mg\s*\/\s*ml/i,comp:'amoxicillin',mgPerMl:50,ok:false,
  src:'محسوب: ٥٠ أموكسيسيلين + ١٢٫٥ كلافولانيك لكل مل — مفيش نشرة'},
 {re:/^(septazole\s*susp|septrin\s*200\s*\/\s*40)/i,comp:'cotrimoxazole',mgPerMl:48,ok:true,
  src:'FDA cotrimoxazole label: ٢٠٠ سلفاميثوكسازول + ٤٠ تريميثوبريم لكل ٥ مل (المجموع ٤٨ مجم/مل)'}
];
function prodConc(name){const s=String(name||'');for(const p of PROD_CONC){if(p.re.test(s))return p}return null}
let IN_PAD=false;
let REGPICK=(function(){try{return JSON.parse(localStorage.getItem('clinic_regpick_v1')||'{}')}catch(e){return{}}})();
function regSave(){try{localStorage.setItem('clinic_regpick_v1',JSON.stringify(REGPICK))}catch(e){}}
function regSet(name,k){REGPICK[nName(name)]=k;regSave();const l=document.getElementById('rxlist');if(l)l.innerHTML=rxListHTML()}
const VIALS=[
 {re:/(unasyn|unictam)\s*1\.5/i,g:1.5,dilMl:3.2,mgPerMl:375,ok:true,
  src:'UNASYN label (مراجعة ١١/٢٠٢٥): ١٫٥ جم + ٣٫٢ مل ماء معقم = ٣٧٥ مجم/مل، الحجم ~٤ مل'},
 {re:/(unasyn|unictam)\s*3\s*gm|(unasyn|unictam)\s*3\s*g\b/i,g:3,dilMl:6.4,mgPerMl:375,ok:true,
  src:'UNASYN label (مراجعة ١١/٢٠٢٥): ٣ جم + ٦٫٤ مل = ٣٧٥ مجم/مل، الحجم ~٨ مل'}
];
function vialFor(name){const s=String(name||'');for(const v of VIALS){if(v.re.test(s))return v}return null}
function isVial(name){return /\b(vial|amp|ampoule)\b/i.test(String(name||''))}
/* ---- قواعد الجرعة من ملف د. إبراهيم عاشور ٢٠١٣ (مصدر محلي مصري) ----
   قرار د. محمد: نشرت الشركة المصنعة هي المعتمدة في أي اختلاف.
   الملف المصري بيتعرض للمقارنة بس، ومش بيحرك الجرعة — إلا لدوا الليبل مش مغطيه. */
const DOSE_LOCAL=[
 {re:/^(prednisolone|prednisone)$/,kind:'conflict',note:'الملف ١–٢ مجم/كجم/يوم — الليبل ١–٢ مجم/كجم/يوم',min:1,max:2,freq:'مرة يوميًا',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Predsol syp 5mg/5ml: ١–٢ سم/كجم/يوم (≈١–٢ مجم/كجم/يوم)'},
 {re:/^metronidazole$/,kind:'conflict',note:'الملف ٥٠ مجم/كجم/يوم — الليبل ٣٥–٥٠',min:11.7,max:16.7,freq:'كل ٨ ساعات',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Flagyl syp 125mg/5ml: ٢ سم/كجم/يوم (≈٥٠ مجم/كجم/يوم) على ٣ جرعات'},
 {re:/^(salbutamol|albuterol)$/,kind:'conflict',note:'الملف ٠٫١ مجم/كجم/جرعة — الليبل ٠٫١ حتى ٠٫٢',min:0.1,max:0.1,freq:'كل ٨ ساعات',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Ventolin syp 2mg/5ml: الوزن/٤ سم للجرعة (≈٠٫١ مجم/كجم/جرعة)'},
 {re:/^metoclopramide$/,kind:'conflict',note:'الملف ≈٠٫١ مجم/كجم/يوم — الليبل ٠٫١ مجم/كجم للجرعة',min:0.025,max:0.033,freq:'٣–٤ مرات يوميًا',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Primperan syp 1mg/5ml: ٠٫٥ سم/كجم/يوم (≈٠٫١ مجم/كجم/يوم) على ٣–٤ جرعات'},
 {re:/^amoxicillin$/,kind:'conflict',note:'الملف ٦٠–٩٠ مجم/كجم/يوم والليبل ٢٠–٤٥',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Amoxicillin: ٦٠–٩٠ مجم/كجم/يوم على ٣ جرعات'},
 {re:/^(paracetamol|acetaminophen)$/,kind:'conflict',note:'الملف كل ٤–٦ ساعات (لحد ٩٠ مجم/كجم/يوم) والليبل كل ٦ ساعات بسقف ٧٥',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Paracetamol: ١٠–١٥ مجم/كجم/جرعة كل ٤–٦ ساعات'},
 {re:/^ibuprofen$/,kind:'conflict',note:'الملف ٣٠–٥٠ مجم/كجم/يوم والليبل ٥–١٠ للجرعة بسقف ٤٠',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Ibuprofen: ٣٠–٥٠ مجم/كجم/يوم على ٣ جرعات'},
 {re:/^nitrofurantoin$/,kind:'conflict',note:'الملف على جرعتين والليبل على ٤ (نفس المجموع اليومي)',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Nitrofurantoin: ٥–٧ مجم/كجم/يوم على جرعتين'},
 {re:/^ondansetron$/,kind:'conflict',note:'الملف شرائح ٢/٤/٨ مجم والليبل ٠٫١٥ مجم/كجم',
  src:'ملف د. إبراهيم عاشور ٢٠١٣ — Zofran: ٨–١٥ كجم ٢ مجم · ١٥–٣٠ كجم ٤ مجم · أكثر من ٣٠ كجم ٨ مجم'}
];
/* التركيز من اسم الدوا: mg لكل وحدة (تابليت/كبسولة/أمبول) أو mg لكل مل.
   الاسم المركّب (10/40/25mg) أو اللي مش واضح بيرجع null — مفيش تخمين. */
function drugStrength(name){
 const pc=prodConc(name);
 if(pc)return{mgPerMl:pc.mgPerMl,comp:pc.comp,prod:true,ok:pc.ok,src:pc.src,raw:pc.comp};
 const s=arNum(name).toLowerCase();
 /* التركيز المئوي في الأشكال السائلة: ١٪ = ١ جم في ١٠٠ مل = ١٠ مجم/مل · فـ0.1% = ١ مجم/مل */
 const pct=s.match(/([\d.]+)\s*%/);
 if(pct&&/ml|syrup|syp|susp|suspension|solution|sol|drops?|elixir|lotion/.test(s)){
  const pv=parseFloat(pct[1]);
  if(pv>0&&pv<=100)return{mgPerMl:pv*10,pct:pv,raw:pct[0]+' = '+fmtNum(pv*10)+' مجم/مل'};
 }
 if(/\/\s*[\d.]+\s*(mg|mcg|gm|g)\b/.test(s)&&!/ml/.test(s))return null;
 const toMg=(v,u)=>(u==='gm'||u==='g')?v*1000:((u==='mcg'||u==='µg'||u==='ug')?v/1000:v);
 let m=s.match(/([\d.]+)\s*(mg|mcg|gm|g)\s*\/\s*([\d.]+)\s*ml/);
 if(m)return{mgPerMl:toMg(parseFloat(m[1]),m[2])/parseFloat(m[3]),raw:m[0]};
 m=s.match(/([\d.]+)\s*(mg|mcg|gm|g)\s*\/\s*ml/);
 if(m)return{mgPerMl:toMg(parseFloat(m[1]),m[2]),raw:m[0]};
 m=s.match(/([\d.]+)\s*(mg|mcg|gm|g)\s*\/\s*([\d.]*)\s*(?:l|lt|lit|litre|liter)\b/);
 if(m){const per=parseFloat(m[3]||'1')*1000;if(per>0)return{mgPerMl:toMg(parseFloat(m[1]),m[2])/per,raw:m[0]};}
 m=s.match(/([\d.]+)\s*(mg|mcg|gm|g)/);
 if(m)return{mgPerUnit:toMg(parseFloat(m[1]),m[2]),raw:m[0]};
 return null;}
/* الكمية من خانة الجرعة: مل، أو عدد وحدات */
function doseAmount(txt){
 const s=arNum(txt).toLowerCase().trim();
 if(!s)return null;
 let m=s.match(/([\d.]+)\s*(ml|سم|مل|cc)/);
 if(m)return{ml:parseFloat(m[1]),raw:m[0]};
 m=s.match(/([\d.]+)\s*(tab|tabs|cap|caps|قرص|اقراص|أقراص|كبسولة|كبسولات|vial|amp|ampoule|فيال|امبول|sachet)/);
 if(m)return{n:parseFloat(m[1]),raw:m[0]};
 m=s.match(/^\s*([\d.]+)\s*$/);
 if(m)return{n:parseFloat(m[1]),raw:m[0]};
 return null;}
/* الجرعة بالملليجرام من اللي مكتوب فعلاً (تركيز × كمية) — null لو مش قادر يحسب */
function mgPerDose(name,doseTxt){
 const st=drugStrength(name),am=doseAmount(doseTxt);
 if(!st||!am)return null;
 if(st.mgPerMl!=null&&am.ml!=null)return{mg:st.mgPerMl*am.ml,txt:fmtNum(st.mgPerMl)+' mg/ml × '+fmtNum(am.ml)+' ml'};
 if(st.mgPerUnit!=null&&am.n!=null)return{mg:st.mgPerUnit*am.n,txt:fmtNum(st.mgPerUnit)+' mg × '+fmtNum(am.n)};
 return null;}
/* السطر اللي بيتعرض جنب كل دوا: mg/kg من الحساب — من غير أي حكم */
function mgkgLine(name,doseTxt,w){
 if(drugUnconfirmed(name))return '';
 if(!w)return '';
 const r=mgPerDose(name,doseTxt);if(!r)return '';
 return '≈ '+fmtNum(r.mg/w.kg)+' mg/kg ('+fmtNum(r.mg)+' mg ÷ '+fmtNum(w.kg)+' kg '+wtTag(w)+')';}
/* مدى الجرعة المرجعي — كل مدخل معاه مصدره ولينكه في src/url.
   max = أقصى mg/kg للجرعة الواحدة · maxAbs = أقصى mg للجرعة الواحدة (لو المصدر بيحددها).
   اللي src بتاعه فاضي أو «مش متحقق» يطلع «مراجعة» — مش «زائد».
   الأرقام دي محوّلة من جداول المصدر نفسه (mg/kg/يوم ÷ عدد الجرعات) أو مكتوبة عنده صريح. */
const DOSE_RULES=[
 /* --- توسيع جدول الأطفال: كل صف بمصدره ومداه وعدد جرعاته --- */
 {re:/^(amoxicillin.*clavulan|amoxicillin and clavulanate|co-amoxiclav|clavulan)/,max:45,maxAbs:1000,
  regimens:[{k:'mild',t:'بسيط/متوسط ٢٥',perKgDay:25,doses:2},{k:'sev',t:'شديد/أذن ٤٥',perKgDay:45,doses:2},
   {k:'es',t:'ES-600 ٩٠',perKgDay:90,doses:2},{k:'neo',t:'حديث الولادة ٣٠',perKgDay:30,doses:2,maxAge:0.25}],
  regSrc:'نشرة GSK: ٢٥ مجم/كجم/يوم للبسيط و٤٥ للشديد على جرعتين · FDA label ٧/٢٠٢٦: ٩٠ للـES-600 · Augmentin label ٥/٢٠٢٤: ٣٠ لحديث الولادة',
  src:'FDA label — amoxicillin/clavulanate: 90 mg/kg/يوم من مكوّن الأموكسيسيلين على جرعتين كل 12 ساعة للأطفال ≤40 كجم (45 mg/kg للجرعة) وأقصى 1000 مجم للجرعة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b86913-50c8-443f-8467-f4f499d358af'},
 {re:/^clarithromycin/,max:7.5,maxAbs:500,
  src:'FDA label — clarithromycin: 15 mg/kg/يوم على جرعتين كل 12 ساعة (7.5 mg/kg للجرعة) بحد أقصى 500 مجم للجرعة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0be243c6-de02-45dd-8210-cab1bbc8dfa7'},
 {re:/^nitrofurantoin/,max:1.75,maxAbs:100,minAge:0.08,minAgeWhy:'ممنوع تحت شهر',
  src:'FDA label — nitrofurantoin: 5-7 mg/kg/يوم على 4 جرعات (1.25-1.75 mg/kg للجرعة)، وجرعة الكبار 100 مجم 4 مرات، وممنوع تحت شهر',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04af8b73-7e15-7da8-e063-6294a90af284'},
 {re:/^diphenhydramine/,max:1.25,maxAbs:50,minAge:4,minAgeWhy:'الليبل بيقول ممنوع تحت 4 سنين',
  src:'FDA labels — diphenhydramine: 5 mg/kg/24 ساعة على جرعات كل 6 ساعات (1.25 mg/kg للجرعة)، وليبل شراب الأطفال ممنوع تحت 4 سنين و4-11 سنة 5-10 مل',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00f862aa-6917-45c7-b6aa-1bebb0a45e14'},
 {re:/^loratadine/,maxAbs:10,minAge:6,minAgeWhy:'الليبل بيقول استشر طبيب تحت 6 سنين',
  src:'FDA OTC label — loratadine: 10 مجم مرة يوميًا من 6 سنين، وأقل من 6 سنين استشر طبيب',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0038bc38-c205-4d8d-ab78-1abbcd76829e'},
 {re:/^desloratadine/,maxAbs:5,minAge:12,minAgeWhy:'مفيش جرعة معتمدة تحت 12 سنة',
  src:'FDA label — desloratadine: 5 مجم مرة يوميًا من 12 سنة، وأقل من 12 مفيش جرعة معتمدة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0fe374d0-c14b-4102-b568-eb79165fc7ef'},
 {re:/^pseudoephedrine/,minAge:12,minAgeWhy:'الليبل بيقول ممنوع تحت 12 سنة',
  src:'FDA OTC label — pseudoephedrine: ممنوع في الأطفال أقل من 12 سنة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00a8327b-41f0-4498-ad13-331256b539f9'},
 {re:/^guaifenesin/,minAge:4,minAgeWhy:'الليبل بيقول ممنوع تحت 4 سنين',
  src:'FDA OTC label — guaifenesin: ممنوع تحت 4 سنين، و4-5 سنين 2.5 مل كل 4 ساعات، و6-11 سنة 5 مل كل 4 ساعات',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004d12e1-6e3d-84c8-e063-6394a90aa653'},
 {re:/^chlorpheniramine/,maxAbs:4,minAge:12,minAgeWhy:'الليبل بيقول استشر طبيب تحت 12 سنة',
  src:'FDA OTC label — chlorpheniramine: 4 مجم كل 4-6 ساعات من 12 سنة (حد 24 مجم/يوم)، وأقل من 12 سنة استشر طبيب',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01a1a91e-04ba-4526-8946-10483932b30c'},
 {re:/^dicyclomine/,minAge:0.5,minAgeWhy:'الليبل بيمنعه تحت 6 شهور',
  src:'FDA label — dicyclomine: ممنوع في الأطفال أقل من 6 شهور',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01413a77-48f8-1a8a-e063-6394a90ae494'},
 {re:/^omeprazole/,bands:[[20,10],[999,20]],maxAbs:20,minAge:2,minAgeWhy:'الليبل بيدي جرعات بالوزن من سنتين',
  src:'FDA label — omeprazole: جرعة بالوزن من سنتين — أقل من 20 كجم 10 مجم مرة يوميًا، و20 كجم أو أكثر 20 مجم',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0344268f-d8e6-48d5-b1e1-f750ed1d8a52'},
 {re:/^esomeprazole/,maxAbs:40,minAge:12,minAgeWhy:'الليبل بيبدأ من 12 سنة',
  src:'FDA label — esomeprazole: من 12-17 سنة 20-40 مجم مرة يوميًا حسب الحالة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=009794ae-8199-4176-9dc6-4c5e752d845c'},
 {re:/^montelukast/,ageBands:[[5,4],[14,5],[999,10]],maxAbs:10,minAge:0.5,minAgeWhy:'مفيش بيانات كفاية تحت 6 شهور',
  src:'FDA label — montelukast: 4 مجم (2-5 سنين) · 5 مجم (6-14 سنة) · 10 مجم (15 سنة وأكثر)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04b3faff-1ea1-4d2a-aa31-9d6e742e1759'},
 {re:/^(paracetamol|acetaminophen)/,max:15,maxAbs:1000,maxDay:75,maxDayAbs:4000,src:'FDA label — acetaminophen: 15 mg/kg q6h، حد 75 mg/kg/يوم (وأقصى ٤ جم/يوم)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f67c1bd-915b-4681-88dd-22f5154a80b3'},
 {re:/^ibuprofen/,max:10,maxAbs:400,maxDay:40,maxDayAbs:2400,src:'FDA OTC children\u2019s ibuprofen dosing chart (5-10 mg/kg للجرعة، وأقصى ٤٠ مجم/كجم/يوم)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=009dde4c-d944-4206-8c9f-35bc8fd92715'},
 {re:/^ampicillin/,max:50,maxAbs:3000,minAge:1,minAgeWhy:'النشرة فيها جرعة من سنة وأكبر بس',vial:true,
  src:'UNASYN label (مراجعة ١١/٢٠٢٥) — ٣٠٠ مجم/كجم/يوم إجمالي (٢٠٠ أمبيسيلين + ١٠٠ سلباكتام) وريد كل ٦ ساعات = ٥٠ مجم/كجم للجرعة، وأقصى ٣ جم للجرعة، وسلباكتام أقصى ٤ جم/يوم، والعضل في الأطفال مش متحقق',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=155c7ec0-5862-404f-b1d0-f278f8a8bbda'},
 {re:/^amoxicillin/,max:30,maxAbs:1000,src:'FDA label — amoxicillin: 20-45 mg/kg/يوم مقسّمة كل 8-12 ساعة (والجرعة العالية في التهاب الأذن 90 mg/kg/يوم)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00fbd46e-05fd-4f8a-9f59-a7a4d01c8e54'},
 {re:/^azithromycin/,max:30,maxAbs:1500,src:'FDA label — azithromycin: 10 mg/kg يوم 1 ثم 5 mg/kg، أو 30 mg/kg جرعة واحدة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003307c5-3f73-4a5d-a704-bfdea3c656e8'},
 {re:/^oseltamivir/,max:3,maxAbs:75,bands:[[15,30],[23,45],[40,60],[999,75]],src:'FDA label — oseltamivir: جدول الوزن ≤15 كجم 30 مجم · 15.1-23 كجم 45 · 23.1-40 كجم 60 · أكثر من 40 كجم 75 مجم (وأقل من سنة 3 mg/kg)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=005b2784-e410-a50c-e063-6394a90a881c'},
 {re:/^cefixime/,bands:[[7.5,50],[10,80],[12.5,100],[20.5,150],[28,200],[33,250],[40,300],[45,350],[999,400]],maxAbs:400,
  src:'FDA label — cefixime: جدول الوزن (5-7.5 كجم 50 مجم/يوم · 7.6-10 كجم 80 · 10.1-12.5 كجم 100 · 12.6-20.5 كجم 150 · 20.6-28 كجم 200 · 28.1-33 كجم 250 · 33.1-40 كجم 300 · 40.1-45 كجم 350 · أكبر من 45 كجم 400)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=068e6edd-a5fe-40d8-8dcf-ac82b78dced4'},
 {re:/^ondansetron/,max:0.15,maxAbs:16,src:'FDA label — ondansetron: 0.15 mg/kg للجرعة (أقصى 16 مجم للجرعة)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a44601b-c31c-4779-a688-28cc4cc75e8b'},
 {re:/^metoclopramide/,max:0.15,maxAbs:10,src:'FDA label — metoclopramide: 0.1 mg/kg للجرعة في الأطفال أقل من 6 سنين',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=146803a1-199d-4789-b128-e974bdd03322'},
 {re:/^prednisolone|^prednisone/,max:2,maxAbs:60,src:'FDA label — prednisolone: 1-2 mg/kg/يوم كجرعة واحدة أو مقسمة (مدى 0.14-2 mg/kg/يوم)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14b7f41b-4df1-42cb-bd1b-c74b28de2670'},
 {re:/^(salbutamol|albuterol)/,max:0.2,maxAbs:4,src:'FDA label — albuterol syrup للأطفال 2-5 سنين: 0.1 mg/kg 3 مرات، وتزيد لـ0.2 mg/kg بحد أقصى 4 مجم للجرعة',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=378461f2-7271-44a3-9da3-b39970b65d3a'},
 {re:/^(cotrimoxazole|sulfamethoxazole|trimethoprim)/,max:24,maxAbs:960,src:'FDA label — cotrimoxazole: 40 mg/kg سلفاميثوكسازول + 8 mg/kg تريميثوبريم في اليوم على جرعتين (≈24 mg/kg للجرعة من الملح الكلي)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=079c828c-148f-45b9-966e-d8906043b2a2'},
 {re:/^cetirizine/,max:0.5,maxAbs:10,maxDayAbs:10,src:'FDA OTC children\u2019s cetirizine: 2.5 مجم من 2 لأقل من 6 سنين (بحد 5 مجم/24 ساعة)، و5-10 مجم من 6 سنين',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=013ce40e-37c9-4b84-b530-ed895f60ce0e'},
 {re:/^metronidazole/,max:17,maxAbs:null,src:'FDA label — metronidazole للأطفال: 35-50 mg/kg/24 ساعة على 3 جرعات (أقصى 16.7 mg/kg للجرعة)',
  url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02046a22-a5eb-4bb7-bec7-e5a2aa55e142'}];
/* المادة الفعالة للدوا من قايمة الأدوية — عشان القاعدة تتطابق مع الـgeneric مش اسم التجاري */
function itemIngs(name){
 const d=DRUGS.find(x=>x.n===name);
 return d?(_ings(_gen(d)).length?_ings(_gen(d)):[String(name).toLowerCase()]):[String(name).toLowerCase()];}
function doseRuleFor(name){
 const ings=itemIngs(name);
 for(const row of DOSE_RULES){for(const g of ings){if(row.re.test(g))return row;}}
 return null;}
/* مدى mg/kg والتكرار لكل مادة — من نفس مصدر الصف في DOSE_RULES.
   المفتاح أول جزء من نص المصدر. min=أقل mg/kg للجرعة (null لو المصدر بيدي رقم واحد). */
const DOSE_META=[
 ['amoxicillin/clavulanate',null,'كل 12 ساعة'],
 ['UNASYN label',null,'كل ٦ ساعات'],
 ['amoxicillin: 20-45',20,'كل 8-12 ساعة'],
 ['acetaminophen',10,'كل 4-6 ساعات'],
 ['ibuprofen',5,'كل 6-8 ساعات'],
 ['azithromycin',10,'مرة يوميًا'],
 ['oseltamivir',null,'كل 12 ساعة'],
 ['cefixime',null,'مرة يوميًا'],
 ['ondansetron',null,''],
 ['metoclopramide',0.1,''],
 ['prednisolone',1,'مرة يوميًا'],
 ['albuterol syrup',0.1,'3 مرات يوميًا'],
 ['cotrimoxazole',null,'كل 12 ساعة'],
 ['cetirizine',null,'مرة يوميًا'],
 ['metronidazole',11.7,'كل 8 ساعات'],
 ['clarithromycin',null,'كل 12 ساعة'],
 ['nitrofurantoin',1.25,'4 مرات يوميًا'],
 ['diphenhydramine',null,'كل 4-6 ساعات'],
 ['loratadine',null,'مرة يوميًا'],
 ['desloratadine',null,'مرة يوميًا'],
 ['pseudoephedrine',null,'كل 12 ساعة'],
 ['guaifenesin',null,'كل 4 ساعات'],
 ['chlorpheniramine',null,'كل 4-6 ساعات'],
 ['dicyclomine',null,''],
 ['omeprazole',null,'مرة يوميًا'],
 ['esomeprazole',null,'مرة يوميًا'],
 ['montelukast',null,'مرة يوميًا قبل النوم']];
function doseMeta(row){
 if(!row||!row.src)return{min:null,freq:''};
 for(const m of DOSE_META){if(row.src.indexOf(m[0])>=0)return{min:m[1],freq:m[2]};}
 return{min:null,freq:''};}
/* الحجم بالسم على الوزن — أطفال بس، وبشروط:
   (١) الدوا له regimen واحد واضح في المرجع (مش أكتر من نظام)
   (٢) التركيز مقروء من اسم المنتج بالظبط (مفيش تبديل شكل أو تركيز)
   (٣) الوزن مقاس ومسجل — التقدير مش كفاية لرقم سم جاهز
   (٤) الحد الأقصى للجرعة معروف في المرجع
   أي شرط ناقص → «محتاج بيانات» وسرد اللي ناقص، من غير أي رقم مخترع. */
const DOSE_MULTI=['azithromycin','oseltamivir'];
function localFor(name){
 const ings=(typeof itemIngs==='function')?itemIngs(name):[String(name||'').toLowerCase()];
 for(const L of DOSE_LOCAL){for(const g of ings){if(L.re.test(g))return L}}
 return null;
}
function regLineDose(name,w,row,st){
 const a=(w.age!=null&&!isNaN(Number(w.age)))?Number(w.age):null;
 const opts=row.regimens.filter(r=>r.maxAge==null||(a!=null&&a<r.maxAge));
 const pick=REGPICK[nName(name)]||'';
 const rev=st.ok?'':' · <span style="color:#b45309">التركيز ده مراجعة مش نشرة</span>';
 if(!pick){
  const sel=IN_PAD?'':`<select onchange="regSet('${String(name).replace(/'/g,"\\'")}',this.value)" style="font-size:11px;margin-top:3px;max-width:100%"><option value="">اختار نظام الجرعة…</option>${opts.map(o=>`<option value="${o.k}">${esc(o.t)} مجم/كجم/يوم</option>`).join('')}</select>`;
  return `<span style="color:#b45309">محتاج نظام جرعة: ${opts.map(o=>esc(o.t)+' مجم/كجم/يوم').join(' · ')} — مش هطلع رقم سم قبل ما تختار</span>`+sel;
 }
 const o=opts.find(x=>x.k===pick)||opts[0];
 let mg=o.perKgDay/o.doses*w.kg;
 const cap=row.maxAbs!=null&&mg>row.maxAbs;
 if(cap)mg=row.maxAbs;
 const r1=x=>fmtNum(Math.round(x*10)/10);
 const ml=r1(mg/st.mgPerMl);
 const freqTxt=o.doses===1?'مرة يوميًا':(o.doses===2?'كل ١٢ ساعة':(o.doses===3?'كل ٨ ساعات':('كل '+Math.round(24/o.doses)+' ساعة')));
 if(w.est)return '<span style="color:#b45309">محتاج وزن مقاس بالكيلو — الوزن ده مقدّر من السن ('+fmtNum(w.kg)+' كجم) ومش هطلع حجم بالسم عليه. المرجع: '+esc(o.t)+' مجم/كجم/يوم على '+o.doses+' جرعات ('+freqTxt+') · الجرعة الواحدة تبقى ≈ '+fmtNum(Math.round(mg))+' مجم لو الوزن '+fmtNum(w.kg)+' كجم — تتأكد بعد ما توزنه</span>'+rev;
 return 'الحجم على '+fmtNum(w.kg)+' كجم ('+(w.est?'الوزن مقدّر من السن':'متسجل')+') — '+esc(o.t)+' مجم/كجم/يوم: <b>'+ml+' سم</b> للجرعة ('+fmtNum(Math.round(mg))+' مجم من '+esc(st.comp||'المكوّن الفعّال')+') '+freqTxt+(cap?' · اتحددت بأقصى '+fmtNum(row.maxAbs)+' مجم للجرعة':'')+rev;
}
const ADULT_AGE=15;                                  /* الطفل تحت ١٥ — فوق كده مفيش قواعد أطفال */
function ageNum(w){const v=w?w.age:null;if(v==null||String(v).trim()==='')return null;const a=Number(v);return (!isNaN(a)&&a>=0&&a<130)?a:null}
function isAdult(w){const a=ageNum(w);return a!=null&&a>=ADULT_AGE}
function noAge(w){return ageNum(w)==null}
function vialLine(name,w,row){
 if(isAdult(w))return '<span style="color:#b45309">بالغ (١٥ سنة أو أكثر) — الجرعة دي محسوبة بقواعد أطفال. جرعة البالغ من النشرة.</span>';
 if(noAge(w))return '<span style="color:#b45309">محتاج سن — من غير سن مفيش حساب جرعة أطفال</span>';
 const a=(w.age!=null&&!isNaN(Number(w.age)))?Number(w.age):null;
 if(a!=null&&a<1)return '<span style="color:#b45309">مراجعة — النشرة فيها جرعة من سنة وأكبر بس، مفيش جرعة معتمدة تحت سنة</span>';
 const v=vialFor(name);
 const im=/i\.?\s?m\b/i.test(String(name));
 if(!v)return '<span style="color:#b45309">مراجعة — قوة الفيال وحجم ماء الحل مش في المصدر عندنا</span>';
 const perKg=row.max||50;
 let mg=perKg*w.kg;
 const cap=row.maxAbs!=null&&mg>row.maxAbs;
 if(cap)mg=row.maxAbs;
 const r1=x=>fmtNum(Math.round(x*10)/10);
 const ml=r1(mg/v.mgPerMl);
 return 'الجرعة على '+fmtNum(w.kg)+' كجم ('+(w.est?'الوزن مقدّر من السن':'متسجل')+'): <b>'+fmtNum(Math.round(mg))+' مجم</b> = <b>'+ml+' مل</b> من الفيال المحلول ('+v.mgPerMl+' مجم/مل) وريد كل ٦ ساعات، بعد تخفيف في ٥٠–١٠٠ مل وتسريب ١٥–٣٠ دقيقة'+(cap?' · اتحددت بأقصى '+fmtNum(row.maxAbs)+' مجم':'')+(im?' · <span style="color:#b45309">العضل في الأطفال مش متحقق — وريد بس</span>':'')+' · '+esc(v.src);
}
/* ---- أشكال/تركزات تانية مسجلة لنفس المادة ----
   لو التركيز مش مقروء، منقفلش الباب: بنعرض اللي مسجل فعلاً في القايمة ويختار منه. */
/* ليه مفيش حجم بالسم — سطر واحد بيقول السبب الحقيقي، مش «مش متاح» مبهمة */
function strengthWhy(name){
 const s=arNum(String(name||'')).toLowerCase();
 const mass=/(^|[^a-z])(mg|mcg|gm|g)\b/.test(s), vol=/(^|[^a-z])(ml|cc|l)\b/.test(s), iu=/\biu\b|i\.u/.test(s), pct=/%/.test(s);
 const unit=/sachet|granul|eff|supp|vial|amp/.test(s);
 if(iu&&!mass)return 'التركيز مكتوب بالوحدة الدولية (IU) — مفيش تحويل معتمد لمجم';
 if(mass&&!vol)return 'التركيز لكل كيس/قرص مش لكل مل — مفيش حساب بالسم';
 if(mass&&vol)return 'مكتوب مجم وحجم بس مش بصيغة تركيز (مثال: ٥٠ مجم للزجاجة) — محتاج تركيز صريح';
 if(pct)return 'نسبة مئوية على شكل مش سائل — مفيش تحويل لمجم/مل';
 if(vol)return 'المكتوب حجم الزجاجة بس ومفيش تركيز — من غير تركيز مفيش حساب بالسم';
 if(unit)return 'الشكل بكيس/قرص من غير تركيز سائل';
 return 'مفيش أي تركيز في الاسم';
}
function drugSiblings(name){
 const d=drugByExactName(name);
 const g=d?_gen(d):'';
 const ing=String(g||'').toLowerCase().trim();
 const brand=nName(name).split(' ')[0]||'';
 const out=[];
 for(const x of DRUGS){
  if(!x||!x.n)continue;
  if(nName(x.n)===nName(name))continue;
  const xg=String(_gen(x)||'').toLowerCase().trim();
  const hit=ing?(xg&&xg===ing):(!!brand&&nName(x.n).split(' ')[0]===brand);
  if(!hit)continue;
  out.push(x);if(out.length>=8)break;
 }
 return out}
function useDrugForm(from,to){
 let done=false;
 const swap=arr=>{for(const it of arr){if(it&&it.n===from){it.n=to;it.d='';it.unc=0;done=true;return}}};
 try{if(typeof rxItems!=='undefined'&&Array.isArray(rxItems))swap(rxItems)}catch(e){}
 try{if(typeof npvRx!=='undefined'&&Array.isArray(npvRx))swap(npvRx)}catch(e){}
 try{if(document.getElementById('rxlist'))document.getElementById('rxlist').innerHTML=rxListHTML()}catch(e){}
 try{if(document.getElementById('npvrxlist'))npvRxHTML()}catch(e){}
 toast(done?('اتكتب في السطر: '+to):'مش لاقي السطر');
}
function formPickHTML(name){
 const sib=drugSiblings(name);
 if(!sib.length)return '<div style="font-size:11.5px;color:#7c2d12">مفيش شكل أو تركيز تاني مسجل لنفس المادة في القايمة</div>';
 const a=String(name).replace(/'/g,"\\'");
 return '<div style="font-size:11.5px;color:#0b6e5d;font-weight:700;margin-top:3px">اختار الشكل المسجل — هيتكتب في الروشتة زي ما هو:</div>'+
  sib.map(x=>{const b=String(x.n).replace(/'/g,"\\'");
   return '<button type="button" class="chipbtn" style="margin:3px 3px 0 0" onclick="useDrugForm(\''+a+'\',\''+b+'\')">'+esc(x.n)+'</button>'}).join('');
}
function syrLine(name,w){
 if(drugUnconfirmed(name))return '';
 if(!w)return '';
 if(isAdult(w))return '<span style="color:#b45309">بالغ (١٥ سنة أو أكثر) — القواعد المسجلة كلها جرعات أطفال (مجم/كجم)، ومش هطبّق رقم أطفال على بالغ. جرعة البالغ من النشرة.</span>';
 if(noAge(w))return '<span style="color:#b45309">محتاج سن — من غير سن مفيش حساب جرعة أطفال</span>';
 const row=doseRuleFor(name);
 if(!row)return '<span style="color:#7c2d12">الجرعة محتاجة مرجع — مفيش حد مرجعي متحقق للدوا ده</span>';
 if(row.vial||isVial(name))return vialLine(name,w,row);
 const st=drugStrength(name);
 if(!st||!st.mgPerMl){
  const why=st?('المسجل أقراص/كبسولات — مفيش تحويل لشراب'):strengthWhy(name);
  return '<div style="color:#7c2d12">مفيش حجم بالسم — '+why+'</div>'+formPickHTML(name);
 }
 if(row.regimens)return regLineDose(name,w,row,st);
 const missing=[];
 if(DOSE_MULTI.some(k=>(row.src||'').indexOf(k)>=0))missing.push('دواعي الاستخدام ونظام الجرعة (المرجع فيه أكتر من نظام)');
 if(row.maxAbs==null&&!(row.bands||row.ageBands))missing.push('الحد الأقصى للجرعة');
 if(missing.length)return '<span dir="rtl" style="color:#b45309">محتاج بيانات: '+missing.join(' · ')+' — مش هطلع رقم سم جاهز للوصفة</span>';
 const a=(w.age!=null&&!isNaN(Number(w.age)))?Number(w.age):null;
 let lo=null,hi=null,mgAbs=null;
 if(row.bands){for(const b of row.bands){if(w.kg<=b[0]){mgAbs=b[1];break;}}}
 else if(row.ageBands&&a!=null){for(const b of row.ageBands){if(a<=b[0]){mgAbs=b[1];break;}}}
 const meta=doseMeta(row);
 if(mgAbs==null){hi=row.max;lo=meta.min;}
 let freq=meta.freq, srcTxt=row.src, localTag='', localNote='';
 const loc=localFor(name);
 if(loc){
  if(loc.kind==='use'){
   if(mgAbs==null){hi=loc.max;lo=(loc.min!=null?loc.min:lo);}
   freq=loc.freq||freq; srcTxt=loc.src; localTag=' · <span style="color:#0b6e5d">مصدر محلي</span>';
  }else{
   localNote=' · <span style="color:#b45309">المرجع المعتمد: الليبل — ملف ٢٠١٣ للمقارنة: '+esc(loc.note||'')+'</span>';
  }
 }
 const r1=x=>fmtNum(Math.round(x*10)/10);
 if(w.est){
  const ref=(mgAbs!=null?('الجرعة المرجعية ≈ '+fmtNum(mgAbs)+' مجم للجرعة'):(hi!=null?('المرجع '+fmtNum(lo!=null?lo:hi)+'–'+fmtNum(hi)+' مجم/كجم للجرعة'):('المرجع: '+String(row.src||''))));
  let estVol='';
  if(mgAbs!=null)estVol=r1(mgAbs/st.mgPerMl)+' سم';
  else if(row.maxAbs!=null&&hi==null)estVol=r1(row.maxAbs/st.mgPerMl)+' سم';
  else if(hi!=null){
   const loMl=lo!=null?r1(lo*w.kg/st.mgPerMl):null,hiMl=r1(hi*w.kg/st.mgPerMl);
   estVol=(loMl&&loMl!==hiMl)?(loMl+'–'+hiMl+' سم'):('لحد '+hiMl+' سم');
  }
  return '<span style="color:#b45309">الوزن مقدّر من السن ('+fmtNum(w.kg)+' كجم)'+(estVol?' — الحجم التقديري <b>'+estVol+'</b>':'')+' · '+esc(ref)+(freq?' · '+freq:' · <span style="color:#b45309">التردد غير مذكور في المصدر — راجع النشرة</span>')+' · الوزن التقديري مش بديل عن الوزن المقاس، راجع الجرعة بعد ما توزنه</span>';
 }
 let volTxt='';
 if(mgAbs!=null)volTxt=r1(mgAbs/st.mgPerMl)+' سم';
 else if(row.maxAbs!=null&&hi==null)volTxt=r1(row.maxAbs/st.mgPerMl)+' سم';
 else if(hi!=null){
  const loMl=lo!=null?r1(lo*w.kg/st.mgPerMl):null,hiMl=r1(hi*w.kg/st.mgPerMl);
  volTxt=(loMl&&loMl!==hiMl)?(loMl+'–'+hiMl+' سم'):('لحد '+hiMl+' سم');
 } else return '<span style="color:#b45309">محتاج بيانات: مفيش مدى mg/kg مسند — مش هطلع رقم سم جاهز للوصفة</span>';
 let s='الحجم على '+fmtNum(w.kg)+' كجم '+(w.est?'(الوزن مقدّر من السن — الجرعة على تقدير)':wtTag(w))+': <b>'+volTxt+'</b>';
 if(freq)s+=' '+freq;else s+=' · <span style="color:#b45309">التردد غير مذكور في المصدر — راجع النشرة</span>';
 if(row.maxAbs!=null&&mgAbs==null)s+=' · حد الجرعة الواحدة '+fmtNum(row.maxAbs)+' مجم';
 if(st.prod&&!st.ok)s+=' · <span style="color:#b45309">تركيز المنتج ده مراجعة مش نشرة</span>';
 const md=(srcTxt||'').replace(/^FDA labels? — /,'').replace(/^FDA OTC (label|children’s [a-z]+) — /,'');
 if(md)s+=' · المرجع: '+esc(md.slice(0,140))+localTag;
 return s+localNote;
}
/* ليه الجرعة مش مفحوصة — سطر بيبان في سطر الدوا بدل السكوت */
/* عدد الجرعات في اليوم من التكرار المكتوب — null يعني مش مفهوم، ومنعملش حساب يومي */
function dosesPerDay(f){
 const s=arNum(String(f||'')).toLowerCase().trim();
 if(!s)return null;
 let m=s.match(/^\s*(\d+)\s*[*x×]\s*(\d+)\s*$/);            /* 1*2 = جرعة مرتين */
 if(m)return Math.max(1,parseInt(m[2],10));
 m=s.match(/q\s*(\d+)\s*h/);if(m)return Math.max(1,Math.round(24/parseInt(m[1],10)));
 m=s.match(/كل\s*(\d+)\s*ساع/);if(m)return Math.max(1,Math.round(24/parseInt(m[1],10)));
 if(/once|مرة واحدة|مرة يومي|يوميًا|يوميا/.test(s))return 1;
 if(/twice|مرتين/.test(s))return 2;
 m=s.match(/(\d+)\s*(?:مرات|مرة)/);if(m)return Math.max(1,parseInt(m[1],10));
 m=s.match(/(\d+)\s*(?:times|times a day|\/day|\/d)/);if(m)return Math.max(1,parseInt(m[1],10));
 m=s.match(/^(\d+)$/);if(m)return Math.max(1,parseInt(m[1],10));
 return null;
}
function doseUnchecked(name,doseTxt,w){
 if(drugUnconfirmed(name))return '';
 if(!String(doseTxt||'').trim())return '';
 const row=doseRuleFor(name);if(!row)return '';
 if(row.vial||isVial(name))return '';
 const st=drugStrength(name);
 if(!st||!st.mgPerMl)return 'مش مفحوصة — مفيش تركيز مقروء من اسم المنتج';
 if(!w)return 'مش مفحوصة — مفيش وزن مسجل';
 if(!mgPerDose(name,doseTxt))return 'مش مفحوصة — الكمية المكتوبة مش مفهومة';
 return '';
}
function doseVerdict(name,doseTxt,w,freq){
 if(drugUnconfirmed(name))return null;
 const row=doseRuleFor(name);if(!row)return null;
 const a=ageNum(w);
 /* حد السن: مراجعة مش حكم «زائد» */
 if(row.minAge!=null&&a!=null&&a<row.minAge)
  return{kind:'dose',sev:'m',who:[name],
   ar:'مراجعة — مش موصى بها تحت سن '+fmtNum(row.minAge)+' سنة (السن '+fmtNum(a)+')'+(row.minAgeWhy?' · '+row.minAgeWhy:'')+(row.src?' · '+row.src:'')+'.'};
 if(!w)return null;
 if(a==null)return null;                              /* من غير سن مفيش حكم أطفال */
 if(a>=ADULT_AGE)return null;                         /* ١٥+ : مفيش حكم من جدول أطفال */
 const r=mgPerDose(name,doseTxt);if(!r)return null;
 const per=r.mg/w.kg;
 let bandMg=null,bandKg=null;
 if(row.bands){for(const b of row.bands){bandKg=b[0];bandMg=b[1];if(w.kg<=b[0])break;}}
 let ageMg=null,ageLim=null;
 if(row.ageBands&&a!=null){for(const b of row.ageBands){ageLim=b[0];ageMg=b[1];if(a<=b[0])break;}}
 const adult=isAdult({age:a});
 const overBand=!adult&&bandMg!=null&&r.mg>bandMg;
 const overAge=!adult&&ageMg!=null&&r.mg>ageMg;
 const overKg=!adult&&row.max!=null&&per>row.max;
 const overAbs=!adult&&row.maxAbs!=null&&r.mg>row.maxAbs;
 /* الحد اليومي: بيحسب بس لو التكرار المكتوب مفهوم */
 let overDay=false,dayTxt='';
 const dpd=dosesPerDay(freq);
 if(!overKg&&!overAbs&&!overBand&&!overAge&&dpd&&(row.maxDay!=null||row.maxDayAbs!=null)){
  const dayMg=r.mg*dpd;
  const dayPerKg=w.kg?dayMg/w.kg:null;
  const badKg=!adult&&row.maxDay!=null&&dayPerKg!=null&&dayPerKg>row.maxDay;
  const badAbs=row.maxDayAbs!=null&&dayMg>row.maxDayAbs;
  if(badKg||badAbs){
   overDay=true;
   dayTxt='المجموع اليومي '+fmtNum(Math.round(dayMg))+' مجم على '+dpd+' جرعات'+(dayPerKg!=null?' (≈ '+fmtNum(dayPerKg)+' mg/kg/يوم)':'')+'، والحد اليومي '+(row.maxDay!=null&&badKg?(row.maxDay+' mg/kg/يوم'):'')+((row.maxDay!=null&&badKg&&row.maxDayAbs!=null)?' أو ':'')+((row.maxDayAbs!=null&&badAbs)?(fmtNum(row.maxDayAbs)+' مجم/يوم'):'');
  }
 }
 if(!overKg&&!overAbs&&!overBand&&!overAge&&!overDay)return null;
 const okSrc=row.src&&row.src!=='مش متحقق';
 if(overDay&&!overKg&&!overAbs&&!overBand&&!overAge)
  return{kind:'dose',sev:'h',who:[name],ar:dayTxt+' — راجع التكرار أو الجرعة.'+(row.src?' · '+row.src:'')+'.'};
 let why=overAge?('الجرعة '+fmtNum(r.mg)+' مجم، وحد شريحة السن دي ('+fmtNum(ageLim)+' سنة) هو '+fmtNum(ageMg)+' مجم')
   :overBand?('الجرعة '+fmtNum(r.mg)+' مجم، وجرعة شريحة الوزن دي ('+fmtNum(w.kg)+' كجم) لحد '+fmtNum(bandKg)+' كجم هي '+fmtNum(bandMg)+' مجم')
   :(overKg?('≈ '+fmtNum(per)+' mg/kg والحد '+row.max+' mg/kg'):('الجرعة '+fmtNum(r.mg)+' مجم وأقصى جرعة '+row.maxAbs+' مجم'));
 return{kind:'dose',sev:'m',who:[name],
  ar:(okSrc?'الجرعة المحسوبة أعلى من الحد المرجعي':'مراجعة: الجرعة المحسوبة أعلى من رقم مرجعي عندنا مش متحقق')+
     ' — '+why+'، على وزن '+fmtNum(w.kg)+' كجم '+wtTag(w)+(row.src?' · '+row.src:'')+'.'};}
/* جدول المراجع اللي بيتعرض في التطبيق */
function doseRefsHTML(){
 if(!DOSE_RULES.length)return '';
 return `<details class="scov"><summary>مراجع حدود الجرعات (${DOSE_RULES.length})</summary><div>`+
  DOSE_RULES.map(r=>`<div style="margin:4px 0">• ${esc(r.src)}${r.url?` — <a href="${esc(r.url)}" target="_blank" rel="noopener" dir="ltr">المصدر</a>`:''}</div>`).join('')+
  `</div></details>`;}
/* الوزن المستخدم في الفورم المفتوح: سن العيان أو سن العيان الجديد */
function curWt(){
 const np=document.getElementById('npage');
 if(np)return weightFor(np.value);
 const vit=(document.getElementById('vvit')||{}).value||'';
 const p=(typeof vCodeCur!=='undefined'&&vCodeCur)?findPatient(vCodeCur):null;
 return weightFor(p?p.age:null,vit||lastVit(p));}
/* مرجع السن: [regex للمادة الفعالة، السن المرجعي أو null لو مفيش رقم مسند، المصدر، اللينك]
   رقم من غير مصدر مكتوب مش حكم: الصفوف اللي مالهاش رقم مسند بتطلع ملاحظة محايدة «مش متحقق عندنا» من غير رقم.
   التنبيه نفسه محايد: «راجع الجرعة والدواعي» — مش حكم بمنع الدوا، ومش بيوقف الحفظ.
   التفعيل على حدّه هو: السن متسجل وأقل من ١٥. */
const AGE_RULES=[
[/^(aspirin|acetylsalicylic|aluminium aspirin)/,12,'FDA OTC aspirin label — «children under 12 years: ask a doctor» مع تحذير Reye’s syndrome','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2e6f5ba8-8e8b-6059-e063-6394a90adcd5'],
[/^(ciprofloxacin|levofloxacin|moxifloxacin|ofloxacin|norfloxacin|gatifloxacin)/,null,'FDA label — Cipro: «not a drug of first choice in the pediatric population»؛ المسجّل من سنة إلى 17 سنة لالتهاب الكلى والحوض والجمرة فقط','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0'],
[/^(tetracycline|oxytetracycline|doxycycline|minocycline)/,8,'FDA label — doxycycline: تحت 8 سنين يُستخدم فقط لو الفايدة أكبر من الخطر (حالات شديدة)','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0106a3d3-db4d-f6ee-e063-6294a90a25e9'],
[/^(diclofenac|ketorolac|piroxicam|meloxicam|tenoxicam|indomethacin|etodolac|lornoxicam|naproxen)/,null,'الليبل اللي عندنا مش بيدي رقم سن للأطفال (الأمان والفاعلية في الأطفال مش متحققين)','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08e41a9d-644c-4ac6-aba3-38d7c3f36d36'],
[/^(ibuprofen)/,0.5,'FDA OTC children’s ibuprofen — ممنوع تحت 6 شهور (وتأييد محلي: ملف د. إبراهيم عاشور 2013)','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=009dde4c-d944-4206-8c9f-35bc8fd92715'],
[/^(codeine|tramadol)/,12,'FDA label — codeine: ممنوع تحت 12 سنة','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=010905f9-3bcb-4b50-9fe8-a3ad0010f14c'],
[/^(loperamide)/,2,'FDA OTC loperamide — ممنوع تحت سنتين، ومن 2-5 سنين استشر طبيب','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01da76d0-1979-4c45-9d39-c72ae4e4ffe2'],
[/^(atorvastatin|rosuvastatin|simvastatin|lovastatin|pravastatin)/,10,'FDA label — atorvastatin: الأمان مش متحقق تحت 10 سنين','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00afce9b-48c9-487a-a738-e359c005c707'],
[/^(tamsulosin|finasteride|dutasteride|sildenafil|tadalafil|vardenafil)/,null,'FDA label — tamsulosin: «not indicated for use in pediatric populations»','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00097e78-9c04-4e62-8260-ddb50e9a6a93']];
function safetyCheck(items,ctx,focus){
 const out=[],seen=new Set();
 const add=(k,o)=>{if(seen.has(k))return;seen.add(k);out.push(o)};
 const T=items.map(tagsOf);
 for(let i=0;i<items.length;i++)for(let j=0;j<items.length;j++){
  if(i===j)continue;
  for(const [a,b,sev,ar] of IR){
   if(T[i].has(a)&&T[j].has(b)&&!(a===b&&j<i)){
    const k=a+'|'+b+'|'+Math.min(i,j)+'|'+Math.max(i,j);
    add(k,{kind:'int',sev,who:[items[i].label,items[j].label],ar});}}}
 // duplicates
 const NOTDUP=/vitamin|folic|iron|zinc|calcium|magnesium|copper|lysine|mineral|cholecalciferol|cyanocobalamin|caffeine/;
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
  if(items[i].reg&&items[j].reg)continue;
  const A=items[i].ings.map(x=>x.replace(/\b(fumarate|sodium|hydrochloride|hcl|maleate|besylate|succinate|tartrate|mesylate|medoxomil|cilexetil|hydrate|trihydrate|dihydrate|acetate)\b/g,'').trim());
  const B=items[j].ings.map(x=>x.replace(/\b(fumarate|sodium|hydrochloride|hcl|maleate|besylate|succinate|tartrate|mesylate|medoxomil|cilexetil|hydrate|trihydrate|dihydrate|acetate)\b/g,'').trim());
  const same=A.find(x=>x.length>=4&&!NOTDUP.test(x)&&B.includes(x));
  if(same)add('dup|'+same+'|'+i+'|'+j,{kind:'int',sev:'m',who:[items[i].label,items[j].label],ar:'تكرار نفس المادة الفعالة ('+same+') في دوائين. راجع إن ده مقصود.'});
  else for(const t of ['nsaid','statin','ppi','bblock','acei','arb']) if(T[i].has(t)&&T[j].has(t))add('dupc|'+t+'|'+i+'|'+j,{kind:'int',sev:'m',who:[items[i].label,items[j].label],ar:'دوائين من نفس المجموعة ('+t.toUpperCase()+'). تكرار علاجي، راجع إن ده مقصود.'});}
 // triple RAAS + K-sparing + K
 const all=new Set();T.forEach(s=>s.forEach(x=>all.add(x)));
 if((all.has('acei')||all.has('arb'))&&all.has('kspar')&&all.has('ksupp'))add('triple',{kind:'int',sev:'h',who:items.filter((_,i)=>T[i].has('ksupp')||T[i].has('kspar')||T[i].has('acei')||T[i].has('arb')).map(x=>x.label).slice(0,4),ar:'ACEi/ARB + مدر حافظ للبوتاسيوم + Potassium: خطر Hyperkalemia شديد. تجنب الثلاثة مع بعض.'});
 // pregnancy / lactation
 const P=(rules,tag,prefix)=>{for(const it of items)for(const [re,sev,ar] of rules){if(it.ings.some(g=>re.test(g))){
   let s=sev;let note=ar;
   if(tag==='preg'&&/NSAID/.test(ar)&&ctx.tri>=2){s='h';note=ar+' (الثلث '+ctx.tri+': الأولوية للتجنب)';}
   add(tag+'|'+it.label+'|'+re.source.slice(0,12),{kind:tag,sev:s,who:[it.label],ar:note});break;}}};
 if(ctx.preg)P(PREG,'preg');
 if(ctx.bf)P(LACT,'lact');
 // allergy
 const al=(ctx.allergy||'').toLowerCase();
 if(al&&!/^\s*(لا|لأ|no|none|nil|nka|nkda|مفيش|لا يوجد)\b/i.test(al)){
  for(const it of items){
   const nm=it.label.split(/[\s\-\/(]/)[0].toLowerCase();
   let hit=null;
   for(const [ar_,dr,lab,sev] of ALG)if(ar_.test(al)&&it.ings.some(g=>dr.test(g)))hit={lab,sev};
   if(!hit){const w=it.ings.map(g=>g.split(/[\s\-(]/)[0]).find(w=>w.length>=5&&al.includes(w));if(w)hit={lab:w,sev:'h'};}
   if(!hit&&nm.length>=4&&al.includes(nm))hit={lab:nm,sev:'h'};
   if(hit)add('alg|'+it.label,{kind:'alg',sev:hit.sev,who:[it.label],ar:'المريض عنده حساسية مسجلة ('+hit.lab+'). الدوا ده يخصها.'});}}
 // pediatric age limits
 const ag=parseInt(ctx.age,10);
  if(ag>0&&ag<15){for(const it of items){for(const [re,ref,asrc,aurl] of AGE_RULES){if(it.ings.some(g=>re.test(g))&&(ref==null||ag<ref)){
   const link=aurl?' — <a href="'+aurl+'" target="_blank" rel="noopener" dir="ltr">المصدر</a>':'';
   add('age|'+it.label+'|'+re.source.slice(0,10),{kind:'age',sev:'m',who:[it.label],
     ar:(ref==null
       ?'مراجعة — السن المسجل '+ag+' سنة، ومفيش عندنا سن مرجعي متحقق للدوا ده'+(asrc?' · '+asrc:'')+link+'.'
       :'السن صغير — راجع الجرعة والدواعي. السن المسجل '+ag+' سنة والمرجع '+fmtNum(ref)+' سنة · '+asrc+link+'.')});break}}}}
 const unchecked=items.filter(it=>!it.known).map(it=>it.label);
 let res=out.sort((a,b)=>(a.sev==='h'?0:1)-(b.sev==='h'?0:1));
 /* نفس التنبيه ممكن يتولّد من أكتر من قاعدة (نفس الزوج ونفس النص) — يتعرض مرة واحدة */
 {const _s=new Set();res=res.filter(a=>{const k=a.kind+'|'+a.sev+'|'+(a.who||[]).slice().sort().join('~')+'|'+a.ar;if(_s.has(k))return false;_s.add(k);return true});}
 if(focus)res=res.filter(a=>a.who.includes(focus));
 return{alerts:res,unchecked:focus?unchecked.filter(x=>x===focus):unchecked};}
function safeHTML(r,ctx,opts){opts=opts||{};
 const ic={int:'🔗',preg:'🤰',lact:'🍼',alg:'⛔',age:'🧒'};
 const kt={int:'تداخل',preg:'حمل',lact:'رضاعة',alg:'حساسية',age:'السن'};
 let h='<div class="safebox">';
 const flags=[ctx.preg?'🤰 حمل'+(ctx.tri?' (Trimester '+ctx.tri+')':''):'',ctx.bf?'🍼 رضاعة':''].filter(Boolean).join(' · ');
 if(flags)h+=`<div class="sflag">${flags}</div>`;
 if(ctx.wt)h+=`<div class="empty" style="padding:2px 0 0;font-size:11.5px">الوزن المستخدم في حساب الجرعات: ${wtTxt(ctx.wt)}${ctx.wt.est?' — مش وزن مقاس.':''}</div>`;
 if(!r.alerts.length)h+=`<div class="sok">مفيش تنبيهات لقت في القايمة المغطاة${opts.focus?' للدوا ده':''}.</div>`;
 for(const a of r.alerts)h+=`<div class="sa ${a.sev}"><div class="st">${ic[a.kind]} ${kt[a.kind]} · ${a.kind==='age'?'تنبيه مراجعة':(a.sev==='h'?'شديد / ممنوع غالباً':'تحذير')}</div><div class="sw" dir="ltr">${a.who.map(esc).join(' + ')}</div><div class="sr">${esc(a.ar)}</div></div>`;
 if(r.alerts.length)h+=`<div class="snote" style="font-size:11px">التنبيهات دي من قواعد التطبيق نفسها، مش من جدول DDInter.</div>`;
 const covPairs=(r.alerts||[]).filter(a=>a.kind==='int'&&a.who&&a.who.length===2&&ddiHasPair(a.who[0],a.who[1]));
 if(covPairs.length)h+=`<div class="snote" style="font-size:11px">نفس الزوج ده موجود كمان في جدول DDInter — شوف كارت «فحص التداخلات (بالمادة الفعالة)» تحت.</div>`;
 if(r.unchecked.length)h+=`<div class="sun">غير مفحوص (مفيش مادة فعالة معروفة في قايمة الأدوية): <span dir="ltr">${r.unchecked.map(esc).join(', ')}</span></div>`;
 h+=`<div class="snote">${SAFE_NOTE}</div>`+doseRefsHTML()+`</div>`;return h;}

/* v208: الشاشة بتعرض أرقام ١-٥ بس، واللي بيتسجل ويتطبع على الروشتة بالساعات:
   ١ = كل ٢٤ ساعة · ٢ = كل ١٢ ساعة · ٣ = كل ٨ ساعات · ٤ = كل ٦ ساعات · ٥ = كل ٤ ساعات */
const FREQS=['كل ٢٤ ساعة','كل ١٢ ساعة','كل ٨ ساعات','كل ٦ ساعات','كل ٤ ساعات'];
const FREQ_SHORT={'كل ٢٤ ساعة':'١','كل ١٢ ساعة':'٢','كل ٨ ساعات':'٣','كل ٦ ساعات':'٤','كل ٤ ساعات':'٥'};
/* الزيارات القديمة مخزّنة بالكلام — بتفضل بنصها زي ما هي، والزرار المقابل ليها بيتعلّم بس */
const FREQ_OLD={'مرة يوميًا':'كل ٢٤ ساعة','مرتين يوميًا':'كل ١٢ ساعة','٣ مرات يوميًا':'كل ٨ ساعات','٤ مرات يوميًا':'كل ٦ ساعات','٥ مرات يوميًا':'كل ٤ ساعات'};
/* الإمتى: زرار واحد في المرة، و«أخرى» بتفتح خانة كتابة */
const RXWHEN=['قبل الأكل','بعد الأكل','على الريق','بعد الغداء','مساءً'];
function freqIsNum(f){return /^[١٢٣٤٥]$/.test(FREQ_SHORT[f]||'')}
/* ================= صف الدوا الموحّد =================
   نفس شكل صف الزيارة الجديدة بالحرف، ومستخدم في التلات أماكن:
   شاشة الروشتة · الروشتة الجاهزة · تعديل الزيارة.
   الاسم + سطر الجرعة/الشكل، ✕ للمسح، «منتظم/مؤقت» + «كام مرة» ١–٥، والمدة لو مؤقت،
   و«امتى» (قبل الأكل · بعد الأكل · على الريق · بعد الغداء · مساءً · أخرى). */
function freqChips5(sel,fn,ex){
 /* أزرار ١–٥ بس. القيمة القديمة بالكلام (مرتين يوميًا…) بتعلّم الزرار المقابل ليها،
    وأي قيمة بره القايمة (زي «عند اللزوم») مش بتتحول لزرار. */
 const selV=FREQ_OLD[sel]||sel||'';
 const btn=f=>`<button type="button" class="chipbtn ${f===selV?'on':''}" style="padding:4px 0;font-size:12.5px;min-width:30px;text-align:center;flex:0 0 auto" onclick="${fn}(${ex!==undefined?ex+',':''}'${f}')">${FREQ_SHORT[f]}</button>`;
 return `<div style="display:flex;gap:3px;flex:0 0 auto">${FREQS.map(btn).join('')}</div>`;
}
/* ---- دوا من روشتة لسه ماتأكدش: شريحة على الصف + تأكيد بضغطة ---- */
let UNCDRUG='',UNC_NOFN=false;
/* السيرفر اللي لسه مبيعرفش apiConfirmDrug: الشارة بتفضل، والتأكيد بيقول «هيتفعّل بعد تحديث السيرفر»
   بدل ما يطلع خطأ في وسط العيادة. */
function uncNoFn(){try{if(UNC_NOFN)return true;const n=(typeof attVerNum==='function')?attVerNum():0;return n>0&&n<45}catch(e){return UNC_NOFN}}
function uncChipHTML(name){
 const nm=String(name||'');
 if(!nm||!drugUnconfirmed(nm))return '';
 const id=nm.replace(/'/g,'');
 let h='<div class="chiprow" style="margin-top:6px"><button type="button" class="chipbtn" style="background:#fff7ed;color:#7c2d12;border-color:#fcd34d;font-weight:700" onclick="uncDrugAsk(\''+id+'\')">من روشتة — محتاج تأكيد</button></div>';
 if(uncNoFn())return h+'<div style="font-size:11.5px;color:#8a6410;margin-top:4px">هيتفعّل بعد تحديث السيرفر</div>';
 if(UNCDRUG!==nm)return h;
 const gens=uncGenerics();
 h+='<div style="margin-top:6px;background:#fffbeb;border:1px solid #fcd34d;border-radius:8px;padding:8px">'
   +'<div style="font-size:12px;color:#7c2d12;margin-bottom:6px">المادة الفعالة لـ«'+esc(nm)+'» — اكتبها أو اختار من الموجود</div>'
   +'<input class="fi" id="uncdrugq" list="uncdruglist" dir="ltr" autocomplete="off" placeholder="مثال: bisoprolol" style="font-size:13px">'
   +'<datalist id="uncdruglist">'+gens.map(function(g){return '<option value="'+esc(g)+'">'}).join('')+'</datalist>'
   +'<div style="display:flex;gap:6px;margin-top:6px">'
   +'<button type="button" class="btn p" style="flex:1;padding:9px;font-size:12.5px" onclick="uncDrugSave(\''+id+'\')">تأكيد</button>'
   +'<button type="button" class="btn s" style="flex:1;padding:9px;font-size:12.5px" onclick="uncDrugCancel()">إلغاء</button>'
   +'</div></div>';
 return h;
}
function uncGenerics(){
 const out=[],seen={};
 (DRUGS||[]).forEach(function(d){const g=drugGenericOf(d);if(!g||seen[nName(g)])return;seen[nName(g)]=1;out.push(g)});
 out.sort();return out.slice(0,300);
}
function uncDrugAsk(name){if(uncNoFn()){toast('هيتفعّل بعد تحديث السيرفر');return}UNCDRUG=String(name||'');uncDrugRefresh()}
function uncDrugCancel(){UNCDRUG='';uncDrugRefresh()}
function uncDrugRefresh(){
 try{
  const v=(view&&view.name)||'';
  if(v==='rx'){try{rxRender()}catch(e){}}
  else if(v==='visit'||v==='addpatient'){try{npvRxHTML()}catch(e){}}
  else if(v==='edittpl'){try{renderEditTpl(TPLE_ID)}catch(e){}}
  else if(v==='editvisit'){try{edRender()}catch(e){}}
  else{try{renderSync()}catch(e){}}
 }catch(e){}
}
async function uncDrugSave(name){
 const el=document.getElementById('uncdrugq');
 const g=String((el&&el.value)||'').trim();
 if(!g){toast('اكتب المادة الفعالة الأول');if(el)el.focus();return}
 try{
  const r=await server('apiConfirmDrug',{name:name,generic:g});
  const d=drugOfName(name);
  if(d){d.c=String((r&&r.c)||g);d.u=String((r&&r.u)||'added-from-rx-confirmed');}
  UNCDRUG='';
  toast('اتأكد — دخل فحص التداخل والجرعات');
  uncDrugRefresh();
 }catch(e){
  const m=String((e&&e.message)||e);
  if(m.indexOf('UNKNOWN_FN')>=0){UNC_NOFN=true;UNCDRUG='';uncDrugRefresh();toast('هيتفعّل بعد تحديث السيرفر');return}
  toast('مش قادر يأكد: '+m,'err');
 }
}
function drugRowHTML(c){
 const m=c.m,i=c.i,f=c.fn||{};
 const when=String(m.when||'');
 const chipOn=w=>`<button type="button" class="chipbtn ${when===w?'on':''}" style="padding:2px 6px;font-size:10.5px;line-height:1.6;border-width:1px;white-space:nowrap" onclick="${f.when}(${i},'${w}')">${w}</button>`;
 return `<div class="rxitem" style="display:block"><div style="display:flex;gap:8px;align-items:center"><div class="tx"><div class="a">${esc(c.title)}</div><div class="b">${esc(c.sub||'')}</div></div>
  <button class="rm" onclick="${f.del}(${i})">✕</button></div>${m.unc?'<div class="chiprow" style="margin-top:6px"><span class="chipbtn on" style="pointer-events:none;background:#fff7ed;color:#7c2d12">غير مصنف — ضيفله generic في تاب Drugs</span></div>':''}${uncChipHTML(m.n)}
  <div class="chiprow" style="margin-top:6px;flex-wrap:nowrap;align-items:center;gap:6px"><button type="button" class="chipbtn ${m.reg?'on':''}" style="padding:4px 10px;font-size:11.5px" onclick="${f.kind}(${i},'reg')">مستمر</button><button type="button" class="chipbtn ${m.tmp?'on':''}" style="padding:4px 10px;font-size:11.5px" onclick="${f.kind}(${i},'tmp')">مؤقت</button><span style="width:1px;height:20px;background:#d6e0e3;margin:0 3px;flex:0 0 auto"></span>${freqChips5(m.freq,f.freq,i)}</div>
  ${m.tmp?durHTML(m,i,f.arr,c.after||''):''}
  <div class="chiprow" style="margin-top:5px;flex-wrap:nowrap;gap:4px;overflow-x:auto;scrollbar-width:none">${RXWHEN.map(chipOn).join('')}${chipOn('أخرى')}</div>
  ${when==='أخرى'?`<input class="fi" style="margin-top:5px;padding:8px 10px;font-size:13px" placeholder="اكتب إمتى" value="${esc(m.note||'')}" oninput="${f.arr}[${i}].note=this.value;${c.after||''}">`:''}
  ${c.warn||''}</div>`;
}
/* سطر الروشتة اللي بيتحفظ في الزيارة: الاسم — كام مرة، امتى — منتظم/مؤقت */
function drugLineOf(m){
 if(!m)return '';
 const nm=String(m.t||m.n||'').trim();
 const fn=fnote(m);
 return nm+(fn?' — '+fn:'')+rxKindTxt(m);
}

/* اللي بيتطبع جنب الدوا: الساعات وبعدها الإمتى. الزيارة القديمة بملاحظة حرة بتطلع زي ما هي. */
function rxWhenTxt(m){
 const w=String((m&&m.when)||'').trim();
 if(w&&w!=='أخرى')return w;
 /* الملاحظة القديمة ممكن يكون فيها « — منتظم/مستمر» أو « — مؤقت …» ملزوقة — بتتشال قبل الطباعة */
 return String((m&&m.note)||'').trim()
  .replace(/\s*[—\u2014-]\s*(منتظم|مستمر)\s*$/,'')
  .replace(/\s*[—\u2014-]\s*مؤقت.*$/,'').trim();
}
/* اللي بيتطبع على الباد مع الدوا: الساعات، الإمتى، وبعدهم الحالة (مستمر / مؤقت — لمدة …) */
const DUR_UNITS=[['d','أيام'],['w','أسابيع'],['m','شهور']];
function durWord(u){return u==='m'?'شهور':(u==='w'?'أسابيع':'أيام')}
function durParse(dur){
 const t=String(dur||'').trim();
 if(!t)return {n:'',u:'d'};
 const m=t.match(/^(\d+|[\u0660-\u0669]+)\s*(يوم|أيام|شهر|شهور|أسبوع|أسابيع)?/);
 if(m&&m[1]){const w=m[2]||'';
  /* الجمع مش بيحتوي المفرد (شهور/أسابيع) — المقارنة بالكلمة نفسها */
  return {n:m[1],u:(w==='شهر'||w==='شهور')?'m':((w==='أسبوع'||w==='أسابيع')?'w':'d')}}
 return {n:t,u:'d'};
}
function durCompose(n,u){
 /* الرقم بس اللي بيتخزن: لو اتكتب معاه وحدة (7 أيام) أو حروف، بتتشال — الوحدة بتيجي من القايمة */
 const t=String(n==null?'':n).trim();
 const m=t.match(/^(\d+|[\u0660-\u0669]+)/);
 if(!m)return '';
 return m[1]+' '+durWord(u);
}
function durHTML(m,i,arrExpr,after){
 const d=durParse(m.dur);
 const tail=after?after:'';
 /* الارتفاع مقفول على 42px = ارتفاع خانة المدة القديمة (37px) + المسافة اللي كان سطر النص بياخدها تحتها،
    عشان صف الدوا يفضل بنفس ارتفاعه بالظبط بعد ما بقى فيهم رقم + وحدة */
 return `<div style="display:flex;gap:6px;margin-top:5px;align-items:stretch;height:42px;box-sizing:border-box">
  <input class="fi" style="flex:1;margin:0;padding:8px 10px;font-size:13px;box-sizing:border-box" inputmode="numeric" placeholder="المدة" value="${esc(d.n)}"
   oninput="${arrExpr}[${i}].dur=durCompose(this.value,this.nextElementSibling.value);${tail}">
  <select class="fi" style="flex:0 0 104px;margin:0;padding:8px 6px;font-size:13px;box-sizing:border-box"
   onchange="${arrExpr}[${i}].dur=durCompose(this.previousElementSibling.value,this.value);${tail}">
   ${DUR_UNITS.map(function(u){return `<option value="${u[0]}" ${d.u===u[0]?'selected':''}>${u[1]}</option>`}).join('')}
  </select></div>`;
}
function padKindTxt(m){
 if(!m)return '';
 if(m.reg)return 'مستمر';
 if(m.tmp){const d=String(m.dur||'').trim();return 'مؤقت — لمدة'+(d?' '+d:'')}
 return '';
}
function padNote(m){
 const a=[String(fnote(m)||'').trim(),padKindTxt(m)].filter(Boolean);
 return a.join('، ');
}
/* الزيارة أو القالب القديم معندهمش when — بنستنتجه من الملاحظة المكتوبة */
function rxWhenFix(m){
 if(!m)return m;
 if(m.when===undefined||m.when===null){
  const t=String(m.note||'').trim();
  if(!t)m.when='';
  else if(RXWHEN.indexOf(t)>=0){m.when=t;m.note=''}
  else m.when='أخرى';
 }
 return m;
}
function fnote(m){return [m.freq,rxWhenTxt(m)].filter(Boolean).join('، ');}
function dAllowed(d){return String(d&&d.a||'').split('|').map(x=>x.trim()).filter(Boolean)}
function dUnv(d){return (d&&d.u&&(d.a||d.m))?`<div style="font-size:11.5px;color:#92400e;background:#fffbeb;border:1px solid #fcd34d;border-radius:6px;padding:4px 8px;margin:6px 0">اقتراح غير مؤكد (من نشرة FDA على DailyMed). راجع نشرة الدواء المصرية. تتعدل من شيت الأدوية.</div>`:''}
function freqChipsHTML(sel,fn,ex){
 /* أرقام ١-٥ بس. القيمة القديمة بالكلام (مرتين يوميًا…) بتعلّم الزرار المقابل ليها وتفضل زي ما هي
    لحد ما يختار بنفسه. «عند اللزوم» / «مرة أسبوعيًا» لو مخزّنة بتفضل ظاهرة عشان تتشال أو تتغير. */
 const selV=FREQ_OLD[sel]||sel||'';
 const arr=FREQS.slice();
 if(selV&&arr.indexOf(selV)<0)arr.push(selV);
 const btn=f=>{const num=freqIsNum(f),lab=FREQ_SHORT[f]||f;
  return `<button type="button" class="chipbtn ${f===selV?'on':''}" title="${esc(f)}" style="padding:${num?'4px 0':'3px 9px'};font-size:${num?'12.5px':'11.5px'};min-width:${num?'30px':'0'};text-align:center" onclick="${fn}(${ex!==undefined?ex+',':''}'${f}')">${esc(lab)}</button>`};
 return `<div class="chiprow" style="margin:0;flex-wrap:nowrap">${arr.map(btn).join('')}</div>`;}
function npvFreqSet(i,f){npvRx[i].freq=npvRx[i].freq===f?'':f;npvRxHTML();npSafetyRefresh();try{vAutoSoon()}catch(e){}}
/* الإمتى: ضغطة واحدة، وضغطة تانية على نفس الزرار بتشيلها. «أخرى» بتفتح خانة الكتابة. */
function npvWhenSet(i,w){
 const m=npvRx[i];if(!m)return;
 const was=String(m.when||'');
 m.when=(was===w)?'':w;
 if(m.when!=='أخرى'&&was==='أخرى'&&RXWHEN.indexOf(String(m.note||'').trim())<0)m.note='';
 npvRxHTML();try{vAutoSoon()}catch(e){}
}
function triBox(id,cur,show,fn){return `<div class="tribox" id="${id}-wrap" style="display:${show?'block':'none'}"><div class="tl">الثلث من الحمل (Trimester) <b>*</b></div>
 <input type="hidden" id="${id}" value="${cur||''}"><div class="chiprow" id="${id}-chips" style="margin:0">${[1,2,3].map(n=>`<button type="button" class="chipbtn ${cur===n?'on':''}" onclick="triSet('${id}',${n},'${fn}')">${['الأول','التاني','التالت'][n-1]} (T${n})</button>`).join('')}</div>
 <div class="tw" id="${id}-warn" style="display:${cur?'none':'block'}">اختار الثلث عشان التنبيهات تبقى دقيقة (مثلاً الـNSAIDs).</div></div>`;}
function triSet(id,n,fn){const h=document.getElementById(id);h.value=(+h.value===n)?'':n;
 document.querySelectorAll('#'+id+'-chips .chipbtn').forEach((b,i)=>b.classList.toggle('on',+h.value===i+1));
 document.getElementById(id+'-warn').style.display=h.value?'none':'block';new Function(fn)();}
function triShow(id,on){const w=document.getElementById(id+'-wrap');if(w)w.style.display=on?'block':'none';}
function ctxFor(p){const s=pregCurrent(p);return{preg:s?s.state==='pregnant':false,tri:(s&&s.tri)||0,bf:s?s.state==='breastfeeding':false,
 allergy:allergyOf(p.hx),age:p.age||'',wt:weightFor(p.age,lastVit(p))};}
function regularItems(p){let it=textItems(p.meds);for(const c of (p.chronic||[]))it=it.concat(textItems(c.treatment));it.forEach(x=>x.reg=true);return it;}
function covHTML(){return `<details class="scov"><summary>إيه اللي بيفحصه التنبيه وإيه اللي مش مغطى؟</summary><div>${esc(SAFE_COVER)}</div></details>`;}
let rxCtx=null,rxAck=false,rxCode='';
function rxFlagsHTML(){return `<div class="safebox" style="margin-top:0"><div style="font-weight:800;font-size:12.5px;margin-bottom:4px">حالة المريضة (بتأثر على تنبيهات الأدوية)</div>
 <div class="chk-grid"><label class="chk"><input type="checkbox" id="rxpreg" ${rxCtx.preg?'checked':''} onchange="rxFlagChg()"> 🤰 حمل</label><label class="chk"><input type="checkbox" id="rxbf" ${rxCtx.bf?'checked':''} onchange="rxFlagChg()"> 🍼 رضاعة</label></div>
 ${triBox('rxtri',rxCtx.tri,rxCtx.preg,'rxFlagChg()')}
 <div class="empty" style="padding:4px 0 0;font-size:11.5px">${rxCtx&&rxCtx.wt?('الوزن المستخدم في حساب الجرعات: '+wtTxt(rxCtx.wt)+(rxCtx.wt.est?' — مش وزن مقاس.':'.')):'مفيش سن مسجل — الجرعة بالـmg/kg مش هتتحسب.'}</div>
 <div class="empty" style="padding:4px 0 0;font-size:11.5px">التغيير هنا للروشتة دي بس. للتسجيل في ملفها: زيارة جديدة أو ✏️ التاريخ.</div>${covHTML()}</div>`;}
function rxFlagChg(){rxCtx.preg=document.getElementById('rxpreg').checked;rxCtx.bf=document.getElementById('rxbf').checked;rxCtx.tri=document.getElementById('rxpreg').checked?(+document.getElementById('rxtri').value||0):0;
 triShow('rxtri',rxCtx.preg);rxAck=false;rxSafetyRefresh();}
function rxAlertsAll(p){const ctx=Object.assign({},rxCtx);return safetyCheck(rxItems.map(m=>drugItem(m.n)).concat(regularItems(p)),ctx);}
function alertsOnly(list){const ic={int:'🔗',preg:'🤰',lact:'🍼',alg:'⛔',age:'🧒'};return list.map(a=>`<div class="sa ${a.sev}" style="margin:4px 0"><div class="sw" dir="ltr" style="font-size:12px">${ic[a.kind]} ${a.who.map(esc).join(' + ')}</div><div class="sr">${esc(a.ar)}</div></div>`).join('');}
function rxSafetyRefresh(){const l=document.getElementById('rxlist');if(l)l.innerHTML=rxListHTML();const e=document.getElementById('rxsafe');if(e)e.innerHTML=rxItems.length?`<div class="snote">${SAFE_NOTE}</div>`:'';}
function rxSafetyRefreshOld(){const el=document.getElementById('rxsafe');if(!el)return;const p=findPatient(rxCode);
 const r=rxAlertsAll(p);
 // only show alerts that involve at least one drug on this prescription
 const lab=new Set(rxItems.map(m=>m.n));r.alerts=r.alerts.filter(a=>a.who.some(w=>lab.has(w)));r.unchecked=r.unchecked.filter(x=>lab.has(x));
 el.innerHTML=rxItems.length?safeHTML(r,rxCtx):'';}
function pickWarnHTML(d){const p=findPatient(rxCode);const items=[drugItem(d.n)].concat(rxItems.map(m=>drugItem(m.n))).concat(regularItems(p));
 const r=safetyCheck(items,rxCtx,d.n);return safeHTML(r,rxCtx,{focus:true});}
function npPregChg(which){const a=document.getElementById('nppreg'),b=document.getElementById('npbf');if(!a||!b)return;
 if(which==='preg'&&a.checked)b.checked=false;if(which==='bf'&&b.checked)a.checked=false;
 const w=document.getElementById('nppreg-w'),m=document.getElementById('npbf-w');
 if(w)w.style.display=a.checked?'block':'none';if(m)m.style.display=b.checked?'block':'none';
 npSafetyRefresh()}
function npCtx(){const g=id=>document.getElementById(id);const age=g('npage')?g('npage').value:'';
 const _w=+((document.getElementById('nppregw')||{}).value||0)||0;
 return{preg:!!(g('nppreg')&&g('nppreg').checked),tri:triOfWeek(_w),week:_w,bf:!!(g('npbf')&&g('npbf').checked),allergy:g('npallergy')?g('npallergy').value:'',age:age,wt:weightFor(age)};}
function npSafetyRefresh(){if(document.getElementById('vsafe')&&!document.getElementById('npsafe')){vSafetyRefresh(vCodeCur);return}const el=document.getElementById('npsafe');if(!el)return;const g=id=>(document.getElementById(id)||{value:''}).value;
 triShow('nptri',(document.getElementById('nppreg')||{}).checked);
 let items=npvRx.map(m=>drugItem(m.t.split(/ \d/)[0].trim().length?m.t:m.t));
 items=items.map(it=>textItem(it.label));
 items=items.concat(npItems.map(m=>drugItem(String((m&&m.n)||m||''))).filter(Boolean)).concat(textItems(g('npmedsfree')));
 for(const [id] of CHRONIC_DEFS){const e=document.getElementById('nchq-'+id+'-rx');const b=document.getElementById('nchk-'+id);if(e&&b&&b.checked)items=items.concat(textItems(e.value));}
 const ctx=npCtx();el.innerHTML=items.length||ctx.preg||ctx.bf?safeHTML(safetyCheck(items,ctx),ctx):covHTML()+`<div class="snote">${SAFE_NOTE}</div>`;
 try{ddiUpdate('npddi',ddiLabelsNP())}catch(e){}}
function vCtx(p){const g=id=>document.getElementById(id);const vit=(document.getElementById('vvit')||{}).value||'';
 const _pw=+((document.getElementById('vpregw')||{}).value||0)||0;
 return{preg:!!(g('vpreg')&&g('vpreg').checked),tri:triOfWeek(_pw),week:_pw,bf:!!(g('vbf')&&g('vbf').checked),allergy:allergyOf(p.hx),age:(p&&p.age)||'',wt:weightFor(p&&p.age,vit||lastVit(p))};}
function vSafetyRefresh(code){const el=document.getElementById('vsafe');if(!el)return;const p=findPatient(code);
 triShow('vtri',(document.getElementById('vpreg')||{}).checked);
 const items=npvRx.map(m=>drugItem(m.n||m.t));const lab=new Set(items.map(i=>i.label));
 const ctx=vCtx(p);const r=safetyCheck(items.concat(regularItems(p)),ctx);
 r.alerts=r.alerts.filter(a=>a.who.some(w=>lab.has(w)));r.unchecked=r.unchecked.filter(x=>lab.has(x));
 el.innerHTML=items.length||ctx.preg||ctx.bf?safeHTML(r,ctx):covHTML()+`<div class="snote">${SAFE_NOTE}</div>`;
 try{ddiUpdate('vddi',ddiLabelsV())}catch(e){}}
/* ================= فحص التداخلات الدوائية (جدول خاص في شيت العيادة — مش في الكلاينت) =================
   بيتحمّل مرة من apiInteractions وبيتخزن على الجهاز، وبيتحسب على المادة الفعالة مش الاسم التجاري. */
let DDI={ok:false,at:0,count:0,ver:0,idx:null,busy:false,tried:false,err:''};
const DDI_TTL=30*864e5;
function ddiBuild(o){
 const idx=new Map();const rows=(o&&o.rows)||[];
 for(const r of rows){
  const a=String(r[0]||'').trim().toLowerCase(),b=String(r[1]||'').trim().toLowerCase();
  if(!a||!b)continue;
  const e={sev:String(r[2]||''),mech:String(r[3]||''),mgmt:String(r[4]||''),rev:String(r[5]||''),src:String(r[6]||'')};
  if(!idx.has(a))idx.set(a,[]);
  idx.get(a).push(Object.assign({w:b},e));
  if(!idx.has(b))idx.set(b,[]);                            /* الاتجاه التاني كمان: عشان التغطية تتقاس صح */
  idx.get(b).push(Object.assign({w:a},e));
 }
 DDI.idx=idx;DDI.ok=idx.size>0;DDI.count=rows.length;DDI.at=(o&&o.at)||Date.now();DDI.ver=(o&&o.v)||0;
}
async function ddiEnsure(){
 if(DDI.busy)return DDI;
 DDI.busy=true;
 try{
  if(!DDI.ok){try{const c=await KV.get('ddi');if(c&&c.rows&&c.rows.length)ddiBuild(c)}catch(e){}}
  let need=!DDI.ok||Date.now()-(DDI.at||0)>DDI_TTL;
  if(!need){                                   /* عدد الصفوف اتغير على السيرفر = الجدول اتحدّث */
   try{const meta=await server('apiInteractionsMeta',[],15000);if(meta&&((typeof meta.count==='number'&&meta.count!==DDI.count)||(meta.v&&meta.v!==DDI.ver)))need=true}catch(e){}
  }
  if(need){
   try{
    const r=await server('apiInteractions',[],60000);
    if(r&&r.rows&&r.rows.length){ddiBuild({at:Date.now(),rows:r.rows,v:r.v||0});try{await KV.set('ddi',{at:Date.now(),rows:r.rows,v:r.v||0})}catch(e){}}
    else throw new Error('bad');
   }catch(e){DDI.err='old'}
  }
 }finally{DDI.busy=false;DDI.tried=true}
 try{ddiRefreshAll()}catch(e){}
 return DDI;
}
/* اسم الدوا -> كل مواده الفعالة (عمود المادة الفعالة في تاب الأدوية: «A + B | التصنيف») */
function ingList(name){
 const raw=String(name==null?'':name).trim();if(!raw)return [];
 const key=nName(raw);if(!key)return [];
 try{
  let hit=null,pref=null;
  const brand=key.split(' ')[0];
  const brandHits=[];
  for(const d of DRUGS){
   if(!d||!d.n||!d.c)continue;
   const dn=nName(d.n);if(!dn)continue;
   if(dn===key){hit=d;break}                                  /* نفس الاسم بالحرف */
   if(!pref&&(key.startsWith(dn)||dn.startsWith(key)))pref=d;  /* اسم الدوا جزء من اللي مكتوب */
   if(brand&&brand.length>=4&&dn.split(' ')[0]===brand)brandHits.push(d);   /* نفس الماركة */
  }
  const src=hit||pref||(brandHits.length?brandHits[0]:null);
  if(!src){ /* اسم المادة الفعالة نفسه (زي ما بيتكتب في الأمراض المزمنة) */
   if(key&&DDI.idx&&DDI.idx.has(key))return [key];
   return [];
  }
  return String(src.c).split('|')[0].split('+').map(x=>x.trim().toLowerCase()).filter(Boolean);
 }catch(e){}
 return [];
}
function ingOf(name){const l=ingList(name);return l.length?l[0]:''}
function ddiCheck(labels){
 const items=labels.map(l=>({name:String(l==null?'':l),ings:drugIngs(l)}));
 const cov=items.map(it=>({name:it.name,ings:it.ings,ing:it.ings[0]||'',
  ok:it.ings.some(g=>!!(DDI.idx&&DDI.idx.has(g)))}));
 const pairs=[],seen=new Set();
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
  const A=items[i].ings,B=items[j].ings;
  for(const a of A)for(const b of B){
   for(const r of (DDI.idx.get(a)||[])){
    if(r.w!==b)continue;
    const k=[a,b].sort().join('|')+'|'+r.sev;if(seen.has(k))continue;seen.add(k);
    pairs.push({a:a,b:b,sev:r.sev,mech:r.mech,mgmt:r.mgmt,rev:r.rev,src:r.src});
   }
  }
 }
 /* منتج واحد فيه مادتين بيتداخلوا مع بعض */
 for(const it of items){
  for(let x=0;x<it.ings.length;x++)for(let y=x+1;y<it.ings.length;y++){
   const a=it.ings[x],b=it.ings[y];
   for(const r of (DDI.idx.get(a)||[])){
    if(r.w!==b)continue;
    const k=[a,b].sort().join('|')+'|'+r.sev;if(seen.has(k))continue;seen.add(k);
    pairs.push({a:a,b:b,sev:r.sev,mech:r.mech,mgmt:r.mgmt,rev:r.rev,src:r.src});
   }
  }
 }
 return {cov:cov,pairs:pairs};
}

/* ===== تعديل الجرعة في القصور الكلوي =====
   كل بند جاي من ملصق FDA بالنص الإنجليزي زي ما هو + رقم الملصق. مفيش رقم من عندنا.
   قاعدة صارمة: النطاق المكتوب بالـCrCl ميتقارنش بالـeGFR — والـCrCl محتاج وزن حقيقي مش موجود للمرضى الكبار،
   فبيتعرض النص والمصدر من غير أي مقارنة رقمية. */
const RENAL_DOSES=[{"ingredient": "metformin", "metric": "eGFR", "threshold": 30, "action": "ممنوع الاستخدام لو eGFR أقل من 30", "quote": "Do not use in patients with eGFR below 30 mL/min/1.73 m2", "source": "openFDA label 8c26dc1a (metformin, eff 20260812)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "metformin", "metric": "eGFR", "threshold": 45, "action": "مش موصى به بين 30 و أقل من 45", "quote": "not recommended in patients with eGFR between 30 and less than 45 mL/min/1.73 m2", "source": "openFDA label 8c26dc1a", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "nitrofurantoin", "metric": "CrCl", "threshold": 60, "action": "تجنب لو CrCl أقل من 60", "quote": "renal impairment (creatinine clearance under 60 mL per minute or clinically significant elevated serum creatinine)", "source": "openFDA label 14c9efac (eff 20240329)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "rivaroxaban", "metric": "CrCl", "threshold": 50, "action": "لو CrCl أقل من أو يساوي 50: 15 mg مرة يوميًا بدل 20", "quote": "CrCl <=50 mL/min ... 15 mg once daily Take with evening meal", "source": "openFDA label 5294926b (eff 20260910)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "rivaroxaban", "metric": "CrCl", "threshold": 15, "action": "لو CrCl أقل من 15: يُتجنب", "quote": "CrCl <15 mL/min Avoid Use", "source": "openFDA label 5294926b", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "enoxaparin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: وقاية 30 mg تحت الجلد مرة يوميًا (جرعة مخفّضة)", "quote": "The recommended prophylaxis and treatment dosage regimens for patients with severe renal impairment (creatinine clearance <30 mL/min)", "source": "openFDA label 1b5d6d46 (eff 20240621)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "gabapentin", "metric": "CrCl", "threshold": 60, "action": "لو CrCl أقل من 60: جرّب الجرعة اليومية 400–1400 mg بدل 900–3600", "quote": ">30 to 59 400 to 1400 ... >=60 900 to 3600 mg/day", "source": "openFDA label 6a6e1a33 (eff 20240402)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "gabapentin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: جرّب 200–700 mg يوميًا", "quote": ">15 to 29 200 to 700 200 QD", "source": "openFDA label 6a6e1a33", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "meropenem", "metric": "CrCl", "threshold": 50, "action": "لو CrCl أقل من أو يساوي 50: قلّل الجرعة أو طوّل الفاصل (جدول الملصق)", "quote": "Recommended Meropenem for Injection, USP Dosage Schedule for Adult Patients with Renal Impairment Creatinine Clearance (mL/min) ... 26 to 50 ...", "source": "openFDA label 3ee484ef (eff 20240710)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "apixaban", "metric": "CrCl", "threshold": 25, "action": "جرعة 2.5 mg مرتين يوميًا لو 2 من 3: سن 80+ أو وزن 60 كجم أو أقل أو كرياتينين 1.5+", "quote": "The recommended dose is 2.5 mg twice daily in patients with at least two of the following characteristics: age greater than or equal to 80 ...", "source": "openFDA label 6a6e421b (eff 20210615)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "colchicine", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: ابدأ بـ0.3 مجم يوميًا", "quote": "in patients with severe impairment, the starting dose should be 0.3 mg/day", "source": "openFDA label (colchicine, eff 20250701)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ertapenem", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من أو يساوي 30: 500 مجم مرة يوميًا", "quote": "Adult patients with severe renal impairment (creatinine clearance <=30 mL/min/1.73 m2) and end-stage renal disease ... should receive 500 mg daily", "source": "openFDA label (ertapenem, eff 20260109)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "naproxen", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: مش موصى به (قصور كلوي متوسط إلى شديد)", "quote": "not recommended for use in patients with moderate to severe and severe renal impairment (creatinine clearance <30 mL/min)", "source": "openFDA label (naproxen, eff 20260129)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "levofloxacin", "metric": "CrCl", "threshold": 50, "action": "لو CrCl أقل من 50: لازم تعديل الجرعة (جدول 3 في الملصق)", "quote": "In patients with renal impairment (creatinine clearance less than 50 mL/min), adjustment of the dosage regimen is necessary ... No adjustment is necessary for patients with a creatinine clearance greater than or equal to 50 mL/minute.", "source": "openFDA label (levofloxacin, eff 20250304)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefepime", "metric": "CrCl", "threshold": 60, "action": "لو CrCl أقل من أو يساوي 60: عدّل الجرعة (جدول الملصق)", "quote": "Adjust dose in patients with CrCL less than or equal to 60 mL/min.", "source": "openFDA label (cefepime, eff 20230510)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "dabigatran", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 15 و30: 75 مجم مرتين يوميًا", "quote": "For patients with CrCl >30 mL/min: 150 mg orally, twice daily ... For patients with CrCl 15 to 30 mL/min: 75 mg orally, twice daily", "source": "openFDA label (dabigatran, eff 20251120)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "enalapril", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من أو يساوي 30: أول جرعة 2.5 مجم مرة يوميًا", "quote": "For patients with creatinine clearance less than or equal to 30 mL/min (serum creatinine more than or equal to 3 mg/dL), the first dose is 2.5 mg once daily.", "source": "openFDA label (enalapril, eff 20260728)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "simvastatin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 15 و29: ابدأ 5 مجم مرة يوميًا", "quote": "For patients with severe renal impairment [creatinine clearance (CLcr) 15 - 29 mL/min], the recommended starting dosage of simvastatin is 5 mg once daily", "source": "openFDA label (simvastatin, eff 20260226)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "metoclopramide", "metric": "CrCl", "threshold": 40, "action": "لو CrCl أقل من 40: ابدأ بنص الجرعة المعتادة", "quote": "in those patients whose creatinine clearance is below 40 mL/min, therapy should be initiated at approximately one-half the recommended dosage", "source": "openFDA label (metoclopramide, eff 20260724)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "bisoprolol", "metric": "CrCl", "threshold": 40, "action": "لو CrCl أقل من 40: الجرعة اليومية الابتدائية 2.5 مجم", "quote": "renal dysfunction (creatinine clearance less than 40 mL/min), the initial daily dose should be 2.5 mg", "source": "openFDA label (bisoprolol, eff 20230626)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "spironolactone", "metric": "eGFR", "threshold": 50, "action": "لو eGFR بين 30 و50: فكّر تبدأ 25 مجم يوم بعد يوم (خطر فرط بوتاسيوم)", "quote": "In patients with an eGFR between 30 and 50 mL/min/1.73 m2, consider initiating therapy at 25 mg every other day because of the risk of hyperkalemia", "source": "openFDA label (spironolactone, eff 20261008)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "dapagliflozin", "metric": "eGFR", "threshold": 45, "action": "لو eGFR أقل من 45: مش موصى به لضبط السكر (ممكن يبقى غير فعّال)", "quote": "not recommended for glycemic control in patients with type 2 diabetes mellitus with an eGFR less than 45 mL/min/1.73 m2", "source": "openFDA label (dapagliflozin, eff 20260710)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "oseltamivir", "metric": "CrCl", "threshold": 60, "action": "لو CrCl بين 30 و60: 30 مجم مرتين يوميًا لمدة 5 أيام", "quote": "Renally impaired adult patients (creatinine clearance >30 to 60 mL/min): Reduce to 30 mg twice daily for 5 days", "source": "openFDA label (oseltamivir, eff 20240515)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "oseltamivir", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 10 و30: 30 مجم مرة يوميًا لمدة 5 أيام", "quote": "Renally impaired adult patients (creatinine clearance >10 to 30 mL/min): Reduce to 30 mg once daily for 5 days", "source": "openFDA label (oseltamivir, eff 20240515)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "fluconazole", "metric": "CrCl", "threshold": 50, "action": "لو CrCl أقل من أو يساوي 50: 50٪ من الجرعة اليومية المعتادة", "quote": "Creatinine Clearance (mL/min) Recommended Dose (%) >50 100 <=50 (no dialysis) 50", "source": "openFDA label (fluconazole, eff 20251117)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "famotidine", "metric": "CrCl", "threshold": 60, "action": "لو CrCl أقل من 60: قلّل الجرعة (جدول 2 في الملصق) واستخدم أقل جرعة فعّالة", "quote": "Dosage adjustments of famotidine tablets are recommended for patients with moderate to severe renal impairment (creatinine clearance less than 60 mL/min)", "source": "openFDA label (famotidine, eff 20261028)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "atenolol", "metric": "CrCl", "threshold": 35, "action": "لو CrCl أقل من 35: قلّل الجرعة أو طوّل الفاصل (جدول الملصق)", "quote": "No significant accumulation of atenolol occurs until creatinine clearance falls below 35 mL/min/1.73 m2", "source": "openFDA label (atenolol, eff 20241126)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "topiramate", "metric": "CrCl", "threshold": 70, "action": "لو CrCl أقل من 70: استخدم نص الجرعة المعتادة (جدول الملصق)", "quote": "In patients with renal impairment (creatinine clearance less than 70 mL/min/1.73 m2), one-half of the usual adult dose is recommended", "source": "openFDA label (topiramate, eff 20260608)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "lithium carbonate", "metric": "CrCl", "threshold": 89, "action": "لو CrCl بين 30 و89: ابدأ بجرعة أقل من المعتاد واتابع الليثيوم", "quote": "Start patients with mild to moderately impaired renal function (creatinine clearance 30 to 89 mL/min evaluated by Cockcroft-Gault) with dosages less than those for patients with normal renal function", "source": "openFDA label (lithium carbonate, eff 20260427)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "daptomycin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30 (أو غسيل كلوي): 4 مجم/كجم كل 48 ساعة", "quote": "<30 mL/min, including hemodialysis and CAPD: 4 mg/kg once every 48 hours", "source": "openFDA label (daptomycin, eff 20230419)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefpodoxime", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: خلّي الفاصل 24 ساعة", "quote": "For patients with severe renal impairment (<30 mL/min creatinine clearance), the dosing intervals should be increased to Q 24 hours.", "source": "openFDA label (cefpodoxime, eff 20240619)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "mirabegron", "metric": "eGFR", "threshold": 89, "action": "لو eGFR بين 30 و89: ابدأ 25 مجم (أقصى جرعة 50 مجم)", "quote": "eGFR 30 to 89 mL/min/1.73 m2 — Starting Dose 25 mg — Maximum Dose 50 mg", "source": "openFDA label (mirabegron, eff 20250926)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "mirabegron", "metric": "eGFR", "threshold": 30, "action": "لو eGFR بين 15 و29: أقصى جرعة 25 مجم (أو أقل من 15: مش موصى به)", "quote": "eGFR 15 to 29 mL/min/1.73 m2 — Starting Dose 25 mg — Maximum Dose 25 mg — eGFR < 15 mL/min/1.73 m2 or requiring dialysis: Not recommended", "source": "openFDA label (mirabegron, eff 20250926)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "solifenacin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: متعديش 5 مجم يوميًا", "quote": "Do not exceed the 5 mg dose of solifenacin succinate tablets in patients with: Severe renal impairment creatinine clearance <30 mL/min/1.73 m2", "source": "openFDA label (solifenacin, eff 20260128)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "tenofovir disoproxil", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 30 و49: 300 مجم كل 48 ساعة", "quote": "Creatinine clearance 30 to 49 mL/min: 300 mg every 48 hours.", "source": "openFDA label (tenofovir disoproxil, eff 20261030)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "tenofovir disoproxil", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 10 و29: 300 مجم كل 72–96 ساعة", "quote": "Creatinine clearance 10 to 29 mL/min: 300 mg every 72 to 96 hours.", "source": "openFDA label (tenofovir disoproxil, eff 20261030)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "oxcarbazepine", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: ابدأ بنص الجرعة المعتادة وزوّد بالراحة", "quote": "Initiate at one-half the usual starting dose and increase slowly in patients with a creatinine clearance < 30 mL/min", "source": "openFDA label (oxcarbazepine, eff 20241118)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "galantamine", "metric": "CrCl", "threshold": 60, "action": "لو CrCl بين 9 و59: متعديش 16 مجم يوميًا", "quote": "Renal impairment: should not exceed 16 mg/day for creatinine clearance 9 to 59 mL/min", "source": "openFDA label (galantamine, eff 20250912)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "galantamine", "metric": "CrCl", "threshold": 9, "action": "لو CrCl أقل من 9: متستخدمش", "quote": "do not use in patients with creatinine clearance less than 9 mL/min", "source": "openFDA label (galantamine, eff 20250912)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "alogliptin", "metric": "eGFR", "threshold": 60, "action": "لو eGFR أقل من 60: متستخدمش", "quote": "Do not use in patients with eGFR below 60 mL/min/1.73 m2", "source": "openFDA label (alogliptin, eff 20261130)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "canagliflozin", "metric": "eGFR", "threshold": 30, "action": "لو eGFR أقل من 30: مش فعّال لضبط السكر (راجع الاستخدام)", "quote": "likely to be ineffective to improve glycemic control in patients with type 2 diabetes mellitus with an eGFR less than 30 mL/min/1.73 m2", "source": "openFDA label (canagliflozin, eff 20260921)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ertugliflozin", "metric": "eGFR", "threshold": 30, "action": "لو eGFR أقل من 30: متستخدمش", "quote": "Do not use in patients with an estimated glomerular filtration rate (eGFR) below 30 mL/minute/1.73 m2", "source": "openFDA label (ertugliflozin, eff 20260811)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "exenatide", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: مش موصى به", "quote": "BYETTA is not recommended in patients with severe renal impairment (creatinine clearance <30 mL/min) or end-stage renal disease", "source": "openFDA label (exenatide, eff 20250902)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "colistin", "metric": "CrCl", "threshold": 80, "action": "لو CrCl بين 50 و79: 2.5–3.8 مجم/كجم/يوم على جرعتين (لو أقل من 50: راجع جدول الملصق)", "quote": "Creatinine Clearance (mL/min) >=80: 2.5 to 5 mg/kg, divided into 2 to 4 doses per day — 50-79: 2.5 to 3.8 mg/kg, divided into 2 doses per day", "source": "openFDA label (colistimethate, eff 20240829)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "febuxostat", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30 (قصور شديد): أقصى جرعة 40 مجم مرة يوميًا", "quote": "Patients with severe renal impairment: Limit the dosage to 40 mg once daily.", "source": "openFDA label (febuxostat, eff 20240508)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "telavancin", "metric": "CrCl", "threshold": 50, "action": "لو CrCl أقل من أو يساوي 50: يُستخدم فقط لو مفيش بديل مناسب (زيادة وفيات في الالتهاب الرئوي)", "quote": "Use of VIBATIV in patients with pre-existing moderate/severe renal impairment (CrCl <= 50 mL/min) should be considered only when the anticipated benefit may be considered to outweigh the potential risk", "source": "openFDA label (telavancin, eff 20251219)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefazolin", "metric": "CrCl", "threshold": 55, "action": "لو CrCl بين 35 و54: جرعة كاملة بس الفاصل 8 ساعات على الأقل (وأقل من 35: تقليل أكبر — جدول الملصق)", "quote": "Patients with a creatinine clearance of 55 mL/min. or greater ... can be given full doses. Patients with creatinine clearance rates of 35 to 54 mL/min. ... dosage should be restricted to at least 8 hour intervals.", "source": "openFDA label (cefazolin, eff 20260107)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "rosuvastatin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30 (قصور شديد ومش على غسيل): ابدأ 5 مجم مرة يوميًا، وأقصى جرعة 10 مجم", "quote": "Patients with Severe Renal Impairment (not on hemodialysis): Initiate at 5 mg once daily; do not exceed 10 mg once daily.", "source": "openFDA label (rosuvastatin, eff 20261117)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "pravastatin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30 (قصور شديد): ابدأ 10 مجم مرة يوميًا", "quote": "In patients with severe renal impairment, a starting dose of 10 mg pravastatin daily is recommended.", "source": "openFDA label (pravastatin, eff 20240814)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "sitagliptin", "metric": "eGFR", "threshold": 45, "action": "لو eGFR بين 30 و أقل من 45: 50 مجم مرة يوميًا", "quote": "eGFR greater than or equal to 30 mL/min/1.73 m2 to less than 45 mL/min/1.73 m2 — 50 mg once daily", "source": "openFDA label (sitagliptin, JANUVIA, eff 20260708)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "sitagliptin", "metric": "eGFR", "threshold": 30, "action": "لو eGFR أقل من 30 (أو على غسيل): 25 مجم مرة يوميًا", "quote": "eGFR less than 30 mL/min/1.73 m2 (including patients with end stage renal disease [ESRD] on dialysis) — 25 mg once daily", "source": "openFDA label (sitagliptin, JANUVIA, eff 20260708)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "empagliflozin", "metric": "eGFR", "threshold": 30, "action": "لو eGFR أقل من 30: مش موصى به لضبط السكر (ممكن يبقى غير فعّال)", "quote": "Use for glycemic control is not recommended in patients with an eGFR less than 30 mL/min/1.73 m2", "source": "openFDA label (empagliflozin, JARDIANCE, eff 20230503)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "edoxaban", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 15 و50: 30 مجم مرة يوميًا بدل 60", "quote": "Reduce dose to 30 mg once daily in patients with creatinine clearance 15 to 50 mL/min", "source": "openFDA label (edoxaban, SAVAYSA, eff 20250710)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "edoxaban", "metric": "CrCl", "threshold": 95, "action": "لو CrCl أعلى من 95: متستخدمش (الجرعة 60 مجم للـCrCl أعلى من 50 لحد 95 بس)", "quote": "Do not use SAVAYSA in patients with CrCL > 95 mL/min", "source": "openFDA label (edoxaban, SAVAYSA, eff 20250710)", "review": "draft - needs clinical pharmacist sign-off", "dir": "above"}, {"ingredient": "sotalol", "metric": "CrCl", "threshold": 60, "action": "لو CrCl بين 30 و59: الفاصل 24 ساعة (الطبيعي 12 ساعة)", "quote": "Table 1: Dosing Intervals in Renal Impairment — > 60: 12 hours; 30-59: 24 hours", "source": "openFDA label (sotalol, eff 20240403)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "sotalol", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 10 و29: الفاصل 36–48 ساعة", "quote": "10-29: 36-48 hours", "source": "openFDA label (sotalol, eff 20240403)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "sotalol", "metric": "CrCl", "threshold": 10, "action": "لو CrCl أقل من 10: الجرعة والفاصل يتحددوا لكل حالة لوحدها", "quote": "< 10: Dose should be individualized", "source": "openFDA label (sotalol, eff 20240403)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "dofetilide", "metric": "CrCl", "threshold": 60, "action": "لو CrCl بين 40 و60: 250 ميكروجرام مرتين يوميًا", "quote": "40 to 60 mL/min — 250 mcg twice daily", "source": "openFDA label (dofetilide, TIKOSYN, eff 20260421)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "dofetilide", "metric": "CrCl", "threshold": 40, "action": "لو CrCl بين 20 و أقل من 40: 125 ميكروجرام مرتين يوميًا", "quote": "20 to <40 mL/min — 125 mcg twice daily", "source": "openFDA label (dofetilide, TIKOSYN, eff 20260421)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "dofetilide", "metric": "CrCl", "threshold": 20, "action": "لو CrCl أقل من 20: ممنوع", "quote": "<20 mL/min Tikosyn is contraindicated in these patients", "source": "openFDA label (dofetilide, TIKOSYN, eff 20260421)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "piperacillin", "metric": "CrCl", "threshold": 40, "action": "لو CrCl بين 20 و40: 2.25 جم كل 6 ساعات (والعدوى المستشفوية 3.375 جم كل 6 ساعات)", "quote": "Greater than 40 mL/min 3.375 every 6 hours ... 20 to 40 mL/min* 2.25 every 6 hours ...", "source": "openFDA label (piperacillin and tazobactam, eff 20260922)", "review": "draft - needs clinical pharmacist sign-off", "needs": "tazobactam"}, {"ingredient": "piperacillin", "metric": "CrCl", "threshold": 20, "action": "لو CrCl أقل من 20: 2.25 جم كل 8 ساعات (والعدوى المستشفوية 2.25 جم كل 6 ساعات)", "quote": "Less than 20 mL/min* 2.25 every 8 hours ...", "source": "openFDA label (piperacillin and tazobactam, eff 20260922)", "review": "draft - needs clinical pharmacist sign-off", "needs": "tazobactam"}, {"ingredient": "aztreonam", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 10 و30: نص الجرعة المعتادة", "quote": "the dosage of aztreonam for injection should be halved in patients with estimated creatinine clearances between 10 and 30 mL/min", "source": "openFDA label (aztreonam, eff 20220430)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "perindopril", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: مش موصى به", "quote": "Perindopril erbumine tablets are not recommended in patients with creatinine clearance <30 mL/min.", "source": "openFDA label (perindopril erbumine, eff 20240313)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "voriconazole", "metric": "CrCl", "threshold": 50, "action": "لو CrCl أقل من 50: متستخدمش الوريد (الأقراص مفيش تعديل فيها)", "quote": "Avoid intravenous administration in adult patients with moderate to severe renal impairment (creatinine clearance <50 mL/min)", "source": "openFDA label (voriconazole, VFEND, eff 20260320)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefdinir", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: 300 مجم مرة يوميًا", "quote": "For adult patients with creatinine clearance <30 mL/min, the dose of cefdinir should be 300 mg given once daily.", "source": "openFDA label (cefdinir, eff 20240214)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefadroxil", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 25 و50: الفاصل 12 ساعة", "quote": "Creatinine Clearances Dosage Interval ... 25 to 50 mL/min 12 hours", "source": "openFDA label (cefadroxil, eff 20240626)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefadroxil", "metric": "CrCl", "threshold": 25, "action": "لو CrCl بين 10 و25: الفاصل 24 ساعة", "quote": "10 to 25 mL/min 24 hours", "source": "openFDA label (cefadroxil, eff 20240626)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefadroxil", "metric": "CrCl", "threshold": 10, "action": "لو CrCl من 0 لـ10: الفاصل 36 ساعة", "quote": "0 to 10 mL/min 36 hours", "source": "openFDA label (cefadroxil, eff 20240626)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefalexin", "metric": "CrCl", "threshold": 60, "action": "لو CrCl بين 30 و59: مفيش تعديل بس أقصى جرعة يومية 1 جم", "quote": "Creatinine clearance 30 to 59 mL/min No dose adjustment; maximum daily dose should not exceed 1g", "source": "openFDA label (cephalexin, eff 20250211)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefalexin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 15 و29: 250 مجم كل 8 أو كل 12 ساعة", "quote": "Creatinine clearance 15 to 29 mL/min 250 mg, every 8 hours or every 12 hours", "source": "openFDA label (cephalexin, eff 20250211)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefalexin", "metric": "CrCl", "threshold": 15, "action": "لو CrCl بين 5 و14: 250 مجم كل 24 ساعة", "quote": "Creatinine clearance 5 to 14 mL/min not yet on dialysis* 250 mg, every 24 hours", "source": "openFDA label (cephalexin, eff 20250211)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefalexin", "metric": "CrCl", "threshold": 5, "action": "لو CrCl بين 1 و4: 250 مجم كل 48–60 ساعة", "quote": "Creatinine clearance 1 to 4 mL/min not yet on dialysis* 250 mg, every 48 hours or every 60 hours", "source": "openFDA label (cephalexin, eff 20250211)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "pramipexole", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 30 و50: النسخة الممتدة تبدأ يوم بعد يوم", "quote": "In patients with moderate renal impairment (creatinine clearance between 30 and 50 mL/min), pramipexole dihydrochloride extended-release tablets should initially be taken every other day", "source": "openFDA label (pramipexole, eff 20210831)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "pramipexole", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: مش موصى به (النسخة الممتدة)", "quote": "not recommended in patients with severe renal impairment (creatinine clearance <30 mL/min) or patients on hemodialysis", "source": "openFDA label (pramipexole, eff 20210831)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "sildenafil", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: ابدأ 25 مجم", "quote": "a starting dose of 25 mg in patients > 65 years, patients with hepatic impairment (e.g., cirrhosis), and patients with severe renal impairment (creatinine clearance <30 mL/minute)", "source": "openFDA label (sildenafil, eff 20260729)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "valacyclovir", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 30 و49: الحزام الناري 1 جم كل 12 ساعة (الطبيعي كل 8 ساعات)", "quote": "Herpes zoster | 1 gram every 8 hours | 1 gram every 12 hours | 1 gram every 24 hours | 500 mg every 24 hours (Creatinine Clearance >=50 / 30 to 49 / 10 to 29 / <10 mL/min)", "source": "openFDA label (valacyclovir, Table 1, eff 20240711)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "valacyclovir", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 10 و29: الحزام الناري 1 جم كل 24 ساعة", "quote": "Herpes zoster | 1 gram every 8 hours | 1 gram every 12 hours | 1 gram every 24 hours | 500 mg every 24 hours", "source": "openFDA label (valacyclovir, Table 1, eff 20240711)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "valacyclovir", "metric": "CrCl", "threshold": 10, "action": "لو CrCl أقل من 10: الحزام الناري 500 مجم كل 24 ساعة", "quote": "Herpes zoster ... 500 mg every 24 hours (<10 mL/min)", "source": "openFDA label (valacyclovir, Table 1, eff 20240711)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "entecavir", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 30 و أقل من 50: 0.5 مجم كل 48 ساعة", "quote": "30 to less than 50 — 0.5 mg every 48 hours — 0.5 mg once daily OR 1 mg every 48 hours", "source": "openFDA label (entecavir, Table 2, eff 20191124)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "entecavir", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 10 و أقل من 30: 0.5 مجم كل 72 ساعة", "quote": "10 to less than 30 — 0.5 mg every 72 hours — 1 mg every 72 hours", "source": "openFDA label (entecavir, Table 2, eff 20191124)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "entecavir", "metric": "CrCl", "threshold": 10, "action": "لو CrCl أقل من 10 أو على غسيل: 0.5 مجم كل 7 أيام", "quote": "Less than 10 Hemodialysis * or CAPD — 0.5 mg every 7 days", "source": "openFDA label (entecavir, Table 2, eff 20191124)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "clarithromycin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: قلّل الجرعة 50٪", "quote": "Patients with severe renal impairment (CLcr of <30 mL/min) Reduce the dosage of clarithromycin tablets by 50%", "source": "openFDA label (clarithromycin, eff 20261109)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "duloxetine", "metric": "eGFR", "threshold": 30, "action": "لو eGFR أقل من 30: يُتجنب", "quote": "Avoid use in patients with severe renal impairment, GFR <30 mL/minute", "source": "openFDA label (duloxetine, eff 20260820)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "levetiracetam", "metric": "CrCl", "threshold": 80, "action": "لو CrCl بين 50 و80: 500–1000 مجم كل 12 ساعة (الطبيعي 500–1500)", "quote": "Mild | 50 to 80 | 500 to 1,000 | Every 12 hours (Creatinine Clearance mL/min/1.73 m2)", "source": "openFDA label (levetiracetam, Table, eff 20251121)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "levetiracetam", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 30 و50: 250–750 مجم كل 12 ساعة", "quote": "Moderate | 30 to 50 | 250 to 750 | Every 12 hours", "source": "openFDA label (levetiracetam, Table, eff 20251121)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "levetiracetam", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: 250–500 مجم كل 12 ساعة (وعلى الغسيل: 500–1000 مجم كل 24 ساعة)", "quote": "Severe | < 30 | 250 to 500 | Every 12 hours — ESRD patients using dialysis | 500 to 1,000 | Every 24 hours", "source": "openFDA label (levetiracetam, Table, eff 20251121)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ciprofloxacin", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 30 و50: 250–500 مجم كل 12 ساعة", "quote": "Adults with creatinine clearance 30-50 mL/min 250-500 mg q 12 h", "source": "openFDA label (ciprofloxacin, CIPRO, eff 20260302)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ciprofloxacin", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 5 و29: 250–500 مجم كل 18 ساعة", "quote": "Adults with creatinine clearance 5-29 mL/min 250-500 mg q 18 h", "source": "openFDA label (ciprofloxacin, CIPRO, eff 20260302)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ciprofloxacin", "metric": "CrCl", "threshold": 5, "action": "لو CrCl أقل من 5 أو على غسيل: 250–500 مجم كل 24 ساعة (بعد الغسيل)", "quote": "Patients on hemodialysis or peritoneal dialysis 250-500 mg q 24 h (after dialysis)", "source": "openFDA label (ciprofloxacin, CIPRO, eff 20260302)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "amoxicillin", "metric": "eGFR", "threshold": 30, "action": "لو eGFR بين 10 و30: 500/125 أو 250/125 كل 12 ساعة — وممنوع جرعة 875 مجم", "quote": "Renal impairment patients with a glomerular filtration rate (GFR) of less than 30 mL/min should NOT receive the 875 mg dose ... GFR 10 mL/min to 30 mL/min: 500 mg or 250 mg every 12 hours", "source": "openFDA label (amoxicillin/clavulanate, AUGMENTIN, eff 20261026)", "review": "draft - needs clinical pharmacist sign-off", "needs": "clavulan"}, {"ingredient": "amoxicillin", "metric": "eGFR", "threshold": 10, "action": "لو eGFR أقل من 10: 500/125 أو 250/125 كل 24 ساعة (وعلى الغسيل: جرعة إضافية بعد الغسيل)", "quote": "GFR less than 10 mL/min: 500 mg or 250 mg every 24 hours ... Hemodialysis: 500 mg or 250 mg every 24 hours — Administer an additional dose both during and at the end of dialysis", "source": "openFDA label (amoxicillin/clavulanate, AUGMENTIN, eff 20261026)", "review": "draft - needs clinical pharmacist sign-off", "needs": "clavulan"}, {"ingredient": "ceftazidime", "metric": "CrCl", "threshold": 50, "action": "لو CrCl بين 31 و50: 1 جم كل 12 ساعة", "quote": "50 to 31 | 1 gram | every 12 hours", "source": "openFDA label (ceftazidime, Table 4, eff 20260803)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ceftazidime", "metric": "CrCl", "threshold": 30, "action": "لو CrCl بين 16 و30: 1 جم كل 24 ساعة", "quote": "30 to 16 | 1 gram | every 24 hours", "source": "openFDA label (ceftazidime, Table 4, eff 20260803)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ceftazidime", "metric": "CrCl", "threshold": 15, "action": "لو CrCl بين 6 و15: 500 مجم كل 24 ساعة", "quote": "15 to 6 | 500 mg | every 24 hours", "source": "openFDA label (ceftazidime, Table 4, eff 20260803)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "ceftazidime", "metric": "CrCl", "threshold": 5, "action": "لو CrCl أقل من 5: 500 مجم كل 48 ساعة", "quote": "less than 5 | 500 mg | every 48 hours", "source": "openFDA label (ceftazidime, Table 4, eff 20260803)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefuroxime", "metric": "CrCl", "threshold": 20, "action": "لو CrCl (وريد فقط) بين 10 و20: 750 مجم كل 12 ساعة", "quote": "10 to 20 | 750 mg | q12h", "source": "openFDA label (cefuroxime for injection, eff 20250327)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefuroxime", "metric": "CrCl", "threshold": 10, "action": "لو CrCl (وريد فقط) أقل من 10: 750 مجم كل 24 ساعة", "quote": "< 10 | 750 mg | q24h", "source": "openFDA label (cefuroxime for injection, eff 20250327)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefprozil", "metric": "CrCl", "threshold": 30, "action": "لو CrCl أقل من 30: نص الجرعة المعتادة (50٪ من الجرعة القياسية)", "quote": "Creatinine Clearance (mL/min) ... 0 to 29 ... 50% of standard", "source": "openFDA label (cefprozil, eff 20251010)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefixime", "metric": "CrCl", "threshold": 60, "action": "لو CrCl بين 21 و59 (أو على غسيل كلوي): 13 مل/يوم من معلق 100 مجم/5 مل (يعادل 260 مجم/يوم) — أو 6.5 مل من 200 مجم/5 مل", "quote": "Creatinine Clearance (mL/min) 100 mg/5 mL Dose/Day (mL): 60 or greater Normal dose; 21 to 59 * OR renal hemodialysis * 13", "source": "openFDA label (cefixime, Table, eff 20260805)", "review": "draft - needs clinical pharmacist sign-off"}, {"ingredient": "cefixime", "metric": "CrCl", "threshold": 21, "action": "لو CrCl 20 أو أقل (أو غسيل بريتوني مستمر): 8.6 مل/يوم من 100 مجم/5 مل (يعادل 172 مجم/يوم) — أو 4.4 مل من 200 مجم/5 مل", "quote": "20 or less OR continuous peritoneal dialysis 8.6 ... 4.4", "source": "openFDA label (cefixime, Table, eff 20260805)", "review": "draft - needs clinical pharmacist sign-off"}];
function renalCtx(){
 const g=id=>document.getElementById(id);
 let scr='',sex='',age=0;
 const vw=(typeof view!=='undefined'&&view)?String(view.name||''):'';
 /* شاشة الملف الجديد هي الوحيدة اللي بياناتها من حقولها هي — أي شاشة تانية بتاخد مريضها من كودها */
 if(vw==='addpatient'&&g('np-ckd-creat')){scr=g('np-ckd-creat').value;sex=(g('np-ckd-sex')||{}).value||'';age=numOf((g('npage')||{}).value)||0}
 else if(curCode()||(typeof vCodeCur!=='undefined'&&vCodeCur)){
  const p=findPatient(curCode()||vCodeCur);age=numOf(p&&p.age)||0;
  const c=((p&&p.chronic)||[]).filter(x=>!x.stop&&/kidney|ckd|كلوي/i.test(String(x.name||''))).pop();
  if(c){scr=c.creat||'';sex=c.sex||''}
 }
 const female=sex==='f'?true:(sex==='m'?false:null);
 const scrN=numOf(scr);
 const eg=(female===null)?null:ckdEgfr(scrN,age,female);
 /* الوزن: المسجل في الزيارة بس — الوزن المقدّر من السن ميتستخدمش في قرار جرعة */
 let wt=0;
 try{const vv=String(((document.getElementById('vvit')||{}).value)||'');if(vv&&typeof vitWeight==='function')wt=+vitWeight(vv)||0}catch(e){}
 if(!wt){try{if(typeof rxCtx!=='undefined'&&rxCtx&&rxCtx.wt&&!rxCtx.wt.est)wt=+rxCtx.wt.kg||0}catch(e){}}
 const crcl=(wt>0&&age>0&&scrN>0&&female!==null)?(((140-age)*wt*(female?0.85:1))/(72*scrN)):null;
 return {scr:scrN,age:age,female:female,egfr:eg,wt:wt,crcl:crcl?Math.round(crcl*10)/10:null};
}
function renalFlagHTML(labels){
 const c=renalCtx();
 if(!(c.scr>0))return '';                       /* مفيش كرياتينين → مفيش بلوك */
 const seen=new Set(),rows=[];
 for(const l of labels){
  const ings=(typeof ingList==='function')?ingList(l):[];
  for(const ing of ings){
   for(const r of RENAL_DOSES){
    if(!(ing===r.ingredient||ing.indexOf(r.ingredient+' ')===0||ing.indexOf(r.ingredient)==0))continue;
    if(r.needs&&!ings.some(z=>z===r.needs||z.indexOf(r.needs)===0))continue;
    const k=r.ingredient+'|'+r.metric+'|'+r.threshold;if(seen.has(k))continue;seen.add(k);
    rows.push({label:l,ing:ing,r:r});
   }
  }
 }
 if(!rows.length)return '';
 let h='<div style="font-size:12.5px;font-weight:700;color:var(--mut);margin:10px 0 4px">تعديل الجرعة مع وظائف الكلى</div>';
 for(const x of rows){
  const r=x.r;
  let head='',cls='#fef3c7',bd='#fcd34d';
  const AB=r.dir==='above';
  if(r.metric==='eGFR'&&c.egfr!=null){
   const bad=AB?(c.egfr>=r.threshold):(c.egfr<r.threshold);
   if(bad){head='⚠ '+x.label+' — eGFR '+c.egfr+(AB?' عند/أعلى من ':' أقل من ')+r.threshold}
   else{head='✓ '+x.label+' — eGFR '+c.egfr+' ('+ckdStage(c.egfr)+') '+(AB?'تحت '+r.threshold:'مش تحت '+r.threshold);cls='#ecfdf5';bd='#a7f3d0'}
  }else if(r.metric==='CrCl'){
   if(c.crcl==null){
    head='ℹ '+x.label+' — الملصق بيربط التعديل بـCrCl '+r.threshold+' · محتاج وزن مقاس لحساب CrCl';
    cls='#eff6ff';bd='#bfdbfe';
   }else if(AB?(c.crcl>=r.threshold):(c.crcl<r.threshold)){
    head='⚠ '+x.label+' — CrCl '+c.crcl+' (محسوب من الوزن المسجل '+c.wt+' كجم) '+(AB?'عند/أعلى من ':'أقل من ')+r.threshold;cls='#fef3c7';bd='#fcd34d';
   }else{
    head='✓ '+x.label+' — CrCl '+c.crcl+' (من الوزن المسجل '+c.wt+' كجم) '+(AB?'تحت '+r.threshold:'مش تحت '+r.threshold);cls='#ecfdf5';bd='#a7f3d0';
   }
  }else{
   head='ℹ '+x.label+' — '+r.metric+' '+r.threshold;cls='#eff6ff';bd='#bfdbfe';
  }
  h+=`<div style="border:1px solid ${bd};background:${cls};border-radius:8px;padding:8px;margin:6px 0;font-size:12.5px">
   <div style="font-weight:800">${esc(head)}</div>
   <div style="margin-top:3px">${esc(r.action)}</div>
   <div dir="ltr" style="text-align:left;margin-top:3px;font-size:11px;color:#475569">"${esc(r.quote)}"</div>
   <div style="margin-top:2px;font-size:11px;color:#64748b">${esc(r.source)}</div></div>`;
 }
 h+='<div class="snote">التعديلات دي من ملصقات الأدوية نفسها، ومراجعة صيدلي إكلينيكي لسه مطلوبة.</div>';
 return h;
}

/* هل جدول DDInter مغطي الزوج ده؟ وهل قواعد التطبيق القديمة عندها تنبيه للزوج ده؟ */
function ddiHasPair(a,b){try{return ddiCheck([a,b]).pairs.length>0}catch(e){return false}}
function oldIntFor(a,b){try{const TA=tagsOf(drugItem(a)),TB=tagsOf(drugItem(b));
 for(const [x,y,sev,ar] of IR){if((TA.has(x)&&TB.has(y))||(TB.has(x)&&TA.has(y)))return ar}}catch(e){}return ''}
function ddiHTML(labels){
 if(!labels.length)return '';
 let h='<div style="font-size:12.5px;font-weight:700;color:var(--mut);margin:8px 0 4px">فحص التداخلات (بالمادة الفعالة)</div>';
 if(!DDI.ok){
  if(DDI.busy||!DDI.tried)return h+'<div class="snote">⏳ بيتحمّل جدول التداخلات…</div>';
  return h+'<div class="snote">فحص التداخلات محتاج تحديث السيرفر — الجدول مش موصول بالـCode.gs المنشور لسه. لحد ما يتعمل Deploy، الفحص مش شغال.</div>';
 }
 const r=ddiCheck(labels);
 if(!r.pairs.length)h+='<div class="sok">مفيش تداخل من الجدول بين أدوية الروشتة دي.</div>';
 for(const p of r.pairs){
  const sev=/contra/i.test(p.sev)?'⛔':'⚠';
  h+=`<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:8px;padding:8px;margin:6px 0;font-size:12.5px">
   <div dir="ltr" style="text-align:left;font-weight:800">${sev} ${esc(p.a)} + ${esc(p.b)}<span style="font-weight:600;color:#7c2d12"> — ${esc(p.sev||'Major')}</span></div>
   ${p.mech?`<div style="margin-top:4px">${esc(p.mech)}</div>`:`<div style="margin-top:4px;color:#7c2d12">السبب غير متوفر في المرجع — التنبيه من قايمة DDInter.</div>`}
   ${p.mgmt?`<div style="margin-top:2px;color:#0b6e5d">${esc(p.mgmt)}</div>`:`<div style="margin-top:2px;color:#7c2d12">إرشاد التعامل غير متوفر في المرجع — التنبيه من قايمة DDInter.</div>`}
   ${((!p.mech||!p.mgmt)&&oldIntFor(p.a,p.b))?`<div style="margin-top:2px;color:#475569;font-size:11px">فيه إرشاد تاني في بلوك «فحص السلامة» فوق — من قواعد التطبيق، مش من الجدول.</div>`:''}
   ${p.src?`<div style="margin-top:2px;color:#475569;font-size:11px">المصدر: ${esc(p.src)}</div>`:''}
   <div style="margin-top:4px;color:#92400e;font-size:11.5px">مسودة — محتاجة مراجعة صيدلي إكلينيكي.</div></div>`;
 }
 h+='<div class="empty" style="padding:4px 0;font-size:11.5px">التغطية: '+r.cov.map(c=>esc(c.name)+' — '+(c.ok?'مغطى':(c.ings.length?'مش مغطى (مواده مش في جدول التداخلات)':'مش مغطى (مفيش مادة فعالة معروفة في قايمة الأدوية)'))).join(' · ')+'</div>';
 h+=renalFlagHTML(labels);
 h+='<div class="snote">التنبيه تحذير مش منع، والقرار ليك.</div>';
 return h;
}
function ddiUpdate(tid,labels){
 const el=document.getElementById(tid);if(!el)return;
 const uniq=[];for(const l of (labels||[])){const x=String(l==null?'':l).trim();if(x&&uniq.indexOf(x)<0)uniq.push(x)}
 if(!uniq.length){el.innerHTML='';return}
 el.innerHTML=ddiHTML(uniq);
 if(!DDI.ok&&!DDI.tried)ddiEnsure();
}
function ddiRefreshAll(){
 try{if(document.getElementById('npddi'))ddiUpdate('npddi',ddiLabelsNP())}catch(e){}
 try{if(document.getElementById('vddi'))ddiUpdate('vddi',ddiLabelsV())}catch(e){}
}
function ddiLabelsNP(){
 const out=[];try{npvRx.forEach(m=>out.push(m.n||m.t))}catch(e){}
 try{npItems.forEach(m=>out.push(String((m&&m.n)||m||'')))}catch(e){}
 return out;
}
function ddiLabelsV(){
 const out=[];try{npvRx.forEach(m=>out.push(m.n||m.t))}catch(e){}
 try{const p=findPatient(vCodeCur);(p&&p.chronic||[]).forEach(c=>{if(c.stop||!c.treatment)return;String(c.treatment).split(/\s\+\s|\n|،|؛|;/).map(x=>x.trim()).filter(Boolean).forEach(x=>out.push(x))})}catch(e){}
 return out;
}
/* ================= PRESCRIPTION BUILDER ================= */
const _renderRx0=null;
let pendRx=null;
function startRx(code){rxItems=(pendRx&&pendRx.code===String(code).toUpperCase())?pendRx.items:[];if(pendRx&&pendRx.code===String(code).toUpperCase())pendRx=null;rxAck=false;rxCtx=null;padX={hx:'',co:'',rbs:'',bp:'',hr:'',so2:''};go('rx',code)}
function renderRx(code){
 IN_PAD=false;
 const p=patOf(code);
 rxCode=code;if(!rxCtx||rxCtx.code!==code){const c=ctxFor(p);rxCtx={code:code,preg:c.preg,tri:c.tri,bf:c.bf,allergy:c.allergy,age:c.age,wt:c.wt};}rxCtx.allergy=allergyOf(p.hx);
 if(!TPL_LOADED&&!TPL_LOADING){TPL_LOADING=true;tplLoad().then(function(){TPL_LOADING=false;var _s=document.getElementById('tplstrip');if(_s)_s.innerHTML=tplStripHTML()}).catch(function(){TPL_LOADING=false})}
 setTop(`<button class="back" onclick="rxBack('${p.code}')">→</button><div class="ptitle"><div class="nm">روشتة جديدة</div><div class="meta">${esc(p.name)} — ${p.age} سنة — ${CLINICS[p.clinic].name}</div></div>`);
 app.innerHTML=`
 ${rxFlagsHTML()}
 <div id="tplstrip">${tplStripHTML()}</div>
 <label class="fl">اختر دواء من القايمة</label>
 <style>.dd.inline .ddlist{position:static!important;left:auto!important;right:auto!important;top:auto!important;margin-top:6px;max-height:300px;overflow:auto;box-shadow:none}</style>
 <div style="display:flex;gap:8px;align-items:flex-start">
 <div class="dd inline" style="flex:1"><input class="fi" id="dq" placeholder="اكتب أول حروف… مثال: gas أو concor" oninput="drugSearch(this.value)" onfocus="drugFocus()" onblur="drugBlur()" autocomplete="off">
  <div class="ddlist" id="dlist" style="display:none"></div></div>
 </div>
 <div id="dform"></div>
 <div id="rxsafe"></div>
 <div class="sec" id="rxcount">أدوية الروشتة (${rxItems.length})</div>
 <div id="rxlist">${rxListHTML()}</div>
 <button class="btn s" style="width:100%;margin:8px 0 0;padding:11px;font-size:13.5px;border:1px dashed #0b6e5d;color:#0b6e5d;background:#f2fbf8" onclick="tplSaveAsk()">احفظ الروشتة دي كروشتة جاهزة</button>
 <div id="tplsavebox" style="display:none"></div>
 <div style="height:14px"></div>
 <button class="btn p" style="width:100%" ${rxItems.length?'':'disabled'} onclick="previewPad('${p.code}')">👁 معاينة الروشتة على الباد وطباعتها</button>`;rxSafetyRefresh();}
function ddInlineCSS(){
 if(document.getElementById('ddinline-css'))return;
 const s=document.createElement('style');s.id='ddinline-css';
 s.textContent='.dd.inline .ddlist{position:static!important;left:auto!important;right:auto!important;top:auto!important;margin-top:6px;max-height:300px;overflow:auto;box-shadow:none}';
 document.head.appendChild(s);}
/* صف في قايمة منسدلة: الضغط بيمنع الخانة من إنها تفقد الفوكس (وإلا القايمة بتقفل قبل
   ما الضغطة تخلص والاختيار بيضيع)، والاختيار بيتحسب من pointerdown نفسه. */
let DDSWALLOW=0;
/* اختيار الدوا من القايمة: مسارين لنفس اللمسة —
   ١) رفع الإصبع في نفس المكان (مع إلغاء لو الحركة أكتر من ١٠ بكسل = سكرول)
   ٢) click على الصف (المتصفح مابيطلّعش click لو الإصبع اتحرك)
   الاتنين بينادوا نفس الدالة، والنداء التاني لنفس اللمسة بيتجاهل. */
let DDFIRED=0;
function ddRowFire(fn){
 const t=Date.now();
 if(t-DDFIRED<250)return;
 DDFIRED=t;
 try{fn()}catch(e){}
}
function ddRowTap(ev,fn){
 try{ev.stopPropagation()}catch(e){}
 const x=ev.clientX||0,y=ev.clientY||0;
 let moved=false;
 const mv=function(e2){
  const dx=Math.abs(((e2&&e2.clientX)||0)-x),dy=Math.abs(((e2&&e2.clientY)||0)-y);
  if(dx>10||dy>10)moved=true;
 };
 const up=function(e2){
  document.removeEventListener('pointermove',mv,true);
  document.removeEventListener('pointerup',up,true);
  document.removeEventListener('pointercancel',cancel,true);
  if(moved)return;
  const dx=Math.abs(((e2&&e2.clientX)||0)-x),dy=Math.abs(((e2&&e2.clientY)||0)-y);
  if(dx>10||dy>10)return;
  ddRowFire(fn);
 };
 const cancel=function(){
  document.removeEventListener('pointermove',mv,true);
  document.removeEventListener('pointerup',up,true);
  document.removeEventListener('pointercancel',cancel,true);
 };
 document.addEventListener('pointermove',mv,true);
 document.addEventListener('pointerup',up,true);
 document.addEventListener('pointercancel',cancel,true);
}
/* الـclick اللي بييجي بعد الضغط ده (أو على صف تاني بعد ما القايمة اترسمت من جديد) بيتجاهل،
   عشان الدوا ما يتضافش مرتين من ضغطة واحدة */
function ddRowClick(fn){ddRowFire(fn)}
function ddOpenTop(listId,pickFn,inpId){
 const inp=document.getElementById(inpId),l=document.getElementById(listId);
 if(!inp||!l)return;
 if(inp.value.trim())return;
 ddInlineCSS();
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';l.style.display='block';return}
 l.innerHTML=ddTopDrugs(12).map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>${pickFn}(${DRUGS.indexOf(d)}))" onmousedown="event.preventDefault()" onclick="ddRowClick(()=>${pickFn}(${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('');
 l.scrollTop=0;l.style.display='block';}
function ddCloseList(listId,inpId){
 const l=document.getElementById(listId);
 setTimeout(()=>{
  const inp=document.getElementById(inpId);
  if(!inp||!l)return;
  const a=document.activeElement;
  if(a&&(a===inp||l.contains(a)))return;
  l.style.display='none';
 },300);}
function npvDrugFocus(){ddOpenTop('npvrxl','npvPick','npvrxq')}
function npvDrugBlur(){ddCloseList('npvrxl','npvrxq')}
function edDrugFocus(){ddOpenTop('edrxl','edPick','edrxq')}
function edDrugBlur(){ddCloseList('edrxl','edrxq')}
function drugFocus(){
 const inp=document.getElementById('dq'),l=document.getElementById('dlist');
 if(!inp||!l)return;
 if(inp.value.trim())return;
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';l.style.display='block';return}
 l.innerHTML=ddTopDrugs(12).map(d=>`<div class="it" onmousedown="event.preventDefault()" onclick="pickDrug(${DRUGS.indexOf(d)})">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('');
 l.scrollTop=0;l.style.display='block';
}
function drugBlur(){
 const l=document.getElementById('dlist');
 setTimeout(()=>{
  const inp=document.getElementById('dq');
  if(!inp||!l)return;
  const a=document.activeElement;
  if(a&&(a===inp||l.contains(a)))return;
  l.style.display='none';
 },120);
}
function drugSearch(q){
 const l=document.getElementById('dlist');q=q.trim();
 if(!q){drugFocus();return}
 if(!DRUGS.length){l.innerHTML='<div class="it">⏳ القايمة لسه بتتحمل — استنى ثانية وجرّب تاني</div>';fitDrop(l);l.style.display='block';return}
 const hits=drugHits(q);
 if(hits.length){l.innerHTML=hits.map(d=>`<div class="it" onpointerdown="ddRowTap(event,()=>pickDrug(${DRUGS.indexOf(d)}))" onclick="ddRowClick(()=>pickDrug(${DRUGS.indexOf(d)}))">${esc(d.n)}<small>${esc(dsubF(d))}</small></div>`).join('');}
 else{l.innerHTML=newDrugHTML(q,'pickDrug','rxAddNew','dlist');}
 fitDrop(l);l.style.display='block';}
async function rxAddNew(){
 const name=ADDQ;if(!name)return;
 const l=document.getElementById('dlist');const ex=NEWGEN;NEWGEN=null;
 try{
  if(l){l.innerHTML='<div class="it">⏳ بيضيف «'+esc(name)+'»…</div>';l.style.display='block';}
  const d=await addDrugToList(name,ex);
  const i=DRUGS.indexOf(d);
  if(ex&&ex.generic)PENDING_GEN=ex.generic;
  if(i>=0)pickDrug(i);else{rxItems.push({n:name,g:(ex&&ex.generic)||'',d:(ex&&ex.dose)||'',f:(ex&&ex.form)||'',t:'',freq:'',note:(ex&&ex.generic)||'',unc:!((ex&&ex.generic)||'')});rxAck=false;rxSafetyRefresh();
   document.getElementById('rxlist').innerHTML=rxListHTML();toast('اتضاف للروشتة');}
 }catch(e){
  addDrugQueued(name);
  rxItems.push({n:name,d:'',f:'',t:'',freq:'',note:'',unc:true});rxAck=false;rxSafetyRefresh();
  document.getElementById('rxlist').innerHTML=rxListHTML();
  toast(drugWaitMsg(e));
 }
 if(l)l.style.display='none';}
function pickDrug(i){
 const d=DRUGS[i];if(!d)return;
 const nm=String(d.n||'');
 if(rxItems.some(function(x){return nName(x.n)===nName(nm)})){toast('الدوا ده موجود في الروشتة');return}
 const g=(String(d.c||'').split('|')[0]||'').trim();
 const al=dAllowed(d);
 rxItems.push({n:nm,g:g,d:d.d||'',f:d.f||'',t:'',
  freq:(FREQS.indexOf(d.f)>=0?d.f:(al.length===1&&FREQS.indexOf(al[0])>=0?al[0]:'')),
  when:d.m?d.m:null,note:d.m||'',reg:false,tmp:false,dur:'',fixm:!!d.m,
  unc:(!drugByExactName(nm)||rxUncName(nm))});
 rxAck=false;
 const _q=document.getElementById('dq');if(_q)_q.value='';
 const _l=document.getElementById('dlist');if(_l){_l.style.display='none';_l.innerHTML=''}
 const _df=document.getElementById('dform');if(_df)_df.innerHTML='';
 rxRender();
 try{const _el=document.getElementById('rxlist');if(_el&&_el.lastElementChild)_el.lastElementChild.scrollIntoView({block:'nearest'})}catch(e){}
 toast('اتضاف للروشتة');
}
function rxRender(){const l=document.getElementById('rxlist');if(l)l.innerHTML=rxListHTML();
 const n=document.getElementById('rxcount');if(n)n.textContent='أدوية الروشتة ('+rxItems.length+')';
 rxSafetyRefresh();}
function rxDel(i){rxItems.splice(i,1);rxAck=false;rxRender();}
function rxFreqSet(i,f){const m=rxItems[i];if(!m)return;m.freq=(String(m.freq||'')===f)?'':f;rxAck=false;rxRender();}
function rxKind(i,k){const m=rxItems[i];if(!m)return;
 if(k==='reg'){m.reg=!m.reg;if(m.reg)m.tmp=false}else{m.tmp=!m.tmp;if(m.tmp)m.reg=false}
 rxAck=false;rxRender();}
function rxWhenSet(i,w){const m=rxItems[i];if(!m)return;
 const was=String(m.when||'');
 m.when=(was===w)?'':w;
 if(m.when!=='أخرى'&&was==='أخرى'&&RXWHEN.indexOf(String(m.note||'').trim())<0)m.note='';
 rxAck=false;rxRender();}
function pickDrugForm_(i){
 const d=DRUGS[i];if(!d)return;
 const _dq=document.getElementById('dq');if(_dq)_dq.value='';
 document.getElementById('dform').innerHTML=`
 <div class="visit"><div class="vd">${esc(d.n)}</div>
 ${PENDING_GEN?`<div class="b" style="color:#0b4a6f;font-weight:700">المادة الفعالة: ${esc(PENDING_GEN)}</div>`:''}
 <div class="doserow"><input class="fi" id="dd" value="${esc(d.d)}" placeholder="الجرعة"><input class="fi" id="df" value="${esc(d.f)}" placeholder="المعدل"><input class="fi" id="dt" value="${esc(d.t)}" placeholder="المدة"></div>
 <label class="fl" style="margin-top:8px">كام مرة في اليوم؟</label>
 ${(()=>{const al=dAllowed(d),sel=FREQS.includes(d.f)?d.f:(al.length===1?al[0]:'');return freqChipsHTML(sel,'pickFreq',undefined,al)+`<input class="fi" id="dfr" value="${esc(sel)}" placeholder="أو اكتب بنفسك (بالعربي)" ${al.length?'type="hidden"':''}>`})()}
 <label class="fl" style="margin-top:8px">${d.m?'العلاقة بالأكل (ثابتة للدواء ده)':'طريقة الإعطاء / امتى؟ (بالعربي — بتتطبع على الروشتة)'}</label>
 ${d.m?`<div class="chiprow"><span class="chipbtn on" style="pointer-events:none">${esc(d.m)}</span></div><input class="fi" id="dn" type="hidden" value="${esc(d.m)}">`:`<div class="chiprow" id="dnchips">${['بعد الأكل','قبل الأكل','الصبح','بالليل','قبل النوم','على معدة فاضية','عند اللزوم'].map(c=>`<button class="chipbtn" onclick="noteChip(this,'${c}')">${c}</button>`).join('')}</div>
 <input class="fi" id="dn" placeholder="مثال: بعد الأكل، الصبح والليل">`}
 ${dUnv(d)}
 ${pickWarnHTML(d)}
 <div style="height:8px"></div><button class="btn s" style="width:100%" onclick="addDrug('${esc(d.n)}')">+ إضافة للروشتة</button></div>`;
 drugFocus();try{_dq.focus()}catch(e){}}
function pickFreq(f){const i=document.getElementById('dfr');i.value=i.value===f?'':f;document.querySelectorAll('#dform .chiprow:first-of-type .chipbtn').forEach(b=>b.classList.toggle('on',b.textContent===i.value));}
function noteChip(btn,c){
 const inp=document.getElementById('dn');
 let parts=inp.value.split('،').map(s=>s.trim()).filter(Boolean);
 const i=parts.indexOf(c);
 if(i>=0){parts.splice(i,1);btn.classList.remove('on')}else{parts.push(c);btn.classList.add('on')}
 inp.value=parts.join('، ');}
function addDrug(name){
 const _g=takeAltGen();
 rxItems.push({n:name,g:_g,d:document.getElementById('dd').value,f:document.getElementById('df').value,t:document.getElementById('dt').value,freq:(document.getElementById('dfr')||{value:''}).value.trim(),note:[_g,(document.getElementById('dn')||{value:''}).value.trim()].filter(Boolean).join('، '),unc:(!drugByExactName(name)||rxUncName(name))});rxAck=false;rxSafetyRefresh();
 const _df=document.getElementById('dform');if(_df)_df.innerHTML='';
 const _rl=document.getElementById('rxlist');if(_rl)_rl.innerHTML=rxListHTML();
 const _sc=document.querySelector('.sec');if(_sc)_sc.textContent=`أدوية الروشتة (${rxItems.length})`;
 const _pb=document.querySelector('.btn.p');if(_pb)_pb.disabled=false;toast('اتضاف للروشتة');}
function rxListHTML(){
 if(!rxItems.length)return '<div class="empty">لسه مفيش أدوية — اختر من القايمة فوق</div>';
 rxItems.forEach(rxWhenFix);
 const _p=findPatient(rxCode);const _r=rxCtx?rxAlertsAll(_p):{alerts:[],unchecked:[]};
 return rxItems.map(function(m,i){return drugRowHTML({m:m,i:i,title:m.n,sub:[m.d,m.f].filter(Boolean).join(" · "),fn:{del:"rxDel",freq:"rxFreqSet",kind:"rxKind",when:"rxWhenSet",arr:"rxItems"},warn:(rxCtx?(function(){var l=mgkgLine(m.n,m.d,rxCtx.wt);var v=syrLine(m.n,rxCtx.wt);var dv=doseVerdict(m.n,m.d,rxCtx.wt,m.f);var du=doseUnchecked(m.n,m.d,rxCtx.wt);return (l?"<div class='b' dir='ltr' style='font-size:11.5px;color:#1d4ed8'>"+esc(l)+"</div>":"")+(v?"<div class='b' style='font-size:11.5px;color:#0b6e5d'>"+v+"</div>":"")+(dv?"<div class='sun' style='color:#b45309;font-weight:700'>⚠ "+esc(dv.ar)+"</div>":"")+(du?"<div class='sun' style='color:#7c2d12'>"+esc(du)+"</div>":"");})():"")});}).join("");}
/* ================= خطاب التحويل (Referral Letter) =================
   ورقة الباد نفسها ١٧٫٥×٢٥ سم، أسود وأبيض، من غير أي حاجة عن العيادة.
   اللي بيتكتب أوتوماتيك: التاريخ، اسم/سن/كود المريض، التحاليل المطلوبة من الزيارة، والتشخيص.
   والباقي بيكتبه الدكتور. الطباعة بنفس طريقة الروشتة (#padPrint + doPrint). */
let REFCODE='', REFINV='', REFDX='';
/* استمارة خطاب التحويل — نفس ترتيب وصياغة الدكتور بالحرف.
   أي خانة ليها بيانات في الملف بتتطبع، واللي ملهاش بيانات بتفضل منقّطة للكتابة بالإيد. */
let REFVIDX=null;
let REFVIT={rbs:'',bp:'',hr:'',rr:'',temp:'',so2:'',wt:''};   /* حيوية الزيارة المختارة — بتتطبع في خانات الباد اللي عليها أسماء */
let REFVALS={greet:'',greet1:'',greet2:'',knownhx:'',history:'',exam:'',inv:'',dx:'',meds:'',reason:'',vitals:''};
let REFSHOWEMPTY=false;
/* اللي بيكتبه بالإيد في الخطاب بيتحفظ على الجهاز — ملف لكل (مريض + زيارة) */
let REFTEXT=(function(){try{return JSON.parse(localStorage.getItem('clinic_reftext_v1')||'{}')}catch(e){return{}}})();
function refTKey(){return String(REFCODE||'')+'|'+String(REFVIDX==null?'':REFVIDX)}
function refTextSave(){
 const k=refTKey(),o={};
 REFSEC.forEach(function(s){const t=String(REFVALS[s.k]||'').trim();if(t)o[s.k]=t});
 if(String(REFVALS.greet1||'').trim())o.greet1=String(REFVALS.greet1).trim();
 if(String(REFVALS.greet2||'').trim())o.greet2=String(REFVALS.greet2).trim();
 if(Object.keys(o).length)REFTEXT[k]=o;else delete REFTEXT[k];
 try{localStorage.setItem('clinic_reftext_v1',JSON.stringify(REFTEXT))}catch(e){}
}
/* الملف بيكسب: بنرجّع اللي كتبه بالإيد بس في الخانات اللي الملف سايبها فاضية */
function refTextApply(){
 const sv=REFTEXT[refTKey()];if(!sv)return;
 Object.keys(sv).forEach(function(k){
  if(k==='greet1'||k==='greet2'){REFVALS[k]=sv[k];return}
  if(!String(REFVALS[k]||'').trim())REFVALS[k]=sv[k];
 });
}   /* البنود الفاضية مش بتظهر ومش بتتطبع — ده بيظهرها للكتابة بس */
const REFX0=74, REFW=371, REFTOP=272, REFBOT=660;      /* ٢٫١٧→١٣٫٠٦ سم عرضًا، ٨٫١→١٩٫٦ سم طولًا */
const REFMAXFS=15.0, REFMINFS=6.5;
const REFINTRO='I would appreciate your kind assessment of this patient :';
const REFTHANKS='Thank you for your kind cooperation.';
const REFSIGN='Dr.M.Emad Basher';
const REFSEC=[
 {k:'knownhx',head:'Known Hx of :',min:1},
 {k:'history',head:'Complaints:',min:2},
 {k:'exam',head:'Clinical Examination & Relevant Findings:',min:2},
 {k:'inv',head:'Investigations & Results:',min:2},
 {k:'dx',head:'Provisional diagnosis',min:1},
 {k:'meds',head:'Current Medications / Treatment:',min:1},
 {k:'reason',head:'Reason for Referral:',min:1}
];
/* الأمراض المزمنة زي ما بتظهر في ملف العيان: الاسم (الاختصار) */
function refKnownHx(p){
 const gs=chGroups((p&&p.chronic)||[]);
 const out=[];
 gs.forEach(function(g){
  const nm=String(g&&g.name||'').trim();if(!nm)return;
  const ab=chAbbr(nm);
  const lab=(ab&&ab!==nm)?nm+' ('+ab+')':nm;
  /* العلاج الحالي بيتكتب ورا المرض زي التقرير: «Diabetes Mellitus (DM) on Metformin 1 g» */
  const tr=(g.cur||[]).map(function(c){return String((c&&c.treatment)||'').trim()}).filter(Boolean);
  out.push(tr.length?lab+' on '+tr.join(' + '):lab);
 });
 return out.join(', ');
}
function refClean(t){const s=String(t==null?'':t).trim();return (s==='—'||s==='-'||s==='?')?'':s}
function refLines(txt,fs,width){
 const t=String(txt||'').replace(/\s+/g,' ').trim();
 if(!t)return 0;
 const words=t.split(' ');
 const wd=function(w){return mUnits(w,'400')/100*fs};
 const sp=mUnits(' ','400')/100*fs;
 let lines=1,cur=wd(words[0]);
 for(let i=1;i<words.length;i++){
  const ww=wd(words[i]);
  if(cur+sp+ww<=width){cur+=sp+ww}else{lines++;cur=ww}
 }
 return lines;
}
/* تعبئة الخانات من الملف والزيارة المختارة */
function refHxOf(p){
 const lines=String((p&&p.hx)||'').split('\n').map(function(x){return x.trim()})
  .filter(function(x){return x&&!OLD_MARK.test(x)&&!OLD_PH.test(x)});
 return lines.join(' — ');
}
function refRxOf(v){
 if(!v)return '';
 const a=Array.isArray(v.rx)?v.rx:[v.rx];
 return a.map(function(x){return String(x==null?'':x).trim()}).filter(function(x){return x&&x!=='—'}).join(' + ');
}
/* سطر الحيوية في جسم الخطاب: الترتيب والاختصارات زي التطبيق، والقيم المسجلة بس */
function refVitalsLine(v){
 const out=[];
 VITDEF.forEach(function(d){
  const val=String((v&&v[d.k])||'').trim();
  if(!val)return;
  const lab=(d.k==='so2')?'SpO2':(d.k==='wt')?'Weight':(d.k==='temp')?'Temp':(d.k==='rbs')?'RBS':(d.k==='bp')?'BP':(d.k==='hr')?'HR':(d.k==='rr')?'RR':'';
  out.push(lab+' '+val);
 });
 return out.length?('Vitals: '+out.join(', ')):'';
}
function refFill(){
 const p=findPatient(REFCODE)||{};
 const hit=visitsNewestFirst(p).filter(function(x){return String(x.i)===String(REFVIDX)})[0];
 const v=(hit&&hit.v)||{};
 REFVALS.knownhx=refKnownHx(p);
 REFVALS.history=refClean(v.cc);            /* شكوى الزيارة بس — مفيش بديل من تاريخ الملف */
 REFVALS.exam=[refClean(v.exam),refClean(v.img)].filter(Boolean).join(' — ');
 REFVALS.inv=refClean(v.labs);
 REFVALS.dx=refClean(v.dx);
 const _base=String((p&&p.meds)||'').trim()||curMedsFromHx(p)||'';
 const _vrx=(Array.isArray(v.rx)?v.rx:[v.rx]).map(function(x){return String(x==null?'':x).trim()})
   .filter(function(x){return x&&x!=='—'});
 REFVALS.meds=mergeMeds(_base,_vrx);          /* العلاج المنتظم من الملف + أدوية الزيارة، من غير تكرار */
 REFVALS.reason='';
 REFINV=refClean(v.inv);
 REFDX=refClean(v.dx);
 REFVIT=parseVit(v.vit||'');          /* نفس الزيارة المختارة — مفيش قيمة يعني الخانة تفضل فاضية زي ما هي */
 REFVALS.vitals=refVitalsLine(REFVIT);
 try{refTextApply()}catch(e){}
 return REFVIT;
}
/* قياس الطول: كل سطر = fs*1.36، والخانة الفاضية بتاخد أقل عدد سطور زي ما هي */
function refMeasure(fs,printLike){
 const LH=fs*1.32, W=REFW;                    /* العرض الكامل — نفس عرض جسم الخطاب بالظبط */
 let h=LH;                                    /* التحية (التاريخ والاسم والسن في هيدر الباد فوق) */
 h+=Math.max(1,refLines(REFINTRO,fs,W))*LH;
 REFSEC.forEach(function(s){
  const txt=String(REFVALS[s.k]||'').trim();
  const extra=(s.k==='exam')?String(REFVALS.vitals||'').trim():'';
  if((printLike||!REFSHOWEMPTY)&&!txt&&!extra)return;   /* خانة مفيهاش بيانات = مش بتظهر ومبتتطبعش خالص */
  h+=LH*0.45;
  h+=LH;                                      /* العنوان */
  const n=refLines(txt,fs,W)+refLines(extra,fs,W);
  h+=Math.max(s.min,n)*LH;
 });
 h+=LH*0.6;
 h+=LH;                                       /* Thank you */
 h+=LH*0.6;
 h+=LH;                                       /* Sincerely */
 h+=LH*0.35;
 h+=LH;                                       /* التوقيع */
 return h*1.02;                               /* هامش أمان ٢٪ بس */
}
function refFitAnalytic(printLike){
 const avail=REFBOT-REFTOP;
 let fs=REFMAXFS;
 while(fs>REFMINFS&&refMeasure(fs,printLike)>avail)fs=Math.round((fs-0.2)*10)/10;
 return {fs:fs,over:refMeasure(fs,printLike)>avail};
}
/* قياس حقيقي على المتصفح: جسم الخطاب بيتحط في صندوق مخفي بنفس العرض والطول ويتقاس طوله الفعلي */
function refProbe(fs,pmode){
 try{
  if(typeof document==='undefined'||!document.body)return 0;
  let box=document.getElementById('refprobe');
  if(!box){
   box=document.createElement('div');
   box.id='refprobe';
   box.style.cssText='position:absolute;left:-100000px;top:0;width:'+(REFW*1.10989).toFixed(2)+'px;visibility:hidden;pointer-events:none';
   document.body.appendChild(box);
  }
  box.innerHTML=refBodyHTML(pmode||'pxp',fs);
  const el=box.firstChild;
  if(!el)return 0;
  const top=el.getBoundingClientRect().top;
  let maxb=top;
  [].slice.call(el.children).forEach(function(c){
   const r=c.getBoundingClientRect();
   if(r.bottom>maxb)maxb=r.bottom;
  });
  return maxb-top;
 }catch(e){return 0}
}
/* أكبر خط بيخلي كل الكلام في مساحة الخطاب — بالقياس الفعلي، والتقدير الحسابي بديل لو مفيش لاي أوت */
function refFit(pmode){
 pmode=pmode||'pxp';
 const printLike=(pmode!=='pxs');
 const avail=(REFBOT-REFTOP)*1.12229*0.99;
 const a=refFitAnalytic(printLike);
 if(!(refProbe(a.fs,pmode)>0))return a;
 let fs=Math.min(REFMAXFS,a.fs),best=0,over=false;
 try{
  for(let i=0;i<4;i++){
   const h=refProbe(fs,pmode);
   if(!(h>0))break;
   if(h<=avail){
    best=fs;
    if(fs>=REFMAXFS)break;
    const up=Math.min(REFMAXFS,Math.round(fs*(avail/h)*0.995*10)/10);
    if(up<=fs+0.05)break;
    fs=up;
   }else{
    const dn=Math.max(REFMINFS,Math.round(fs*(avail/h)*0.98*10)/10);
    if(dn>=fs-0.05){fs=dn;break}
    fs=dn;
   }
  }
  if(!best){best=Math.max(REFMINFS,Math.min(REFMAXFS,fs));over=true}
  else{const hb=refProbe(best,pmode);over=!(hb>0)||hb>avail}
 }finally{
  const b=document.getElementById('refprobe');
  if(b&&b.parentNode)b.parentNode.removeChild(b);
 }
 return {fs:best,over:over};
}
function refDateParts(){
 const t=new Date();
 return {d:String(t.getDate()).padStart(2,'0'),m:String(t.getMonth()+1).padStart(2,'0'),y:String(t.getFullYear())};
}
/* بناء جسم الخطاب: نفس التخطيط للشاشة والطباعة، والفرق بس إن خانات الشاشة بتتكتب */
/* الإنجليزي شمال والعربي يمين — على حسب لغة النص نفسه */
function refIsAr(t){const m=String(t||'').match(/[\u0600-\u06FF]/g),l=String(t||'').match(/[A-Za-z]/g);return (m?m.length:0)>(l?l.length:0)}
function refDirStyle(t){return refIsAr(t)?'text-align:right;direction:rtl':'text-align:left;direction:ltr'}
function refBodyHTML(mode,fsOpt){
 const p=findPatient(REFCODE)||{};
 const F=(typeof fsOpt==='number')?{fs:fsOpt,over:false}:refFit(mode==='pct'?'pxs':'pxp');
 const nm=String((p&&p.name)||'').trim();
 const age=String((p&&p.age)||'').trim();
 const d=refDateParts();
 const LH=F.fs*1.32;
 const U=v=>mode==='pt'?(v*0.83243).toFixed(2)+'pt':(mode==='pxp'||mode==='pxs')?(v*1.10989).toFixed(3)+'px':(v/PADW*100).toFixed(3)+'cqw';   /* مقاسات بالعرض */
 const VL=v=>mode==='pt'?(v*0.84172).toFixed(2)+'pt':(mode==='pxp'||mode==='pxs')?(v*1.12229).toFixed(3)+'px':(v/PADH*100).toFixed(3)+'%';      /* الرأسي */
 const dot='box-sizing:border-box;border-bottom:0.3mm dotted #000;height:'+U(LH);
 const line=(txt)=>`<div style="height:${U(LH)};white-space:nowrap;overflow:hidden">${esc(txt)}</div>`;
 const rowFill=(lab,val)=>`<div style="display:flex;align-items:baseline;gap:${U(F.fs*0.35)};height:${U(LH)}">`
   +`<span style="white-space:nowrap">${esc(lab)}</span>`
   +`<span style="flex:1;min-width:0;${val?'':'border-bottom:0.3mm dotted #000;'}height:${U(LH*0.8)};white-space:nowrap;overflow:hidden">${esc(val||'')}</span></div>`;
 const gap=h=>`<div style="height:${U(h)}"></div>`;
 let h=`<div class="f refbody" dir="ltr" style="top:${(mode==='pxp'||mode==='pxs')?'0':VL(REFTOP)};left:${(mode==='pxp'||mode==='pxs')?'0':U(REFX0)};width:${U(REFW)};height:${VL(REFBOT-REFTOP)};overflow:hidden;text-align:left;color:#000;font-family:'Times New Roman',Georgia,serif;font-size:${U(F.fs)};line-height:1.32">`;
 /* التحية — التاريخ والاسم والسن مطبوعين في هيدر الباد فوق */

 const GNM=String(REFVALS.greet1||'').trim().replace(/^\s*dr\.?\s*/i,''),GSP=String(REFVALS.greet2||'').trim();
 /* Dear Dr. <name> (<specialty>): / Dear Colleague (<specialty>): / Dear Dr. <name>: / Dear Colleague: */
 const greetTxt=GNM&&GSP?('Dear Dr. '+GNM+' ('+GSP+'):'):GNM?('Dear Dr. '+GNM+':'):GSP?('Dear Colleague ('+GSP+'):'):'Dear Colleague:';
 h+=line(greetTxt);
 /* المقدمة */
 h+=`<div style="white-space:normal">${esc(REFINTRO)}</div>`;
 /* الأقسام */
 const printLike=(mode!=='pct'&&mode!=='pxs');
 const VLINE=String(REFVALS.vitals||'').trim();
 REFSEC.forEach(function(s){
  const txt=String(REFVALS[s.k]||'').trim();
  const extra=(s.k==='exam')?VLINE:'';
  if((printLike||!REFSHOWEMPTY)&&!txt&&!extra)return;   /* مفيش بيانات = مفيش عنوان ولا سطور منقطة */
  h+=gap(LH*0.45);
  h+=line(s.head);
  if(printLike){
   if(txt)h+=`<div style="white-space:normal;${refDirStyle(txt)}">${esc(txt)}</div>`;
   else if(!extra){for(let i=0;i<s.min;i++)h+=`<div style="${dot}"></div>`}
   if(extra)h+=`<div style="white-space:normal;text-align:left;direction:ltr">${esc(extra)}</div>`;
  }else{
   let dots='';
   if(!txt)for(let i=0;i<s.min;i++)dots+=`<div style="${dot}"></div>`;
   h+=`<div style="position:relative;min-height:${U(Math.max(s.min,refLines(txt,F.fs,REFW*0.95))*LH)}" onclick="refEdit('${s.k}')">`
     +`<div class="refdots" style="position:absolute;left:0;right:0;top:0;pointer-events:none;display:${txt?'none':'block'}">${dots}</div>`
     +`<div class="refsec" onclick="refEdit('${s.k}')" style="position:relative;white-space:normal;cursor:text;min-height:${U(Math.max(s.min,refLines(txt,F.fs,REFW*0.95))*LH)};${refDirStyle(txt)}" dir="${refIsAr(txt)?'rtl':'ltr'}" data-k="${s.k}">${esc(txt)}</div>`
     +`</div>`
     +(extra?`<div style="white-space:normal;text-align:left;direction:ltr">${esc(extra)}</div>`:'');
  }
 });
 h+=gap(LH*0.6);
 h+=line(REFTHANKS);
 h+=gap(LH*0.6);
 h+=line('Sincerely,');
 h+=gap(LH*0.35);
 h+=line(REFSIGN);
 return h+'</div>';
}
function refFieldsHTML(mode){
 const p=findPatient(REFCODE)||{};
 /* سطر المريض والتاريخ وعمود التحاليل: نفس كود الروشتة بالظبط */
 /* في خطاب التحويل مفيش عمود تحاليل على الباد — التحاليل مكانها خانة Investigations & Results */
 return padFieldsHTML(p,[],{hx:'',co:'',rbs:'',bp:'',hr:'',so2:''},mode||'pt','')+refBodyHTML(mode||'pt');
}
function refRead(){
 [].slice.call(document.querySelectorAll('#refCanvas [data-k]')).forEach(function(el){
  const k=el.getAttribute('data-k');
  if(k)REFVALS[k]=String(el.textContent||'').replace(/\s+/g,' ').trim();
 });
}
function refVals(){if(document.querySelector('#refCanvas [data-k]'))refRead();return REFVALS}
function refSync(){refApply()}
function refApply(){
 const cv=document.getElementById('refCanvas');
 if(!cv)return;
 refRead();
 const body=cv.querySelector('.refbody');
 if(body)body.outerHTML=refBodyHTML('pct');
 const wn=document.getElementById('refwarn');
 if(wn)wn.style.display=refFit().over?'block':'none';
}
/* الكتابة على الورقة: Enter مش بيكسر السطر، وكل خانة ليها حد أقصى */
const REFMAX={greet:90,greet1:40,greet2:40,knownhx:220,history:400,exam:400,inv:400,dx:200,meds:300,reason:300};
/* الكتابة في بند من بنود الخطاب: شيت بسيط بخانة نص عادية — الكتابة جوه الباد المتصغّر
   كانت مش بتشتغل على الموبايل، فبقى أي دوسة على بند تفتح خانة كتابة كبيرة. */
/* إعادة رسم جسم الخطاب من REFVALS من غير ما نقرأ من الشاشة الأول (الحفظ بيحصل في REFVALS) */
function refRedraw(){
 const body=document.querySelector('#refCanvas .refbody');
 if(body)body.outerHTML=refBodyHTML('pct');
 const wn=document.getElementById('refwarn');
 if(wn)wn.style.display=refFit().over?'block':'none';
}
function refEdit(k){
 const sec=REFSEC.filter(function(x){return x.k===k})[0];
 if(!sec)return;
 const p=findPatient(REFCODE)||{};
 const old=document.getElementById('refedit');if(old)old.remove();
 const ov=document.createElement('div');ov.id='refedit';
 ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:70;display:flex;align-items:flex-end;justify-content:center';
 const cur=String(REFVALS[k]||'').trim();
 ov.innerHTML=`<div style="background:#fff;width:100%;max-width:520px;border-radius:16px 16px 0 0;padding:16px">
  <div dir="ltr" style="text-align:left;font-size:15px;font-weight:800;color:#111;margin-bottom:6px">${esc(sec.head)}</div>
  <div style="font-size:11.5px;color:#64748b;margin-bottom:6px">${k==='exam'?'الفحص الإكلينيكي':k==='inv'?'التحاليل والنتايج':k==='dx'?'التشخيص المبدئي':k==='reason'?'سبب التحويل':k==='history'?'الشكوى':k==='knownhx'?'التاريخ المرضي':'العلاج الحالي'}</div>
  <textarea id="refedit-ta" dir="ltr" class="fi" style="min-height:110px;font-size:15px;text-align:left" placeholder="اكتب هنا…">${esc(cur)}</textarea>
  <div style="display:flex;gap:8px;margin-top:10px">
   <button class="btn p" id="refedit-save" style="flex:1;font-size:14px;padding:13px 6px">حفظ في الخطاب</button>
   <button class="btn s" id="refedit-x" style="flex:1;font-size:14px;padding:13px 6px">إلغاء</button>
  </div>
  ${cur?`<button class="btn s" id="refedit-clr" style="width:100%;margin-top:8px;font-size:13px;color:#b00020">امسح البند من الخطاب</button>`:''}
 </div>`;
 document.body.appendChild(ov);
 ov.onclick=function(e){if(e.target===ov)ov.remove()};
 const ta=document.getElementById('refedit-ta');
 const save=function(){
  REFVALS[k]=String((document.getElementById('refedit-ta')||{}).value||'').replace(/\s+/g,' ').trim();
  try{refTextSave()}catch(e){}
  ov.remove();
  try{refRedraw()}catch(e){}
 };
 document.getElementById('refedit-save').onclick=save;
 document.getElementById('refedit-x').onclick=function(){ov.remove()};
 const clr=document.getElementById('refedit-clr');
 if(clr)clr.onclick=function(){REFVALS[k]='';try{refTextSave()}catch(e){};ov.remove();try{refRedraw()}catch(e){}};
 setTimeout(function(){try{ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}catch(e){}},80);
}
/* دوسة على أي جزء من السطر المنقّط بتدخل الكتابة جوه الخانة — مش لازم يقصّ على أول سطر */
function refTap(wr,ev){
 const ed=wr&&wr.querySelector?wr.querySelector('.refsec'):null;if(!ed)return;
 if(ev&&ev.target===ed)return;
 try{ed.focus();const r=document.createRange();r.selectNodeContents(ed);r.collapse(false);const sel=window.getSelection();if(sel){sel.removeAllRanges();sel.addRange(r)}}catch(e){}
}
function refKey(el,ev){
 if(ev&&ev.key==='Enter'){ev.preventDefault();return}
 const k=el.getAttribute('data-k'),mx=REFMAX[k]||300;
 const t=String(el.textContent||'');
 if(t.length>mx){
  el.textContent=t.slice(0,mx);
  const r=document.createRange();r.selectNodeContents(el);r.collapse(false);
  const s=window.getSelection();if(s){s.removeAllRanges();s.addRange(r)}
 }
 const box=el.parentElement&&el.parentElement.querySelector('.refdots');
 if(box)box.style.display=String(el.textContent||'').trim()?'none':'block';
 if(k)REFVALS[k]=String(el.textContent||'').replace(/\s+/g,' ').trim();
 clearTimeout(refKey._t);refKey._t=setTimeout(refTextSave,400);
 refApply();
}
function refPaste(ev){
 if(!ev)return;
 ev.preventDefault();
 const cd=ev.clipboardData||window.clipboardData;
 const t=cd&&cd.getData?String(cd.getData('text')||''):'';
 if(!t)return;
 const s=window.getSelection();
 if(s&&s.rangeCount){
  const r=s.getRangeAt(0);r.deleteContents();
  const node=document.createTextNode(t.replace(/\s+/g,' '));
  r.insertNode(node);r.setStartAfter(node);r.collapse(true);s.removeAllRanges();s.addRange(r);
 }
 refApply();
}
/* الزيارات اللي ينفع الخطاب ياخد منها البيانات (الأحدث الأول) */
function refVisitList(){
 const p=findPatient(REFCODE)||{};
 return visitsNewestFirst(p).filter(function(x){
  return x.v&&(refClean(x.v.cc)||refClean(x.v.exam)||refClean(x.v.img)||refClean(x.v.labs)||refClean(x.v.dx)||refRxOf(x.v));
 });
}
function refLoadVisit(idx){
 const list=refVisitList();
 let pick=null;
 if(idx==null||idx==='')pick=list[0]||null;
 else pick=list.filter(function(x){return String(x.i)===String(idx)})[0]||list[0]||null;
 REFVIDX=pick?pick.i:null;
 refFill();
 return pick;
}
function refPickVisit(idx){
 refLoadVisit(idx);
 renderRefScreen(REFCODE);
}
/* شاشة خطاب التحويل — بتتفتح من ملف العيان */
function refGreetSet(){
 const a=document.getElementById('ref-nm'),b=document.getElementById('ref-sp');
 REFVALS.greet1=a?String(a.value||'').trim():'';
 REFVALS.greet2=b?String(b.value||'').trim():'';
 try{refTextSave()}catch(e){}
 refApply();
}
function refOpen(code){
 code=String(code||CURCODE||'').toUpperCase();
 const p=findPatient(code);if(!p)return;
 REFCODE=code;
 REFVALS={greet:'',greet1:'',greet2:'',knownhx:'',history:'',exam:'',inv:'',dx:'',meds:'',reason:'',vitals:''};
 REFVIT={rbs:'',bp:'',hr:'',rr:'',temp:'',so2:'',wt:''};
 refLoadVisit(null);      /* الافتراضي: أحدث زيارة — والدروب داون بيغيّرها لو حب */
 go('ref',code);
 ensurePadbg(function(){if(view&&view.name==='ref')try{refApply()}catch(e){}});
}
function refVisitSelectHTML(){
 const list=refVisitList();
 if(list.length<2)return list.length===1?`<div style="font-size:11.5px;color:#5b6b7c;margin:2px 0 6px">بيانات الخطاب من زيارة ${fD(list[0].v.d)}</div>`:'';
 const opts=list.map(function(x){
  const t=x.v.d?fmtD(x.v.d):'بدون تاريخ';
  const dx=String(x.v.dx||'').trim();
  return `<option value="${x.i}" ${String(x.i)===String(REFVIDX)?'selected':''}>${esc(t)}${dx?' — '+esc(dx.slice(0,28)):''}</option>`;
 }).join('');
 return `<label class="fl" style="margin-top:0">بيانات الخطاب من زيارة</label>
 <select class="fi" id="refvisit" onchange="refPickVisit(this.value)">${opts}</select>`;
}
/* البنود اللي مش مكتوبة: مش ظاهرة في الخطاب. الزرار ده بيظهرها لو حب يكتب فيها. */
function refEmptyList(){
 return REFSEC.filter(function(s){
  const txt=String(REFVALS[s.k]||'').trim();
  const extra=(s.k==='exam')?String(REFVALS.vitals||'').trim():'';
  return !txt&&!extra;
 }).map(function(s){return s.head.replace(/\s*:$/,'')});
}
function refEmptyBtnHTML(){
 const n=refEmptyList().length;
 if(!n)return '';
 if(REFSHOWEMPTY)return `<button class="btn s" style="width:100%;margin:6px 0 8px;font-size:12.5px" onclick="refToggleEmpty()">🙈 اخفيهم تاني (${n} بند فاضي)</button>`;
 return `<button class="btn s" style="width:100%;margin:6px 0 8px;font-size:12.5px" onclick="refToggleEmpty()">✏️ ${n} بند فاضي مش بيظهر — دوس تكتب فيه</button>`;
}
function refToggleEmpty(){
 try{refRead()}catch(e){}
 REFSHOWEMPTY=!REFSHOWEMPTY;
 try{renderRefScreen(REFCODE)}catch(e){}
}
function renderRefScreen(code){
 const p=findPatient(code)||{};
 setTop(`<button class="back" onclick="refBack()">→</button><div class="ptitle"><div class="nm">خطاب تحويل</div><div class="meta">${esc(p.name||'')} — ${esc(p.code||'')}</div></div>`);
 app.innerHTML=`
 <div class="empty" style="padding:2px 0 8px;font-size:12px;color:#556">الخطاب بيتطبع على وش الباد. اللي ليه بيانات في الملف بيتطبع، واللي مش مكتوب <b>مش بيظهر خالص</b> — لا عنوان ولا سطور.</div>
 ${refVisitSelectHTML()}
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:2px 0 8px">
  <div><div style="font-size:11.5px;color:#64748b">اسم الطبيب المستلم (اختياري)</div>
   <input class="fi" id="ref-nm" dir="ltr" autocomplete="off" placeholder="Dr. name" value="${esc(REFVALS.greet1||'')}" oninput="refGreetSet()"></div>
  <div><div style="font-size:11.5px;color:#64748b">تخصصه (اختياري)</div>
   <input class="fi" id="ref-sp" dir="ltr" autocomplete="off" placeholder="ER doctor" value="${esc(REFVALS.greet2||'')}" oninput="refGreetSet()"></div>
 </div>
 <div id="refwarn" style="display:none;font-size:12px;color:#7c2d12;font-weight:700;margin:4px 0">⚠ النص طويل — قلّل الكلام عشان كله يدخل فوق سطر التوقيع.</div>
 <div class="pad-outer"><div class="pad-canvas" id="refCanvas">${window.PADBG?`<img class="padbg" src="${PADBG}" alt="">`:''}${padFieldsHTML(p,[],{hx:'',co:'',rbs:'',bp:'',hr:'',so2:''},'pct','')}${refBodyHTML('pct')}</div></div>
 ${refEmptyBtnHTML()}
 <div style="font-size:11.5px;color:#5b6b7c;text-align:center;margin:-2px 0 8px">دوس على أي بند في الخطاب عشان تكتبه أو تعدّله</div>
 <button class="btn p" style="width:100%;padding:14px;font-size:15px;font-weight:800" onclick="refPrint()">🖨 طباعة الخطاب على الباد</button>
 <div style="font-size:11.5px;color:#5b6b7c;text-align:center;margin-top:4px">نفس إعدادات طباعة الروشتة: ١٧٥×٢٥٠ مم، هوامش None، ١٠٠٪</div>
 <div style="height:8px"></div>
 <button class="btn s" style="width:100%" onclick="refBack()">← رجوع لملف العيان</button>`;
 refApply();
}
function refPrint(){
 const el=document.getElementById('padPrint');
 if(!el)return;
 refRead();
 el.innerHTML=refFieldsHTML('pt');
 doPrint();
}
function refBack(){
 go('patient',REFCODE);
}

/* ================= PREVIEW + PRINT ON THE PAD ================= */
let PADBG_TRIED=false;
function ensurePadbg(cb){
 if(window.PADBG)return cb();
 if(PADBG_TRIED)return cb();
 PADBG_TRIED=true;
 const s=document.createElement('script');s.src='padbg.js';s.async=true;
 s.onload=function(){cb()};s.onerror=function(){cb()};
 document.head.appendChild(s);
}
/* التحاليل اللي هتتطبع: اللي مكتوبة في الزيارة دلوقتي، ولو مفيش يبقى اللي اتاخد وقت فتح الروشتة */
function rxInvNow(){
 try{const a=invValue('vinv');if(a)return a}catch(e){}
 try{const b=invValue('npvinv');if(b)return b}catch(e){}
 return RXINV||'';
}
function previewPad(code){
 if(!window.PADBG){ensurePadbg(function(){previewPad(code)});return}
 IN_PAD=true;
 const p=findPatient(code);rxCode=code;
 setTop(`<button class="back" onclick="renderRx('${p.code}')">→</button><div class="ptitle"><div class="nm">معاينة الروشتة</div><div class="meta">${esc(p.name)} — ${CLINICS[p.clinic].name}</div></div>`);
 window.LABCOLS=1;
 padPrint.innerHTML=padFieldsHTML(p,rxItems,padX,'pt',rxInvNow());
 try{padLabsFit()}catch(e){}
 app.innerHTML=`
 <div class="pad-outer"><div class="pad-canvas"><img class="padbg" src="${PADBG}" alt="">${padFieldsHTML(p,rxItems,padX,'pct',rxInvNow())}</div></div>
 <div style="height:10px"></div>
 <button class="btn p" style="width:100%" onclick="doPrint()">🖨 طباعة على الباد / حفظ PDF</button>
 <div style="height:8px"></div>
 <button class="btn s" style="width:100%" onclick="renderRx('${p.code}')">← رجوع للتعديل</button>
 <div style="height:8px"></div>
 <div class="empty" style="padding:6px 0">المعاينة بخلفية الباد للتأكد من الأماكن فقط — عند الطباعة يتطبع النص بس من غير خلفية.<br>الطباعة متظبطة على مقاس الباد 17.5×25 سم — اختار حجم ورق 175×250 مم (أو أقرب مقاس) من إعدادات الطابعة وحط الباد فيها.</div>`;
 window.scrollTo(0,0);}
/* سقف ارتفاع التحاليل: بنقيس البلوك بعد ما يترسم ونصغّر لحد ما يدخل جوه الباد —
   ولو وصل لأصغر حجم ولسه مش داخل، بنزوّد عمود تاني (وتالت). مفيش قص تاني. */
function padLabsFit(){
 const host=document.getElementById('padPrint');if(!host)return;
 const over=function(){
  const boxes=[].slice.call(host.querySelectorAll('[data-labs]'));if(!boxes.length)return 0;
  const pad=host.getBoundingClientRect();if(!pad.height)return 0;
  let worst=0;boxes.forEach(function(b){const r=b.getBoundingClientRect();if(r.bottom>worst)worst=r.bottom});
  return worst-(pad.bottom-8);
 };
 const boxes=function(){return [].slice.call(host.querySelectorAll('[data-labs]'))};
 if(!boxes().length)return;
 let fs=parseFloat(boxes()[0].dataset.fs)||10,guard=0;
 const apply=function(v){boxes().forEach(function(b){b.style.fontSize=(v*0.83243).toFixed(2)+'pt';b.dataset.fs=v;
  [].slice.call(b.querySelectorAll('[data-labrow]')).forEach(function(r){r.style.fontSize=(v*0.83243).toFixed(2)+'pt'})})};
 while(over()>0&&fs>8.0&&guard++<40){fs=Math.round((fs-0.2)*100)/100;apply(fs)}
 if(over()<=0)return;
 const a=window.__PADARGS;if(!a)return;
 /* لسه مش داخل: عمود زيادة */
 if((window.LABCOLS||1)<3){
  window.LABCOLS=(window.LABCOLS||1)+1;
  host.innerHTML=padFieldsHTML(a.p,a.items,a.x,a.mode,a.inv);
  padLabsFit();
  return;
 }
 /* آخر حل: نقلل عدد البنود لحد ما تدخل، والباقي بيتكتب «+N في الملف» */
 const total=labExpand(labLines(a.inv)).map(labPrint).filter(Boolean).length;
 let cap=total,g2=0;
 while(over()>0&&cap>0&&g2++<25){
  cap=Math.floor(cap*0.88);
  window.LABMAX=cap;
  host.innerHTML=padFieldsHTML(a.p,a.items,a.x,a.mode,a.inv);
 }
}
function doPrint(){try{padLabsFit()}catch(e){}document.body.classList.add('printing');window.print();setTimeout(()=>document.body.classList.remove('printing'),500);}
/* ================= AUTOSAVE FOR A NEW VISIT AND A NEW PATIENT (no save button) =================
   The mapping below mirrors saveVisit() and saveNewPatient(); e2e_autonew.js checks the two paths
   produce the same row, so drift shows up as a failing test. */
const SYNCVID=(function(){try{return JSON.parse(localStorage.getItem('clinic_syncvid_v1')||'{}')}catch(e){return{}}})();
function syncvidSave(){try{const k=Object.keys(SYNCVID);if(k.length>200)k.slice(0,k.length-200).forEach(x=>delete SYNCVID[x]);localStorage.setItem('clinic_syncvid_v1',JSON.stringify(SYNCVID))}catch(e){}}
let VAUTO={code:null,cvid:null,last:'',timer:null,ack:null};
let VHOLD=null;   /* شريط ثابت: الزيارة واقفة على تحذير شديد ومش متحفظة */
let NAUTO={code:null,last:'',timer:null,vcvid:null,vlast:''};
let NPCHPREF=false;   /* فورم المريض فتح على ملف فيه أمراض مزمنة: شيل آخر مرض لازم يتكتب (قاعدته ١٢-١٢) */
function visitFormData(code){
 const g=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
 const p=patOf(code);
 const v={d:parseD(g('vd'))||todayStr(),
  cc:(()=>{const r=(document.querySelector('input[name=vreason]:checked')||{}).value||'';const c=g('vcc');return c?(r?r+' — '+c:c):r})(),
  vit:g('vvit'),exam:g('vexam'),img:g('vimg'),labs:g('vlabs'),inv:invValue('vinv'),dx:g('vdx')||'—',
  rx:(()=>{const a=dedupeRx(npvRx.map(x=>{const fn=fnote(x);return x.t+(fn?' — '+fn:'')}));return a.length?a:[]})(),
  notes:[g('vplan')?'Plan: '+g('vplan').replace(/\s*\n+\s*/g,' / '):'',''].filter(Boolean).join('\n')};
 const nf={preg:!!(document.getElementById('vpreg')||{}).checked,week:+((document.getElementById('vpregw')||{}).value||0)||0,
  bf:!!(document.getElementById('vbf')||{}).checked,mon:+((document.getElementById('vbfm')||{}).value||0)||0};if(!nf.preg)nf.week=0;if(!nf.bf)nf.mon=0;
 const of=hxFlags(p?p.hx:'');
 const flagsChanged=of.preg!==nf.preg||of.bf!==nf.bf||(nf.preg&&of.week!==nf.week);
 {const _pgl=pregNoteLine(nf);v.notes=_pgl?(_pgl+'\n'+notesNoPreg(v.notes)):notesNoPreg(v.notes);}
 const has=!!(g('vcc')||v.vit||v.exam||v.labs||v.img||v.inv||g('vdx')||npvRx.length||v.notes);
 return {v:v,flags:flagsChanged?nf:null,has:has};
}
function vAutoReset(code){VAUTO={code:code,cvid:null,last:'',timer:null,ack:null};vHoldHide()}
function vAutoSoon(){if(!view||view.name!=='visit')return;clearTimeout(VAUTO.timer);VAUTO.timer=setTimeout(vAutoCommit,1500)}
/* التحذيرات الشديدة (sev h) اللي بتخص الأدوية اللي بتتكتب في الزيارة دي */
function vSevereAlerts(p){
 try{
  const items=(typeof npvRx!=='undefined'?npvRx:[]).map(m=>drugItem(m.n||m.t));
  if(!items.length)return [];
  const ctx=vCtx(p);const r=safetyCheck(items.concat(regularItems(p)),ctx);
  const lab=new Set(items.map(i=>i.label));
  return r.alerts.filter(a=>a.sev==='h'&&a.who.some(w=>lab.has(w)));
 }catch(e){return []}
}
function vSevText(alerts){
 return alerts.map(a=>'• '+String(a.ar||'').replace(/<[^>]*>/g,'').slice(0,170)).join('\n');
}
function vHoldHide(){const b=document.getElementById('vhold');if(b)b.remove();VHOLD=null}
function vHoldShow(alerts,sig){
 vHoldHide();
 const b=document.createElement('div');b.id='vhold';
 b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#7f1d1d;color:#fff;padding:10px 12px;font-size:12.5px;direction:rtl;box-shadow:0 -2px 10px rgba(0,0,0,.25)';
 b.innerHTML='<div style="font-weight:800;margin-bottom:4px">⚠ الزيارة مش متحفظة — فيها تحذير شديد</div>'
  +'<div style="white-space:pre-wrap;font-size:11.5px;line-height:1.5">'+esc(vSevText(alerts))+'</div>'
  +'<button class="btn p" style="width:100%;margin-top:8px;background:#fff;color:#7f1d1d" onclick="vHoldSave()">احفظ على أي حال</button>'
  +'<button class="btn s" style="width:100%;margin-top:6px" onclick="vHoldHide()">مش هحفظ دلوقتي</button>';
 document.body.appendChild(b);VHOLD=sig;
}
function vHoldSave(){const s=VHOLD;VHOLD=null;vHoldHide();
 if(!s)return;VAUTO.ack=s;VAUTO.last='';
 if(!view||view.name!=='visit'){toast('⚠ الزيارة مش متحفظة — افتحها تاني واكتب من جديد');return}
 try{vAutoCommit()}catch(e){}}
/* الحفظ عند الخروج من شاشة الزيارة: بوابة واحدة لو فيه تحذير شديد، وإلا بيحفظ على طول */
function vLeaveCommit(vw){
 vw=vw||view;if(!vw||vw.name!=='visit')return true;
 if(VRXBACK&&VRXBACK.code===String(vw.code||'').toUpperCase())return true;   /* رايح للروشتة — الزيارة راجعة زي ما هي */
 const p=findPatient(vw.code);if(!p)return true;
 const d=visitFormData(vw.code);if(!d.has)return true;
 const sig=JSON.stringify(d.v);
 if(sig===VAUTO.last&&!VHOLD)return true;         /* اتحفظ خلاص — إلا لو واقف على بوابة تحذير */
 const sev=vSevereAlerts(p);
 if(sev.length&&VAUTO.ack!==sig){
  const ok=confirm('⚠ تحذير شديد قبل الحفظ:\n\n'+vSevText(sev)+'\n\nتحفظ الزيارة زي ما هي؟');
  if(!ok){VAUTO.last=sig;vHoldHide();toast('⚠ الزيارة مش متحفظة');return false}
  VAUTO.ack=sig;
 }
 VAUTO.last='';vAutoCommit(vw);return true;
}
async function vAutoCommit(vw){
 vw=vw||view;
 if(!vw||vw.name!=='visit')return;

 const code=vw.code,p=findPatient(code);if(!p)return;
 const d=visitFormData(code);if(!d.has)return;                 /* an untouched form never creates a row */
 const sig=JSON.stringify(d.v);if(sig===VAUTO.last)return;
 const sev=vSevereAlerts(p);                                   /* تحذير واحد تقف عنده — مش منع */
 if(sev.length&&VAUTO.ack!==sig){VAUTO.last=sig;vHoldShow(sev,sig);return}
 VAUTO.last=sig;vHoldHide();                                  /* البوابة عدّت — الشريط بيتشال */
 try{
  if(!VAUTO.cvid){
   VAUTO.cvid=newCvid();                                        /* one create per form, idempotent on the server */
   QUEUE.push({cvid:VAUTO.cvid,clinic:p.clinic,code:String(code).toUpperCase(),v:d.v,chronic:[],flags:d.flags,ts:Date.now(),status:'pending'});
   await queueSave();withPending(p);renderSync();asLine('✓ اتحفظ '+asTime());try{clearTimeout(drT);drClear('visit:'+String(code).toUpperCase())}catch(e){}syncQueue();
  }else{
   const q=QUEUE.find(x=>x.cvid===VAUTO.cvid);
   if(q){q.v=d.v;if(d.flags)q.flags=d.flags;await queueSave();renderSync();asLine('✓ اتحفظ '+asTime());syncQueue();}
   else await vAutoPatch(code,p,d);
  }
 }catch(e){asLine('⚠ مش قادر يحفظ دلوقتي','err')}
}
const VPEND=new Map();   /* حفظ واحد بس في المرة لنفس الزيارة — التاني يستنى الأول ويركب على نتيجته */
function vAutoPatch(code,p,d){
 const vid=SYNCVID[VAUTO.cvid];if(!vid)return Promise.resolve();
 const k=String(p.clinic)+'|'+String(code).toUpperCase()+'|'+vid;
 const prev=VPEND.get(k)||Promise.resolve();
 const nx=prev.then(()=>vAutoPatch1(code,p,d,vid),()=>vAutoPatch1(code,p,d,vid));
 VPEND.set(k,nx);nx.then(()=>{if(VPEND.get(k)===nx)VPEND.delete(k)},()=>{if(VPEND.get(k)===nx)VPEND.delete(k)});
 return nx;
}
async function vAutoPatch1(code,p,d,vid){
 const all={d:d.v.d,cc:d.v.cc,vit:d.v.vit,exam:d.v.exam,labs:d.v.labs,img:d.v.img,inv:d.v.inv,dx:d.v.dx,rx:d.v.rx,notes:d.v.notes};
 const _lv=(p.visits||[]).find(x=>x.id===vid);
 const _base=_lv?vBase(p,_lv):null;
 const fields={};
 Object.keys(all).forEach(k=>{if(!_base||!eqField(all[k],_base[k]))fields[k]=all[k]});   /* الحقول اللي اتغيرت بس (بمقارنة مطبّعة) */
 if(!Object.keys(fields).length){asLine('✓ اتحفظ '+asTime());return}
 try{const np=await server('apiUpdateVisit',p.clinic,code,vid,fields,_base);
  if(np&&np.conflict){
   const _own=dropOurOwn('visit:'+p.clinic+':'+String(code).toUpperCase()+':'+vid+':auto',np.fields);
   const _same=dropSameTxt(_own.fields,all);
   if(!Object.keys(_same.fields).length){                    /* نفس النص بمسافات/سطور مختلفة = مش تعارض */
    try{const np2=await server('apiUpdateVisit',p.clinic,code,vid,fields,null);
     if(np2&&np2.visits){replacePatient(np2);asLine('✓ اتحفظ '+asTime());return}}catch(e){}
   }
   const _mine={eid:newEid(),key:'visit:'+p.clinic+':'+String(code).toUpperCase()+':'+vid+':conf',kind:'visit',clinic:p.clinic,code:String(code).toUpperCase(),vid:vid,fields:fields,confFields:_same.fields,allFields:all,base:null,ts:Date.now(),status:'conflict',err:''};
   enqEdit(_mine);                                            /* التعديل مايضيعش لو خرج من الشاشة */
   confBar(p,_lv||{id:vid},_same.fields,_mine);
   asLine('⚠ اتعدلت من جهاز تاني — اختار','err');return}
  if(np){replacePatient(np);if(_lv)vRebase(p,_lv)}asLine('✓ اتحفظ '+asTime())}
 catch(e){
  enqEdit({eid:newEid(),key:'visit:'+p.clinic+':'+String(code).toUpperCase()+':'+vid+':auto',kind:'visit',clinic:p.clinic,code:String(code).toUpperCase(),vid:vid,fields:fields,base:null,ts:Date.now(),status:'pending',err:''});
  asLine('⏳ هيتحفظ لما النت يرجع','off');
 }
}
function npFormData(){
 const g=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
 const clinic=(document.getElementById('npclinic')||{}).value||'san';
  const chronic=npChronicCollected();
 const hxLines=[];
 const allergy=g('npallergy');if(allergy)hxLines.push('Drug allergy: '+allergy);
 const pg=(document.getElementById('nppreg')||{}).checked,bf=(document.getElementById('npbf')||{}).checked,wk=(document.getElementById('nppregw')||{}).value||'',mo=(document.getElementById('npbfm')||{}).value||'';
 if(pg)hxLines.push('Pregnancy: yes'+(wk?` (week ${wk})`:''));
 if(bf)hxLines.push('Breastfeeding: yes'+(mo?` (month ${mo})`:''));
 const surg=g('npsurg');if(surg)hxLines.push('Previous surgeries: '+surg);
 const notes=g('npnotes');if(notes)hxLines.push(notes);
 const other=g('npother');if(other)hxLines.push(other);
 const medsParts=npItems.map(npMedLine).filter(Boolean);const mf=g('npmedsfree');if(mf)medsParts.push(mf);
 const vitParts=buildVit({rbs:g('npv-rbs'),bp:g('npv-bp'),hr:g('npv-hr'),rr:g('npv-rr'),temp:g('npv-temp'),so2:g('npv-spo2'),wt:g('npv-wt'),extra:g('npv-vother')});
 const noteLines=[];const pl=g('npvpl');if(pl)noteLines.push('Problem list: '+pl);
 const plan=g('npvplan').replace(/\s*\n+\s*/g,' / ');if(plan)noteLines.push('Plan: '+plan);
 if(String(medsParts.join(' + ')).trim())noteLines.push('Meds: '+medsParts.join(' + ').trim());
 const rxArr=npvRx.map(x=>{const fn=fnote(x);return x.t+(fn?' — '+fn:'')+rxKindTxt(x)});
 const v={d:todayStr(),cc:g('npvcc')||'—',vit:vitParts,exam:g('npvexam'),labs:g('npvlabs'),img:g('npvimg'),inv:invValue('npvinv'),dx:g('npvdx')||'—',rx:rxArr.length?rxArr:[],notes:noteLines.join('\n')};
 const hasVisit=!!(g('npvcc')||v.vit||v.exam||v.labs||v.img||v.inv||g('npvdx')||rxArr.length||noteLines.length);
 const ageN=(numOf(g('npage'))!=null?String(numOf(g('npage'))):g('npage'));
 return {clinic:clinic,name:g('npname'),code:g('npcode'),age:ageN,addr:g('npaddr'),hx:hxLines.join('\n'),meds:medsParts.join(' + '),chronic:chronic,v:v,hasVisit:hasVisit};
}
/* ===== v163: بوابة الكود/الاسم =====
   الكود بتاع مريض موجود والاسم في الفورم مختلف = مفيش كتابة ولا إدخال في الطابور.
   السبب: الحفظ التلقائي كان بيكتب بيانات الفورم على NAUTO.code من غير ما يتأكد إن الكود
   ده بتاع المريض اللي في الفورم (S1392 في 27/12). */
function npOwnerOf(clinic,code){
 const c=nCode(code||'');if(!c)return null;
 const hits=(DB.patients||[]).filter(p=>p.clinic===clinic&&nCode(p.code)===c);
 return hits.length?hits[0]:null;
}
function npOwnerConflict(clinic,code,name){
 const n=nName(name||'');if(!n)return null;
 const o=npOwnerOf(clinic,code);if(!o)return null;
 const on=nName(o.name||'');
 if(!on)return null;                 /* ملف من غير اسم — مفيش تعارض */
 if(on===n)return null;              /* نفس الاسم — طبيعي */
 return o;
}
function npBlockOwner(owner,code){
 NAUTO.blocked=String(code||'').toUpperCase();
 clearTimeout(NAUTO.timer);NAUTO.timer=null;
 const fc=npFreeCode(code);
 const el=document.getElementById('npdup');
 if(el)el.innerHTML=`<div style="background:#fee2e2;border:1px solid #ef4444;border-radius:8px;padding:9px;margin:6px 0;font-size:13px">
  <b>⛔ الكود <span dir="ltr">${esc(code)}</span> مسجل باسم ${esc(owner.name)}</b>
  <div style="margin-top:6px;font-size:12.5px">مفيش حفظ لحد ما تختار: تفتح ملفه، أو تسجّل بكود تاني (مثلاً <b dir="ltr">${esc(fc)}</b>).</div>
  <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
   <button class="btn s" style="width:auto" onclick="go('patient','${esc(owner.code)}')">افتح الملف ده</button>
   <button class="btn s" style="width:auto" onclick="npUseOtherCode()">سجّل بكود تاني</button>
  </div></div>`;
 asLine('⛔ الكود '+code+' مسجل باسم '+owner.name+' — الحفظ واقف لحد ما تختار','err');
}
function npUseOtherCode(){
 NAUTO.blocked=null;
 const i=document.getElementById('npcode');
 if(i){i.value='';try{i.focus()}catch(e){};i.dispatchEvent(new Event('input',{bubbles:true}))}
 npDupCheck();
}
function npAutoReset(){NAUTO={code:null,last:'',timer:null,vcvid:null,vlast:'',locked:false};NPCHPREF=false}
function npAutoSoon(){if(!view||view.name!=='addpatient')return;clearTimeout(NAUTO.timer);NAUTO.timer=setTimeout(npAutoCommit,1500)}
async function npAutoCommit(vw){
 vw=vw||view;
 if(!vw||vw.name!=='addpatient')return;
 if(NAUTO.locked){                             /* ملف بكود مكرر: مفيش حفظ تلقائي تاني — التعديل بالكود كان هيصيب الملف التاني */
  const _c=String(((document.getElementById('npcode')||{}).value)||'').trim().toUpperCase();
  if(_c&&_c!==String(NAUTO.code||'').toUpperCase()){NAUTO.locked=false;NAUTO.code=null;NAUTO.last='';}
  else return;
 }
 const d=npFormData();
 let r=null;
 /* v163: البوابة — قبل أي كتابة أو إدخال في الطابور */
 if(NAUTO.blocked){
  const _bc=String(((document.getElementById('npcode')||{}).value)||'').trim().toUpperCase();
  if(!_bc||_bc===String(NAUTO.blocked).toUpperCase())return;   /* لسه واقف لحد ما يختار */
  NAUTO.blocked=null;
 }
 if(!NPC){
  const _gateCode=NAUTO.code||String(d.code||'').trim().toUpperCase();
  const _own=npOwnerConflict(d.clinic,_gateCode,d.name);
  if(_own){npBlockOwner(_own,_gateCode);return}
 }
 if(!NAUTO.code){
  if(!NPC){                                                    /* a new file needs its name and a free code first */
   if(!d.name||!d.code)return;
   r=npDupInfo();
   /* الكود لو مستخدم لشخص تاني: بنحفظ بكود فرعي (الأصل-2 …) — ملف واحد بكود واحد، والزيارات ما تتلخبطش */
   if(r.codeHit&&!r.codeSame){const fc=npFreeCode(d.code);
    if(fc&&String(fc).toUpperCase()!==String(d.code).toUpperCase()){d.code=fc;const _ci=document.getElementById('npcode');if(_ci)_ci.value=fc;npDupCheck();}}
  }
  try{
   const np=NPC?await server('apiUpdatePatient',d.clinic,NPC,{hx:d.hx,meds:d.meds})
               :await server('apiAddPatient',d.clinic,{code:d.code,name:d.name,age:d.age,addr:d.addr,hx:d.hx,meds:d.meds,chronic:d.chronic,dupOk:true});
   if(np){
    const _same=(DB.patients||[]).filter(function(x){return x.clinic===np.clinic&&String(x.code||'').toUpperCase()===String(np.code||'').toUpperCase()&&String(x.name||'')===String(np.name||'')&&String(x.created||'')===String(np.created||'')}).pop();
    if(_same){
     /* v163: نفس البوابة قبل ما نكمّل — الرجوع التلقائي ده كان بيكتب بيانات الفورم (بالاسم) على ملف موجود */
     const _own2=npOwnerConflict(d.clinic,np.code,d.name);
     if(_own2){npBlockOwner(_own2,np.code);return}
     replacePatient(np);NAUTO.code=np.code;NAUTO.last='';toast('الملف ده موجود بالفعل — بيتحدّث');npDupCheck();return npAutoCommit(vw)}
    const _collide=(DB.patients||[]).some(function(x){return x.clinic===np.clinic&&String(x.code||'').toUpperCase()===String(np.code||'').toUpperCase()});
    if(_collide){addPatientLocal(np);NAUTO.locked=true;NAUTO.code=np.code;asLine('⚠ اتحفظ بكود مكرر — افتح «تسجيلات محتاجة قرار»','err');toast('اتحفظ بكود مكرر — شوف «تسجيلات محتاجة قرار»');npDupCheck();return}
    replacePatient(np);NAUTO.code=np.code;NAUTO.last=JSON.stringify([d.name,d.age,d.addr,d.hx,d.meds,d.chronic]);try{clearTimeout(drT);drClear('addpatient:new')}catch(e){};asLine('✓ اتحفظ — كود '+np.code+' '+asTime());npDupCheck()}
  }catch(e){
   if(e&&(e.code==='OFFLINE'||e.code==='TIMEOUT')){
    if(NPC){                                                    /* ملف موجود: التعديل بيتحفظ هنا ويترفع لوحده */
     try{enqEdit({eid:newEid(),key:'patient:'+d.clinic+':'+String(NPC).toUpperCase()+':auto',kind:'patient',clinic:d.clinic,code:String(NPC).toUpperCase(),vid:null,fields:{hx:d.hx,meds:d.meds},base:null,ts:Date.now(),status:'pending',err:''})}catch(_){}
     NAUTO.code=NPC;NAUTO.last=JSON.stringify([d.name,d.age,d.addr,d.hx,d.meds,d.chronic]);
     asLine('📴 اتسجل على الموبايل — هيتحفظ لما النت يرجع','off');
     return;
    }
    try{
     const lp=await enqNew(d);                                  /* الملف كامل على الجهاز + في طابور الرفع */
     if(d.hasVisit&&d.v&&!visitEmptyQ(d.v)){                     /* الزيارة الأولى بتترفع بعد الملف — مش بتضيع أوفلاين */
      const _cv=newCvid();
      QUEUE.push({cvid:_cv,clinic:d.clinic,code:String(lp.code).toUpperCase(),v:d.v,chronic:d.chronic||[],flags:null,ts:Date.now(),status:'pending'});
      NAUTO.vcvid=_cv;NAUTO.vlast=JSON.stringify(d.v);
      await queueSave();
     }
     NAUTO.code=lp.code;NAUTO.last=JSON.stringify([d.name,d.age,d.addr,d.hx,d.meds,d.chronic]);
     try{clearTimeout(drT);drClear('addpatient:new')}catch(e){}
     asLine('📴 اتسجل على الموبايل — هيترفع لوحده لما النت يرجع','off');
     toast('اتسجل على الموبايل — هيترفع لما النت يرجع');
     npDupCheck();
    }catch(_){asLine('⚠ مش قادر يحفظ دلوقتي','err');return}
   }else{asLine('⚠ مش قادر يحفظ دلوقتي','err');return}
  }
 }else{
  const sig=JSON.stringify([d.name,d.age,d.addr,d.hx,d.meds,d.chronic]);
  if(sig!==NAUTO.last){
   NAUTO.last=sig;
   /* v163: بنكتب بس الحقول اللي فيها قيمة واتغيرت فعلاً — الفاضي مايمسحش اللي موجود،
      والاسم مايتكتبش فاضي */
   const _cur=findPatient(NAUTO.code)||{};
   const fields={};
   ['name','age','addr','hx','meds'].forEach(function(k){
    const v=String(d[k]==null?'':d[k]);
    if(!v.trim())return;
    if(v===String(_cur[k]==null?'':_cur[k]))return;
    fields[k]=v;
   });
   if(Array.isArray(d.chronic)&&(d.chronic.length||NPCHPREF)&&JSON.stringify(d.chronic)!==JSON.stringify(_cur.chronic||[]))fields.chronic=d.chronic;
   if(Object.keys(fields).length){
    try{const np=await server('apiUpdatePatient',d.clinic,NAUTO.code,fields);if(np)replacePatient(np);asLine('✓ اتحفظ '+asTime())}
    catch(e){asLine('⏳ هيتحفظ لما النت يرجع','off');
     const _sp=findPatient(NAUTO.code);
     enqEdit({eid:newEid(),key:'patient:'+d.clinic+':'+NAUTO.code.toUpperCase()+':auto',kind:'patient',clinic:d.clinic,code:NAUTO.code.toUpperCase(),vid:null,fields:fields,base:null,snap:_sp?{name:String(_sp.name||''),age:String(_sp.age||''),addr:String(_sp.addr||''),hx:String(_sp.hx||''),meds:String(_sp.meds||'')}:null,ts:Date.now(),status:'pending',err:''});}
   }
  }
 }
 if(NAUTO.code&&d.hasVisit){                                    /* the optional first visit rides the same queue */
  const vsig=JSON.stringify(d.v);
  if(vsig!==NAUTO.vlast){
   const q=QUEUE.find(x=>x.cvid===NAUTO.vcvid);
   if(q){q.v=d.v;NAUTO.vlast=vsig;await queueSave();renderSync();syncQueue();}
   else{
    const vid=NAUTO.vcvid?SYNCVID[NAUTO.vcvid]:null;
    if(vid){                                                    /* already uploaded once: update that visit, never add a second row */
     NAUTO.vlast=vsig;
     const fields={cc:d.v.cc,vit:d.v.vit,exam:d.v.exam,labs:d.v.labs,img:d.v.img,inv:d.v.inv,dx:d.v.dx,rx:d.v.rx,notes:d.v.notes};
     try{const np2=await server('apiUpdateVisit',d.clinic,String(NAUTO.code).toUpperCase(),vid,fields);if(np2)replacePatient(np2);asLine('✓ اتحفظ '+asTime())}
     catch(e){asLine('⏳ هيتحفظ لما النت يرجع','off');
      enqEdit({eid:newEid(),key:'visit:'+d.clinic+':'+String(NAUTO.code).toUpperCase()+':'+vid+':auto',kind:'visit',clinic:d.clinic,code:String(NAUTO.code).toUpperCase(),vid:vid,fields:fields,base:{},ts:Date.now(),status:'pending',err:''})}
    }else if(!NAUTO.vcvid){                                        /* first visit of this form: create exactly once */
     NAUTO.vcvid=newCvid();NAUTO.vlast=vsig;
     QUEUE.push({cvid:NAUTO.vcvid,clinic:d.clinic,code:String(NAUTO.code).toUpperCase(),v:d.v,chronic:[],flags:null,ts:Date.now(),status:'pending'});
     await queueSave();renderSync();syncQueue();
    }else{asLine('⏳ في انتظار رفع الزيارة…')}                     /* upload still in flight: never add a second row */
   }
  }
 }
}
document.addEventListener('input',()=>{if(!view)return;if(view.name==='visit')vAutoSoon();else if(view.name==='addpatient')npAutoSoon()});
document.addEventListener('change',()=>{if(!view)return;if(view.name==='visit')vAutoSoon();else if(view.name==='addpatient')npAutoSoon()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)return;
 if(view&&view.name==='visit'){clearTimeout(VAUTO.timer);vAutoCommit()}
 if(view&&view.name==='addpatient'){clearTimeout(NAUTO.timer);npAutoCommit()}});
window.addEventListener('pagehide',()=>{
 if(view&&view.name==='visit'){clearTimeout(VAUTO.timer);vAutoCommit()}
 if(view&&view.name==='addpatient'){clearTimeout(NAUTO.timer);npAutoCommit()}});

/* ================= CLINICAL REPORT ================= */
/* ===== كارت أول الملف بنفس شكل التقرير (PATIENT CLINICAL REPORT) ===== */
/* ===== مستويات العناوين في التقرير: L1 عناوين الأقسام (rep-h) / L2 العناوين الفرعية (rep-k) / L3 النص العادي ===== */
function repBody(b){
 const L2={'Complaint':1,'Vital signs':1,'Examination':1,'Lab results':1,'Imaging/Ultrasound':1,'Investigations requested':1,'Diagnosis':1,'Plan':1};
 return String(b).split('\n').map(function(ln){
  var m=ln.match(/^(\s*-\s*)(.+)$/);
  if(m){var rest=m[2],since='';var k=rest.lastIndexOf(' (since ');
   if(k>0){since=rest.slice(k);rest=rest.slice(0,k)}
   return esc(m[1])+'<span class="rep-k">'+esc(rest)+'</span>'+esc(since);}
  m=ln.match(/^(\s*)([A-Za-z][A-Za-z \/()-]{1,30}):(.*)$/);
  if(m&&L2[m[2].trim()])return esc(m[1])+'<span class="rep-k">'+esc(m[2])+':</span>'+esc(m[3]);
  return esc(ln);
 }).join('\n');
}
const FS_OLD_CLOSED=n=>'\u25be &nbsp;+ '+n+' older visit(s)';
const FS_OLD_OPEN='\u25b4 &nbsp;hide older visit(s)';
function fsOldToggle(){
 const box=document.getElementById('fs-old'),btn=document.getElementById('fs-old-btn');
 if(!box||!btn)return;
 const open=box.style.display!=='none';
 box.style.display=open?'none':'block';
 btn.innerHTML=open?FS_OLD_CLOSED(box.children.length):FS_OLD_OPEN;
}
function fileSummaryHTML(p){
 const vs=p.visits||[];
 const secs=buildReport(p);   /* كارت أول الملف = نفس التقرير النهائي بنفس البنود (قراره ٣١/١٢) */
 const follow=secs.filter(x=>/^FOLLOW-UP/i.test(x[1]));
 const last=follow[follow.length-1];
 const keep=[],older=[];
 for(const sec of secs){
  if(/^MEDICAL HISTORY/i.test(sec[1])||/^FIRST VISIT/i.test(sec[1]))keep.push(sec);
  else if(/^FOLLOW-UP/i.test(sec[1])){if(sec===last)keep.push(sec);else older.push(sec);}
 }
 if(!keep.length)return '';
 const first=vs[0]||{};
 let h=`<div class="rep-outer" id="filesum"><div class="rep-doc"><div class="rep-title">PATIENT CLINICAL REPORT</div>
 <div class="rep-head"><div><b>PATIENT:</b> <bdi>${esc(p.name)}</bdi></div><div><b>CODE:</b> ${esc(p.code)}${p.age?` &nbsp;&nbsp; <b>AGE:</b> ${esc(p.age)}`:''}</div>${fmtD(first.d)?`<div><b>FIRST VISIT:</b> ${fmtD(first.d)}</div>`:''}</div>`;
 const secHTML=([n,ti,b])=>`<div class="rep-sec"><div class="rep-h">\u2756 ${[n,ti].filter(Boolean).join(' | ')} \u2756</div><div class="rep-b">${repBody(b)}</div></div>`;
 for(const sec of keep)h+=secHTML(sec);
 /* الزيارات القديمة: مخفية في الكارت، وبتفتح بالدوس على السطر — الأحدث الأول.
    كل مرة يفتح الملف بتبدأ مقفولة. */
 if(older.length){
  older.reverse();
  h+=`<div class="rep-sec" style="margin-bottom:0"><button type="button" id="fs-old-btn" onclick="fsOldToggle()" style="width:100%;display:flex;align-items:center;justify-content:center;gap:7px;background:#eef7f7;border:1px solid #bcd9da;border-radius:8px;padding:7px 10px;font:inherit;font-size:12.5px;font-weight:700;color:#0a5f5e;cursor:pointer">${FS_OLD_CLOSED(older.length)}</button></div>`;
  h+=`<div id="fs-old" style="display:none">${older.map(secHTML).join('')}</div>`;
 }
 return h+'</div></div>';
}
function buildReport(p,legacyTop){
 const vs=p.visits,first=vs[0]||{};
 const sec=[];const addS=(t,b)=>{if(b&&String(b).trim())sec.push(['',t,String(b).trim()])};
 const hist=[];
 if(p.chronic&&p.chronic.length)for(const g of chGroups(p.chronic)){
  const cur=(g.cur[0]||{});let ln='- '+g.name+(cur.since?' (since '+chDur(cur.since)+')':'');
  const tx=g.cur.map(c=>String(c.treatment||'').trim()).filter(chTxOk);
  if(tx.length)ln+='\n  Treatment: '+tx.join(' + ');
  if(cur.control)ln+='\n  '+ctrlLabel(cur.control);
  hist.push(ln)}
 const anyPreg=vs.some(v=>pregMarker(v).state);
 const hxTxt=String(p.hx||'').split('\n').filter(l=>!(anyPreg&&/^\s*(Pregnancy|Breastfeeding):/i.test(l))&&!OLD_MARK.test(String(l).trim())&&!OLD_PH.test(String(l).trim())&&!(legacyTop?false:IMP_MARK.test(String(l).trim()))).join('\n').trim();
 if(hxTxt)hist.push('Other history: '+hxTxt);
 addS('MEDICAL HISTORY',hist.join('\n'));
 const _pcs=pregCurrent(p);
 if(_pcs)addS('PREGNANCY/LACTATION (CURRENT)','\u2066'+(_pcs.state==='pregnant'?('Pregnant \u2014 week '+(_pcs.cur||_pcs.w0||'?')):('Breastfeeding \u2014 month '+(_pcs.cur||_pcs.m0||'?')))+'\u2069');
 const _mShown=String(p.meds||'').trim()||curMedsFromHx(p);
 if(_mShown)addS('LATEST MEDICINE PATIENT ON','\u2066'+_mShown+'\u2069');
 const rxTxt=v=>(Array.isArray(v.rx)?v.rx:[v.rx||'']).map(x=>rxDedupFreq(x)).filter(x=>x&&x!=='—').join(' + ');
 const visitSec=(v,title)=>{
  const lines=[];const add=(l,val)=>{if(val&&String(val).trim()&&String(val).trim()!=='—')lines.push(`${l}: \u2066${String(val).trim()}\u2069`)};
  add('Complaint',v.cc);add('Vital signs',v.vit);add('Pregnancy/lactation',pregEn(v));add('Examination',v.exam);
  add('Lab results',v.labs);add('Imaging/Ultrasound',v.img);
  const _ec=echoOf(v);
  if(_ec&&!_ec.arch){
   const _ev=echoVals(_ec).filter(function(x){return x.k!=='rwma'});
   if(_ev.length)lines.push('Echocardiography '+fmtD(echoISO(_ec,v))+': \u2066'+_ev.map(function(x){return x.lb+' '+x.val}).join(' · ')+'\u2069');
   (_ec.valves||[]).forEach(function(vv){lines.push('\u2066'+echoValveLine(vv)+'\u2069')});
   if(_ec.rwma)lines.push('RWMA: \u2066'+_ec.rwma+'\u2069');
   if(_ec.n)lines.push('Echo notes: \u2066'+_ec.n+'\u2069');
  }
  add('Investigations requested',v.inv);add('Diagnosis',v.dx);
  if(legacyTop){
   /* كارت أول الملف زي ما هو — مطلوب عدم تغييره لحد ما يقول عايز إيه */
   add('Plan',[rxTxt(v),echoClean(v.notes)].filter(x=>x&&String(x).trim()&&String(x).trim()!=='—').join(' — '));
  }else{
   /* الأدوية مبتتكتبش تحت Plan — ليها بند لوحدها زي فورم التقرير وخطاب التحويل */
   add('Current Medications / Treatment',rxTxt(v));
   add('Plan',String(echoClean(v.notes)||'').split('\n').map(x=>String(x||'').replace(/^\s*(Plan|Meds|Preg):\s*/i,'').trim()).filter(Boolean).join(' — '));
  }
  if(lines.length)addS(title,lines.join('\n'));};
 visitSec(first,'FIRST VISIT — '+(fmtD(first.d)||''));
 vs.slice(1).forEach((v,i)=>visitSec(v,`FOLLOW-UP ${i+1} — ${fmtD(v.d)}`));
 return sec;}
function reportText(p){
 const first=p.visits[0]||{};
 let t=`PATIENT CLINICAL REPORT\n\nPATIENT: ${p.name}\nCODE: ${p.code}${p.age?'    AGE: '+p.age:''}\n`+(fmtD(first.d)?`FIRST VISIT: ${fmtD(first.d)}\n`:'');
 for(const [n,ti,b] of buildReport(p))t+=`\n❖ ${[n,ti].filter(Boolean).join(' | ')} ❖\n${b}\n`;
 return t;}
function reportHTML(p,brk,showClinic){
 const first=p.visits[0]||{};
 let h=`<div class="rep-doc"${brk?' style="page-break-after:always"':''}><div class="rep-title">PATIENT CLINICAL REPORT</div>
 <div class="rep-head">${showClinic?`<div><b>CLINIC:</b> ${esc(CLINICS[p.clinic].name)}</div>`:''}<div><b>PATIENT:</b> <bdi>${esc(p.name)}</bdi></div><div><b>CODE:</b> ${esc(p.code)}${p.age?` &nbsp;&nbsp; <b>AGE:</b> ${esc(p.age)}`:''}</div>${fmtD(first.d)?`<div><b>FIRST VISIT:</b> ${fmtD(first.d)}</div>`:''}</div>`;
 for(const [n,ti,b] of buildReport(p))h+=`<div class="rep-sec"><div class="rep-h">❖ ${[n,ti].filter(Boolean).join(' | ')} ❖</div><div class="rep-b">${repBody(b)}</div></div>`;
 return h+'</div>';}
function renderReport(code,clinic){
 const p=findPatient(code,clinic);if(!p)return renderHome();
 setTop(`<button class="back" onclick="go('patient','${p.code}')">→</button><div class="ptitle"><div class="nm">التقرير الإكلينيكي</div><div class="meta">${esc(p.name)} — كود ${esc(p.code)}</div></div>`);
 reportPrint.innerHTML=reportHTML(p);
 app.innerHTML=`<div class="rep-outer">${reportHTML(p)}</div>
 <div style="height:10px"></div>
 <button class="btn p" style="width:100%" onclick="doReportPrint()">🖨 طباعة التقرير / حفظ PDF</button>
 <div style="height:8px"></div>
 <button class="btn s" style="width:100%" onclick="copyReport('${p.code}')">📋 نسخ نص التقرير</button>
 <div style="height:8px"></div>
 <div class="empty" style="padding:6px 0">التقرير بيتجمع تلقائياً من التاريخ المرضي وكل الزيارات بنفس ترتيب أقسام التقارير المعتاد.</div>`;
 window.scrollTo(0,0);}
function doReportPrint(){document.body.classList.add('printing-report');window.print();setTimeout(()=>document.body.classList.remove('printing-report'),500);}
function copyReport(code){const t=reportText(findPatient(code));const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('تم نسخ التقرير')}catch(e){toast('تعذر النسخ')}ta.remove();}
function backupHTML(){
 const abu=allPatients().filter(p=>p.clinic==='abu'),san=allPatients().filter(p=>p.clinic==='san');
 const grp=list=>list.map(p=>reportHTML(p,true,true)).join('');
 const cover=`<div class="rep-doc" style="page-break-after:always"><div class="rep-title" style="margin-top:200pt">نسخة احتياطية كاملة — ملفات المرضى</div>
 <div class="rep-head" style="direction:rtl;text-align:right"><div>عيادة أبوكبير: ${abu.length} مريض</div><div>عيادة سنتريس: ${san.length} مريض</div><div>تاريخ النسخة: ${fmtD(new Date().toISOString().slice(0,10))}</div><div>كل مريض في صفحة مستقلة، وكل عيادة في قسم لوحدها.</div></div></div>`;
 const h1=`<div class="rep-doc" style="page-break-after:always"><div class="rep-title" style="margin-top:260pt">عيادة أبوكبير</div></div>`;
 const h2=`<div class="rep-doc" style="page-break-after:always"><div class="rep-title" style="margin-top:260pt">عيادة سنتريس</div></div>`;
 let out=cover+h1+grp(abu)+h2+grp(san);
 out=out.replace(/ style="page-break-after:always"(?![\s\S]*style="page-break-after:always")/,'');
 return out;}
function doBackupPrint(){
 reportPrint.innerHTML=backupHTML();
 document.body.classList.add('printing-report');window.print();setTimeout(()=>document.body.classList.remove('printing-report'),500);}
function doExportJSON(){
 const data={exported_at:new Date().toISOString(),clinics:{abu:CLINICS.abu.name,san:CLINICS.san.name},patients:allPatients()};
 const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='clinic-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();toast('تم تنزيل ملف النسخة');}
/* (زرار «نسخة على Drive» اتشال من v73 — النسخة الأسبوعية بتشتغل من تريجر في Apps Script) */
/* ================= ROUTER (hash for deep links / testing) ================= */
/* مسارات الاختبار بتشتغل على السيرفر المحلي أو لما تتفعّل بـclinic_testroutes=1 — مش على اللينك اللايف */
function TESTROUTES(){try{if(localStorage.getItem('clinic_testroutes')==='1')return true;return !/^drbasher-clinic-app\.github\.io$/i.test(location.hostname)}catch(e){return false}}
const DEMO_ITEMS=[{n:'Mellitofix Met 12.5/1000 tab',d:'1 tab',f:'twice daily with meals',t:'1 month',note:'بعد الأكل، الصبح وبالليل'},{n:'GLimet Forte 4/1000 tab',d:'1 tab',f:'once daily with breakfast',t:'1 month',note:'مع الإفطار'},{n:'Erastapex Co 20/5 mg tab',d:'1 tab',f:'once daily',t:'1 month',note:'الصبح على معدة فاضية'}];
function demoPad(){rxItems=DEMO_ITEMS.slice();padX={hx:'DM, HTN',co:'Follow up',rbs:'148',bp:'150/95',hr:'82',so2:'98'};RXINV='HbA1c - Fasting lipid profile - CMP';}
function init(){
 const h=location.hash;
 const mC=h.match(/c=(abu|san)/i),DC=mC?mC[1]:null;
 const mP=h.match(/p=(S?\d+)/i),mRx=h.match(/rx=(S?\d+)/i),mPr=h.match(/print=(S?\d+)/i),mPdf=h.match(/pdf=(S?\d+)/i),mRep=h.match(/report=(S?\d+)/i),mRepPdf=h.match(/reportpdf=(S?\d+)/i),mBk=h.match(/backup/i);
 if(mBk){reportPrint.innerHTML=backupHTML();document.body.classList.add('printing-report');return}
 if(mRepPdf){const p=findPatient(mRepPdf[1],DC);reportPrint.innerHTML=reportHTML(p);document.body.classList.add('printing-report');return}
 if(mRep){go('report',mRep[1].toUpperCase(),DC);return}
 if(mPdf&&TESTROUTES()){const p=findPatient(mPdf[1],DC);demoPad();padPrint.innerHTML=padFieldsHTML(p,rxItems,padX,'pt');document.body.classList.add('printing');return}
 if(mPr&&TESTROUTES()){const p=findPatient(mPr[1],DC);demoPad();previewPad(p.code);return}
 if(mRx&&TESTROUTES()){const p=findPatient(mRx[1],DC);rxItems=[{n:'Mellitofix Met 12.5/1000 tab',d:'1 tab',f:'twice daily with meals',t:'1 month',note:'بعد الأكل، الصبح وبالليل'},{n:'Erastapex Co 20/5 mg tab',d:'1 tab',f:'once daily',t:'1 month',note:'الصبح على معدة فاضية'}];go('rx',p.code);return}
 const mV=h.match(/visit=(S?\d+)/i);
 if(mV){go('visit',mV[1].toUpperCase());return}
 if(TESTROUTES()&&/safetytest/i.test(h)){startRx('901');renderRx('901');rxCtx.preg=true;rxCtx.tri=2;rxCtx.bf=false;rxItems=[{n:'Marevan 5 mg tab',d:'',f:'',t:'',freq:'مرة يوميًا',note:'بعد الأكل'},{n:'Zocor 20 mg tab',d:'',f:'',t:'',freq:'مرتين يوميًا',note:''},{n:'Klacid 500 mg tab',d:'',f:'',t:'',freq:'كل ١٢ ساعة',note:'بعد الأكل'},{n:'Brufen 600 mg tab',d:'',f:'',t:'',freq:'٣ مرات يوميًا',note:''},{n:'Renitec 20 mg tab',d:'',f:'',t:'',freq:'',note:''}];renderRx('901');return}
 if(TESTROUTES()&&/ectest/i.test(h)){const q=DB.patients.find(x=>String(x.code)==='901');q.code='X1';q.clinic='san';go('patient','X1');if(/step2/i.test(h)){go('editcode','X1');const i=document.getElementById('ncode');i.value='s 1250';ecCheck('X1');if(/step3/i.test(h)){ecSave('X1');ecSave('X1');}}return;}
 if(TESTROUTES()&&/vrxpick/i.test(h)){try{go('visit','901');npvPick(DRUGS.findIndex(d=>d.n==='Glucophage 500 Mg tab'));npvPick(DRUGS.findIndex(d=>d.n==='Klacid 500 mg tab'));}catch(e){document.body.innerHTML='ERR '+e.message+' '+(e.stack||'').slice(0,400)}return}
 if(TESTROUTES()&&/vrxtest/i.test(h)){go('visit','901');const i=document.getElementById('npvrxq');i.value='glucoph';npvDrugSearch('glucoph');if(/pick/i.test(h)){npvPick(DRUGS.findIndex(d=>d.n==='Glucophage 500 Mg tab'));npvPick(DRUGS.findIndex(d=>d.n==='Klacid 500 mg tab'));document.getElementById('npvrxlist').scrollIntoView({block:'start'})}return}
 if(TESTROUTES()&&/drugprops/i.test(h)){startRx('901');renderRx('901');pickDrug(DRUGS.findIndex(d=>d.n==='Glucophage 500 Mg tab'));return}
 if(TESTROUTES()&&/safepick/i.test(h)){startRx('901');renderRx('901');rxCtx.preg=true;rxCtx.tri=0;rxItems=[{n:'Marevan 5 mg tab',d:'',f:'',t:'',freq:'',note:''}];renderRx('901');pickDrug(DRUGS.findIndex(d=>d.n==='Klacid 500 mg tab'));return}
 if(TESTROUTES()&&/padfreq/i.test(h)){startRx('901');renderRx('901');rxCtx.preg=false;rxAck=true;rxItems=[{n:'Mellitofix Met 12.5/1000 tab',d:'',f:'',t:'',freq:'مرتين يوميًا',note:'بعد الأكل'},{n:'Concor 5 Mg tab',d:'',f:'',t:'',freq:'مرة يوميًا',note:'الصبح'}];previewPad('901');return}
 if(TESTROUTES()&&/npsafetest/i.test(h)){go('addpatient');document.getElementById('nppreg').checked=true;npPregChg('preg');document.getElementById('nppregw').value='20';document.getElementById('npallergy').value='حساسية بنسلين';npvRx=[{t:'Augmentin 1 Gm tab',note:'',freq:'مرتين يوميًا'},{t:'Renitec 20 mg tab',note:'',freq:''}];npvRxHTML();npSafetyRefresh();document.getElementById('npallergy').scrollIntoView();return}
 if(TESTROUTES()&&/drugtest/i.test(h)){go('addpatient');const i=document.getElementById('npvrxq');i.value='mellitofix';npvDrugSearch('mellitofix');i.scrollIntoView({block:'center'});return}
 if(TESTROUTES()&&/dupdemo/i.test(h)){go('addpatient');document.getElementById('npclinic').value='abu';document.getElementById('npcode').value='901';document.getElementById('npname').value='احمد عبدالعزيز محمود';npDupCheck();return}
 if(TESTROUTES()&&/addpatientdemo/i.test(h)){go('addpatient');
  const tick=(id,since,rx,ctrl)=>{const b=document.getElementById('nchk-'+id);b.checked=true;npChkToggle(id);
   document.getElementById('nchq-'+id+'-since').value=since;
   document.getElementById('nchq-'+id+'-rx').value=rx;
   document.getElementById('nchq-'+id+'-ctrl').value=ctrl;};
  tick('dm','2021','Mellitofix Met 12.5/1000 tab 1 tab twice daily with meals + GLimet Forte 4/1000 tab 1 tab once daily with breakfast','نعم، متسيطر عليه');
  tick('htn','2023','Erastapex Co 20/5 mg tab 1 tab once daily','لأ، مش متسيطر');
  document.getElementById('npnotes').value='دوخة عارضة مع مجهود من شهر';
  document.getElementById('npvcc').value='عطش شديد وتبول متكرر من أسبوعين';
  document.getElementById('npv-bp').value='150/95';document.getElementById('npv-hr').value='82';document.getElementById('npv-rbs').value='214';
  document.getElementById('npvexam').value='Chest: clear. Abdomen: lax. Fundus: no obvious changes';
  document.getElementById('npvlabs').value='HbA1c 8.9% (1/2026)';document.getElementById('npvimg').value='Abdominal US: fatty liver grade I';
  document.getElementById('npvpl').value='1. Uncontrolled T2DM  2. HTN uncontrolled  3. Fatty liver';
  document.getElementById('npvdx').value='T2DM uncontrolled + HTN stage 2';
  invSetValue('npvinv','CBC - lipid profile - urine albumin/creatinine');
  invTick('npvinv','HbA1c',true);invTick('npvinv','Fundus examination',true);invTick('npvinv','Urine albumin/creatinine',true);
  invShow('npvinv','dm');
  document.getElementById('npvplan').value='زيادة جرعة علاج السكر، ضبط الضغط، دايت، متابعة بعد أسبوعين بالتحاليل';
  npvRx=[{t:'GLimet Forte 4/1000 tab 1 tab twice daily with meals',note:'بعد الأكل'},{t:'Erastapex Co 20/5 mg tab 1 tab twice daily',note:'الصبح وبالليل'}];npvRxHTML();return}
 if(/addpatient/i.test(h)){go('addpatient');return}
 if(TESTROUTES()&&/editvisit/i.test(h)){go('editvisit','901|2');return}
 const mE=h.match(/edithx=(S?\d+)/i);
 if(mE){go('edithx',mE[1].toUpperCase());return}
 if(mP){go('patient',mP[1].toUpperCase(),DC);return}
 renderHome();}
boot();
setTimeout(flushDrugq,4000);
/* ===== new version: one automatic reload at launch only, never during his work ===== */
const BOOT_AT=Date.now();
const BOOT_HAD_CTRL=('serviceWorker' in navigator)&&!!navigator.serviceWorker.controller;
function nvTyped(){
 try{
  const es=document.querySelectorAll('#app input,#app textarea,#app select');
  for(let i=0;i<es.length;i++){const e=es[i];if(e&&String(e.value==null?'':e.value).trim())return true}
  return false;
 }catch(e){return true}
}
function nvSafe(){
 try{
  if(Date.now()-BOOT_AT>15000)return false;                          /* only in the first seconds after launch */
  if(view&&view.name!=='home')return false;                          /* never inside a form */
  const a=document.activeElement;
  if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName||''))return false;/* never while a field is focused */
  if(nvTyped())return false;                                         /* nothing typed anywhere */
  if(typeof AS!=='undefined'&&AS&&(AS.dirty||AS.busy||AS.pend))return false;
  if(typeof QUEUE!=='undefined'&&QUEUE&&QUEUE.length)return false;   /* anything still to upload */
  if(typeof EDITS!=='undefined'&&EDITS&&EDITS.length)return false;   /* edits waiting to sync */
  if(typeof DRAFTS!=='undefined'&&DRAFTS&&Object.keys(DRAFTS).length)return false; /* unsaved drafts */
  if(typeof VAUTO!=='undefined'&&VAUTO&&VAUTO.cvid)return false;
  if(typeof NAUTO!=='undefined'&&NAUTO&&(NAUTO.code||NAUTO.vcvid))return false;
  return true;
 }catch(e){return false}                                            /* any doubt at all: do not reload */
}
function nvBar(){
 if(document.getElementById('nvbar'))return;
 const d=document.createElement('div');d.id='nvbar';
 d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:9999;padding:10px 14px;background:#0b3b33;color:#fff;font-size:13px;text-align:center;cursor:pointer;box-shadow:0 -2px 8px rgba(0,0,0,.2)';
 d.textContent='🔄 فيه نسخة جديدة — اضغط للتحديث';
 d.onclick=function(){try{sessionStorage.removeItem('cln_reloaded')}catch(e){}location.reload()};
 document.body.appendChild(d);
}
function nvMaybeReload(){
 try{if(sessionStorage.getItem('cln_reloaded')==='1'){nvBar();return}}catch(e){}
 if(nvSafe()){try{sessionStorage.setItem('cln_reloaded','1')}catch(e){}location.reload();return}
 nvBar();
}
if('serviceWorker' in navigator){
 window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(BOOT_HAD_CTRL)nvMaybeReload()});
}


/* ===== بصمة النسخة — بتظهر جوه القائمة الجانبية ===== */
const BUILD_TAG='v222';

/* ================= المظهر: فاتح (أ) + داكن — لون بس، مفيش أي تغيير في الوظائف ================= */
const THEME_CSS=`
:root,html[data-theme=light]{--t-bg:#edf2f7;--t-card:#ffffff;--t-soft:#e4ebf3;--t-ink:#16222e;--t-mut:#4e6177;--t-line:#d1dce7;--t-acc:#2a6b8f;--t-accD:#1b4a63;--t-btn:#2a6b8f;--t-btnInk:#ffffff;--t-chip:#e4ebf3;--t-chipInk:#1b4a63;--t-topFrom:#3e8cb0;--t-topTo:#2a6b8f;--t-topInk:#ffffff;--t-warnBg:#f7f1e2;--t-warnInk:#8a6410;--t-warnLine:#dfcba6;--t-infoBg:#e4ebf3;--t-infoInk:#1b4a63;--t-okInk:#14785a;--t-dangerInk:#ae3a36;--t-dangerBg:#fbeae9;--t-paper:#ffffff;--t-paperInk:#16222e}
html[data-theme=dark]{color-scheme:dark;--t-bg:#0a1520;--t-card:#112232;--t-soft:#16293c;--t-ink:#edf3f9;--t-mut:#a7bbcd;--t-line:#2a4460;--t-acc:#6fb3d6;--t-accD:#9fd0e6;--t-btn:#2a6b8f;--t-btnInk:#ffffff;--t-chip:#1b3048;--t-chipInk:#bfd9ea;--t-topFrom:#132b3d;--t-topTo:#0a1520;--t-topInk:#edf3f9;--t-warnBg:#2a2216;--t-warnInk:#f0ce8b;--t-warnLine:#7a5a24;--t-infoBg:#16293c;--t-infoInk:#9ec1ff;--t-okInk:#3fbf8f;--t-dangerInk:#e4635b;--t-dangerBg:#2a1616;--t-paper:#ffffff;--t-paperInk:#16222e}
body{background:var(--t-bg)!important;color:var(--t-ink)!important}
.topbar{background:linear-gradient(135deg,var(--t-topFrom),var(--t-topTo))!important;color:var(--t-topInk)!important}
.topbar h1,.topbar .sub,.ptitle,.ptitle .nm,.ptitle .meta,.back{color:var(--t-topInk)!important}
.pcard,.visit,.rxitem,.chk,.safebox,.chronic-q,.sidebox,.ddlist,.pad-outer,.rep-outer,.tribox{background:var(--t-card)!important;border-color:var(--t-line)!important}
.pcard .nm,.rxitem .tx .a,.chk,.chronic-q .qt,.safebox .sw{color:var(--t-ink)!important}
.pcard .meta,.empty,.ddlist .it small,.rxitem .tx .b,.scov,.sun{color:var(--t-mut)!important}
.codechip{background:var(--t-chip)!important;color:var(--t-chipInk)!important}
.searchbox input,input.fi,textarea.fi,select.fi{background:var(--t-card)!important;border-color:var(--t-line)!important;color:var(--t-ink)!important}
.searchbox input:focus,input.fi:focus,textarea.fi:focus,select.fi:focus{border-color:var(--t-acc)!important}
.searchbox .ic,label.fl{color:var(--t-mut)!important}
.tabs button{background:var(--t-card)!important;border-color:var(--t-line)!important;color:var(--t-mut)!important}
.tabs button.on{background:var(--t-btn)!important;border-color:var(--t-btn)!important;color:var(--t-btnInk)!important}
.sec{color:var(--t-accD)!important}
.visit .vd{color:var(--t-acc)!important}
.visit .row{color:var(--t-ink)!important}
.visit .row b{color:var(--t-mut)!important}
.btn.p{background:var(--t-btn)!important;color:var(--t-btnInk)!important}
.btn.s{background:var(--t-card)!important;color:var(--t-accD)!important;border-color:var(--t-acc)!important}
.tplrow{background:var(--t-card)!important;border-color:var(--t-acc)!important;color:var(--t-accD)!important}
.tplrow .tn{background:var(--t-chip)!important;color:var(--t-chipInk)!important}
.tplrow .tch{color:var(--t-mut)!important}
.chipbtn{background:var(--t-card)!important;color:var(--t-accD)!important;border-color:var(--t-acc)!important}
.chipbtn.on{background:var(--t-btn)!important;color:var(--t-btnInk)!important;border-color:var(--t-btn)!important}
.ddlist{border-color:var(--t-acc)!important}
.ddlist .it{color:var(--t-ink)!important;border-bottom-color:var(--t-line)!important}
.ddlist .it:hover,.ddlist .it:active{background:var(--t-chip)!important}
.toast{background:var(--t-ink)!important;color:var(--t-bg)!important}
.chk input{accent-color:var(--t-acc)!important}
.sa.h{background:var(--t-dangerBg)!important;color:var(--t-dangerInk)!important}
.sa.m,.tribox{background:var(--t-warnBg)!important;border-color:var(--t-warnLine)!important;color:var(--t-warnInk)!important}
.sa .sr{color:var(--t-ink)!important}
.sa.h .st,.sa.m .st{color:inherit!important}
.sok{color:var(--t-okInk)!important}
.snote{background:var(--t-warnBg)!important;color:var(--t-warnInk)!important}
.pad-outer,.rep-outer{background:var(--t-paper)!important;color:var(--t-paperInk)!important}
[style*="background:#fff"]{background:var(--t-card)!important}
[style*="background:#f8fafc"],[style*="background:#f1f5f9"],[style*="background:#eef7f7"],[style*="background:#e7f4f4"]{background:var(--t-soft)!important}
[style*="background:#fff7ed"],[style*="background:#fffbeb"],[style*="background:#fef3c7"],[style*="background:#fff4d6"],[style*="background:#fffdf5"],[style*="background:#fffaf0"],[style*="background:#fffbe6"],[style*="background:#fff6e0"]{background:var(--t-warnBg)!important}
[style*="background:#eef6ff"],[style*="background:#eff6ff"],[style*="background:#fdecea"],[style*="background:#fee2e2"],[style*="background:#fff5f5"],[style*="background:#ecfdf5"],[style*="background:#f3fbf9"]{background:var(--t-infoBg)!important}
[style*="#fcd34d"],[style*="#c9a227"],[style*="#e6cf8b"],[style*="#e69500"],[style*="#b7791f"],[style*="rgb(245, 158, 11)"],[style*="rgb(201, 162, 39)"]{border-color:var(--t-warnLine)!important}
[style*="rgb(255, 247, 237)"],[style*="rgb(255, 244, 214)"],[style*="rgb(255, 251, 230)"]{background:var(--t-warnBg)!important;color:var(--t-warnInk)!important}
[style*="color:#7c2d12"],[style*="color:#b45309"],[style*="color:#92400e"],[style*="color:#8a6d1b"],[style*="color:#8a5a00"],[style*="color:#7a5b00"],[style*="color:#b06a00"]{color:var(--t-warnInk)!important}
[style*="color:#2e7d32"]{color:var(--t-okInk)!important}
[style*="color:#0b6e5d"]{color:var(--t-acc)!important}
[style*="color:#b00020"],[style*="color:#dc2626"],[style*="color:#c62828"],[style*="color:#b3261e"],[style*="color:#7f1d1d"],[style*="color:#c0392b"]{color:var(--t-dangerInk)!important}
.btn[style*="color:#b00020"],.btn.s[style*="color:#b00020"],.btn[style*="color:#7f1d1d"]{color:var(--t-dangerInk)!important}
[style*="color:#0b4a6f"],[style*="color:#1d4ed8"]{color:var(--t-infoInk)!important}
[style*="color:#64748b"],[style*="color:#6b7c85"],[style*="color:#4b5563"],[style*="color:#475569"],[style*="color:#8b9aa3"],[style*="color:#555"],[style*="color:#666"],[style*="color:#888"],[style*="color:#111"]{color:var(--t-mut)!important}
[style*="color:#222"]{color:var(--t-ink)!important}
.rep-outer [style*="color:#7c2d12"],.rep-outer [style*="color:#b45309"],.rep-outer [style*="color:#0b6e5d"],.rep-outer [style*="color:#b00020"],.rep-outer [style*="color:#64748b"],.rep-outer [style*="color:#111"],.rep-outer [style*="color:#555"],.rep-outer [style*="color:#666"]{color:inherit!important}
`;

function themeNow(){return document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light'}
function themeLabel(){return themeNow()==='dark'?'☀️ الوضع الفاتح':'🌙 الوضع الداكن'}
function themeSet(t,save){
 const v=(t==='dark')?'dark':'light';
 document.documentElement.setAttribute('data-theme',v);
 if(save!==false){try{localStorage.setItem('clinic_theme',v)}catch(e){}}
 const b=document.getElementById('themebtn');if(b)b.textContent=themeLabel();
}
function themeToggle(){themeSet(themeNow()==='dark'?'light':'dark');}
/* ================= مفتاح الخط: IBM Plex Sans Arabic (افتراضي) ⇄ Cairo ================= */
function fontNow(){const v=document.documentElement.getAttribute('data-font');return v==='cairo'?'cairo':'ibm'}
function fontLabel(){return '\uD83D\uDD24 \u0627\u0644\u062E\u0637: '+(fontNow()==='cairo'?'Cairo':'IBM')}
function fontSet(v,save){
 const ok=v==='cairo'?'cairo':'ibm';
 document.documentElement.setAttribute('data-font',ok);
 if(save!==false){try{localStorage.setItem('clinic_font',ok)}catch(e){}}
 const b=document.getElementById('fontbtn');if(b)b.textContent=fontLabel();
}
function fontToggle(){fontSet(fontNow()==='cairo'?'ibm':'cairo');}
(function fontBoot(){
 let v=null;try{v=localStorage.getItem('clinic_font')}catch(e){}
 document.documentElement.setAttribute('data-font',v==='cairo'?'cairo':'ibm');
})();
(function themeBoot(){
 let t=null;try{t=localStorage.getItem('clinic_theme')}catch(e){}
 if(t!=='dark'&&t!=='light'){try{t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch(e){t='light'}}
 document.documentElement.setAttribute('data-theme',t);
 try{const st=document.createElement('style');st.id='theme-css';st.textContent=THEME_CSS;(document.head||document.documentElement).appendChild(st);}catch(e){}
})();
try{window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){let s=null;try{s=localStorage.getItem('clinic_theme')}catch(_){};if(s!=='dark'&&s!=='light')themeSet(e.matches?'dark':'light',false);});}catch(e){}


/* ================= المرفقات: صور أشعة / رسم قلب / تحاليل =================
   الصورة بتتصغّر على الجهاز (أقصى ضلع ١٢٠٠ بكسل، JPEG) قبل الرفع، والسيرفر بيحفظها
   في Drive بتاع صاحب الحساب ويسجل سطر في تاب Attachments.
   العرض بالكود السري من السيرفر — مفيش أي لينك مشاركة على صور المرضى.
   أي مرفق ما اترفعش بيفضل ظاهر في الزيارة بعلامة حمرا ومحفوظ على الموبايل لحد ما ينجح. */
const ATT_MAX_IMG=12*1024*1024, ATT_MAX_PDF=8*1024*1024;
let ATTS=[], ATTPEND=[], ATTBYID={}, ATTTH={}, ATTTHASK={}, ATTBUSY=false, ATTPICK=[], ATTMNT=[];
function attVerNum(){return parseInt(String(API_CODE||'').replace(/[^0-9]/g,''),10)||0}
function attReady(){return !!API_URL&&attVerNum()>=24}
function attOf(visitId){
 if(!visitId)return [];
 return ATTS.filter(function(a){return String(a.visit_id)===String(visitId)}).slice().sort(function(a,b){
  const da=String(a.date||''),db=String(b.date||'');
  if(da!==db)return da<db?-1:1;
  const ta=String(a.ts||''),tb=String(b.ts||'');
  return ta<tb?-1:ta>tb?1:0;
 });
}
function attPendFor(v){
 if(!v)return [];
 return ATTPEND.filter(function(x){
  if(x.visitId&&v.id&&String(x.visitId)===String(v.id))return true;
  if(x.cvid&&v.cvid&&String(x.cvid)===String(v.cvid))return true;
  return false;});
}
async function attPendLoad(){try{const a=await KV.get('attpend');if(Array.isArray(a))ATTPEND=a}catch(e){}}
async function attPendSave(){try{await KV.set('attpend',ATTPEND)}catch(e){}}
async function attLoadList(){
 if(!attReady())return;
 try{
  const r=await server('apiAttList');
  ATTS=Array.isArray(r)?r:[];
  ATTBYID={};ATTS.forEach(function(a){ATTBYID[a.file_id]={att:a,clinic:a.clinic}});
 }catch(e){}
}
async function attBoot(){try{await attPendLoad();await attLoadList();attFlush()}catch(e){}}
function attB64Bytes(du){try{const i=String(du).indexOf(',');return Math.round((String(du).length-i-1)*0.75)}catch(e){return 0}}
function attClinicOf(p){return (p&&p.clinic)||'san'}
function attVisitId(v){return (v&&v.id)?String(v.id):''}
/* ---------- العرض ---------- */
function attBlockHTML(p,v,mode){
 if(!attReady()){
  return mode==='view'?'':'<div class="attnote">المرفقات محتاجة تحديث السيرفر (v24) — من غير تحديث مفيش رفع.</div>';
 }
 const vid=attVisitId(v), cvid=(v&&v.cvid)||'';
 const list=attOf(vid), pend=attPendFor(v);
 if(mode==='view'&&!list.length&&!pend.length)return '';
 let cells='';
 list.forEach(function(a){
  const lb=esc(a.label||(a.kind==='pdf'?'PDF':''));
  if(a.kind==='pdf'||/pdf$/i.test(String(a.url||''))){
   cells+='<button class="attcell" onclick="attOpenDrive(\''+esc(a.url||'')+'\')"><span class="attpdf">PDF</span><span class="attlb">'+lb+'</span></button>';
  }else{
   const tid=a.thumb_id||a.file_id;
   cells+='<button class="attcell" onclick="attOpen(\''+esc(a.file_id)+'\')"><img class="attim" data-att="'+esc(tid)+'" data-clinic="'+esc(a.clinic)+'" alt=""><span class="attlb">'+lb+'</span></button>';
  }
 });
 pend.forEach(function(it){
  const lb=esc(it.label||(it.kind==='pdf'?'PDF':''));
  if(it.err){
   cells+='<button class="attcell fail" onclick="attRetry(\''+esc(it.pid)+'\')"><span class="attpdf">⚠</span><span class="attlb">'+lb+'</span></button>';
  }else{
   cells+='<div class="attcell pend"><span class="attph">⏳</span><span class="attlb">'+lb+'</span></div>';
  }
 });
 const add='<button class="attadd" onclick="attAdd(\''+esc(p.code)+'\',\''+esc(vid)+'\',\''+esc(cvid)+'\',\''+esc((v&&v.d)||'')+'\',\''+esc(attClinicOf(p))+'\')">＋ صورة أو ملف</button>';
 if(!cells&&mode==='view')return '';
 return '<div class="attbox"><div class="attgrid">'+cells+'</div>'+add+(pend.filter(function(x){return x.err}).length?'<div class="attnote">مرفق ما اترفعش — اضغط عليه يعيد المحاولة</div>':'')+'</div>';
}
function attMount(hostId,p,v,mode){
 const el=document.getElementById(hostId);
 if(!el)return;
 ATTMNT=ATTMNT.filter(function(m){return m.hostId!==hostId});
 ATTMNT.push({hostId:hostId,p:p,v:v,mode:mode});
 el.innerHTML=attBlockHTML(p,v,mode);
 attThumbFill();
}
function attRemount(){
 ATTMNT.slice().forEach(function(m){
  const el=document.getElementById(m.hostId);
  if(!el){ATTMNT=ATTMNT.filter(function(x){return x!==m});return}
  el.innerHTML=attBlockHTML(m.p,m.v,m.mode);
 });
 attThumbFill();
}
function attMountAll(p){
 ATTMNT=ATTMNT.filter(function(m){return m.mode==='new'});
 (p.visits||[]).forEach(function(v,i){attMount('attbox-'+i,p,v,'view')});
}
function attMountNew(p){attMount('attbox-new',p,null,'new')}
/* مصغّرات: بتتجاب من السيرفر على دفعات صغيرة وبتتحفظ في الميموري للجلسة */
async function attThumbFill(){
 const imgs=[].slice.call(document.querySelectorAll('img[data-att]'));
 const need=[];
 imgs.forEach(function(im){
  const id=im.dataset.att;
  if(!id)return;
  if(ATTTH[id]){im.src=ATTTH[id];return}
  if(!ATTTHASK[id])need.push({id:id,clinic:im.dataset.clinic||'san'});
 });
 if(!need.length)return;
 const byClinic={};
 need.forEach(function(n){(byClinic[n.clinic]=byClinic[n.clinic]||[]).push(n.id)});
 Object.keys(byClinic).forEach(async function(cl){
  const ids=byClinic[cl].slice(0,12);
  ids.forEach(function(id){ATTTHASK[id]=1});
  try{
   const r=await api('apiAttGet',[{clinic:cl,ids:ids,size:'t'}],60000);
   (r||[]).forEach(function(x){if(x&&x.b64)ATTTH[x.id]='data:'+(x.mime||'image/jpeg')+';base64,'+x.b64});
   imgs.forEach(function(im){const id=im.dataset.att;if(id&&ATTTH[id])im.src=ATTTH[id]});
  }catch(e){
   ids.forEach(function(id){delete ATTTHASK[id]});
  }
 });
}
async function attOpen(fid){
 const rec=ATTBYID[fid];
 const ov=document.createElement('div');ov.className='attfull';ov.id='attfull';
 ov.innerHTML='<button class="attclose" onclick="document.getElementById(\'attfull\').remove()">✕</button><div class="empty" style="color:#fff">⏳</div>';
 ov.onclick=function(ev){if(ev.target===ov)ov.remove()};
 document.body.appendChild(ov);
 try{
  const r=await api('apiAttGet',[{clinic:(rec&&rec.clinic)||'san',ids:[fid],size:'f'}],90000);
  const one=(r||[])[0];
  if(!one||!one.b64)throw new Error('مش قادر أحمّل الصورة');
  const src='data:'+(one.mime||'image/jpeg')+';base64,'+one.b64;
  ov.innerHTML='<button class="attclose" onclick="document.getElementById(\'attfull\').remove()">✕</button><img src="'+src+'" alt="">';
 }catch(e){
  ov.innerHTML='<button class="attclose" onclick="document.getElementById(\'attfull\').remove()">✕</button><div class="empty" style="color:#fff">'+esc(e.message||'فشل التحميل')+'</div>';
 }
}
function attOpenDrive(url){
 if(!url){toast('مفيش لينك للملف ده');return}
 try{window.open(url,'_blank','noopener')}catch(e){toast('افتحه من متصفح الجهاز')}
}
function attRetry(pid){
 ATTPEND.forEach(function(x){if(x.pid===pid)x.err=''});
 attPendSave();attRemount();attFlush();
}
/* ---------- اختيار الملفات ---------- */
function attAdd(code,visitId,cvid,date,clinic){
 const old=document.getElementById('attpickov');if(old)old.remove();
 const ov=document.createElement('div');ov.id='attpickov';ov.className='attov';
 const ctx="'"+esc(code)+"','"+esc(visitId||'')+"','"+esc(cvid||'')+"','"+esc(date||'')+"','"+esc(clinic||'san')+"'";
 ov.innerHTML='<div class="attpanel"><div class="atth">إضافة مرفق للزيارة</div>'+
  '<button class="attbig" onclick="attInput(\'cam\','+ctx+')">📷 صورة بالكاميرا</button>'+
  '<button class="attbig" onclick="attInput(\'gal\','+ctx+')">🖼 صور من المعرض</button>'+
  '<button class="attlink" onclick="attInput(\'pdf\','+ctx+')">أو ارفع ملف PDF</button>'+
  '<button class="attcancel" onclick="document.getElementById(\'attpickov\').remove()">إلغاء</button></div>';
 ov.onclick=function(ev){if(ev.target===ov)ov.remove()};
 document.body.appendChild(ov);
}
function attInput(kind,code,visitId,cvid,date,clinic){
 const old=document.getElementById('attpickov');if(old)old.remove();
 const inp=document.createElement('input');inp.type='file';inp.style.display='none';
 if(kind==='pdf')inp.accept='application/pdf';
 else{inp.accept='image/*';if(kind==='gal')inp.multiple=true;else inp.setAttribute('capture','environment')}
 inp.onchange=function(){
  const fs=[].slice.call(inp.files||[]);inp.remove();
  if(fs.length)attPick(fs,{code:code,visitId:visitId||'',cvid:cvid||'',date:date||'',clinic:clinic||'san'});
 };
 document.body.appendChild(inp);inp.click();
}
function attBmp(file){
 return new Promise(function(res,rej){
  if(window.createImageBitmap){createImageBitmap(file).then(res).catch(function(){attImgEl(file).then(res,rej)});return}
  attImgEl(file).then(res,rej);
 });
}
function attImgEl(file){
 return new Promise(function(res,rej){
  const u=URL.createObjectURL(file);const im=new Image();
  im.onload=function(){res(im);setTimeout(function(){try{URL.revokeObjectURL(u)}catch(e){}},4000)};
  im.onerror=function(){rej(new Error('الصورة مش مقروءة'))};
  im.src=u;
 });
}
function attDraw(bmp,w,h,q){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,w,h);
 cx.drawImage(bmp,0,0,w,h);
 return cv.toDataURL('image/jpeg',q);
}
async function attShrink(file,orig){
 const bmp=await attBmp(file);
 const W=bmp.width||bmp.naturalWidth||0, H=bmp.height||bmp.naturalHeight||0;
 if(!W||!H)throw new Error('الصورة مش مقروءة');
 const long=Math.max(W,H);
 const cap=orig?long:Math.min(long,1200);
 const sc=Math.min(1,cap/long);
 const w=Math.max(1,Math.round(W*sc)),h=Math.max(1,Math.round(H*sc));
 const q=orig?0.92:0.78;
 const du=attDraw(bmp,w,h,q);
 const ts=Math.min(1,320/long);
 const th=attDraw(bmp,Math.max(1,Math.round(W*ts)),Math.max(1,Math.round(H*ts)),0.72);
 try{if(bmp.close)bmp.close()}catch(e){}
 return {mime:'image/jpeg',dataUrl:du,thumb:th.split(',')[1],w:w,h:h,bytes:attB64Bytes(du)};
}
function attReadPdf(file){
 return new Promise(function(res,rej){
  const fr=new FileReader();
  fr.onload=function(){const s=String(fr.result||'');const i=s.indexOf(',');res({mime:'application/pdf',dataUrl:s,thumb:'',w:0,h:0,bytes:file.size})};
  fr.onerror=function(){rej(new Error('الملف مش مقروء'))};
  fr.readAsDataURL(file);
 });
}
function attAutoLabel(file,date){
 const nm=String((file&&file.name)||'').replace(/\.[a-z0-9]+$/i,'').replace(/[_\-.]+/g,' ').replace(/\s+/g,' ').trim();
 const d=fmtD(date||todayStr());
 if(!nm)return d;
 if(/^[0-9 ]+$/.test(nm))return d;
 if(/^(image|img|photo|file|blob|pxl|screenshot|fullsizeoutput|dsc|dcim|mvimg|whatsapp image|signal)\b/i.test(nm))return d;
 if(nm.replace(/[^A-Za-z\u0600-\u06FF]/g,'').length<2)return d;
 return nm.slice(0,24);
}
/* اختيار الملفات -> ضغط على الجهاز -> رفع على طول. مفيش أي نافذة في النص. */
async function attPick(files,ctx){
 const items=[];
 for(const f of files){
  const isPdf=/pdf$/i.test(f.type||'')||/\.pdf$/i.test(f.name||'');
  try{
   if(isPdf&&f.size>ATT_MAX_PDF){toast('الملف أكبر من ٨ ميجا');continue}
   if(!isPdf&&f.size>ATT_MAX_IMG){toast('الصورة أكبر من ١٢ ميجا');continue}
   const label=attAutoLabel(f,ctx.date);
   if(isPdf){
    const r=await attReadPdf(f);
    items.push({kind:'pdf',label:label,mime:r.mime,dataUrl:r.dataUrl,thumb:'',w:0,h:0,bytes:r.bytes});
   }else{
    const r=await attShrink(f,false);
    items.push({kind:'img',label:label,mime:r.mime,dataUrl:r.dataUrl,thumb:r.thumb,w:r.w,h:r.h,bytes:r.bytes});
   }
  }catch(e){toast(e.message||'فشل تجهيز الملف')}
 }
 if(!items.length)return;
 items.forEach(function(it){
  ATTPEND.push({pid:'at-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),
   clinic:ctx.clinic||'san',code:ctx.code,visitId:ctx.visitId||'',cvid:ctx.cvid||'',date:ctx.date||todayStr(),
   kind:it.kind,label:it.label||'',mime:it.mime,b64:String(it.dataUrl||'').split(',')[1]||'',thumb:it.thumb||'',
   w:it.w,h:it.h,bytes:it.bytes,orig:0,err:''});
 });
 await attPendSave();
 attRemount();
 attFlush();
}
/* ---------- الرفع ---------- */
async function attUploadOne(it){
 const r=await api('apiAttAdd',[{clinic:it.clinic,visit_id:it.visitId||'',code:it.code,date:it.date||todayStr(),
  kind:it.kind,label:it.label||'',mime:it.mime,b64:it.b64,thumb_b64:it.thumb||'',w:it.w,h:it.h,bytes:it.bytes,orig:it.orig?1:0}],150000);
 if(!r||!r.att)throw new Error('السيرفر مرجّعش المرفق');
 return r.att;
}
async function attFlush(){
 if(ATTBUSY||!ATTPEND.length||!navigator.onLine||!getTok()||!attReady())return;
 ATTBUSY=true;
 try{
  for(const it of ATTPEND.slice()){
   if(!it.visitId&&it.cvid){const vid=SYNCVID[it.cvid];if(vid)it.visitId=String(vid)}
   if(!it.visitId)continue;                      /* الزيارة نفسها لسه ما اترفعتش */
   try{
    const att=await attUploadOne(it);
    ATTS.push(att);ATTBYID[att.file_id]={att:att,clinic:att.clinic||it.clinic};
    if(it.thumb){if(att.thumb_id)ATTTH[att.thumb_id]='data:image/jpeg;base64,'+it.thumb}
    ATTPEND=ATTPEND.filter(function(x){return x.pid!==it.pid});
    await attPendSave();attRemount();
   }catch(e){
    it.err=(e&&e.message)||'فشل الرفع';
    await attPendSave();attRemount();
   }
  }
 }finally{ATTBUSY=false;try{await attPendSave()}catch(e){};attRemount()}
}

/* ================= الإكمال التلقائي (شبح النص) =================
   قاموس بيتعلم من الكلام اللي اتكتب في الملفات المحفوظة، على الجهاز، أوفلاين.
   مبيتكتبش أي حرف في الخانة غير لما الدكتور يقبل بـ Tab. */
const AC_KEY='clinic_ac_v1';
const AC_MIN=2;                 /* أقل عدد حروف قبل ما نقترح */
const AC_MAXPER=400;            /* أقصى جمل محفوظة لكل خانة */
const AC_KIND={
 npvcc:'cc',vcc:'cc',evcc:'cc',npvcc2:'cc',
 npvexam:'exam',vexam:'exam',evexam:'exam',
 npvdx:'dx',vdx:'dx',evdx:'dx',
 npvlabs:'labs',vlabs:'labs',evlabs:'labs',
 npvimg:'img',vimg:'img',evimg:'img',
 npvplan:'plan',vplan:'plan',
 npvnotes:'notes',vnotes:'notes',evnotes:'notes',
 npvpl:'plan',npother:'hx',npvother:'hx'
};
let ACD=null, ACUR=null, ACBOX=null, AC_T=null;

function acLoad(){
 if(ACD)return ACD;
 try{ACD=JSON.parse(localStorage.getItem(AC_KEY)||'null')}catch(e){ACD=null}
 if(!ACD||ACD.v!==1||!ACD.d)ACD={v:1,d:{}};
 return ACD;
}
function acSave(){try{localStorage.setItem(AC_KEY,JSON.stringify(ACD))}catch(e){}}
function acSegs(txt){
 return String(txt||'').split(/[\n\.؛;؟?!]+/).map(function(x){return x.replace(/\s+/g,' ').trim()})
  .filter(function(x){return x.length>=3&&x.length<=120});
}
function acLearn(kind,txt){
 if(!kind)return;
 const a=acLoad();const d=a.d[kind]||(a.d[kind]={});
 acSegs(txt).forEach(function(ph){const e=d[ph];if(e){e.c++;e.t=Date.now()}else d[ph]={c:1,t:Date.now()}});
 const ks=Object.keys(d);
 if(ks.length>AC_MAXPER*2){
  ks.sort(function(x,y){return d[y].c-d[x].c});
  const nd={};ks.slice(0,AC_MAXPER).forEach(function(k){nd[k]=d[k]});
  a.d[kind]=nd;
 }
}
function acFingerprint(){
 try{let n=DB.patients.length;for(const p of DB.patients)n+=(p.visits||[]).length;return n}
 catch(e){return 0}
}
let AC_FP=-1;
function acBuild(force){
 const fp=acFingerprint();
 if(!force&&fp===AC_FP)return acLoad();
 AC_FP=fp;
 const a={v:1,d:{}};const old=acLoad();
 /* بنبدأ من القديم عشان اللي اتعلم ما يضيعش لو الزيارة اتشالت */
 Object.keys(old.d||{}).forEach(function(k){a.d[k]=Object.assign({},old.d[k])});
 ACD=a;
 try{
  DB.patients.forEach(function(p){
   acLearn('hx',p.hx);
   (p.visits||[]).forEach(function(it){
    const v=(it&&it.v)||it||{};
    acLearn('cc',v.cc);acLearn('exam',v.exam);acLearn('dx',v.dx);
    acLearn('labs',v.labs);acLearn('img',v.img);acLearn('notes',v.notes);
    const pl=String(v.notes||'').match(/^\s*Plan:\s*(.+)$/mi);if(pl)acLearn('plan',pl[1]);
    acLearn('inv',v.inv);
   });
  });
 }catch(e){}
 acSave();
 return ACD;
}
function acKind(el){
 if(!el||!el.id)return '';
 const k=AC_KIND[el.id];
 if(!k)return '';
 const t=(el.type||'text').toLowerCase();
 if(t!=='text'&&t!=='search'&&t!=='textarea'&&t!=='')return '';
 if(el.disabled||el.readOnly)return '';
 return k;
}
/* الجزء اللي بيتكتب دلوقتي: من آخر علامة ترقيم لحد المؤشر */
function acCaretParts(el){
 const val=String(el.value||'');
 let pos=val.length;
 try{if(typeof el.selectionStart==='number')pos=el.selectionStart}catch(e){}
 const before=val.slice(0,pos),after=val.slice(pos);
 const m=before.match(/[^\n\.؛;؟?!]*$/);
 const seg=m?m[0]:'';
 return {before:before,seg:seg,after:after};
}
function acFind(kind,seg){
 const a=acLoad();const d=a.d[kind];
 if(!d||seg.length<AC_MIN)return '';
 const low=seg.toLowerCase();
 let best='',bestC=-1,bestT=0;
 for(const ph in d){
  if(ph.length<=seg.length)continue;
  if(ph.slice(0,seg.length).toLowerCase()!==low)continue;
  const e=d[ph];
  if(e.c>bestC||(e.c===bestC&&e.t>bestT)){best=ph;bestC=e.c;bestT=e.t}
 }
 return best?best.slice(seg.length):'';
}
function acBox(){
 if(ACBOX)return ACBOX;
 ACBOX=document.createElement('div');
 ACBOX.id='acghost';
 ACBOX.setAttribute('aria-hidden','true');
 ACBOX.style.cssText='position:fixed;z-index:9999;pointer-events:none;margin:0;background:transparent;overflow:hidden;display:none;box-sizing:border-box';
 document.body.appendChild(ACBOX);
 return ACBOX;
}
function acHide(){
 ACUR=null;
 if(ACBOX)ACBOX.style.display='none';
}
function acShow(el,parts,rest){
 const g=acBox();const cs=getComputedStyle(el);
 ['fontFamily','fontSize','fontWeight','fontStyle','letterSpacing','lineHeight','textAlign','direction','textIndent'].forEach(function(k){g.style[k]=cs[k]});
 ['paddingTop','paddingRight','paddingBottom','paddingLeft'].forEach(function(k){g.style[k]=cs[k]});
 g.style.borderStyle='solid';g.style.borderColor='transparent';
 g.style.borderWidth=cs.borderTopWidth+' '+cs.borderRightWidth+' '+cs.borderBottomWidth+' '+cs.borderLeftWidth;
 const r=el.getBoundingClientRect();
 g.style.left=r.left+'px';g.style.top=r.top+'px';g.style.width=r.width+'px';g.style.height=r.height+'px';
 g.style.whiteSpace=(el.tagName==='INPUT')?'pre':'pre-wrap';
 g.innerHTML='<span style="color:transparent">'+esc(parts.before)+'</span><span style="color:#94a3b8">'+esc(rest)+'</span><span style="color:transparent">'+esc(parts.after)+'</span>';
 g.style.display='block';
 try{g.scrollTop=el.scrollTop;g.scrollLeft=el.scrollLeft}catch(e){}
}
function acSuggest(el){
 const kind=acKind(el);
 if(!kind){acHide();return}
 const parts=acCaretParts(el);
 if(parts.seg.trim().length<AC_MIN){acHide();return}
 const rest=acFind(kind,parts.seg);
 if(!rest){acHide();return}
 ACUR={el:el,kind:kind,before:parts.before,rest:rest,after:parts.after};
 acShow(el,parts,rest);
}
function acAccept(){
 if(!ACUR)return false;
 const el=ACUR.el;
 const val=String(el.value||'');
 const caret=ACUR.before.length;
 const nv=ACUR.before+ACUR.rest+ACUR.after;
 el.value=nv;
 const np=caret+ACUR.rest.length;
 acHide();
 try{el.setSelectionRange(np,np)}catch(e){}
 el.dispatchEvent(new Event('input',{bubbles:true}));
 return true;
}
document.addEventListener('input',function(e){
 const t=e.target;
 if(!t||!t.id)return;
 if(acKind(t))acSuggest(t);else if(ACUR&&ACUR.el===t)acHide();
},true);
document.addEventListener('keydown',function(e){
 if(!ACUR)return;
 const el=ACUR.el;
 if(e.target&&e.target!==el)return;
 if(e.key==='Tab'&&!e.shiftKey&&!e.altKey&&!e.ctrlKey){
  if(acAccept()){e.preventDefault();e.stopPropagation()}
  return;
 }
 if(e.key==='Escape'){acHide();return}
},true);
document.addEventListener('focusin',function(e){if(ACUR&&ACUR.el!==e.target)acHide()},true);
document.addEventListener('scroll',function(){if(ACUR)acHide()},true);
window.addEventListener('resize',function(){if(ACUR)acHide()});
window.addEventListener('orientationchange',function(){if(ACUR)acHide()});
window.ACS={build:acBuild,learn:acLearn,find:acFind,suggest:acSuggest,accept:acAccept,hide:acHide,cur:function(){return ACUR},dict:function(){return acLoad()},kind:acKind};
function acTick(){try{if(typeof getTok==='function'&&!getTok())return;acBuild(false)}catch(e){}}
setTimeout(acTick,2500);
setInterval(acTick,6000);
