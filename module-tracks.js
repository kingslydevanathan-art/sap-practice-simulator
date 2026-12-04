(() => {
  const tracks = [
    {
      id: "fico",
      name: "Financial Accounting & Controlling",
      summary: "Post and review financial documents, maintain G/L accounts, and explore cost accounting.",
      mission: "Post a balanced journal entry for company code 1000, then display the resulting document.",
      steps: ["Check that debit and credit totals match.", "Record the document number and review it in display mode."],
      transactions: [
        { code: "F-02", support: "Interactive" },
        { code: "FB50", support: "Interactive" },
        { code: "FB03", support: "Interactive" },
        { code: "FS00", support: "Interactive" },
        { code: "KS01", support: "Partial" },
      ],
    },
    {
      id: "mm",
      name: "Materials Management",
      summary: "Follow a procure-to-pay flow from a purchase requisition to invoice verification.",
      mission: "Create a purchase order, post its goods receipt, and review the supplier invoice flow.",
      steps: ["Start with an existing requisition or create one.", "Use the same purchase order when continuing through receipt and invoice."],
      transactions: [
        { code: "ME51N", support: "Partial" },
        { code: "ME21N", support: "Interactive" },
        { code: "MIGO", support: "Interactive" },
        { code: "MIRO", support: "Interactive" },
      ],
    },
    {
      id: "scm",
      name: "Supply Chain Management",
      summary: "Explore stock and requirements planning alongside outbound logistics.",
      mission: "Review material requirements, then trace how an outbound delivery fits the fulfillment flow.",
      steps: ["Compare stock and requirements before and after a planning run.", "Use a demo sales order when practicing delivery creation."],
      transactions: [
        { code: "MD04", support: "Reference only" },
        { code: "MD02", support: "Reference only" },
        { code: "VL01N", support: "Interactive" },
        { code: "MIGO", support: "Interactive" },
      ],
    },
    {
      id: "hcm",
      name: "Human Capital Management",
      summary: "Get oriented with personnel records, infotypes, and employee actions.",
      mission: "Look up employee 100001 and identify their department and position.",
      steps: ["Enter personnel number 100001 in the practice lookup.", "Record the department and position from the organizational assignment."],
      employeeRecords: [
        { number: "100001", name: "Alex Morgan", personnelArea: "1000 - North Office", department: "Finance", position: "Financial Analyst", costCenter: "4100", startDate: "2022-04-04" },
        { number: "100002", name: "Sam Taylor", personnelArea: "2000 - West Office", department: "Supply Chain", position: "Buyer", costCenter: "5200", startDate: "2021-08-16" },
        { number: "100003", name: "Jordan Lee", personnelArea: "1000 - North Office", department: "Human Resources", position: "HR Specialist", costCenter: "6100", startDate: "2023-02-13" },
      ],
      transactions: [
        { code: "PA20", support: "Reference only" },
        { code: "PA30", support: "Reference only" },
        { code: "PA40", support: "Reference only" },
      ],
    },
    {
      id: "abap",
      name: "ABAP Development",
      summary: "Navigate the development workbench, dictionary, and data browser.",
      mission: "Map a simple development workflow from a dictionary object to a report.",
      steps: ["Explore where table and data-element definitions are maintained.", "Compare the editor, object navigator, and data browser."],
      transactions: [
        { code: "SE11", support: "Reference only" },
        { code: "SE38", support: "Reference only" },
        { code: "SE80", support: "Reference only" },
        { code: "SE16N", support: "Reference only" },
      ],
    },
  ];

  const progressKey = "sap-learning-track-progress-v1";
  const style = document.createElement("style");
  style.textContent = `
    .sap-track-dialog{width:min(920px,94vw);max-height:88vh;padding:0;border:1px solid #7f9db9;border-radius:4px;color:#172b4d;background:#f2f5f8;box-shadow:0 18px 56px #001c3d66}
    .sap-track-dialog::backdrop{background:#071d35a8}
    .sap-track-dialog button{font:inherit}
    .sap-track-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:16px 20px;background:#174a7e;color:#fff}
    .sap-track-head h2{margin:0;font-size:18px}
    .sap-track-head p{margin:4px 0 0;color:#d9e8f5;font-size:12px}
    .sap-track-close{border:1px solid #ffffff80;border-radius:3px;background:transparent;color:#fff;padding:3px 9px}
    .sap-track-layout{display:grid;grid-template-columns:220px minmax(0,1fr);min-height:320px;max-height:calc(88vh - 74px)}
    .sap-track-list{padding:10px;border-right:1px solid #c7d1dc;background:#e8edf2;overflow:auto}
    .sap-track-tab{display:block;width:100%;margin:0 0 5px;padding:9px 10px;text-align:left;border:1px solid transparent;border-radius:3px;background:transparent;color:#20364d;cursor:pointer}
    .sap-track-tab:hover{background:#fff}
    .sap-track-tab[aria-selected="true"]{border-color:#a9c5df;background:#fff;color:#174a7e;font-weight:700}
    .sap-track-tab small{display:block;margin-top:3px;color:#687b8f;font-size:10px;font-weight:400}
    .sap-track-content{padding:18px 20px;overflow:auto}
    .sap-track-content h3{margin:0;color:#174a7e;font-size:17px}
    .sap-track-summary{margin:6px 0 16px;color:#52677c;font-size:13px;line-height:1.5}
    .sap-track-mission{padding:12px;border:1px solid #b7c8d8;border-left:4px solid #2877b9;background:#fff}
    .sap-track-mission strong,.sap-track-section-title{display:block;margin-bottom:5px;color:#174a7e;font-size:12px}
    .sap-track-mission p{margin:0;font-size:13px;line-height:1.5}
    .sap-track-steps{margin:10px 0 18px;padding-left:20px;color:#40556a;font-size:12px;line-height:1.7}
    .sap-track-codes{display:flex;flex-wrap:wrap;gap:7px}
    .sap-track-code{display:inline-flex;align-items:center;gap:7px;padding:6px 9px;border:1px solid #b7c8d8;border-radius:3px;background:#fff;color:#174a7e;cursor:pointer;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px}
    .sap-track-code:hover{border-color:#2877b9;background:#edf6fd}
    .sap-track-support{font-family:Arial,sans-serif;font-size:10px;color:#52677c}
    .sap-track-hcm{margin:16px 0;padding:12px;border:1px solid #b7c8d8;background:#fff}
    .sap-track-hcm h4{margin:0 0 4px;color:#174a7e;font-size:13px}
    .sap-track-hcm p{margin:0 0 10px;color:#52677c;font-size:11px;line-height:1.5}
    .sap-track-employee-form{display:flex;align-items:end;gap:8px;flex-wrap:wrap}
    .sap-track-employee-form label{display:grid;gap:4px;color:#40556a;font-size:11px}
    .sap-track-employee-form input{min-width:190px;padding:7px;border:1px solid #8da7bd;border-radius:3px;color:#172b4d;font:inherit}
    .sap-track-employee-form button{padding:7px 10px;border:1px solid #174a7e;border-radius:3px;background:#174a7e;color:#fff;cursor:pointer;font-size:11px}
    .sap-track-employee-result{margin-top:10px}
    .sap-track-employee-result table{width:100%;border-collapse:collapse;font-size:11px}
    .sap-track-employee-result th,.sap-track-employee-result td{padding:5px 7px;border:1px solid #d5dee7;text-align:left}
    .sap-track-employee-result th{width:38%;background:#edf2f6;color:#40556a;font-weight:600}
    .sap-track-employee-message{margin-top:9px!important;color:#9a3e26!important}
    .sap-track-employee-message:empty{display:none}
    .sap-track-complete{margin-top:18px;padding:7px 10px;border:1px solid #8da7bd;border-radius:3px;background:#e8edf2;color:#29425a;cursor:pointer;font-size:12px}
    .sap-track-complete[aria-pressed="true"]{border-color:#548d68;background:#e5f3e8;color:#28613c}
    .sap-track-status{min-height:18px;margin:9px 0 0;color:#9a3e26;font-size:12px}
    @media(max-width:600px){.sap-track-layout{grid-template-columns:1fr;max-height:calc(88vh - 74px)}.sap-track-list{display:flex;gap:5px;border-right:0;border-bottom:1px solid #c7d1dc}.sap-track-tab{flex:0 0 auto;width:auto;margin:0}.sap-track-tab small{display:none}.sap-track-content{padding:14px}}
  `;
  document.head.append(style);

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey) || "[]");
      return new Set(Array.isArray(saved) ? saved.filter((id) => tracks.some((track) => track.id === id)) : []);
    } catch {
      return new Set();
    }
  }

  function openTransaction(code, status) {
    const field = document.querySelector('input[placeholder="Enter transaction code..."]');
    const execute = document.querySelector('button[title="Execute (Enter)"]');
    if (!field || !execute) {
      status.textContent = "The command field is unavailable. Open the transaction from the SAP command field.";
      return;
    }

    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
    setValue.call(field, code);
    field.dispatchEvent(new Event("input", { bubbles: true }));
    execute.click();
    const dialog = document.querySelector(".sap-track-dialog");
    if (dialog) dialog.close();
  }

  function createDialog() {
    const dialog = document.createElement("dialog");
    dialog.className = "sap-track-dialog";
    dialog.setAttribute("aria-labelledby", "sap-track-title");

    const header = document.createElement("header");
    header.className = "sap-track-head";
    const heading = document.createElement("div");
    const title = document.createElement("h2");
    title.id = "sap-track-title";
    title.textContent = "Choose a practice track";
    const subtitle = document.createElement("p");
    subtitle.textContent = "Start with a business process, then launch its SAP transactions.";
    heading.append(title, subtitle);
    const close = document.createElement("button");
    close.className = "sap-track-close";
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", () => dialog.close());
    header.append(heading, close);

    const layout = document.createElement("div");
    layout.className = "sap-track-layout";
    const list = document.createElement("nav");
    list.className = "sap-track-list";
    list.setAttribute("aria-label", "SAP module tracks");
    const content = document.createElement("section");
    content.className = "sap-track-content";
    content.setAttribute("aria-live", "polite");
    layout.append(list, content);
    dialog.append(header, layout);
    document.body.append(dialog);

    let activeId = tracks[0].id;
    const completed = readProgress();

    function render() {
      list.replaceChildren();
      content.replaceChildren();

      tracks.forEach((track) => {
        const tab = document.createElement("button");
        tab.className = "sap-track-tab";
        tab.type = "button";
        tab.setAttribute("aria-pressed", String(track.id === activeId));
        tab.textContent = track.id.toUpperCase();
        const name = document.createElement("small");
        name.textContent = track.name;
        tab.append(name);
        tab.addEventListener("click", () => {
          activeId = track.id;
          render();
        });
        list.append(tab);
      });

      const track = tracks.find((item) => item.id === activeId);
      const name = document.createElement("h3");
      name.textContent = track.name;
      const summary = document.createElement("p");
      summary.className = "sap-track-summary";
      summary.textContent = track.summary;

      const mission = document.createElement("div");
      mission.className = "sap-track-mission";
      const missionTitle = document.createElement("strong");
      missionTitle.textContent = "Starter challenge";
      const missionText = document.createElement("p");
      missionText.textContent = track.mission;
      mission.append(missionTitle, missionText);

      const steps = document.createElement("ol");
      steps.className = "sap-track-steps";
      track.steps.forEach((step) => {
        const item = document.createElement("li");
        item.textContent = step;
        steps.append(item);
      });

      if (track.employeeRecords) {
        const sandbox = document.createElement("section");
        sandbox.className = "sap-track-hcm";
        const sandboxTitle = document.createElement("h4");
        sandboxTitle.textContent = "Employee lookup practice";
        const sandboxDescription = document.createElement("p");
        sandboxDescription.textContent = "Use this local demo record to practice reading an HCM organizational assignment. This does not change SAP simulation data.";
        const form = document.createElement("form");
        form.className = "sap-track-employee-form";
        const numberLabel = document.createElement("label");
        numberLabel.textContent = "Personnel number";
        const numberInput = document.createElement("input");
        numberInput.type = "search";
        numberInput.placeholder = "e.g. 100001";
        numberInput.setAttribute("aria-label", "Personnel number");
        numberLabel.append(numberInput);
        const lookup = document.createElement("button");
        lookup.type = "submit";
        lookup.textContent = "Find employee";
        form.append(numberLabel, lookup);
        const result = document.createElement("div");
        result.className = "sap-track-employee-result";
        const message = document.createElement("p");
        message.className = "sap-track-employee-message";
        message.setAttribute("role", "status");
        form.addEventListener("submit", (event) => {
          event.preventDefault();
          result.replaceChildren();
          const employee = track.employeeRecords.find((record) => record.number === numberInput.value.trim());
          if (!employee) {
            message.textContent = "No demo employee found. Try personnel number 100001, 100002, or 100003.";
            return;
          }

          message.textContent = "";
          const table = document.createElement("table");
          table.setAttribute("aria-label", `Organizational assignment for ${employee.name}`);
          const rows = [
            ["Personnel number", employee.number],
            ["Employee", employee.name],
            ["Personnel area", employee.personnelArea],
            ["Department", employee.department],
            ["Position", employee.position],
            ["Cost center", employee.costCenter],
            ["Start date", employee.startDate],
          ];
          rows.forEach(([label, value]) => {
            const row = table.insertRow();
            const heading = document.createElement("th");
            heading.scope = "row";
            heading.textContent = label;
            const cell = row.insertCell();
            cell.textContent = value;
            row.append(heading);
          });
          result.append(table);
        });
        sandbox.append(sandboxTitle, sandboxDescription, form, result, message);
        content.append(sandbox);
      }

      const transactionTitle = document.createElement("strong");
      transactionTitle.className = "sap-track-section-title";
      transactionTitle.textContent = "Transactions · select to open in the simulator";
      const codes = document.createElement("div");
      codes.className = "sap-track-codes";
      const status = document.createElement("p");
      status.className = "sap-track-status";
      status.setAttribute("role", "status");

      track.transactions.forEach(({ code, support }) => {
        const button = document.createElement("button");
        button.className = "sap-track-code";
        button.type = "button";
        button.setAttribute("aria-label", `Open ${code} (${support} support)`);
        const codeLabel = document.createElement("span");
        codeLabel.textContent = code;
        const supportLabel = document.createElement("span");
        supportLabel.className = "sap-track-support";
        supportLabel.textContent = support;
        button.append(codeLabel, supportLabel);
        button.addEventListener("click", () => openTransaction(code, status));
        codes.append(button);
      });

      const complete = document.createElement("button");
      complete.className = "sap-track-complete";
      complete.type = "button";
      complete.setAttribute("aria-pressed", String(completed.has(track.id)));
      complete.textContent = completed.has(track.id) ? "Completed ✓ · Mark incomplete" : "Mark track complete";
      complete.addEventListener("click", () => {
        if (completed.has(track.id)) completed.delete(track.id);
        else completed.add(track.id);
        complete.setAttribute("aria-pressed", String(completed.has(track.id)));
        complete.textContent = completed.has(track.id) ? "Completed ✓ · Mark incomplete" : "Mark track complete";
        try {
          localStorage.setItem(progressKey, JSON.stringify([...completed]));
          status.textContent = "";
        } catch {
          status.textContent = "Progress is marked for this session but could not be saved in browser storage.";
        }
      });

      content.append(name, summary, mission, steps, transactionTitle, codes, complete, status);
    }

    render();
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    dialog.showModal();
  }

  function installTrainingMenuItem() {
    const menuBar = document.querySelector(".bg-sap-menubar-bg");
    const helpButton = Array.from(menuBar?.querySelectorAll("button") || [])
      .find((element) => element.textContent.trim() === "Help");
    const helpMenu = helpButton?.parentElement.querySelector("div.absolute");
    if (!helpMenu || helpMenu.querySelector("#sap-learning-tracks-launcher")) return;

    const launcher = document.createElement("button");
    launcher.id = "sap-learning-tracks-launcher";
    launcher.className = "block w-full text-left px-3 py-1 hover:bg-sap-menuitem-hover text-[11px]";
    launcher.type = "button";
    launcher.textContent = "Learning Tracks";
    launcher.setAttribute("aria-haspopup", "dialog");
    launcher.addEventListener("click", () => {
      helpButton.click();
      createDialog();
    });
    helpMenu.append(launcher);
  }

  installTrainingMenuItem();
  new MutationObserver(installTrainingMenuItem).observe(document.body, { childList: true, subtree: true });
})();
