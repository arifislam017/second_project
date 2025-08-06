
document.getElementById('backButton').addEventListener('click', function () {
    // console.log("You are Clicking");
    window.location.href = "index.html";

})

  function toggleAccordion(element) {
    const panelId = element.getAttribute("data-panel");
    const panel = document.getElementById(panelId);

    // সব প্যানেল লুকিয়ে ফেলি
    const allPanels = document.querySelectorAll('[id^="panel-"]');
    allPanels.forEach(function (p) {
      p.classList.add('hidden');
    });

    // ক্লিক করা প্যানেল দেখাও
    panel.classList.remove('hidden');
  }
