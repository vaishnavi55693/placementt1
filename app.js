const statusBadge = document.getElementById("statusBadge");
const stateMessage = document.getElementById("stateMessage");
const startProgressButton = document.getElementById("startProgress");
const markShippedButton = document.getElementById("markShipped");
const copyPromptButton = document.getElementById("copyPrompt");
const promptBox = document.getElementById("promptBox");
const copyFeedback = document.getElementById("copyFeedback");
const proofFeedback = document.getElementById("proofFeedback");

const proofPairs = [
  { checkId: "uiBuiltCheck", proofId: "uiBuiltProof", label: "UI Built" },
  { checkId: "logicWorkingCheck", proofId: "logicWorkingProof", label: "Logic Working" },
  { checkId: "testPassedCheck", proofId: "testPassedProof", label: "Test Passed" },
  { checkId: "deployedCheck", proofId: "deployedProof", label: "Deployed" }
];

function updateStatus(text, className, message) {
  statusBadge.textContent = text;
  statusBadge.className = `status-badge ${className}`;
  stateMessage.textContent = message;
}

startProgressButton.addEventListener("click", () => {
  updateStatus(
    "In Progress",
    "status-in-progress",
    "Work is in progress. Keep scope tight and validate each output before proceeding."
  );
});

markShippedButton.addEventListener("click", () => {
  updateStatus(
    "Shipped",
    "status-shipped",
    "Step shipped. Confirm all checklist proof fields are complete and specific."
  );
});

copyPromptButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptBox.value);
    copyFeedback.textContent = "Prompt copied. Paste it into your build workflow.";
  } catch {
    copyFeedback.textContent = "Copy failed. Select the prompt manually and copy again.";
  }
});

proofPairs.forEach(({ checkId, proofId, label }) => {
  const checkbox = document.getElementById(checkId);
  const proofInput = document.getElementById(proofId);

  checkbox.addEventListener("change", () => {
    if (!checkbox.checked) {
      proofFeedback.textContent = "";
      return;
    }

    if (proofInput.value.trim().length === 0) {
      checkbox.checked = false;
      proofFeedback.textContent = `${label} needs proof before it can be marked complete. Add a link or short note.`;
      proofInput.focus();
      return;
    }

    proofFeedback.textContent = `${label} marked complete with proof.`;
  });

  proofInput.addEventListener("input", () => {
    if (proofFeedback.textContent) {
      proofFeedback.textContent = "";
    }
  });
});
