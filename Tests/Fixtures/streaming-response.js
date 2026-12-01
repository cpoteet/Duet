window.startStreaming = (label, usesStatus = false, testID = null) => {
  document.getElementById("message").setAttribute("data-is-streaming", String(usesStatus));
  const controls = document.getElementById("controls");
  controls.replaceChildren();
  if (label !== null || testID !== null) {
    const button = document.createElement("button");
    if (label !== null) button.setAttribute("aria-label", label);
    if (testID !== null) button.setAttribute("data-testid", testID);
    controls.appendChild(button);
  }
};

window.finishStreaming = () => {
  document.getElementById("message").setAttribute("data-is-streaming", "false");
  document.getElementById("controls").replaceChildren();
};

// ChatGPT keeps composer controls mounted and hides the idle ones with the
// hidden attribute, so a finished response can leave its Stop button in the
// form, hidden, until the composer is rebuilt.
window.hideStreamingControl = (keepStreamingStatus = false) => {
  if (!keepStreamingStatus) document.getElementById("message").setAttribute("data-is-streaming", "false");
  for (const button of document.querySelectorAll("#controls button")) button.hidden = true;
};

// A wrapper with display: contents has no layout box of its own, so layout
// checks report it as not rendered even while its children are on screen.
window.setMessageDisplay = value => {
  document.getElementById("message").style.display = value;
};

window.setUnrelatedStop = enabled => {
  const controls = document.getElementById("unrelated-controls");
  controls.replaceChildren();
  if (enabled) {
    const button = document.createElement("button");
    button.setAttribute("aria-label", "Stop sharing");
    controls.appendChild(button);
  }
};
