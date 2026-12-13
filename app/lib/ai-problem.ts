// Carries the visitor's problem from the homepage AI box to the contact form, in this tab only.
// Kept out of the URL so nothing the visitor typed ends up in links or server logs.
const key = "dt-ai-problem";

export function saveProblem(problem: string) {
  try { sessionStorage.setItem(key, problem.slice(0, 600)); } catch { /* storage can be unavailable */ }
}

export function takeProblem() {
  try {
    const problem = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    return problem ?? "";
  } catch {
    return "";
  }
}
