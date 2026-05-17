/*Карусель*/
document.addEventListener("DOMContentLoaded", () => {
  const scrollContainer = document.getElementById("ctaScrollContainer");
  const acquaintanceButtons = document.querySelectorAll(".acquaintance_button button");

  // Сопоставление классов кнопок и data-slide
  const roleMap = {
    "school-button": "school",
    "teacher-button": "teacher",
    "pupil-button": "pupil",
    "parent-button": "parent"
  };

  acquaintanceButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Определяем роль по классу кнопки
      for (let cls of Object.keys(roleMap)) {
        if (button.classList.contains(cls)) {
          const slideId = roleMap[cls];
          const targetSlide = scrollContainer.querySelector(`.cta-slide[data-slide="${slideId}"]`);
          if (targetSlide) {
            // Прокручиваем контейнер так, чтобы слайд оказался вверху видимой области
            targetSlide.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          break;
        }
      }
    });
  });
});

/*Кнопки*/
document.getElementById('goToTytor').addEventListener('click', function() {
  window.location.href = 'Tytor.html';  // добавили .html
});
document.getElementById('goToLessons').addEventListener('click', function(){
  window.location.href = 'course.html';
})
document.getElementById('goToGame').addEventListener('click',function(){
  window.location.href = 'gameLevel.html';
})
document.getElementById('enterOrRegistration').addEventListener('click', function() {
  window.location.href = 'enter.html';
});
document.getElementById('goToTeam').addEventListener('click', function() {
  window.location.href = 'team.html';
});
