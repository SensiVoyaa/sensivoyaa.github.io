/* Local review copy. Never put this file in the public site directory. */
(() => {
  const step = (guide, id, title, text, sensory, say) => ({
    id, title, text, sensory, say,
    photos:[{id:`${guide}-${id}-main`,src:"",alt:title}]
  });
  const guide = (id, source, entries) => ({sources:[source],steps:entries.map(entry => step(id,...entry))});
  const communicationSource = "https://www.england.nhs.uk/rightcare/wp-content/uploads/sites/45/2022/10/More-than-words-supporting-effective-communication-with-autistic-people-in-health-care-settings-3.pdf";
  SV.drafts = {
    procedures: {
      "blood-pressure": guide("blood-pressure","https://medlineplus.gov/lab-tests/measuring-blood-pressure/",[
        ["set-up",["Sit and get settled","Oturun və rahatlaşın","Сядьте поудобнее"],
          ["The clinician may ask you to sit and rest your arm on a surface.","Tibb işçisi oturmağınızı və qolunuzu bir səthə qoymağınızı istəyə bilər.","Специалист может попросить вас сесть и положить руку на опору."],
          ["You may feel the chair or table supporting your arm.","Stulun və ya masanın qolunuzu dəstəklədiyini hiss edə bilərsiniz.","Вы можете почувствовать, как рука опирается на стол или подлокотник."],
          ["Could you show me where to rest my arm?","Qolumu hara qoymalı olduğumu göstərə bilərsinizmi?","Можете показать, куда положить руку?"]],
        ["cuff",["The cuff goes on","Manjet taxılır","На руку надевают манжету"],
          ["A cuff is wrapped around your upper arm. It fills with air and then releases it.","Qolunuzun yuxarı hissəsinə manjet taxılır. Manjet hava ilə dolur, sonra hava buraxılır.","Манжету оборачивают вокруг верхней части руки. Она надувается, затем из неё выходит воздух."],
          ["You may notice a squeeze and hear the device or air releasing.","Qolunuzun sıxıldığını hiss edə və cihazın və ya çıxan havanın səsini eşidə bilərsiniz.","Вы можете почувствовать сжатие и услышать прибор или выходящий воздух."],
          ["Please tell me before it tightens.","Zəhmət olmasa, sıxılmadan əvvəl mənə xəbər verin.","Пожалуйста, предупредите меня, прежде чем манжета сожмётся."]],
        ["finish",["The measurement finishes","Ölçmə başa çatır","Измерение заканчивается"],
          ["The clinician removes the cuff and may repeat the measurement if needed.","Tibb işçisi manjeti çıxarır və lazım gəlsə, ölçməni təkrar edir.","Специалист снимает манжету и при необходимости повторяет измерение."],
          ["You may feel the strap shift or hear its fastener open.","Qayışın hərəkətini hiss edə və bərkidicinin açılma səsini eşidə bilərsiniz.","Вы можете почувствовать движение манжеты или услышать, как открывается застёжка."],
          ["Please tell me if you need to measure again.","Təkrar ölçmək lazımdırsa, zəhmət olmasa, mənə deyin.","Пожалуйста, скажите, если нужно измерить ещё раз."]]
      ]),
      "stethoscope": guide("stethoscope","https://my.clevelandclinic.org/health/diagnostics/23080-auscultation",[
        ["show",["Meet the stethoscope","Stetoskopla tanış olun","Познакомьтесь со стетоскопом"],
          ["The clinician uses the stethoscope to listen to sounds inside your body.","Tibb işçisi bədəninizdəki səslərə qulaq asmaq üçün stetoskopdan istifadə edir.","Специалист использует стетоскоп, чтобы послушать звуки внутри тела."],
          ["You may see the clinician put the earpieces on before touching you.","Tibb işçisinin sizə toxunmazdan əvvəl stetoskopun qulaq hissələrini taxdığını görə bilərsiniz.","Перед прикосновением вы можете увидеть, как специалист вставляет наконечники стетоскопа в уши."],
          ["Could I see the stethoscope before we begin?","Başlamazdan əvvəl stetoskopu görə bilərəmmi?","Можно сначала посмотреть на стетоскоп?"]],
        ["listen",["The clinician listens","Tibb işçisi qulaq asır","Специалист слушает"],
          ["For a chest exam, the clinician may place the stethoscope on your chest or back and ask you to breathe in a certain way.","Döş qəfəsi müayinəsində tibb işçisi stetoskopu sinənizə və ya kürəyinizə qoya və müəyyən şəkildə nəfəs almağınızı istəyə bilər.","При осмотре грудной клетки специалист может приложить стетоскоп к груди или спине и попросить вас дышать определённым образом."],
          ["The head of the stethoscope can feel cool or firm against the skin.","Stetoskopun başlığı dəridə sərin və ya sərt hiss oluna bilər.","Головка стетоскопа может ощущаться холодной или твёрдой."],
          ["Please tell me where it will touch next.","Zəhmət olmasa, növbəti toxunuşun harada olacağını deyin.","Пожалуйста, скажите, куда вы приложите его дальше."]],
        ["finish",["The exam ends","Müayinə başa çatır","Осмотр заканчивается"],
          ["The clinician takes the stethoscope away and may talk about what happens next.","Tibb işçisi stetoskopu götürür və növbəti addımlar haqqında danışa bilər.","Специалист убирает стетоскоп и может рассказать о дальнейших шагах."],
          ["There may be a moment of silence while the clinician listens or writes.","Tibb işçisi qulaq asarkən və ya qeydlər apararkən qısa səssizlik ola bilər.","Пока специалист слушает или делает записи, может быть тихо."],
          ["Could you tell me when the exam is finished?","Müayinə bitəndə mənə deyə bilərsinizmi?","Можете сказать, когда осмотр закончится?"]]
      ]),
      "blood-test": guide("blood-test","https://medlineplus.gov/lab-tests/what-you-need-to-know-about-blood-testing/",[
        ["prepare",["Before a blood draw","Qan götürülməzdən əvvəl","Перед взятием крови"],
          ["This example shows a blood sample taken from a vein. The clinician may prepare your arm first.","Bu nümunə venadan qan nümunəsinin götürülməsini göstərir. Tibb işçisi əvvəlcə qolunuzu hazırlaya bilər.","В этом примере кровь берут из вены. Сначала специалист может подготовить руку."],
          ["A band around your arm may feel tight and the skin wipe may feel cool.","Qolunuza taxılan lent sıx, dərini təmizləyən salfet isə sərin hiss oluna bilər.","Жгут может сдавливать руку, а салфетка для обработки кожи может показаться холодной."],
          ["Could you tell me what you are about to do?","İndi nə edəcəyinizi deyə bilərsinizmi?","Можете сказать, что будете делать сейчас?"]],
        ["sample",["A sample is taken","Nümunə götürülür","Берут образец крови"],
          ["The clinician uses a small needle to collect blood in one or more tubes.","Tibb işçisi kiçik iynə ilə bir və ya bir neçə sınaq borusuna qan yığır.","Специалист небольшой иглой набирает кровь в одну или несколько пробирок."],
          ["You may feel a pinch or sting. People experience it differently.","Batma və ya sancma hiss edə bilərsiniz. Hər kəs bunu fərqli hiss edir.","Вы можете почувствовать укол или пощипывание. Ощущения у разных людей различаются."],
          ["I would like to look away. Please tell me when you are done.","Başqa tərəfə baxmaq istəyirəm. Bitirəndə zəhmət olmasa, mənə deyin.","Я хочу отвернуться. Пожалуйста, скажите, когда закончите."]],
        ["finish",["The needle is removed","İynə çıxarılır","Иглу вынимают"],
          ["The clinician removes the needle and may use gauze or a dressing on the site.","Tibb işçisi iynəni çıxarır və həmin yerə tənzif və ya sarğı qoya bilər.","Специалист вынимает иглу и может приложить марлю или наложить повязку."],
          ["You may feel pressure or notice adhesive on your skin.","Təzyiq və ya dərinizdə yapışqan hiss edə bilərsiniz.","Вы можете почувствовать давление или заметить пластырь на коже."],
          ["Could you write down how I will get my results?","Nəticələri necə əldə edəcəyimi yaza bilərsinizmi?","Можете записать, как я получу результаты?"]]
      ]),
      "ultrasound": guide("ultrasound","https://medlineplus.gov/ency/article/003336.htm",[
        ["position",["Getting into position","Mövqeyin seçilməsi","Положение для исследования"],
          ["This example describes an external scan. The clinician may ask you to lie down or adjust your position.","Bu nümunə xarici ultrasəs müayinəsini təsvir edir. Tibb işçisi uzanmağınızı və ya mövqeyinizi dəyişməyinizi istəyə bilər.","Здесь описано наружное УЗИ. Специалист может попросить вас лечь или поменять положение."],
          ["You may notice the surface of the examination table or different room lighting.","Müayinə masasının səthini və ya otağın fərqli işıqlandırmasını hiss edə bilərsiniz.","Вы можете обратить внимание на поверхность кушетки или освещение кабинета."],
          ["Could you tell me where you need me to lie?","Harada və necə uzanmalı olduğumu deyə bilərsinizmi?","Можете показать, куда и как лечь?"]],
        ["scan",["Gel and probe","Gel və ötürücü başlıq","Гель и датчик"],
          ["The clinician applies gel to the area and moves a handheld probe over the skin to get images.","Tibb işçisi nahiyəyə gel çəkir və görüntü almaq üçün ötürücü başlığı dəri üzərində hərəkət etdirir.","Специалист наносит гель и перемещает датчик по коже, чтобы получить изображения."],
          ["The gel may feel cool or wet. The probe may press on the area being scanned.","Gel sərin və ya yaş hiss oluna bilər. Başlıq müayinə olunan nahiyəyə təzyiq göstərə bilər.","Гель может ощущаться прохладным или влажным. Датчик может давить на исследуемый участок."],
          ["Please tell me before putting the gel on my skin.","Zəhmət olmasa, dərimə gel çəkməzdən əvvəl xəbər verin.","Пожалуйста, предупредите меня перед нанесением геля."]],
        ["finish",["The scan finishes","Müayinə başa çatır","Исследование заканчивается"],
          ["The clinician lifts away the probe and the gel can be wiped off.","Tibb işçisi başlığı götürür və gel silinə bilər.","Специалист убирает датчик, и гель можно вытереть."],
          ["The area may still feel damp until the gel is removed.","Gel silinənədək həmin yer nəm hiss oluna bilər.","Пока гель не вытерли, кожа может ощущаться влажной."],
          ["Please tell me who will discuss the results with me.","Nəticələri mənimlə kimin müzakirə edəcəyini deyə bilərsinizmi?","Пожалуйста, скажите, кто обсудит со мной результаты."]]
      ]),
      "ecg": guide("ecg","https://medlineplus.gov/lab-tests/electrocardiogram/",[
        ["stickers",["Small sensors are placed","Kiçik sensorlar yerləşdirilir","На кожу крепят датчики"],
          ["For a resting ECG, the clinician typically places small adhesive sensors on your chest, arms and legs.","Sakit vəziyyətdə çəkilən EKQ üçün tibb işçisi adətən sinənizə, qollarınıza və ayaqlarınıza kiçik yapışqan sensorlar yerləşdirir.","При ЭКГ в покое специалист обычно крепит небольшие клейкие датчики к груди, рукам и ногам."],
          ["You may feel light pressure or notice the sticky pads.","Yüngül təzyiq və ya yapışqan yastıqcıqları hiss edə bilərsiniz.","Вы можете почувствовать лёгкое давление или клейкие накладки."],
          ["Could you show me a sensor first?","Əvvəlcə sensoru göstərə bilərsinizmi?","Можете сначала показать датчик?"]],
        ["record",["The device records","Cihaz qeydə alır","Прибор ведёт запись"],
          ["Wires connect the sensors to the device. The clinician may ask you to lie still while it records your heart’s electrical activity.","Naqillər sensorları cihaza birləşdirir. Ürəyin elektrik fəaliyyəti qeydə alınarkən tibb işçisi hərəkətsiz uzanmağınızı istəyə bilər.","Провода соединяют датчики с прибором. Во время записи электрической активности сердца специалист может попросить лежать неподвижно."],
          ["You may notice the wires on or near your body.","Bədəninizdə və ya onun yaxınlığında naqilləri hiss edə bilərsiniz.","Вы можете заметить провода на теле или рядом с ним."],
          ["Please tell me when I can move again.","Yenidən nə vaxt hərəkət edə biləcəyimi deyin, zəhmət olmasa.","Пожалуйста, скажите, когда снова можно двигаться."]],
        ["finish",["The sensors come off","Sensorlar çıxarılır","Датчики снимают"],
          ["After recording, the clinician removes the sensors from your skin.","Qeyd başa çatdıqda tibb işçisi sensorları dərinizdən çıxarır.","После записи специалист снимает датчики с кожи."],
          ["The adhesive may pull briefly as a sensor comes off.","Sensor çıxarılarkən yapışqan dərini qısa müddətə darta bilər.","При снятии накладка может ненадолго потянуть кожу."],
          ["Please warn me before removing the sensors.","Sensorları çıxarmazdan əvvəl xəbər verin, zəhmət olmasa.","Пожалуйста, предупредите меня перед снятием датчиков."]]
      ]),
      "consultation": guide("consultation",communicationSource,[
        ["talk",["Start the conversation","Söhbətə başlayın","Начало разговора"],
          ["The clinician may ask why you came and what you want to discuss. You can share a question list or communication card.","Həkim niyə gəldiyinizi və nəyi müzakirə etmək istədiyinizi soruşa bilər. Suallar siyahınızı və ya ünsiyyət kartınızı göstərə bilərsiniz.","Врач может спросить, зачем вы пришли и что хотите обсудить. Можно показать список вопросов или карточку общения."],
          ["The room may have unfamiliar sounds or lighting, and spoken questions may come quickly.","Otaqda tanış olmayan səslər və ya işıqlandırma ola bilər, suallar isə tez səslənə bilər.","В кабинете могут быть непривычные звуки или свет, а вопросы могут звучать быстро."],
          ["Could we start with one question at a time?","Suallara bir-bir baxa bilərikmi?","Можем начать с одного вопроса за раз?"]],
        ["exam",["Discuss any examination","Müayinəni müzakirə edin","Обсуждение осмотра"],
          ["What happens next depends on your visit. Ask the clinician to explain any examination they suggest.","Növbəti addım ziyarətinizdən asılıdır. Həkimdən təklif etdiyi müayinəni izah etməsini xahiş edin.","Дальнейшие действия зависят от цели визита. Попросите врача объяснить предложенный осмотр."],
          ["If an examination is offered, ask what sounds, touch or positioning to expect.","Müayinə təklif olunarsa, hansı səslərin, toxunuşların və ya vəziyyətin gözlənildiyini soruşun.","Если вам предлагают осмотр, спросите, какие возможны звуки, прикосновения и положения тела."],
          ["Could you explain it before we decide?","Qərar verməzdən əvvəl izah edə bilərsinizmi?","Можете объяснить, прежде чем мы решим?"]],
        ["next",["Agree on next steps","Növbəti addımları razılaşdırın","Дальнейшие шаги"],
          ["The clinician may summarize the visit and discuss follow-up. You can ask for the main points in writing.","Həkim qəbulu yekunlaşdıra və sonrakı addımları müzakirə edə bilər. Əsas məqamları yazılı şəkildə istəyə bilərsiniz.","Врач может подвести итоги и обсудить дальнейшие шаги. Можно попросить записать основные пункты."],
          ["Written points can give you time to read back what was discussed.","Yazılı qeydlər müzakirə olunanları öz vaxtınızda oxumağa imkan verir.","Письменные заметки позволят перечитать обсуждённое в удобное время."],
          ["Could you write down our next steps?","Növbəti addımlarımızı yaza bilərsinizmi?","Можете записать наши дальнейшие шаги?"]]
      ])
    },
    toolkit: {
      "accessible-communication": {sources:[communicationSource],sections:[
        {title:["Ask about the preferred format","Ünsiyyət formasını soruşun","Уточните удобный формат"],text:["Ask each person how they would like to receive information and respond. Consider writing, speech, communication devices or support from a person they choose.","Hər kəsdən məlumatı necə almaq və cavab vermək istədiyini soruşun. Yazını, nitqi, ünsiyyət cihazlarını və ya seçdiyi şəxsin dəstəyini nəzərdən keçirin.","Уточните, как человеку удобнее получать информацию и отвечать. Рассмотрите письменную речь, устное общение, средства коммуникации или помощь выбранного им человека."]},
        {title:["Give time to respond","Cavab verməyə vaxt ayırın","Дайте время ответить"],text:["Ask one question at a time, use concrete language and pause after questions. Offer a written summary of agreed next steps.","Sualları bir-bir verin, konkret dildən istifadə edin və suallardan sonra fasilə verin. Razılaşdırılmış növbəti addımların yazılı xülasəsini təklif edin.","Задавайте по одному вопросу, выражайтесь конкретно и выдерживайте паузу. Предложите письменное резюме согласованных действий."]}
      ]},
      "sensory-accommodations": {sources:[communicationSource],sections:[
        {title:["Review the waiting environment","Gözləmə mühitini nəzərdən keçirin","Оцените зону ожидания"],text:["Walk the route with a staff member and document variable noise, light and busy periods. Ask patients which features affect them and explain what options are available that day.","Marşrutu əməkdaşla keçin və dəyişən səs, işıq və sıxlıq vaxtlarını qeyd edin. Pasiyentlərdən hansı amillərin onlara təsir etdiyini soruşun və həmin gün mövcud seçimləri izah edin.","Пройдите маршрут с сотрудником и отметьте изменения шума, света и загруженности. Спросите пациентов, что на них влияет, и объясните, какие варианты доступны сегодня."]},
        {title:["Discuss adjustments","Uyğunlaşdırmaları müzakirə edin","Обсудите адаптации"],text:["Where feasible, consider a quieter place to wait or adjustable lighting. Confirm what the person wants and how staff will contact them if they wait elsewhere.","Mümkün olduqda daha sakit gözləmə yeri və ya tənzimlənən işıqlandırmanı nəzərdən keçirin. Şəxsin nə istədiyini və başqa yerdə gözləyərsə, əməkdaşların onunla necə əlaqə saxlayacağını dəqiqləşdirin.","По возможности предложите более тихое место для ожидания или регулируемое освещение. Уточните, что удобно человеку и как с ним свяжутся, если он ждёт в другом месте."]}
      ]},
      "predictable-environments": {sources:["https://www.england.nhs.uk/long-read/meeting-the-needs-of-autistic-adults-in-mental-health-services/"],sections:[
        {title:["Describe the route in advance","Marşrutu əvvəlcədən təsvir edin","Опишите маршрут заранее"],text:["Identify the entrance, check-in point and department. Confirm where room names and wayfinding signs are visible and record who will update the information when it changes.","Girişi, qeydiyyat yerini və şöbəni müəyyən edin. Otaq adlarının və istiqamət lövhələrinin harada göründüyünü dəqiqləşdirin və dəyişiklik olanda məlumatı kimin yeniləyəcəyini qeyd edin.","Укажите вход, регистратуру и отделение. Уточните, где видны названия кабинетов и указатели и кто обновит информацию при изменениях."]},
        {title:["Explain changes during a visit","Ziyarət zamanı dəyişiklikləri izah edin","Сообщайте об изменениях во время визита"],text:["Tell the person what happens next. If a delay or room change occurs, explain what you know and when you can give another update.","Şəxsə növbəti addımı izah edin. Gecikmə və ya otaq dəyişikliyi olduqda bildiyiniz məlumatı və nə vaxt yeni xəbər verə biləcəyinizi deyin.","Расскажите, что произойдёт дальше. Если приём задерживается или меняется кабинет, сообщите, что известно и когда появится новая информация."]}
      ]}
    }
  };
})();
