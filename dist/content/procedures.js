/* Public appointment prompts. Clinical content and photo approvals live in released.js. */
SV.prepStages = [
  ["Before the appointment","Qəbuldan əvvəl","До приёма"],
  ["During the appointment","Qəbul zamanı","Во время приёма"],
  ["Before you leave","Klinikadan çıxmazdan əvvəl","Перед уходом"]
];
SV.procedures = [
  {id:"blood-pressure",icon:"pulse",title:["Blood pressure measurement","Qan təzyiqinin ölçülməsi","Измерение артериального давления"],
    prompts:[
      ["Is there anything I should know before the measurement?","Ölçmədən əvvəl bilməli olduğum bir şey varmı?","Нужно ли мне что-то знать перед измерением?"],
      ["Can you tell me before I feel pressure on my arm?","Qolumda təzyiq hiss etməzdən əvvəl mənə xəbər verə bilərsinizmi?","Можете предупредить, когда я почувствую давление на руке?"],
      ["Could you explain the result in words I can understand?","Nəticəni mənə aydın dildə izah edə bilərsinizmi?","Можете объяснить результат простыми словами?"]
    ]},
  {id:"stethoscope",icon:"stethoscope",title:["Stethoscope examination","Stetoskopla müayinə","Осмотр со стетоскопом"],
    prompts:[
      ["Can you show me the stethoscope first?","Əvvəlcə stetoskopu mənə göstərə bilərsinizmi?","Можете сначала показать мне стетоскоп?"],
      ["Can you tell me where you’ll place it before touching me?","Mənə toxunmazdan əvvəl onu hara qoyacağınızı deyə bilərsinizmi?","Можете сказать, куда приложите стетоскоп, прежде чем коснуться меня?"],
      ["Could you tell me when you’re finished?","Müayinəni bitirdiyinizi mənə deyə bilərsinizmi?","Можете сказать, когда осмотр закончится?"]
    ]},
  {id:"blood-test",icon:"drop",title:["Blood test","Qan analizi","Анализ крови"],
    prompts:[
      ["Are there specific instructions for my test?","Bu analizə aid xüsusi göstərişlər varmı?","Есть ли особые указания для моего анализа?"],
      ["Can we agree on how much detail you’ll tell me as you go?","Prosedur zamanı mənə nə qədər məlumat verəcəyiniz barədə razılaşa bilərikmi?","Можем договориться, насколько подробно вы будете объяснять происходящее?"],
      ["How will I get my results?","Nəticələrimi necə əldə edəcəyəm?","Как я получу результаты?"]
    ]},
  {id:"ultrasound",icon:"waves",title:["Ultrasound","Ultrasəs müayinəsi","УЗИ"],
    prompts:[
      ["Is there any preparation for the specific scan I’m having?","Mənə təyin edilmiş müayinəyə xüsusi hazırlıq lazımdırmı?","Нужно ли готовиться именно к моему исследованию?"],
      ["Can you explain what I’ll feel before you start?","Başlamazdan əvvəl nə hiss edə biləcəyimi izah edə bilərsinizmi?","Можете заранее объяснить, что я могу почувствовать?"],
      ["Who will explain the results and when?","Nəticələri kim və nə vaxt izah edəcək?","Кто и когда объяснит результаты?"]
    ]},
  {id:"ecg",icon:"ecg",title:["ECG","EKQ","ЭКГ"],
    prompts:[
      ["Can you explain what I should expect at this appointment?","Bu qəbulda məni nələrin gözlədiyini izah edə bilərsinizmi?","Можете рассказать, чего ожидать на приёме?"],
      ["Can you tell me before placing or removing anything on my skin?","Dərimə hər hansı bir şey qoymazdan və ya götürməzdən əvvəl xəbər verə bilərsinizmi?","Можете предупредить, прежде чем что-либо закреплять на коже или снимать с неё?"],
      ["Who should I contact for the results?","Nəticələr üçün kiminlə əlaqə saxlamalıyam?","К кому обратиться за результатами?"]
    ]},
  {id:"consultation",icon:"message",title:["Routine medical consultation","Adi həkim qəbulu","Плановый приём у врача"],
    prompts:[
      ["Can I bring a list of questions or a communication card?","Suallar siyahısı və ya ünsiyyət kartı gətirə bilərəmmi?","Можно принести список вопросов или карточку общения?"],
      ["Could we go through one question at a time?","Sualları bir-bir müzakirə edə bilərikmi?","Можем обсуждать по одному вопросу за раз?"],
      ["Could you write down what we agreed and what comes next?","Razılaşdıqlarımızı və növbəti addımları yaza bilərsinizmi?","Можете записать, о чём мы договорились и что делать дальше?"]
    ]}
];
