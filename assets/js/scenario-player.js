(function () {
  var scenarios = {
    "credit-card-outstanding": {
      title: "Credit card outstanding",
      summary: "Finance · letstawk voice agent",
      steps: [
        "Verified the outstanding balance",
        "Explained the payment options",
        "Scheduled a payment reminder",
      ],
    },
    "order-tracking": {
      title: "Order tracking & returns",
      summary: "Retail · letstawk voice agent",
      steps: [
        "Verified the customer's order",
        "Shared delivery status and ETA",
        "Arranged a return pickup",
      ],
    },
    admissions: {
      title: "Admissions counselling",
      summary: "Education · letstawk voice agent",
      steps: [
        "Understood the course enquiry",
        "Shared the application deadline",
        "Booked a counsellor callback",
      ],
    },
    "hotel-booking": {
      title: "Hotel reservations",
      summary: "Travel · letstawk voice agent",
      steps: [
        "Checked dates and availability",
        "Confirmed the room and guest",
        "Sent booking details",
      ],
    },
    "clinic-appointment": {
      title: "Clinic appointments",
      summary: "Healthcare · letstawk voice agent",
      steps: [
        "Found a suitable appointment slot",
        "Confirmed the visit details",
        "Scheduled a reminder",
      ],
    },
    "delivery-update": {
      title: "Delivery update",
      summary: "Logistics · letstawk voice agent",
      steps: [
        "Located the delivery",
        "Shared the revised arrival window",
        "Requested a driver callback",
      ],
    },
    "bank-loan-enquiry": {
      title: "Bank loan enquiry",
      summary: "Finance · letstawk voice agent",
      steps: [
        "Verified the outstanding balance",
        "Explained the payment options",
        "Scheduled a payment reminder",
      ],
    },
    "real-estate": {
      title: "Property enquiry & site visit",
      summary: "Real estate · letstawk voice agent",
      steps: [
        "Understood the property requirement",
        "Shared pricing and possession details",
        "Scheduled a site visit",
      ],
    },
    bfsi: {
      title: "Fixed deposit enquiry",
      summary: "BFSI · letstawk voice agent",
      steps: [
        "Explained tenures and interest rates",
        "Shared minimum amount and KYC norms",
        "Requested a relationship manager callback",
      ],
    },
    "lead-qualification": {
      title: "Lead Qualification",
      summary: "Sales · letstawk voice agent",
      steps: [
        "Asked qualifying questions",
        "Captured budget and timeline",
        "Routed the lead to sales",
      ],
    },
    "customer-support": {
      title: "Customer Support",
      summary: "Support · letstawk voice agent",
      steps: [
        "Identified the customer issue",
        "Provided a resolution or ticket",
        "Confirmed the next steps",
      ],
    },
    "appointment-booking": {
      title: "Appointment Booking",
      summary: "Scheduling · letstawk voice agent",
      steps: [
        "Checked calendar availability",
        "Booked the requested time slot",
        "Sent a confirmation message",
      ],
    },
    "order-confirmation": {
      title: "Order Confirmation",
      summary: "Retail · letstawk voice agent",
      steps: [
        "Confirmed the order details",
        "Verified the delivery address",
        "Sent the confirmation receipt",
      ],
    },
    "cart-recovery": {
      title: "Cart Recovery",
      summary: "E-commerce · letstawk voice agent",
      steps: [
        "Reminded the customer of the cart",
        "Offered assistance or a discount",
        "Completed the purchase link",
      ],
    },
    "payment-reminders": {
      title: "Payment Reminders",
      summary: "Finance · letstawk voice agent",
      steps: [
        "Confirmed the payment due date",
        "Shared secure payment options",
        "Set up a follow-up reminder",
      ],
    },
    "feedback-surveys": {
      title: "Feedback & Surveys",
      summary: "Insights · letstawk voice agent",
      steps: [
        "Asked rating and feedback questions",
        "Recorded the customer responses",
        "Thanked the customer and closed",
      ],
    },
    "event-promotions": {
      title: "Event Promotions",
      summary: "Marketing · letstawk voice agent",
      steps: [
        "Shared event details and dates",
        "Checked the customer's interest",
        "Registered the attendee",
      ],
    },
  };

  var options = document.querySelectorAll(".scenario-option");
  var list = document.querySelector(".scenario-list");
  var languageButtons = document.querySelectorAll(".scenario-language");
  var player = document.querySelector(".scenario-player");
  var audio = document.querySelector(".scenario-audio");
  var loadAudioButton = document.getElementById("scenario-load-audio");
  var audioStatus = document.getElementById("scenario-audio-status");
  var name = document.getElementById("scenario-name");
  var summary = document.getElementById("scenario-summary");
  var steps = document.getElementById("scenario-steps");

  if (
    !options.length ||
    !list ||
    !player ||
    !audio ||
    !loadAudioButton ||
    !audioStatus ||
    !name ||
    !summary ||
    !steps
  ) {
    return;
  }

  // Respect whichever option is marked is-selected in the HTML; fall back to the first option.
  var preselected = document.querySelector(".scenario-option.is-selected");
  var selectedScenario = preselected
    ? preselected.dataset.scenario
    : options[0].dataset.scenario;
  var selectedLanguage = "en";

  function showAudioStatus(message) {
    audio.hidden = true;
    audioStatus.hidden = false;
    audioStatus.textContent = message;
  }

  function scrollOptionIntoList(option) {
    if (!option || !list) return;

    var listRect = list.getBoundingClientRect();
    var optionRect = option.getBoundingClientRect();

    // If option is above the visible list area
    if (optionRect.top < listRect.top) {
      list.scrollTop -= listRect.top - optionRect.top + 8;
    }
    // If option is below the visible list area
    else if (optionRect.bottom > listRect.bottom) {
      list.scrollTop += optionRect.bottom - listRect.bottom + 8;
    }
  }

  function selectScenario(id, shouldScroll) {
    var scenario = scenarios[id];
    if (!scenario) return;
    selectedScenario = id;
    selectedLanguage = "en";
    name.textContent = scenario.title;
    summary.textContent = scenario.summary;

    var selectedOption = null;

    options.forEach(function (option) {
      var isSelected = option.dataset.scenario === id;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-selected", String(isSelected));
      if (isSelected) selectedOption = option;
    });

    if (shouldScroll && selectedOption) {
      requestAnimationFrame(function () {
        scrollOptionIntoList(selectedOption);
      });
    }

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
      selectScenario(option.dataset.scenario, true);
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

  selectScenario(selectedScenario, true);
})();
