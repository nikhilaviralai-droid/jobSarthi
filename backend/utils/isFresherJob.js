export const isFresherJob = (job) => {
  // Combine all useful job information into one searchable text
  const text = `
    ${job.title || ""}
    ${job.description || ""}
    ${(job.tags || []).join(" ")}
  `.toLowerCase();

  // Internship jobs are allowed
  const internshipKeywords = [
    "intern",
    "internship",
    "interns",
  ];

  // Fresher / entry-level jobs are allowed
  const allowedKeywords = [
    "fresher",
    "freshers",
    "entry level",
    "entry-level",
    "graduate trainee",
    "graduate program",
    "graduate programme",
    "trainee",
    "campus hire",
    "campus hiring",
    "0-1 year",
    "0 - 1 year",
    "0 to 1 year",
    "0-1 years",
    "0 - 1 years",
    "0 to 1 years",
    "0 year",
    "0 years",
    "1 year experience",
    "1 year of experience",
    "up to 1 year",
    "upto 1 year",
  ];

  // First check whether this is explicitly an internship
  const isInternship = internshipKeywords.some((keyword) =>
    text.includes(keyword)
  );

  if (isInternship) {
    return true;
  }

  // Reject jobs asking for 2 or more years of experience
  const experiencePatterns = [
    /\b2\+?\s*(?:years?|yrs?)\b/i,
    /\b3\+?\s*(?:years?|yrs?)\b/i,
    /\b4\+?\s*(?:years?|yrs?)\b/i,
    /\b5\+?\s*(?:years?|yrs?)\b/i,
    /\b6\+?\s*(?:years?|yrs?)\b/i,
    /\b7\+?\s*(?:years?|yrs?)\b/i,
    /\b8\+?\s*(?:years?|yrs?)\b/i,
    /\b9\+?\s*(?:years?|yrs?)\b/i,
    /\b10\+?\s*(?:years?|yrs?)\b/i,

    /\b2\s*-\s*\d+\s*(?:years?|yrs?)\b/i,
    /\b3\s*-\s*\d+\s*(?:years?|yrs?)\b/i,
    /\b4\s*-\s*\d+\s*(?:years?|yrs?)\b/i,

    /\b2\s*to\s*\d+\s*(?:years?|yrs?)\b/i,
    /\b3\s*to\s*\d+\s*(?:years?|yrs?)\b/i,
    /\b4\s*to\s*\d+\s*(?:years?|yrs?)\b/i,
  ];

  const hasHighExperience = experiencePatterns.some((pattern) =>
    pattern.test(text)
  );

  if (hasHighExperience) {
    return false;
  }

  // Reject obviously senior roles
  const seniorKeywords = [
    "senior developer",
    "senior engineer",
    "senior software engineer",
    "tech lead",
    "technical lead",
    "team lead",
    "engineering manager",
    "software architect",
    "solution architect",
    "principal engineer",
    "staff engineer",
  ];

  const isSeniorRole = seniorKeywords.some((keyword) =>
    text.includes(keyword)
  );

  if (isSeniorRole) {
    return false;
  }

  // Finally check for fresher-related keywords
  const isAllowed = allowedKeywords.some((keyword) =>
    text.includes(keyword)
  );

  return isAllowed;
};