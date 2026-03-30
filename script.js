/* SCROLL ANIMATION */
const revealItems = document.querySelectorAll('.wv-tile');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('wv-show');
    }
  });
}, { threshold: 0.2 });

revealItems.forEach(item => {
  revealObserver.observe(item);
});
<script>
  document.querySelector('.wv-text').innerHTML =
    "© " + new Date().getFullYear() + " WebVibe Solutions. All rights reserved.";
</script>
