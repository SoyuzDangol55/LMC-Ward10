
const BASE_URL = "/api";

// ताजा सूचना
export async function getNotice() {
  const response = await fetch(
    `${BASE_URL}/notice?page=1&pageSize=50&status=active`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch notices");
  }

  const result = await response.json();
  return result.data;
}

// समाचार
export async function getNews() {
  const response = await fetch(`${BASE_URL}/newsArticle`);

  if (!response.ok) {
    throw new Error("Failed to fetch news");
  }

  const result = await response.json();
  return result.data;
}

// आगामी कार्यक्रम
export async function getUpcommingEvent() {
  const response = await fetch(
    `${BASE_URL}/event?page=1&pageSize=50`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch upcoming events");
  }

  const result = await response.json();
  return result.data || [];
}

// Employees category
export async function getEmployeeType() {
  const response = await fetch(
    `${BASE_URL}/staff-management/categories`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Employee Type");
  }

  const result = await response.json();
  return result.data;
}

// Employees
export async function getEmployees() {
  const response = await fetch(
    `${BASE_URL}/staff-management/staff`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Employees");
  }

  const result = await response.json();
  return result.data;
}

// Active Doctor
export async function getActiveDoc() {
  const response = await fetch(
    `${BASE_URL}/doctor/active-doctor`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Active Doctors");
  }

  const result = await response.json();
  return result.doctorList || [];
}


// स्थानहरू
export async function getPlaces() {
  const response = await fetch(`${BASE_URL}/places?page=1&pageSize=50`);

  if (!response.ok) {
    throw new Error("Failed to fetch places");
  }

  const result = await response.json();
  return result.data || [];
}

