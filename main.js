 let totalSeconds = 60 * 60; //
    const timerDisplay = document.getElementById("timerDisplay");
    const message = document.getElementById("message");

    function updateDisplay(seconds) {
      let hrs = Math.floor(seconds / 3600);
      let mins = Math.floor((seconds % 3600) / 60);
      let secs = seconds % 60;

      let display = 
        `${hrs.toString().padStart(2,'0')}:` +
        `${mins.toString().padStart(2,'0')}:` +
        `${secs.toString().padStart(2,'0')}`;
      timerDisplay.textContent = display;
    }

    updateDisplay(totalSeconds); 

    const interval = setInterval(() => {
      totalSeconds--;

      updateDisplay(totalSeconds);


      if (totalSeconds === 30 * 60) {
        message.textContent = "⚠️ Залишилось менше половини часу!";
      }

      if (totalSeconds <= 0) {
        clearInterval(interval);
        message.textContent = "⏰ Час вийшов!";
      }
    }, 1000);