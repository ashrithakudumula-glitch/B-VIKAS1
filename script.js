// LAYER 1: ACCESS
function initiateMFA() {
    const input = document.getElementById('aadhaarInput').value;
    if(input.length < 12) { alert("Please enter a valid 12-digit ID."); return; }
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.remove('hidden');
    startCamera();
}

async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        document.getElementById('webcam').srcObject = stream;
    } catch (err) { alert("Camera required for Biometric Layer."); }
}

function completeBiometrics() {
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.remove('hidden');
    const stream = document.getElementById('webcam').srcObject;
    if(stream) stream.getTracks().forEach(track => track.stop());
}

// LAYER 2 & 3: VERIFICATION
function showEcosystem() {
    document.getElementById('step3').classList.add('hidden');
    document.getElementById('step4').classList.remove('hidden');
    runVerification();
}

function runVerification() {
    const nodes = ['node-digilocker', 'node-itr', 'node-umang'];
    nodes.forEach((id, i) => {
        setTimeout(() => {
            document.getElementById(id).innerHTML = `${id.split('-')[1].toUpperCase()} : <span style="color:#10b981">✓ Verified</span>`;
            if(i === 2) document.getElementById('zkp-box').classList.remove('hidden');
        }, 1000 * (i + 1));
    });
}

// LAYER 4 & 5: INTEGRITY & INSIGHT (The "Generate Report" Trigger)
function generateFinalReport() {
    console.log("Generating Final Report..."); // Debug log
    document.getElementById('step4').classList.add('hidden');
    document.getElementById('step5').classList.remove('hidden');

    // Formula: Risk = (ReportCount * 0.5) + (Inconsistency * 0.3) + (IdentityAge * 0.2)
    const reports = 0;
    const inconsistency = 0.1;
    const idAge = 0.9;

    const riskScore = (reports * 0.5) + (inconsistency * 0.3) + (idAge * 0.2);
    const trustPercent = Math.round((1 - riskScore) * 100);

    setTimeout(() => {
        document.getElementById('riskValue').innerText = trustPercent + "%";
        document.querySelector('#calc-reports .val').innerText = reports;
        document.querySelector('#calc-claims .val').innerText = inconsistency;
        document.querySelector('#calc-age .val').innerText = idAge;
        document.getElementById('ledger-hash').innerText = "HASH: 0x" + Math.random().toString(16).slice(2, 12).toUpperCase() + "...SUCCESS";
    }, 500);
}