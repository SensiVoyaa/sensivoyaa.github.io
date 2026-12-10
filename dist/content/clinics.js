/* Each clinic owns its own journey, photo slots, accessibility and sensory data. */
SV.sensoryFields = [
  {id:"lighting",icon:"sun",label:["Lighting","İşıqlandırma","Освещение"]},
  {id:"noise",icon:"ear",label:["Potential noise","Mümkün səs-küy","Возможный шум"]},
  {id:"waiting",icon:"chair",label:["Waiting environment","Gözləmə mühiti","Зона ожидания"]},
  {id:"quiet",icon:"leaf",label:["Quiet spaces","Sakit məkanlar","Тихие зоны"]},
  {id:"accommodations",icon:"access",label:["Sensory accommodations","Sensor uyğunlaşdırmalar","Сенсорные адаптации"]}
];
SV.clinics = [
  {
    id:"example-clinic",
    confirmed:false,
    name:["Example clinic","Nümunə klinika","Пример клиники"],
    location:["Illustrative route","Nümunə marşrut","Иллюстративный маршрут"],
    description:["Try a sample journey from arrival to the treatment room while authentic clinic profiles are being prepared.","Həqiqi klinika profilləri hazırlanarkən girişdən prosedur otağına qədər nümunə marşrutu sınayın.","Пока готовятся профили реальных клиник, пройдите пример маршрута от входа до процедурного кабинета."],
    logo:{id:"example-clinic-logo",src:"",alt:["Clinic logo","Klinika loqosu","Логотип клиники"]},
    cover:{id:"example-clinic-cover",src:"",alt:["Clinic exterior","Klinikanın xarici görünüşü","Здание клиники"]},
    accessibility:[],
    sensory:{},
    steps:[
      {id:"exterior",icon:"building",title:["Entrance","Giriş","Вход"],text:["Use an exterior photo to recognize the entrance before you arrive.","Çatmazdan əvvəl girişi tanımaq üçün binanın fotosuna baxın.","По фотографии здания можно заранее узнать вход."],photos:[{id:"example-exterior-main",src:"",alt:["Clinic entrance","Klinikanın girişi","Вход в клинику"]}]},
      {id:"reception",icon:"message",title:["Reception","Qeydiyyat","Регистратура"],text:["Find the check-in desk and decide how you’d like to communicate when you arrive.","Qeydiyyat masasını müəyyən edin və gələndə necə ünsiyyət qurmaq istədiyinizi düşünün.","Найдите регистратуру и решите, как вам удобнее общаться по прибытии."],photos:[{id:"example-reception-main",src:"",alt:["Reception desk","Qeydiyyat masası","Стойка регистратуры"]}]},
      {id:"corridor",icon:"route",title:["Corridors and signs","Dəhlizlər və lövhələr","Коридоры и указатели"],text:["Look for room numbers and signs that show where to go next.","Növbəti istiqaməti göstərən otaq nömrələrinə və lövhələrə baxın.","Обратите внимание на номера кабинетов и указатели."],photos:[{id:"example-corridor-main",src:"",alt:["Corridor and wayfinding signs","Dəhliz və istiqamət lövhələri","Коридор и указатели"]}]},
      {id:"waiting",icon:"chair",title:["Waiting area","Gözləmə zonası","Зона ожидания"],text:["Ask reception how you’ll know when it’s your turn.","Növbənizin çatdığını necə biləcəyinizi qeydiyyatdan soruşun.","Уточните в регистратуре, как вы узнаете, что подошла ваша очередь."],photos:[{id:"example-waiting-main",src:"",alt:["Waiting area","Gözləmə zonası","Зона ожидания"]}]},
      {id:"consultation",icon:"message",title:["Consultation room","Qəbul otağı","Кабинет врача"],text:["Have your questions or communication card ready if you’d like to share them.","Bölüşmək istəyirsinizsə, suallarınızı və ya ünsiyyət kartınızı hazır saxlayın.","Подготовьте вопросы или карточку общения, если хотите показать их специалисту."],photos:[{id:"example-consultation-main",src:"",alt:["Consultation room","Qəbul otağı","Кабинет врача"]}]},
      {id:"procedure",icon:"pulse",title:["Procedure room","Prosedur otağı","Процедурный кабинет"],text:["Ask the team to explain what will happen and how you can ask them to pause.","Tibb işçilərindən nə baş verəcəyini və fasiləni necə istəyə biləcəyinizi izah etmələrini xahiş edin.","Попросите персонал объяснить, что будет происходить и как попросить паузу."],photos:[{id:"example-procedure-main",src:"",alt:["Procedure room","Prosedur otağı","Процедурный кабинет"]}]}
    ]
  }
];
