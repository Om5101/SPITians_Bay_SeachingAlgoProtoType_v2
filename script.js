// Area and Amenity names (customize as needed)
const AREA_NAMES = [
  "Near Andheri station", "Azad Nagar", "Versoa", "DN Nagar", "Other Areas"
];
const AMENITY_NAMES = [
  "WiFi", "Laundry", "AC", "Food", "Parking", "Security", "Fridge", "Gym"
];
const AMENITY_ICONS = [
  "📶", "🧺", "❄️", "🍽️", "🚗", "🔒", "🧊", "🏋️"
];
const AREA_ICONS = [
  "🚉", "🏙️", "🏖️", "🏢", "📍"
];

// ------------------------------
// Validation and Scoring Helpers
// ------------------------------

function validateInputs({
  preferredRent,
  preferredDistance,
  preferredBeds,
  rentWeight,
  distanceWeight,
  areaWeight,
  amenitiesWeight,
  bedsWeight,
  areaPrefs
}) {
  if (preferredRent <= 0) return "RENT VALUE (INR) must be greater than 0!";
  if (preferredDistance <= 0) return "Distance from College (in Kms) must be greater than 0!";
  if (preferredBeds <= 0) return "Students/Room must be greater than 0!";

  const totalWeightage = rentWeight + distanceWeight + areaWeight + amenitiesWeight + bedsWeight;
  if (totalWeightage !== 100) return `Total importance must be 100. Current total: ${totalWeightage}`;

  const areaPrefSet = new Set(areaPrefs);
  if (areaPrefSet.size !== areaPrefs.length) return "No two areas can have the same preference number!";

  return "";
}

function boundScore(score, maxWeight) {
  return Math.max(0, Math.min(maxWeight, score));
}

function calculateRentScore({ preferredRent, rentWeight, pgRent }) {
  const half = rentWeight / 2;
  if (pgRent === preferredRent) return half;
  if (pgRent > preferredRent * 2) return 0;
  const score = half + ((preferredRent - pgRent) / preferredRent) * half;
  return boundScore(score, rentWeight);
}

function calculateDistanceScore({ preferredDistance, distanceWeight, pgDistance }) {
  const half = distanceWeight / 2;
  if (pgDistance === preferredDistance) return half;
  if (pgDistance > preferredDistance * 2) return 0;
  const score = half + ((preferredDistance - pgDistance) / preferredDistance) * half;
  return boundScore(score, distanceWeight);
}

function calculateBedsScore({ preferredBeds, bedsWeight, pgBeds }) {
  const half = bedsWeight / 2;
  if (pgBeds === preferredBeds) return half;
  if (pgBeds > preferredBeds * 2) return 0;
  const score = half + ((preferredBeds - pgBeds) / preferredBeds) * half;
  return boundScore(score, bedsWeight);
}

function calculateAreaScore({ areaWeight, areaPreference }) {
  const raw = areaWeight * ((6 - areaPreference) / 5);
  return boundScore(raw, areaWeight);
}

function calculateAmenitiesScore({ amenitiesWeight, amenityPrefs, pgAmenities }) {
  const userYesAmenities = amenityPrefs.map((v, i) => v ? i + 1 : null).filter(x => x !== null);
  const matchCount = userYesAmenities.filter(a => pgAmenities.includes(a)).length;
  const totalAmenities = AMENITY_NAMES.length;
  const score = amenitiesWeight * (matchCount / totalAmenities);
  return boundScore(score, amenitiesWeight);
}

// 20 Example PG Listings (simulate DB)
const pgListings = [
  { name: "PG 1", rent: 10000, distance: 5, area: 1, gender: "Male", amenities: [1,3,4,5,6], bedsPerRoom: 4, note: "Metro station ke paas hai, office jane ke liye perfect!", contributor: "Rahul Sharma", branch: "CS", year: "3rd Year", address: "Near Andheri Station, Mumbai" },
  { name: "PG 2", rent: 9000, distance: 4, area: 2, gender: "Male", amenities: [2,3,5,7], bedsPerRoom: 3, note: "Shanti wala area hai, padhai ke liye perfect!", contributor: "Amit Patel", branch: "IT", year: "4th Year", address: "Azad Nagar, Andheri West" },
  { name: "PG 3", rent: 12000, distance: 6, area: 3, gender: "Female", amenities: [1,4,6,8], bedsPerRoom: 2, note: "Versova beach walking distance pe hai, sunset dekhne ka mazza!", contributor: "Priya Singh", branch: "ENTC", year: "2nd Year", address: "Versova Beach Road, Mumbai" },
  { name: "PG 4", rent: 8000, distance: 3, area: 4, gender: "Male", amenities: [2,5,6,7], bedsPerRoom: 5, note: "Budget friendly hai but thoda crowded, bargaining sikho!", contributor: "Vikram Kumar", branch: "MCA", year: "1st Year", address: "DN Nagar, Andheri East" },
  { name: "PG 5", rent: 11000, distance: 7, area: 5, gender: "Male", amenities: [1,3,4,8], bedsPerRoom: 2, note: "Students ke liye perfect hai, basic amenities hai.", contributor: "Suresh Reddy", branch: "CS", year: "3rd Year", address: "Other Areas, Mumbai" },
  { name: "PG 6", rent: 9500, distance: 2, area: 1, gender: "Female", amenities: [2,4,5,7], bedsPerRoom: 3, note: "Girls ke liye safe hai, market ke paas hai.", contributor: "Neha Gupta", branch: "IT", year: "4th Year", address: "Near Andheri Station, Mumbai" },
  { name: "PG 7", rent: 10500, distance: 5, area: 2, gender: "Male", amenities: [1,2,3,6], bedsPerRoom: 4, note: "Clean and well maintained hai, best chaat milte hain!", contributor: "Rajesh Verma", branch: "ENTC", year: "2nd Year", address: "Azad Nagar, Andheri West" },
  { name: "PG 8", rent: 8500, distance: 4, area: 3, gender: "Male", amenities: [3,5,7,8], bedsPerRoom: 6, note: "Budget friendly hai, basic facilities hai.", contributor: "Manoj Tiwari", branch: "MCA", year: "1st Year", address: "Versova Beach Road, Mumbai" },
  { name: "PG 9", rent: 11500, distance: 6, area: 4, gender: "Female", amenities: [1,4,6,7], bedsPerRoom: 2, note: "Security acchi hai, peaceful locality hai.", contributor: "Anjali Desai", branch: "CS", year: "3rd Year", address: "DN Nagar, Andheri East" },
  { name: "PG 10", rent: 10000, distance: 3, area: 5, gender: "Male", amenities: [2,5,8], bedsPerRoom: 5, note: "Bus stop ke paas hai, helpful staff hai.", contributor: "Karan Malhotra", branch: "IT", year: "4th Year", address: "Other Areas, Mumbai" },
  { name: "PG 11", rent: 9000, distance: 2, area: 1, gender: "Male", amenities: [1,3,4,6], bedsPerRoom: 3, note: "Affordable hai but rooms chote hain.", contributor: "Deepak Joshi", branch: "ENTC", year: "2nd Year", address: "Near Andheri Station, Mumbai" },
  { name: "PG 12", rent: 12000, distance: 7, area: 2, gender: "Female", amenities: [2,4,5,7], bedsPerRoom: 2, note: "Premium amenities hai but thoda pricey hai.", contributor: "Pooja Sharma", branch: "MCA", year: "1st Year", address: "Azad Nagar, Andheri West" },
  { name: "PG 13", rent: 8000, distance: 5, area: 3, gender: "Male", amenities: [1,2,3,8], bedsPerRoom: 4, note: "Students ke liye perfect hai, friendly environment hai.", contributor: "Arun Singh", branch: "CS", year: "3rd Year", address: "Versova Beach Road, Mumbai" },
  { name: "PG 14", rent: 11000, distance: 4, area: 4, gender: "Male", amenities: [3,5,6,7], bedsPerRoom: 6, note: "Spacious hai but station se thoda door hai.", contributor: "Ravi Kumar", branch: "IT", year: "4th Year", address: "DN Nagar, Andheri East" },
  { name: "PG 15", rent: 9500, distance: 6, area: 5, gender: "Female", amenities: [1,4,7,8], bedsPerRoom: 2, note: "Nice view hai, good ventilation hai.", contributor: "Sunita Patel", branch: "ENTC", year: "2nd Year", address: "Other Areas, Mumbai" },
  { name: "PG 16", rent: 10500, distance: 3, area: 1, gender: "Female", amenities: [2,5,6,8], bedsPerRoom: 5, note: "Working women ke liye perfect hai.", contributor: "Lakshmi Devi", branch: "MCA", year: "1st Year", address: "Near Andheri Station, Mumbai" },
  { name: "PG 17", rent: 8500, distance: 2, area: 2, gender: "Male", amenities: [1,3,4,7], bedsPerRoom: 3, note: "Affordable hai but amenities kam hain.", contributor: "Ganesh Rao", branch: "CS", year: "3rd Year", address: "Azad Nagar, Andheri West" },
  { name: "PG 18", rent: 11500, distance: 7, area: 3, gender: "Female", amenities: [2,4,5,8], bedsPerRoom: 2, note: "Premium hai but market se thoda door hai.", contributor: "Meera Iyer", branch: "IT", year: "4th Year", address: "Versova Beach Road, Mumbai" },
  { name: "PG 19", rent: 10000, distance: 5, area: 4, gender: "Male", amenities: [1,2,3,7], bedsPerRoom: 4, note: "IT professionals ke liye perfect hai.", contributor: "Siddharth Mehta", branch: "ENTC", year: "2nd Year", address: "DN Nagar, Andheri East" },
  { name: "PG 20", rent: 9000, distance: 4, area: 5, gender: "Male", amenities: [3,5,6,8], bedsPerRoom: 6, note: "Budget option hai, basic facilities hai.", contributor: "Aditya Shah", branch: "MCA", year: "1st Year", address: "Other Areas, Mumbai" },
  { name: "PG 21", rent: 10500, distance: 6, area: 3, gender: "Male", amenities: [3,5,7,8], bedsPerRoom: 3, note: "Versova beach walking distance pe hai, premium amenities hai!", contributor: "Rahul Verma", branch: "CS", year: "3rd Year", address: "Versova Beach Road, Mumbai" }
];

function createPrefDropdowns() {
  // Area Preferences
  const areaPrefsContainer = document.getElementById('areaPrefsContainer');
  areaPrefsContainer.innerHTML = '';
  AREA_NAMES.forEach((area, i) => {
    const row = document.createElement('div');
    row.className = 'area-pref-row';
    // Area name (with icon)
    const areaLabel = document.createElement('span');
    areaLabel.innerHTML = AREA_ICONS[i] + ' ' + area;
    // Preference select (editable, default value set)
    const prefSelect = document.createElement('select');
    prefSelect.id = `areaPref${i+1}`;
    for (let j = 1; j <= 5; j++) {
      const o = document.createElement('option');
      o.value = j;
      o.textContent = j;
      // Set unique default values: 1,2,3,4,5 for each area
      if (j === (i+1)) o.selected = true;
      prefSelect.appendChild(o);
    }
    row.appendChild(areaLabel);
    row.appendChild(document.createTextNode(' '));
    row.appendChild(prefSelect);
    areaPrefsContainer.appendChild(row);
  });

  // Amenity Preferences (Yes/No checkboxes)
  const amenityPrefsContainer = document.getElementById('amenityPrefsContainer');
  amenityPrefsContainer.innerHTML = '';
  AMENITY_NAMES.forEach((amenity, i) => {
    const row = document.createElement('div');
    row.className = 'amenity-pref-row';
    // Amenity name (with icon)
    const amenityLabel = document.createElement('span');
    amenityLabel.innerHTML = AMENITY_ICONS[i] + ' ' + amenity;
    // Yes/No checkbox
    const yesNo = document.createElement('input');
    yesNo.type = 'checkbox';
    yesNo.id = `amenityPref${i+1}`;
    yesNo.checked = (i < 3); // Default: first 3 checked
    row.appendChild(amenityLabel);
    row.appendChild(document.createTextNode(' '));
    row.appendChild(yesNo);
    amenityPrefsContainer.appendChild(row);
  });
}

function getAreaPrefs() {
  return AREA_NAMES.map((_, i) => Number(document.getElementById(`areaPref${i+1}`).value));
}
function getAmenityPrefs() {
  // Returns array of booleans (true if checked)
  return AMENITY_NAMES.map((_, i) => document.getElementById(`amenityPref${i+1}`).checked);
}

function getColorClass(type, userVal, pgVal, areaPref) {
  if (type === 'rent' || type === 'distance') {
    // Lower is better
    if (pgVal < userVal) return 'pg-green';
    if (pgVal > userVal) return 'pg-red';
    return '';
  }
  if (type === 'beds') {
    // Lower is better
    if (pgVal < userVal) return 'pg-green';
    if (pgVal > userVal) return 'pg-red';
    return '';
  }
  if (type === 'area') {
    // areaPref: 1/2 green, 3/4 yellow, 5 red
    if (areaPref === 1 || areaPref === 2) return 'pg-green';
    if (areaPref === 3 || areaPref === 4) return 'pg-yellow';
    if (areaPref === 5) return 'pg-red';
    return '';
  }
  return '';
}

function ordinal(n) {
  if (n === 1) return '1st';
  if (n === 2) return '2nd';
  if (n === 3) return '3rd';
  return n + 'th';
}

function calculateScores() {
  const preferredRent = Number(document.getElementById('preferredRent').value);
  const rentWeight = Number(document.getElementById('rentWeight').value);
  const preferredDistance = Number(document.getElementById('preferredDistance').value);
  const distanceWeight = Number(document.getElementById('distanceWeight').value);
  const areaWeight = Number(document.getElementById('areaWeight').value);
  const preferredGender = document.getElementById('preferredGender').value;
  const amenitiesWeight = Number(document.getElementById('amenitiesWeight').value);
  const preferredBeds = Number(document.getElementById('preferredBeds').value);
  const bedsWeight = Number(document.getElementById('bedsWeight').value);

  const areaPrefs = getAreaPrefs();
  const amenityPrefs = getAmenityPrefs();

  // Centralized validation
  const validationError = validateInputs({
    preferredRent,
    preferredDistance,
    preferredBeds,
    rentWeight,
    distanceWeight,
    areaWeight,
    amenitiesWeight,
    bedsWeight,
    areaPrefs
  });
  if (validationError) {
    alert(validationError);
    return;
  }

  // Show loading effect
  const loadingEffect = document.getElementById('loadingEffect');
  const resultsList = document.getElementById('resultsList');
  if (loadingEffect) loadingEffect.style.display = 'flex';
  if (resultsList) resultsList.style.display = 'none';

  // Calculate and display total importance selected
  const totalWeightage = rentWeight + distanceWeight + areaWeight + amenitiesWeight + bedsWeight;
  const weightageDisplay = document.getElementById('weightageRemaining');
  if (weightageDisplay) {
    weightageDisplay.textContent = `Total Importance (%) Selected: ${totalWeightage}%`;
    weightageDisplay.className = totalWeightage === 100 ? 'weightage-ok' : 'weightage-warning';
  }


  let pgResults = [];

  pgListings.forEach(pg => {
    // Gender check - strict match, no score calculation
    if (pg.gender !== preferredGender) return;

    // 1. Rent Score
    const rentScore = calculateRentScore({ preferredRent, rentWeight, pgRent: pg.rent });

    // 2. Distance Score
    const distanceScore = calculateDistanceScore({ preferredDistance, distanceWeight, pgDistance: pg.distance });

    // 3. Students/Room Score
    const bedsScore = calculateBedsScore({ preferredBeds, bedsWeight, pgBeds: pg.bedsPerRoom });

    // 4. Locality Score
    const areaScore = calculateAreaScore({ areaWeight, areaPreference: areaPrefs[pg.area - 1] });

    // 5. Amenities Score
    const amenitiesScore = calculateAmenitiesScore({ amenitiesWeight, amenityPrefs, pgAmenities: pg.amenities });

    // Total Score (must be between 0 to 100 inclusive)
    let totalScore = rentScore + distanceScore + areaScore + amenitiesScore + bedsScore;
    totalScore = Math.max(0, Math.min(100, totalScore));

    // Store PG result with score for sorting
    pgResults.push({
      pg: pg,
      totalScore: totalScore,
      rentScore: rentScore,
      distanceScore: distanceScore,
      areaScore: areaScore,
      amenitiesScore: amenitiesScore,
      bedsScore: bedsScore
    });
  });

  // Sort PGs by total score (highest first)
  pgResults.sort((a, b) => b.totalScore - a.totalScore);

  // Generate HTML for sorted results
  let resultsHTML = '';
  pgResults.forEach(result => {
    const pg = result.pg;
    resultsHTML += `
      <div class="pg-card">
        <div class="pg-title">${pg.name} <span class="area-name">${AREA_NAMES[pg.area-1]}</span></div>
        <div class="contributor-info">
          <span class="contributor-name">PG Contributor: ${pg.contributor}</span>
          <span class="contributor-branch">🎓 ${pg.branch} - ${pg.year}</span>
        </div>
                  <div class="score-table-wrap">
          <table class="score-table">
            <thead><tr><th>Parameter Type</th><th>Your Expectation</th><th>What PG Has</th><th class="score-column" style="display: none;">Score/Importance Given</th></tr></thead>
            <tbody>
              <tr><td>Rent</td><td>${preferredRent}</td><td class="${getColorClass('rent', preferredRent, pg.rent)}">${pg.rent}</td><td class="score-column" style="display: none;">${result.rentScore.toFixed(1)}/${rentWeight}</td></tr>
              <tr><td>Distance from College</td><td>${preferredDistance} km</td><td class="${getColorClass('distance', preferredDistance, pg.distance)}">${pg.distance} km</td><td class="score-column" style="display: none;">${result.distanceScore.toFixed(1)}/${distanceWeight}</td></tr>
              <tr><td>Locality</td><td>${ordinal(areaPrefs[pg.area-1])} preference matched</td><td class="${getColorClass('area', null, null, areaPrefs[pg.area-1])}">${AREA_NAMES[pg.area-1]}</td><td class="score-column" style="display: none;">${result.areaScore.toFixed(1)}/${areaWeight}</td></tr>
              <tr><td>Students/Room</td><td>${preferredBeds}</td><td class="${getColorClass('beds', preferredBeds, pg.bedsPerRoom)}">${pg.bedsPerRoom}</td><td class="score-column" style="display: none;">${result.bedsScore.toFixed(1)}/${bedsWeight}</td></tr>
              <tr><td>Amenities</td><td>${AMENITY_NAMES.map((name, i) => amenityPrefs[i] ? name : '').filter(Boolean).join(', ') || 'None'}</td><td>${pg.amenities.map(i => AMENITY_NAMES[i-1]).join(', ')}</td><td class="score-column" style="display: none;">${result.amenitiesScore.toFixed(1)}/${amenitiesWeight}</td></tr>
            </tbody>
          </table>
          <div class="score-breakup-toggle">
            <button onclick="toggleScoreBreakup(this)" class="toggle-btn">Show detailed Break of Match Percentage</button>
          </div>
          </div>
        <div class="match-score">Match Percentage: <b>${result.totalScore.toFixed(1)}%</b></div>
        <div class="pg-details">
          <span>₹${pg.rent} Rent</span> | <span>${pg.distance} km</span> | <span>Students/Room: ${pg.bedsPerRoom}</span> | <span>${pg.gender}</span><br>
          <span>Area: <span class="area-icon">${AREA_ICONS[pg.area-1]}</span> ${AREA_NAMES[pg.area-1]}</span><br>
          ${pg.amenities.map(i => AMENITY_NAMES[i-1]).join(', ')}
        </div>
        <div class="pg-address">📍 ${pg.address}</div>
        <div class="senior-note"><b>Senior Note:</b> ${pg.note}</div>
      </div>
    `;
  });
  
  // Hide loading effect and show results
  setTimeout(() => {
    if (loadingEffect) loadingEffect.style.display = 'none';
    if (resultsList) resultsList.style.display = 'block';
    document.getElementById('resultsList').innerHTML = resultsHTML || "<div>No matching PGs found for selected gender.</div>";
  }, 1500); // 1.5 second delay for loading effect
}

function updateWeightageRemaining() {
  const rentWeight = Number(document.getElementById('rentWeight').value) || 0;
  const distanceWeight = Number(document.getElementById('distanceWeight').value) || 0;
  const areaWeight = Number(document.getElementById('areaWeight').value) || 0;
  const amenitiesWeight = Number(document.getElementById('amenitiesWeight').value) || 0;
  const bedsWeight = Number(document.getElementById('bedsWeight').value) || 0;

  const totalWeightage = rentWeight + distanceWeight + areaWeight + amenitiesWeight + bedsWeight;
  
  const weightageDisplay = document.getElementById('weightageRemaining');
  if (weightageDisplay) {
    weightageDisplay.textContent = `Total Importance (%) Selected: ${totalWeightage}%`;
    weightageDisplay.className = totalWeightage === 100 ? 'weightage-ok' : 'weightage-warning';
  }
}


function setDefaultImportanceWeights() {
  const defaults = {
    rentWeight: 35,
    distanceWeight: 25,
    bedsWeight: 15,
    areaWeight: 15,
    amenitiesWeight: 10,
  };
  Object.entries(defaults).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = String(val);
    const labelEl = document.getElementById(id + 'Value');
    if (labelEl) labelEl.textContent = `${val}%`;
  });
}

window.onload = function() {
  createPrefDropdowns();
  // Ensure defaults sum to 100 before any calculations
  setDefaultImportanceWeights();
  updateWeightageRemaining();
  displayAllPGs(); // Show all PGs before calculation
  calculateScores();
  
  // Add event listeners for real-time importance updates
  const weightageInputs = ['rentWeight', 'distanceWeight', 'areaWeight', 'amenitiesWeight', 'bedsWeight'];
  weightageInputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', updateWeightageRemaining);
    }
  });
  
  // Add slider functionality
  setupSliders();
};

function displayAllPGs() {
  let resultsHTML = '';
  pgListings.forEach(pg => {
    resultsHTML += `
      <div class="pg-card">
        <div class="pg-title">${pg.name} <span class="area-name">${AREA_NAMES[pg.area-1]}</span></div>
        <div class="contributor-info">
          <span class="contributor-name">PG Contributor: ${pg.contributor}</span>
          <span class="contributor-branch">🎓 ${pg.branch} - ${pg.year}</span>
        </div>
        <div class="pg-details">
          <span>₹${pg.rent} Rent</span> | <span>${pg.distance} km</span> | <span>Students/Room: ${pg.bedsPerRoom}</span> | <span>${pg.gender}</span><br>
          <span>Area: <span class="area-icon">${AREA_ICONS[pg.area-1]}</span> ${AREA_NAMES[pg.area-1]}</span><br>
          ${pg.amenities.map(i => AMENITY_NAMES[i-1]).join(', ')}
        </div>
        <div class="pg-address">📍 ${pg.address}</div>
        <div class="senior-note"><b>Senior Note:</b> ${pg.note}</div>
      </div>
    `;
  });
  document.getElementById('resultsList').innerHTML = resultsHTML;
}

function setupSliders() {
  // Importance sliders - only for importance inputs
  const weightageSliders = [
    { slider: 'rentWeight', value: 'rentWeightValue' },
    { slider: 'distanceWeight', value: 'distanceWeightValue' },
    { slider: 'areaWeight', value: 'areaWeightValue' },
    { slider: 'amenitiesWeight', value: 'amenitiesWeightValue' },
    { slider: 'bedsWeight', value: 'bedsWeightValue' }
  ];
  
  weightageSliders.forEach(({ slider, value }) => {
    const sliderElement = document.getElementById(slider);
    const valueElement = document.getElementById(value);
    if (sliderElement && valueElement) {
      sliderElement.addEventListener('input', function() {
        valueElement.textContent = `${this.value}%`;
        updateWeightageRemaining();
      });
    }
  });
}

function toggleScoreBreakup(button) {
  const scoreColumns = document.querySelectorAll('.score-column');
  const isVisible = scoreColumns[0].style.display !== 'none';
  
  if (isVisible) {
    // Hide score columns
    scoreColumns.forEach(col => col.style.display = 'none');
    button.textContent = 'Show detailed Break of Match Percentage';
  } else {
    // Show score columns
    scoreColumns.forEach(col => col.style.display = 'table-cell');
    button.textContent = 'Hide detailed Break of Match Percentage';
  }
} 