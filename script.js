const lessons = {
  beginner: [
    {sentence:"I missed the bus this morning.", meaning:"나는 오늘 아침 버스를 놓쳤다.", words:[["miss the bus","버스를 놓치다"],["this morning","오늘 아침"]]},
    {sentence:"I am running late.", meaning:"나는 늦고 있다.", words:[["run late","늦다"],["late","늦은"]]},
    {sentence:"Can you help me with this?", meaning:"이것 좀 도와줄 수 있나요?", words:[["help A with B","A가 B하는 것을 돕다"],["this","이것"]]},
    {sentence:"I have a class at two.", meaning:"나는 2시에 수업이 있다.", words:[["have a class","수업이 있다"],["at two","2시에"]]},
    {sentence:"This word is difficult to remember.", meaning:"이 단어는 기억하기 어렵다.", words:[["difficult","어려운"],["remember","기억하다"]]},
    {sentence:"I have a class at nine o'clock.", meaning:"나는 9시에 수업이 있다.", words:[["have a class","수업이 있다"],["nine o'clock","9시"]]},
    {sentence:"I forgot to bring my notebook.", meaning:"나는 공책을 가져오는 것을 잊었다.", words:[["forgot","잊었다"],["bring","가져오다"],["notebook","공책"]]},
    {sentence:"Can I sit here?", meaning:"여기 앉아도 될까요?", words:[["sit","앉다"],["here","여기"]]},
    {sentence:"The library is very quiet.", meaning:"도서관은 매우 조용하다.", words:[["library","도서관"],["quiet","조용한"]]},
    {sentence:"I need to finish my homework tonight.", meaning:"나는 오늘 밤 숙제를 끝내야 한다.", words:[["finish","끝내다"],["homework","숙제"],["tonight","오늘 밤"]]}
  ],
  intermediate: [
    {sentence:"I have been studying English for three years.", meaning:"나는 3년 동안 영어를 공부해 왔다.", words:[["have been -ing","계속 ~해오고 있다"],["for three years","3년 동안"]]},
    {sentence:"I want to improve my speaking skills.", meaning:"나는 말하기 실력을 향상시키고 싶다.", words:[["improve","향상시키다"],["speaking skills","말하기 능력"]]},
    {sentence:"Could you explain that in a simpler way?", meaning:"그것을 더 쉬운 방식으로 설명해 주실 수 있나요?", words:[["explain","설명하다"],["simpler","더 쉬운"]]},
    {sentence:"I usually review vocabulary before class.", meaning:"나는 보통 수업 전에 단어를 복습한다.", words:[["review","복습하다"],["before class","수업 전에"]]},
    {sentence:"This app helps me practice English every day.", meaning:"이 앱은 내가 매일 영어를 연습하도록 도와준다.", words:[["practice","연습하다"],["every day","매일"]]},
    {sentence:"I work part-time on weekends.", meaning:"나는 주말에 아르바이트를 한다.", words:[["part-time","아르바이트"],["weekends","주말"]]},
    {sentence:"I'm saving money for a trip to Japan.", meaning:"나는 일본 여행을 위해 돈을 모으고 있다.", words:[["save money","돈을 모으다"],["trip","여행"],["Japan","일본"]]},
    {sentence:"Could you recommend a good restaurant?", meaning:"좋은 식당을 추천해 주시겠어요?", words:[["recommend","추천하다"],["restaurant","식당"]]},
    {sentence:"I missed my train because I woke up late.", meaning:"늦잠을 자서 기차를 놓쳤다.", words:[["miss","놓치다"],["train","기차"],["wake up late","늦게 일어나다"]]},
    {sentence:"I enjoy learning new languages.", meaning:"나는 새로운 언어를 배우는 것을 좋아한다.", words:[["enjoy","즐기다"],["language","언어"],["new","새로운"]]}
  ],
  advanced: [
    {sentence:"Technology has changed the way people communicate.", meaning:"기술은 사람들이 소통하는 방식을 바꾸었다.", words:[["technology","기술"],["communicate","소통하다"]]},
    {sentence:"AI can support learning, but it should not replace thinking.", meaning:"AI는 학습을 도울 수 있지만 사고를 대체해서는 안 된다.", words:[["support","지원하다"],["replace","대체하다"]]},
    {sentence:"Students need to develop responsible AI literacy.", meaning:"학생들은 책임 있는 AI 이해 능력을 길러야 한다.", words:[["develop","발달시키다"],["AI literacy","AI 이해 능력"]]},
    {sentence:"Personalized learning can make studying more effective.", meaning:"개인화된 학습은 공부를 더 효과적으로 만들 수 있다.", words:[["personalized","개인화된"],["effective","효과적인"]]},
    {sentence:"Clear prompts lead to better AI-generated results.", meaning:"명확한 프롬프트는 더 좋은 AI 생성 결과로 이어진다.", words:[["prompt","AI에게 주는 지시문"],["lead to","~로 이어지다"]]},
    {sentence:"Artificial intelligence is changing the way we learn.", meaning:"인공지능은 우리가 배우는 방식을 바꾸고 있다.", words:[["artificial intelligence","인공지능"],["change","바꾸다"],["the way","방식"]]},
    {sentence:"Critical thinking is still important in the age of AI.", meaning:"AI 시대에도 비판적 사고는 중요하다.", words:[["critical thinking","비판적 사고"],["important","중요한"],["in the age of AI","AI 시대에"]]},
    {sentence:"Technology should support learning, not replace it.", meaning:"기술은 학습을 지원해야지 대체해서는 안 된다.", words:[["technology","기술"],["support","지원하다"],["replace","대체하다"]]},
    {sentence:"Personalized education can improve student engagement.", meaning:"개인화 교육은 학생 참여도를 향상시킬 수 있다.", words:[["personalized education","개인화 교육"],["improve","향상시키다"],["engagement","참여도"]]},
    {sentence:"Learning English opens opportunities around the world.", meaning:"영어를 배우면 전 세계의 기회가 열린다.", words:[["opportunity","기회"],["around the world","전 세계에"],["open opportunities","기회를 열다"]]}
  ]
};

function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function checkLevel(){
  let score = 0;
  for(let i=1;i<=6;i++){
    score += Number(document.getElementById('q'+i).value);
  }
  let level = score <= 2 ? "Beginner" : score <= 4 ? "Intermediate" : "Advanced";
  document.getElementById('levelResult').innerHTML =
    `Score: ${score}/6<br>Recommended Level: ${level}<br><br><button onclick="showPage('lessons');loadLesson('${level.toLowerCase()}')">Go to ${level} Lessons</button>`;
}

function speak(text){
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.9;
  speechSynthesis.speak(utter);
}

function loadLesson(level){
  const area = document.getElementById('lessonArea');
  area.innerHTML = `<h3>${level.charAt(0).toUpperCase()+level.slice(1)} Lessons</h3>`;
  lessons[level].forEach((item,idx)=>{
    area.innerHTML += `
      <div class="lesson-card">
        <button class="audio-btn" onclick="speak('${item.sentence.replace(/'/g, "\\'")}')">🔊 Listen</button>
        <h3>Sentence ${idx+1}</h3>
        <p><b>English:</b> ${item.sentence}</p>
        <p><b>Korean Translation:</b> ${item.meaning}</p>
        <p><b>Write your translation:</b></p>
        <textarea placeholder="Write your Korean translation here..."></textarea>
        <p><b>Key Vocabulary:</b></p>
        <ul>${item.words.map(w=>`<li><b>${w[0]}</b> = ${w[1]}</li>`).join('')}</ul>
      </div>`;
  });
}

function loadVocabulary(){
  const tbody = document.getElementById('vocabTable');
  let rows = "";
  Object.values(lessons).flat().forEach(item=>{
    item.words.forEach(w=>{
      rows += `<tr><td>${w[0]}</td><td>${w[1]}</td><td>${item.sentence}</td></tr>`;
    });
  });
  tbody.innerHTML = rows;
}

function quizAnswer(correct){
  document.getElementById('quizResult').textContent = correct ? "Correct! Great job." : "Try again. Check the vocabulary section.";
}

loadVocabulary();
loadLesson('beginner');
