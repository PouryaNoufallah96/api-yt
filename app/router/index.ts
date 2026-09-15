import { implementer } from "./implementer";
import { createIssue } from "./issue";
import { getProject } from "./project";
import { rateLimit } from "./rate-limit";

export const router = implementer.use(rateLimit).router({
  project: {
    get: getProject,
  },
  issue: {
    create: createIssue,
  },
});
