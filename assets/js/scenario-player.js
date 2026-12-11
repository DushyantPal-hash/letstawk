(function () {
  var scenarios = {
    "order-tracking": {
      title: "Order tracking & returns",
      category: "Retail",
      summary: "Retail · letstawk voice agent",
      steps: [
        "Verified the customer's order",
        "Shared delivery status and ETA",
        "Arranged a return pickup",
      ],
      script: [
        ["Customer", "Hi, could you check where my order 4821 is?"],
        [
          "Agent",
          "Of course. Your parcel is out for delivery today and is expected by 6 pm.",
        ],
        ["Customer", "Thanks. The jacket doesn't fit. Can I return it?"],
        [
          "Agent",
          "Certainly. I've arranged a pickup for tomorrow between 10 am and 1 pm. I'll send the return details by text.",
        ],
        ["Customer", "That works for me. That's everything."],
        [
          "Agent",
          "You're all set: pickup tomorrow, and your refund will be processed after the return is received. Thanks for calling, and have a lovely day.",
        ],
      ],
    },
    admissions: {
      title: "Admissions counselling",
      category: "Education",
      summary: "Education · letstawk voice agent",
      steps: [
        "Understood the course enquiry",
        "Shared the application deadline",
        "Booked a counsellor callback",
      ],
      script: [
        [
          "Student",
          "Hello, I'm interested in the business programme. Are applications still open?",
        ],
        [
          "Agent",
          "Yes. Applications are open until 30 June. Would you like to know what documents you'll need?",
        ],
        ["Student", "Yes, and could someone explain the fees?"],
        [
          "Agent",
          "You'll need your transcripts and proof of identity. I can book a counsellor to call you about fees. Is tomorrow at 11 am convenient?",
        ],
        ["Student", "Yes, please."],
        [
          "Agent",
          "Done. A counsellor will call tomorrow at 11 am. I'll send the appointment details by text. Thank you for your interest, and have a good day.",
        ],
      ],
    },
    "hotel-booking": {
      title: "Hotel reservations",
      category: "Travel",
      summary: "Travel · letstawk voice agent",
      steps: [
        "Checked dates and availability",
        "Confirmed the room and guest",
        "Sent booking details",
      ],
      script: [
        [
          "Guest",
          "Hi, do you have a double room for two people this Friday and Saturday?",
        ],
        [
          "Agent",
          "Let me check. Yes, a double room is available for two nights, with breakfast included.",
        ],
        ["Guest", "Great. Is parking available, and can you book it for me?"],
        [
          "Agent",
          "Parking is available at the hotel. I can hold the room while we confirm your name and contact number.",
        ],
        ["Guest", "It's Priya Shah. My number ends in 4821."],
        [
          "Agent",
          "Thank you, Priya. Your two-night stay is confirmed. I'll text your booking details and the hotel's address now. We look forward to welcoming you.",
        ],
      ],
    },
    "clinic-appointment": {
      title: "Clinic appointments",
      category: "Healthcare",
      summary: "Healthcare · letstawk voice agent",
      steps: [
        "Found a suitable appointment slot",
        "Confirmed the visit details",
        "Scheduled a reminder",
      ],
      script: [
        [
          "Patient",
          "Hello, I'd like to book a visit with Dr. Rao sometime this week.",
        ],
        [
          "Agent",
          "I can help with that. There is an opening on Thursday at 10:30 am or 3 pm. Which suits you?",
        ],
        ["Patient", "10:30, please."],
        [
          "Agent",
          "Certainly. May I have your name and a contact number for the appointment reminder?",
        ],
        ["Patient", "Anita Kumar. Please use the number I called from."],
        [
          "Agent",
          "You're booked with Dr. Rao for Thursday at 10:30 am. I'll send a reminder with the clinic address. Thank you for calling, and take care.",
        ],
      ],
    },
    "delivery-update": {
      title: "Delivery update",
      category: "Logistics",
      summary: "Logistics · letstawk voice agent",
      steps: [
        "Located the delivery",
        "Shared the revised arrival window",
        "Requested a driver callback",
      ],
      script: [
        ["Customer", "My package hasn't arrived. Can you check delivery 7305?"],
        [
          "Agent",
          "I can see it is delayed in transit. The latest estimate is tomorrow between 12 and 3 pm.",
        ],
        ["Customer", "I won't be home then. Can the driver call me first?"],
        [
          "Agent",
          "I'll add a request for the driver to call before arriving. Would you also like me to send the updated estimate by text?",
        ],
        ["Customer", "Yes, please do."],
        [
          "Agent",
          "Done. The driver callback request is noted, and the new delivery window is on its way by text. Thanks for letting us know, and have a good day.",
        ],
      ],
    },
    "bank-loan-enquiry": {
      title: "Bank loan enquiry",
      category: "Finance",
      summary: "Finance · letstawk voice agent",
      steps: [
        "Verified the outstanding balance",
        "Explained the payment options",
        "Scheduled a payment reminder",
      ],
      script: [
        [
          "Customer",
          "I have a question about my credit card statement. There's an charge I don't recognize.",
        ],
        [
          "Agent",
          "I can help with that. Let me pull up your account details and take a look at the transaction in question.",
        ],
        [
          "Customer",
          "I see it now. It was a charge for a service I didn't use.",
        ],
        [
          "Agent",
          "I understand your concern. I'll flag this for review and initiate a refund process. You should see the credit applied to your account within 5-7 business days.",
        ],
        ["Customer", "That's helpful. Is there anything else I need to do?"],
        [
          "Agent",
          "No, you're all set. The refund will be processed automatically, and you'll receive a confirmation email shortly. If you have any other questions, feel free to reach out.",
        ],
      ],
    },
    "credit-card-outstanding": {
      title: "Credit card outstanding",
      category: "Finance",
      summary: "Finance · letstawk voice agent",
      steps: [
        "Verified the outstanding balance",
        "Explained the payment options",
        "Scheduled a payment reminder",
      ],
      script: [
        [
          "Customer",
          "I have a question about my credit card statement. There's an charge I don't recognize.",
        ],
        [
          "Agent",
          "I can help with that. Let me pull up your account details and take a look at the transaction in question.",
        ],
        [
          "Customer",
          "I see it now. It was a charge for a service I didn't use.",
        ],
        [
          "Agent",
          "I understand your concern. I'll flag this for review and initiate a refund process. You should see the credit applied to your account within 5-7 business days.",
        ],
        ["Customer", "That's helpful. Is there anything else I need to do?"],
        [
          "Agent",
          "No, you're all set. The refund will be processed automatically, and you'll receive a confirmation email shortly. If you have any other questions, feel free to reach out.",
        ],
      ],
    },
  };
  var options = document.querySelectorAll(".scenario-option");
  var languageButtons = document.querySelectorAll(".scenario-language");
  var player = document.querySelector(".scenario-player");
  var audio = document.querySelector(".scenario-audio");
  var loadAudioButton = document.getElementById("scenario-load-audio");
  var audioStatus = document.getElementById("scenario-audio-status");
  var name = document.getElementById("scenario-name");
  var summary = document.getElementById("scenario-summary");
  var steps = document.getElementById("scenario-steps");
  var transcript = document.getElementById("scenario-transcript");
  if (!options.length || !player || !audio || !loadAudioButton || !audioStatus)
    return;

  var selectedScenario = "order-tracking";
  var selectedLanguage = "en";

  function showAudioStatus(message) {
    audio.hidden = true;
    audioStatus.hidden = false;
    audioStatus.textContent = message;
  }

  function selectScenario(id) {
    var scenario = scenarios[id];
    if (!scenario) return;
    selectedScenario = id;
    selectedLanguage = "en";
    name.textContent = scenario.title;
    summary.textContent = scenario.summary;

    options.forEach(function (option) {
      var isSelected = option.dataset.scenario === id;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-selected", String(isSelected));
    });

    languageButtons.forEach(function (button) {
      var isSelected = button.dataset.language === selectedLanguage;
      button.classList.toggle("is-active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    steps.replaceChildren();
    scenario.steps.forEach(function (text, index) {
      var item = document.createElement("li");
      var label = document.createElement("span");
      label.textContent = "Step " + (index + 1);
      item.appendChild(label);
      item.appendChild(document.createTextNode(text));
      steps.appendChild(item);
    });

    if (transcript) {
      transcript.replaceChildren();
      scenario.script.forEach(function (line) {
        var paragraph = document.createElement("p");
        var speaker = document.createElement("strong");
        speaker.textContent = line[0] + ": ";
        paragraph.appendChild(speaker);
        paragraph.appendChild(document.createTextNode(line[1]));
        transcript.appendChild(paragraph);
      });
    }

    resetRecording();
  }

  function getRecordingPath() {
    return (
      "assets/audio/scenarios/" +
      selectedScenario +
      "-" +
      selectedLanguage +
      ".mp3"
    );
  }

  function resetRecording() {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    audio.hidden = true;
    loadAudioButton.hidden = false;
    audioStatus.hidden = true;
    audioStatus.textContent = "";
    player.classList.remove("is-playing");
  }

  function loadRecording() {
    var filePath = getRecordingPath();
    audio.pause();
    audio.src = filePath;
    // showAudioStatus("Checking for " + filePath + "…");
    audio.load();
    var playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function (error) {
        if (error.name === "NotAllowedError") {
          audioStatus.hidden = false;
          audioStatus.textContent =
            "Recording is ready. Press play in the audio controls.";
        } else if (error.name !== "AbortError" && !audio.error) {
          audioStatus.hidden = false;
          audioStatus.textContent =
            "Unable to play this recording. Check that the MP3 is valid.";
        }
      });
    }
  }

  loadAudioButton.addEventListener("click", loadRecording);

  options.forEach(function (option) {
    option.addEventListener("click", function () {
      selectScenario(option.dataset.scenario);
    });
  });

  languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectedLanguage = button.dataset.language;
      languageButtons.forEach(function (languageButton) {
        var isSelected = languageButton === button;
        languageButton.classList.toggle("is-active", isSelected);
        languageButton.setAttribute("aria-pressed", String(isSelected));
      });
      resetRecording();
    });
  });

  audio.addEventListener("canplay", function () {
    if (audio.getAttribute("src") !== getRecordingPath()) return;
    audio.hidden = false;
    loadAudioButton.hidden = true;
    audioStatus.hidden = true;
  });
  audio.addEventListener("error", function () {
    if (audio.getAttribute("src") !== getRecordingPath()) return;
    showAudioStatus(
      "Recording not found. Add " + getRecordingPath() + " to enable playback.",
    );
  });
  audio.addEventListener("play", function () {
    player.classList.add("is-playing");
  });
  audio.addEventListener("pause", function () {
    player.classList.remove("is-playing");
  });
  audio.addEventListener("ended", function () {
    player.classList.remove("is-playing");
  });

  selectScenario(selectedScenario);
})();
