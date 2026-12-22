// An in-page example only. No form is submitted and no data leaves the page.
const preview = document.querySelector('.app-sample');
if (preview) {
  const showDay = () => {
    preview.querySelector('output').value = preview.querySelector('input:checked').value;
  };
  preview.addEventListener('change', showDay);
  showDay();
}
