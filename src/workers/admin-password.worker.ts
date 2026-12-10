import { DurableObject } from "cloudflare:workers";

import { hashAdminPassword, verifyAdminPassword } from "../lib/admin-password";

export class AdminPasswordHasher extends DurableObject {
  hashPassword(password: string) {
    return hashAdminPassword(password);
  }

  verifyPassword(password: string, stored?: string) {
    return verifyAdminPassword(password, stored);
  }
}

export default {
  fetch() {
    return new Response(null, { status: 404 });
  },
};
