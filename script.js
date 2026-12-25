const form = document.getElementById('quiz-form');
const result = document.getElementById('result');
const bn = n => n.toLocaleString('bn-BD');

form.addEventListener('submit', event => {
  event.preventDefault();
  const answers = [...new FormData(form).values()];
  const total = form.querySelectorAll('fieldset').length;
  if (answers.length < total) {
    result.textContent = 'সবগুলো প্রশ্নের উত্তর দাও।';
    return;
  }
  const score = answers.filter(value => value === '1').length;
  result.textContent = `তুমি ${bn(total)}টির মধ্যে ${bn(score)}টি সঠিক উত্তর দিয়েছ।`;
});
